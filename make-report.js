const fs = require('fs');
const E = require('./estimator.js');
const p = require('./pricing.json');
const input = { instance:'t3.micro', servers:2, hours:730, dbInstance:'db.t3.micro', databases:1, dbStorageGB:20,
  storageGB:100, egressGB:200, requests:3000000, durationMs:200, memoryMB:512, budget:60, freeTier:true };
fs.writeFileSync('sample-report.md', E.report(input, E.estimate(input, p), p));
