/* all-math — ranked open problems browser */
let DATA = null, shown = [], rendered = 0;
const PAGE = 200;
const $ = s => document.querySelector(s);

function esc(s){ const d=document.createElement('div'); d.textContent=s??''; return d.innerHTML; }

async function load(){
  const r = await fetch('data/problems.json');
  DATA = await r.json();
  const m = DATA.meta, t = m.tiers || {};
  $('#stats').innerHTML =
    stat(m.total_collection, 'problems ranked') +
    stat(t['warmup (1-19)'] ?? t['warmup (1–19)'] ?? 0, 'warmup') +
    stat(t['easy (20-39)'] ?? t['easy (20–39)'] ?? 0, 'easy') +
    stat(t['moderate (40-59)'] ?? t['moderate (40–59)'] ?? 0, 'moderate') +
    stat(t['research (60-79)'] ?? t['research (60–79)'] ?? 0, 'research') +
    stat(t['frontier (80-100)'] ?? 0, 'frontier');
  bind(); apply();
}
const stat = (n, l) => `<div class="stat"><b>${(n??0).toLocaleString()}</b><span>${l}</span></div>`;

function bind(){
  ['input','change'].forEach(ev => {
    $('#q').addEventListener(ev, apply);
    $('#tier').addEventListener(ev, apply);
    $('#formalized').addEventListener(ev, apply);
    $('#prize').addEventListener(ev, apply);
  });
  $('#more').addEventListener('click', () => { renderMore(); });
}

function apply(){
  const q = $('#q').value.trim().toLowerCase();
  const tier = $('#tier').value;
  const lean = $('#formalized').checked, prize = $('#prize').checked;
  shown = DATA.problems.filter(p =>
    (!tier || p.tier === tier) &&
    (!lean || p.formalized) &&
    (!prize || p.prize) &&
    (!q || (p.title + ' ' + (p.statement||'')).toLowerCase().includes(q))
  );
  rendered = 0;
  $('#list').innerHTML = '';
  $('#detail').hidden = true;
  renderMore();
}

function renderMore(){
  const slice = shown.slice(rendered, rendered + PAGE);
  const frag = document.createDocumentFragment();
  for (const p of slice){
    const li = document.createElement('li');
    li.innerHTML =
      `<div class="row1">
         <span class="diff t-${p.tier}">${p.difficulty}</span>
         <span class="ttl">${esc(p.title)}</span>
         <span class="flags">
           ${p.formalized ? '<span class="flag lean">Lean</span>' : ''}
           ${p.prize ? '<span class="flag prize">prize</span>' : ''}
           <span class="flag">${esc((p.field||'').slice(0,24))}</span>
         </span>
       </div>
       ${p.statement ? `<div class="snip">${esc(p.statement.slice(0,220))}</div>` : ''}`;
    li.addEventListener('click', () => show(p));
    frag.appendChild(li);
  }
  $('#list').appendChild(frag);
  rendered += slice.length;
  $('#more').hidden = rendered >= shown.length;
  $('#matchcount').textContent = `${shown.length.toLocaleString()} shown of ${DATA.problems.length.toLocaleString()} shipped`;
  if (window.renderMathInElement) renderMathInElement($('#list'), {delimiters:[
    {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},
    {left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}]});
}

function show(p){
  const d = $('#detail');
  const ref = /https?:\/\//.test(p.statement || '') ? null : null;
  d.innerHTML = `<button class="close" onclick="this.parentElement.hidden=true">✕ close</button>
    <h2>${esc(p.title)}</h2>
    <div class="meta">
      difficulty <b>${p.difficulty}</b> · tier <b>${p.tier}</b> · field <b>${esc(p.field)}</b>
      ${p.formalized ? ' · <b style="color:var(--green)">Lean-formalized</b>' : ''}
      ${p.prize ? ' · <b style="color:var(--gold)">prize/bounty</b>' : ''}
      · id <code>${esc(p.id)}</code>
    </div>
    <div class="statement">${esc(p.statement || '(statement text in dataset — see all-the-math/data)')}</div>`;
  d.hidden = false;
  d.scrollIntoView({behavior:'smooth', block:'nearest'});
  if (window.renderMathInElement) renderMathInElement(d, {delimiters:[
    {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},
    {left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}]});
}

load();
