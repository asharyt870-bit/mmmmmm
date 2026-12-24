/* Alwaan Sweets – private orders dashboard (Firebase Auth + Firestore via REST) */
(() => {
  const root = $('#orders-root'); if (!root) return;
  const F = CONFIG.firebase || {};
  if (!F.apiKey || !F.projectId) {
    root.innerHTML = '<div class="panel"><h2>Dashboard not set up yet</h2><p class="note">Open <b>script.js</b>, find <b>firebase: { apiKey: \'\', projectId: \'\' }</b> near the top and paste your Firebase apiKey and projectId. Then upload script.js again.</p></div>';
    return;
  }
  const AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + F.apiKey;
  const DB = `https://firestore.googleapis.com/v1/projects/${F.projectId}/databases/(default)/documents`;
  const tz = { timeZone: 'Asia/Karachi' };
  const dayOf = d => new Date(d).toLocaleDateString('en-CA', tz);
  const timeOf = d => new Date(d).toLocaleTimeString('en-GB', { ...tz, hour: '2-digit', minute: '2-digit' });
  let token = sessionStorage.getItem('aw_tok'), orders = [], day = dayOf(new Date());

  const dec = v => 'stringValue' in v ? v.stringValue : 'integerValue' in v ? Number(v.integerValue) : 'doubleValue' in v ? v.doubleValue
    : 'timestampValue' in v ? v.timestampValue : 'booleanValue' in v ? v.booleanValue : 'arrayValue' in v ? (v.arrayValue.values || []).map(dec)
    : 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : null;
  const waNum = p => { const d = (p || '').replace(/\D/g, ''); return d.startsWith('0') ? '92' + d.slice(1) : d; };
  const sumOf = list => list.reduce((a, o) => a + (o.subtotal || 0), 0);

  function login(msg = '') {
    root.innerHTML = `<form class="panel" id="lg" style="max-width:420px;margin:auto"><h2>Staff login</h2>
      <label for="em">Email</label><input type="text" id="em" autocomplete="username" required>
      <label for="pw">Password</label><input type="password" id="pw" autocomplete="current-password" required style="width:100%;padding:12px 16px;border:1px solid var(--line);border-radius:12px;background:var(--cream)">
      <p class="note" style="color:#a3262f">${esc(msg)}</p><button class="btn btn-p" type="submit">Log in</button></form>`;
    $('#lg').onsubmit = async e => {
      e.preventDefault();
      try {
        const r = await fetch(AUTH, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: $('#em').value.trim(), password: $('#pw').value, returnSecureToken: true }) });
        const d = await r.json();
        if (!d.idToken) return login('Wrong email or password.');
        token = d.idToken; sessionStorage.setItem('aw_tok', token); load();
      } catch (err) { login('Could not connect. Check your internet.'); }
    };
  }

  async function load() {
    root.innerHTML = '<p class="empty">Loading orders...</p>';
    try {
      const r = await fetch(DB + ':runQuery', { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'orders' }], orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }], limit: 1000 } }) });
      if (r.status === 401 || r.status === 403) { sessionStorage.removeItem('aw_tok'); return login('Please log in again.'); }
      const data = await r.json();
      orders = data.filter(x => x.document).map(x => ({ id: x.document.name.split('/').pop(), ...Object.fromEntries(Object.entries(x.document.fields || {}).map(([k, v]) => [k, dec(v)])) }));
      draw();
    } catch (err) { root.innerHTML = '<p class="empty">Could not load orders. Check your internet and Firebase setup.</p>'; }
  }

  function draw() {
    const today = dayOf(new Date()), todays = orders.filter(o => dayOf(o.createdAt) === today);
    const days = [...Array(7)].map((_, i) => dayOf(new Date(Date.now() - i * 864e5)));
    const week = orders.filter(o => days.includes(dayOf(o.createdAt)));
    const sel = orders.filter(o => dayOf(o.createdAt) === day);
    root.innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:20px"><b>Orders</b>
      <div class="row"><button class="btn btn-o btn-sm" id="rf">Refresh</button><button class="btn btn-o btn-sm" id="csv">Download CSV</button><button class="btn btn-o btn-sm" id="lo">Log out</button></div></div>
      <div class="stats"><div class="panel"><small>Today's orders</small><b>${todays.length}</b></div><div class="panel"><small>Today's amount</small><b>${money(sumOf(todays))}</b></div>
      <div class="panel"><small>Last 7 days</small><b>${week.length}</b></div><div class="panel"><small>All loaded</small><b>${orders.length}</b></div></div>
      <div class="panel" style="margin:20px 0"><h2>Last 7 days</h2>${days.map(d => { const l = orders.filter(o => dayOf(o.createdAt) === d);
        return `<button class="sum daybtn ${d === day ? 'on' : ''}" data-day="${d}"><span>${d === today ? 'Today' : d}</span><span>${l.length} order${l.length === 1 ? '' : 's'} · ${money(sumOf(l))}</span></button>`; }).join('')}
        <label for="dp">Pick another date</label><input type="date" id="dp" value="${day}" style="width:auto;padding:10px 14px;border:1px solid var(--line);border-radius:12px"></div>
      <h2 style="margin-bottom:14px">${day === today ? 'Today' : day}: ${sel.length} order${sel.length === 1 ? '' : 's'}</h2>
      ${sel.length ? sel.map(o => `<div class="panel ord"><div class="row" style="justify-content:space-between"><b>${esc(o.name)}</b><span class="note" style="margin:0">${timeOf(o.createdAt)} · ${esc(o.ref)}</span></div>
        <p><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a> · <a href="https://wa.me/${waNum(o.phone)}" target="_blank" rel="noopener">WhatsApp customer</a></p>
        <p>${esc(o.address)}</p>${o.notes ? `<p class="note">Notes: ${esc(o.notes)}</p>` : ''}
        <ul>${(o.items || []).map(i => `<li>${esc(i.name)} x ${i.qty}${i.price != null ? ' – ' + money(i.price * i.qty) : ' – price TBC'}</li>`).join('')}</ul>
        <div class="row" style="justify-content:space-between;margin-top:10px"><b>${o.subtotal ? money(o.subtotal) : 'Price TBC'}${o.unpriced && o.subtotal ? ' + TBC items' : ''}</b>
        <select data-st="${o.id}" style="width:auto"><option value="new" ${o.status === 'new' ? 'selected' : ''}>New</option><option value="confirmed" ${o.status === 'confirmed' ? 'selected' : ''}>Confirmed</option><option value="delivered" ${o.status === 'delivered' ? 'selected' : ''}>Delivered</option><option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>Cancelled</option></select></div></div>`).join('')
        : '<div class="empty panel">No orders on this day.</div>'}`;
    $('#rf').onclick = load;
    $('#lo').onclick = () => { sessionStorage.removeItem('aw_tok'); token = null; login(); };
    $('#dp').onchange = e => { day = e.target.value || day; draw(); };
    $$('[data-day]').forEach(b => b.onclick = () => { day = b.dataset.day; draw(); });
    $$('[data-st]').forEach(s => s.onchange = async () => {
      const r = await fetch(`${DB}/orders/${s.dataset.st}?updateMask.fieldPaths=status`, { method: 'PATCH', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { status: { stringValue: s.value } } }) });
      toast(r.ok ? 'Status updated' : 'Could not update status');
      if (r.ok) orders.find(o => o.id === s.dataset.st).status = s.value;
    });
    $('#csv').onclick = () => {
      const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
      const rows = [['Date', 'Time', 'Ref', 'Name', 'Phone', 'Address', 'Items', 'Subtotal', 'Status'].map(q).join(',')].concat(orders.map(o =>
        [dayOf(o.createdAt), timeOf(o.createdAt), o.ref, o.name, o.phone, o.address, (o.items || []).map(i => i.name + ' x' + i.qty).join('; '), o.subtotal, o.status].map(q).join(',')));
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' })); a.download = 'alwaan-orders.csv'; a.click();
    };
  }
  token ? load() : login();
})();
