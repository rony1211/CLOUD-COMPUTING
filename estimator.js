// Pure cost logic, shared by the browser UI and the Node tests.
(function (root) {
  const over = (used, free) => Math.max(0, used - free);
  const round = n => Math.round(n * 100) / 100;

  function estimate(input, p) {
    const f = p.freeTier;
    const vm = p.compute[input.instance];
    const db = p.database[input.dbInstance];
    // 12-month allowances apply only when the toggle is on. Egress and Lambda allowances are always free.
    const yearOne = !!input.freeTier;

    const vmHours = input.servers * input.hours;
    const vmFree = yearOne && vm.freeTier ? f.computeHours : 0;
    const compute = over(vmHours, vmFree) * vm.onDemand;
    // A reservation is paid for every hour of the month, whether the server runs or not.
    const computeReserved = input.servers * p.hoursPerMonth * vm.reserved1yr;

    const dbHours = input.databases * p.hoursPerMonth;
    const dbFree = yearOne && db.freeTier ? f.dbHours : 0;
    const database = over(dbHours, dbFree) * db.onDemand +
      over(input.databases * input.dbStorageGB, yearOne && input.databases ? f.dbStorageGB : 0) * p.storage.dbPerGB;

    const storage = over(input.storageGB, yearOne ? f.s3GB : 0) * p.storage.s3PerGB;
    const egress = over(input.egressGB, f.egressGB) * p.egress.perGB;

    const gbSeconds = input.requests * (input.durationMs / 1000) * (input.memoryMB / 1024);
    const serverless = over(input.requests, f.lambdaRequests) / 1e6 * p.lambda.perMillionRequests +
      over(gbSeconds, f.lambdaGBSeconds) * p.lambda.perGBSecond;

    const shared = database + storage + egress;
    return {
      lines: { compute: round(compute), database: round(database), storage: round(storage), egress: round(egress) },
      totals: {
        onDemand: round(compute + shared),
        reserved: round(computeReserved + shared),
        serverless: round(serverless + shared)
      },
      computeOnly: { onDemand: round(compute), reserved: round(computeReserved), serverless: round(serverless) }
    };
  }

  const LABELS = { onDemand: 'On-demand servers', reserved: '1-year reserved servers', serverless: 'Serverless (Lambda)' };

  function recommendations(input, r) {
    const out = [];
    const t = r.totals.onDemand;
    if (input.budget > 0) {
      const pct = Math.round(t / input.budget * 100);
      if (pct > 100) out.push(`ALERT: on-demand estimate is ${pct}% of budget (over by $${(t - input.budget).toFixed(2)}).`);
      else if (pct >= 80) out.push(`WARNING: on-demand estimate uses ${pct}% of budget.`);
      else out.push(`OK: on-demand estimate uses ${pct}% of budget.`);
      out.push(`Set AWS Budgets alerts at $${(input.budget * 0.5).toFixed(2)}, $${(input.budget * 0.8).toFixed(2)} and $${input.budget.toFixed(2)}.`);
    }
    const best = Object.keys(r.totals).reduce((a, b) => r.totals[b] < r.totals[a] ? b : a);
    out.push(`Lowest-cost option for these inputs: ${LABELS[best]} at $${r.totals[best].toFixed(2)} per month.`);
    if (r.computeOnly.reserved < r.computeOnly.onDemand) out.push('Servers run often enough that a 1-year reservation saves money.');
    else out.push('Stay on-demand: a reservation would not save money at this usage.');
    if (input.egressGB > 100) out.push('Data transfer is above the free 100 GB. Consider a CDN and compression.');
    return out;
  }

  function report(input, r, p) {
    const m = n => '$' + n.toFixed(2);
    return [
      '# Cloud Cost Estimate',
      '',
      `${p.provider} ${p.region}, prices as of ${p.asOf}. Monthly figures in ${p.currency}.`,
      '',
      '## Inputs',
      ...Object.entries(input).map(([k, v]) => `- ${k}: ${v}`),
      '',
      '## Breakdown (on-demand)',
      '| Item | Monthly cost |', '|---|---|',
      ...Object.entries(r.lines).map(([k, v]) => `| ${k} | ${m(v)} |`),
      `| **Total** | **${m(r.totals.onDemand)}** |`,
      '',
      '## Option comparison',
      '| Option | Compute | Total per month | Total per year |', '|---|---|---|---|',
      ...Object.keys(r.totals).map(k => `| ${LABELS[k]} | ${m(r.computeOnly[k])} | ${m(r.totals[k])} | ${m(r.totals[k] * 12)} |`),
      '',
      '## Budget alerts and recommendations',
      ...recommendations(input, r).map(s => `- ${s}`),
      ''
    ].join('\n');
  }

  const api = { estimate, recommendations, report, LABELS };
  if (typeof module !== 'undefined') module.exports = api; else root.Estimator = api;
})(this);
