import { DomainError } from "@retailflow/domain";

const text = (value, field) => {
  if (typeof value !== "string" || !value.trim()) throw new DomainError("INVALID_" + field.toUpperCase(), field + " is required");
  return value.trim();
};
const money = (value, field, allowZero = false) => {
  if (!Number.isSafeInteger(value) || value < (allowZero ? 0 : 1)) throw new DomainError("INVALID_" + field.toUpperCase(), field + " must be a " + (allowZero ? "non-negative" : "positive") + " safe integer");
  return value;
};
const currency = value => {
  if (typeof value !== "string" || !/^[A-Z]{3}$/.test(value)) throw new DomainError("INVALID_CURRENCY", "currency must be a 3-letter ISO code");
  return value;
};
const optionalCode = value => typeof value === "string" && value.trim() ? value.trim().toUpperCase() : null;

/**
 * Used-item lifecycle service. In-memory MVP only; production requires a
 * transactional repository, tenant scoping and durable idempotency.
 */
export class UsedGoodsStore {
  #items = new Map();
  #ledger = [];
  #idempotency = new Map();
  #sequence = 0;
  #id(prefix) { this.#sequence += 1; return prefix + "-" + String(this.#sequence).padStart(6, "0"); }

  acquireItem(input = {}) {
    const title = text(input.title, "title");
    const category = text(input.category, "category").toUpperCase();
    const acquisitionCostMinor = money(input.acquisitionCostMinor, "acquisitionCostMinor", true);
    const currencyCode = currency(input.currency || "NPR");
    const serial = optionalCode(input.serialNumber);
    const imei = optionalCode(input.imei);
    const chassis = optionalCode(input.chassisNumber);
    for (const candidate of this.#items.values()) {
      if ((serial && candidate.serialNumber === serial) || (imei && candidate.imei === imei) || (chassis && candidate.chassisNumber === chassis)) {
        throw new DomainError("DUPLICATE_ASSET_IDENTIFIER", "Serial, IMEI or chassis number already exists");
      }
    }
    const item = {
      id: this.#id("itm"), title, category, description: String(input.description || "").trim(),
      acquisitionCostMinor, currency: currencyCode, serialNumber: serial, imei, chassisNumber: chassis,
      source: input.source === "CONSIGNMENT" ? "CONSIGNMENT" : "OWNED",
      status: "IN_STOCK", repairCostMinor: 0, suggestedPriceMinor: input.suggestedPriceMinor == null ? null : money(input.suggestedPriceMinor, "suggestedPriceMinor", true),
      acquiredAt: new Date().toISOString(), soldAt: null, sale: null
    };
    this.#items.set(item.id, item);
    this.#ledger.push({ id: this.#id("led"), itemId: item.id, type: "ACQUISITION", amountMinor: acquisitionCostMinor, currency: currencyCode, createdAt: item.acquiredAt });
    return this.#snapshot(item);
  }

  addRepairCost(input = {}) {
    const item = this.#items.get(text(input.itemId, "itemId"));
    if (!item) throw new DomainError("ITEM_NOT_FOUND", "Used item not found", 404);
    if (item.status !== "IN_STOCK") throw new DomainError("ITEM_NOT_AVAILABLE", "Repair costs can only be added while item is in stock");
    const amountMinor = money(input.amountMinor, "amountMinor", true);
    if (item.repairCostMinor + amountMinor > Number.MAX_SAFE_INTEGER) throw new DomainError("AMOUNT_OVERFLOW", "Repair cost exceeds supported range");
    item.repairCostMinor += amountMinor;
    const entry = { id: this.#id("led"), itemId: item.id, type: "REPAIR_COST", amountMinor, currency: item.currency, note: String(input.note || "").trim().slice(0, 240), createdAt: new Date().toISOString() };
    this.#ledger.push(entry);
    return { ...entry, totalRepairCostMinor: item.repairCostMinor };
  }

  sellItem(input = {}) {
    const key = text(input.idempotencyKey, "idempotencyKey");
    if (this.#idempotency.has(key)) return { ...this.#idempotency.get(key), replayed: true };
    const item = this.#items.get(text(input.itemId, "itemId"));
    if (!item) throw new DomainError("ITEM_NOT_FOUND", "Used item not found", 404);
    if (item.status !== "IN_STOCK") throw new DomainError("ITEM_NOT_AVAILABLE", "This used item has already been sold or reserved");
    const salePriceMinor = money(input.salePriceMinor, "salePriceMinor", true);
    const totalCostMinor = item.acquisitionCostMinor + item.repairCostMinor;
    if (!Number.isSafeInteger(totalCostMinor)) throw new DomainError("AMOUNT_OVERFLOW", "Total item cost exceeds supported range");
    const profitMinor = salePriceMinor - totalCostMinor;
    const sale = {
      id: this.#id("sal"), itemId: item.id, salePriceMinor, acquisitionCostMinor: item.acquisitionCostMinor,
      repairCostMinor: item.repairCostMinor, totalCostMinor, profitMinor, currency: item.currency,
      customerName: String(input.customerName || "").trim(), idempotencyKey: key, createdAt: new Date().toISOString()
    };
    item.status = "SOLD";
    item.soldAt = sale.createdAt;
    item.sale = sale;
    this.#ledger.push({ id: this.#id("led"), itemId: item.id, type: "SALE", amountMinor: salePriceMinor, currency: item.currency, reference: sale.id, createdAt: sale.createdAt });
    const result = { ...sale, replayed: false };
    this.#idempotency.set(key, result);
    return result;
  }

  getItem(id) {
    const item = this.#items.get(text(id, "itemId"));
    return item ? this.#snapshot(item) : null;
  }
  listItems() { return [...this.#items.values()].map(item => this.#snapshot(item)); }
  getLedger(itemId) {
    return this.#ledger.filter(entry => !itemId || entry.itemId === itemId).map(entry => ({ ...entry }));
  }
  #snapshot(item) { return { ...item, sale: item.sale ? { ...item.sale } : null }; }
}
