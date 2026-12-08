(async function () {
  const $ = id => document.getElementById(id);
  const form = $('form');
  let pricing;
  try {
    pricing = await (await fetch('pricing.json')).json();
  } catch (e) {
    $('total').textContent = 'Could not load pricing data';
    return;
  }
  for (const [name, group] of [['instance', pricing.compute], ['dbInstance', pricing.database]])
    for (const [key, v] of Object.entries(group)) form.elements[name].add(new Option(v.label, key));

  const money = n => '$' + n.toFixed(2);
  const row = cells => '<tr>' + cells.map(c => `<td>${c}</td>`).join('') + '</tr>';
  const names = { compute: 'Servers', database: 'Database', storage: 'File storage', egress: 'Data transfer' };
  let current;

  function read() {
    const input = {};
    for (const el of form.elements) {
      if (!el.name) continue;
      if (el.type === 'checkbox') input[el.name] = el.checked;
      else if (el.tagName === 'SELECT') input[el.name] = el.value;
      else input[el.name] = Math.max(0, Number(el.value) || 0);
    }
    return input;
  }

  function render() {
    const input = read();
    const r = Estimator.estimate(input, pricing);
    current = Estimator.report(input, r, pricing);
    $('total').textContent = money(r.totals.onDemand);
    $('lines').innerHTML = Object.entries(r.lines).map(([k, v]) => row([names[k], money(v)])).join('');
    $('compare').innerHTML = row(['<b>Option</b>', '<b>Per month</b>', '<b>Per year</b>']) +
      Object.entries(r.totals).map(([k, v]) => row([Estimator.LABELS[k], money(v), money(v * 12)])).join('');
    $('advice').innerHTML = Estimator.recommendations(input, r)
      .map(s => `<li class="${s.startsWith('ALERT') ? 'alert' : s.startsWith('WARNING') ? 'warn' : ''}">${s}</li>`).join('');
  }

  form.addEventListener('input', render);
  form.addEventListener('submit', e => e.preventDefault());
  $('download').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([current], { type: 'text/markdown' }));
    a.download = 'cloud-cost-report.md';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  $('foot').textContent = `${pricing.provider} ${pricing.region} list prices as of ${pricing.asOf}. Estimates only; taxes and some charges are excluded.`;
  render();
})();
