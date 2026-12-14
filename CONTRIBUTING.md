# Contributing

1. Create a focused branch and explain the change in a pull request.
2. Keep business rules in `packages/domain`; UI code must not duplicate financial or inventory rules.
3. Use integer minor units for money and explicit currency codes.
4. Add tests for every behavior change, including failure paths and retry behavior.
5. Never commit secrets or real customer data.
6. Run `npm test` before submitting.
7. Do not label features production-ready without persistence, authorization, recovery and security acceptance tests.
