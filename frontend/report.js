async function loadReport() {
    const res = await fetch('/api/report');
    const r = await res.json();
  
    document.getElementById('needed').textContent = r.needed;
    document.getElementById('delivered').textContent = r.delivered;
    document.getElementById('missing').textContent = r.missing;
  
    const percent = r.needed === 0 ? 0 : Math.round((r.delivered / r.needed) * 100);
    document.getElementById('progress').style.width = percent + '%';
    document.getElementById('summary').textContent =
      `${r.requests} requests, ${r.offers} offers. ` +
      `Collected: ${r.byStatus.collected}, on the way: ${r.byStatus.on_the_way}, ` +
      `delivered: ${r.byStatus.delivered}. Progress: ${percent}%.`;
  }
  
  loadReport();
  setInterval(loadReport, 10000);