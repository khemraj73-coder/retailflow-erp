export class DomainError extends Error {
  constructor(code, message, statusCode = 422) { super(message); this.name = "DomainError"; this.code = code; this.statusCode = statusCode; }
}
const requiredText = (value, field) => {
  if (typeof value !== "string" || !value.trim()) throw new DomainError("INVALID_" + field.toUpperCase(), `${field} is required`);
  return value.trim();
};
const positiveInteger = (value, field) => {
  if (!Number.isSafeInteger(value) || value <= 0) throw new DomainError("INVALID_" + field.toUpperCase(), `${field} must be a positive integer`);
  return value;
};
const currencyCode = (value) => {
  if (typeof value !== "string" || !/^[A-Z]{3}$/.test(value)) throw new DomainError("INVALID_CURRENCY", "currency must be a 3-letter ISO code");
  return value;
};

/** In-memory MVP service. Replace the repository with transactional persistent storage before production. */
export class RetailStore {
  #products = new Map();
  #productIdsBySku = new Map();
  #movements = [];
  #sales = new Map();
  #idempotency = new Map();
  #sequence = 0;
  #id(prefix) { this.#sequence += 1; return `${prefix}-${String(this.#sequence).padStart(6, "0")}`; }

  listProducts() {
    return [...this.#products.values()].map(p => ({ ...p }));
  }
  createProduct(input = {}) {
    const name = requiredText(input.name, "name");
    const sku = requiredText(input.sku, "sku").toUpperCase();
    const currency = currencyCode(input.currency || "QAR");
    const priceMinor = positiveInteger(input.priceMinor, "priceMinor");
    if (this.#productIdsBySku.has(sku)) throw new DomainError("DUPLICATE_SKU", "SKU already exists");
    const product = { id: this.#id("prd"), name, sku, currency, priceMinor, stockQuantity: 0, active: true, createdAt: new Date().toISOString() };
    this.#products.set(product.id, product);
    this.#productIdsBySku.set(sku, product.id);
    return { ...product };
  }
  receiveStock(input = {}) {
    const product = this.#products.get(requiredText(input.productId, "productId"));
    if (!product) throw new DomainError("PRODUCT_NOT_FOUND", "Product not found", 404);
    const quantity = positiveInteger(input.quantity, "quantity");
    if (!Number.isSafeInteger(product.stockQuantity + quantity)) throw new DomainError("QUANTITY_OVERFLOW", "Stock quantity exceeds supported range");
    const movement = { id: this.#id("mov"), productId: product.id, type: "RECEIPT", quantity, reference: String(input.reference || "").slice(0, 100), createdAt: new Date().toISOString() };
    product.stockQuantity += quantity;
    this.#movements.push(movement);
    return { ...movement, resultingStock: product.stockQuantity };
  }
  completeSale(input = {}) {
    const key = requiredText(input.idempotencyKey, "idempotencyKey");
    if (!Array.isArray(input.items) || input.items.length === 0) throw new DomainError("EMPTY_SALE", "At least one sale item is required");
    const currency = currencyCode(input.currency || "QAR");
    const aggregated = new Map();
    for (const item of input.items) {
      const productId = requiredText(item.productId, "productId");
      const quantity = positiveInteger(item.quantity, "quantity");
      const nextQuantity = (aggregated.get(productId) || 0) + quantity;
      if (!Number.isSafeInteger(nextQuantity)) throw new DomainError("QUANTITY_OVERFLOW", "Sale quantity exceeds supported range");
      aggregated.set(productId, nextQuantity);
    }
    const fingerprint = currency + "|" + [...aggregated].sort(([a], [b]) => a.localeCompare(b)).map(([id, quantity]) => id + ":" + quantity).join("|");
    if (this.#idempotency.has(key)) {
      const prior = this.#idempotency.get(key);
      if (prior.fingerprint !== fingerprint) throw new DomainError("IDEMPOTENCY_CONFLICT", "Idempotency key was already used for a different sale");
      return { ...this.#sales.get(prior.saleId), replayed: true };
    }
    let totalMinor = 0;
    const lines = [];
    for (const [productId, quantity] of aggregated) {
      const product = this.#products.get(productId);
      if (!product || !product.active) throw new DomainError("PRODUCT_NOT_FOUND", `Product ${productId} not found`, 404);
      if (product.currency !== currency) throw new DomainError("CURRENCY_MISMATCH", "Sale currency does not match product currency");
      if (product.stockQuantity < quantity) throw new DomainError("INSUFFICIENT_STOCK", `Insufficient stock for ${product.sku}`);
      const lineTotal = product.priceMinor * quantity;
      if (!Number.isSafeInteger(lineTotal) || !Number.isSafeInteger(totalMinor + lineTotal)) throw new DomainError("AMOUNT_OVERFLOW", "Sale amount exceeds supported range");
      totalMinor += lineTotal;
      lines.push({ productId, sku: product.sku, name: product.name, quantity, unitPriceMinor: product.priceMinor, lineTotalMinor: lineTotal });
    }
    // Validate every line before mutating any stock: no partial sale is possible.
    for (const line of lines) {
      const product = this.#products.get(line.productId);
      product.stockQuantity -= line.quantity;
      this.#movements.push({ id: this.#id("mov"), productId: product.id, type: "SALE", quantity: -line.quantity, reference: key, createdAt: new Date().toISOString() });
    }
    const sale = { id: this.#id("sal"), currency, totalMinor, lines, status: "COMPLETED", idempotencyKey: key, createdAt: new Date().toISOString() };
    this.#sales.set(sale.id, sale);
    this.#idempotency.set(key, { saleId: sale.id, fingerprint });
    return { ...sale, replayed: false };
  }
  getMovements() { return this.#movements.map(m => ({ ...m })); }
}
