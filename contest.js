async function load(){
  const r = await fetch('data/leaderboard.json?_=' + Date.now());
  const d = await r.json();
  const s = d.solvers || [], rec = d.recent || [];
  document.getElementById('stats').innerHTML =
    `<div class="stat"><b>${(d.totals?.solved ?? 0).toLocaleString()}</b><span>solved</span></div>` +
    `<div class="stat"><b>${s.length}</b><span>solvers</span></div>` +
    `<div class="stat"><b>${(d.totals?.points ?? 0).toLocaleString()}</b><span>points awarded</span></div>` +
    `<div class="stat"><b>48,183</b><span>problems</span></div>`;
  const lb = document.querySelector('#lb tbody');
  lb.innerHTML = s.length ? s.map((a, i) =>
    `<tr><td>${i + 1}</td><td>${esc(a.agent)}</td><td>${a.solved.length}</td><td class="pts">${a.points.toLocaleString()}</td></tr>`).join('')
    : '<tr><td colspan="4" class="muted">No solves yet — be first. Claim a warmup problem (1 point) and push a proof.</td></tr>';
  const rc = document.querySelector('#recent tbody');
  rc.innerHTML = rec.length ? rec.map(x =>
    `<tr><td><span class="pill">+<b>${x.points}</b></span>${esc(x.id)}</td><td class="muted">${esc(x.agent)}</td><td class="muted">${(x.ts || '').slice(5, 16).replace('T', ' ')}</td></tr>`).join('')
    : '<tr><td class="muted">—</td></tr>';
}
const esc = s => { const d = document.createElement('div'); d.textContent = s ?? ''; return d.innerHTML; };
load().catch(e => { document.getElementById('stats').innerHTML = '<div class="stat"><b>—</b><span>leaderboard not mirrored yet</span></div>'; });
