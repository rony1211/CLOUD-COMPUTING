const assert = require('assert');
const E = require('./estimator.js');
const p = require('./pricing.json');
const base = { instance:'t3.micro', servers:1, hours:730, dbInstance:'db.t3.micro', databases:1, dbStorageGB:20,
  storageGB:5, egressGB:100, requests:1000000, durationMs:100, memoryMB:128, budget:10, freeTier:true };

// Usage inside the free tier costs nothing.
assert.strictEqual(E.estimate(base, p).totals.onDemand, 0);
// Allowances are deducted before billing: (1460 - 750) h * $0.0104 = $7.38
assert.strictEqual(E.estimate({ ...base, servers:2 }, p).lines.compute, 7.38);
// Egress: (200 - 100) GB * $0.09 = $9.00
assert.strictEqual(E.estimate({ ...base, egressGB:200 }, p).lines.egress, 9);
// Without the free tier: 730 h * $0.0104 = $7.59
assert.strictEqual(E.estimate({ ...base, freeTier:false }, p).lines.compute, 7.59);
// Reserved is cheaper than on-demand for an always-on server with no free tier.
const r = E.estimate({ ...base, freeTier:false }, p);
assert(r.computeOnly.reserved < r.computeOnly.onDemand);
console.log('All tests passed');
