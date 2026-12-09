const PROJECT_REF = 'evscwnuvrktsltxvprsp';
const SUPABASE_URL = 'https://' + PROJECT_REF + '.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_LCed-lXfEFB93_k92a_Zgw_LliUv_Sk';
const WHATSAPP_NUMBER = '51940686509';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
let allProducts = [], allCategories = [], selectedCategory = 'all', selectedBrand = 'all', searchQuery = '';
let cart = JSON.parse(localStorage.getItem('gt_cart') || '[]');
const formatPEN = (val) => val != null ? `S/ ${Number(val).toFixed(2)}` : 'Consultar precio';

async function loadStore() {
  const [cRes, pRes] = await Promise.all([
    db.from('categories').select('*').order('sort_order'),
    db.from('perfumes').select('*, presentations(*)').eq('active', true).order('sort_order').order('name')
  ]);
  allCategories = cRes.data || [];
  allProducts = pRes.data || [];
  renderNav(); renderBrands(); renderGrid();
}

function renderNav() {
  document.getElementById('categoryMenu').innerHTML = `<button class="nav-pill ${selectedCategory==='all'?'active':''}" onclick="setCat('all')">Todos</button>` +
    allCategories.map(c => `<button class="nav-pill ${selectedCategory===c.id?'active':''}" onclick="setCat('${c.id}')">${c.name}</button>`).join('');
}
window.setCat = (id) => { selectedCategory = id; renderNav(); renderGrid(); };

function renderBrands() {
  const brands = [...new Set(allProducts.map(p => p.brand).filter(Boolean))].sort();
  document.getElementById('brandFilter').innerHTML = '<option value="all">Todas las marcas</option>' + brands.map(b => `<option value="${b}">${b}</option>`).join('');
}

function renderGrid() {
  const grid = document.getElementById('productsGrid');
  const filtered = allProducts.filter(p => (selectedCategory === 'all' || p.category_id === selectedCategory) && (selectedBrand === 'all' || p.brand === selectedBrand) && (!searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || (p.brand && p.brand.toLowerCase().includes(searchQuery.toLowerCase()))));
  document.getElementById('resultsCount').textContent = `${filtered.length} perfumes`;
  grid.innerHTML = filtered.map(p => {
    const vars = (p.presentations || []).sort((a,b) => a.ml - b.ml);
    const def = vars[0] || { id: null, ml: 100, price: null, stock: 0, sold_out: true };
    const out = vars.length > 0 && vars.every(v => v.sold_out || v.stock <= 0);
    return `<div class="product-card" id="card-${p.id}" data-vid="${def.id || ''}">${out ? '<span class="sold-out-tag">AGOTADO</span>' : ''}<div class="card-img-wrap">${p.image_url ? `<img src="${p.image_url}" loading="lazy"/>` : '<span style="color:#666;font-size:0.8rem;">📷 Foto pendiente</span>'}</div><div class="card-body"><span class="card-brand">${p.brand || ''}</span><div class="card-title">${p.name}</div><div class="ml-chips">${vars.map((v, i) => `<button class="ml-chip ${i===0?'active':''}" onclick="pickMl(this,'${p.id}','${v.id}')">${v.ml} ml</button>`).join('')}</div><div class="card-price-row"><span class="price-tag" id="pr-${p.id}">${formatPEN(def.price)}</span><span class="stock-label" id="st-${p.id}">${def.sold_out || def.stock<=0 ? 'Agotado' : 'Stock: '+def.stock}</span></div><button class="btn-add-cart" id="bt-${p.id}" ${(def.sold_out||def.stock<=0||!def.price)?'disabled':''} onclick="addCart('${p.id}')">${def.sold_out||def.stock<=0 ? 'Agotado' : (!def.price ? 'Consultar' : 'Agregar')}</button></div></div>`;
  }).join('');
}

window.pickMl = (btn, pid, vid) => {
  const card = document.getElementById('card-' + pid);
  card.querySelectorAll('.ml-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); card.dataset.vid = vid;
  const p = allProducts.find(x => x.id === pid); const v = p.presentations.find(x => x.id === vid);
  document.getElementById('pr-' + pid).textContent = formatPEN(v.price);
  document.getElementById('st-' + pid).textContent = v.sold_out || v.stock <= 0 ? 'Agotado' : 'Stock: ' + v.stock;
  const bt = document.getElementById('bt-' + pid);
  bt.disabled = v.sold_out || v.stock <= 0 || !v.price;
  bt.textContent = v.sold_out || v.stock <= 0 ? 'Agotado' : (!v.price ? 'Consultar' : 'Agregar');
};

window.addCart = (pid) => {
  const vid = document.getElementById('card-' + pid).dataset.vid;
  const p = allProducts.find(x => x.id === pid); const v = p?.presentations.find(x => x.id === vid);
  if (!v || v.stock <= 0 || !v.price) return;
  const ex = cart.find(i => i.vid === vid);
  if (ex) { if (ex.qty < v.stock) ex.qty++; } else cart.push({ vid, name: p.name, ml: v.ml, price: Number(v.price), max: v.stock, qty: 1 });
  localStorage.setItem('gt_cart', JSON.stringify(cart)); renderCart(); document.getElementById('cartDrawer').classList.remove('hidden');
};

function renderCart() {
  document.getElementById('cartCount').textContent = cart.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cartTotal').textContent = formatPEN(cart.reduce((s,i) => s + i.price * i.qty, 0));
  document.getElementById('cartItems').innerHTML = cart.length ? cart.map((i, idx) => `<div class="cart-item"><div><strong>${i.name}</strong><br><small style="color:var(--gold);">${i.ml} ml • ${formatPEN(i.price)}</small></div><div><button onclick="chgQty(${idx},-1)" class="icon-btn">-</button> ${i.qty} <button onclick="chgQty(${idx},1)" class="icon-btn">+</button></div></div>`).join('') : '<p style="color:#9ca3af;text-align:center;margin-top:30px;">Carrito vacío</p>';
}
window.chgQty = (idx, d) => { cart[idx].qty += d; if (cart[idx].qty <= 0) cart.splice(idx, 1); else if (cart[idx].qty > cart[idx].max) cart[idx].qty = cart[idx].max; localStorage.setItem('gt_cart', JSON.stringify(cart)); renderCart(); };

async function loadAdmin() {
  const [cRes, pRes] = await Promise.all([db.from('categories').select('*').order('sort_order'), db.from('perfumes').select('*, presentations(*)').order('name')]);
  allCategories = cRes.data || []; allProducts = pRes.data || []; renderAdminList();
}
function renderAdminList(q = '') {
  document.getElementById('adminProductList').innerHTML = allProducts.filter(p => p.name.toLowerCase().includes(q.toLowerCase())).map(p => `<div class="admin-item-card"><div><strong>${p.name}</strong> ${!p.active ? '<span style="color:red;font-size:0.75rem;">[AGOTADO]</span>' : ''}<br><small style="color:var(--gold);">${p.brand || ''}</small><br><small style="color:#9ca3af;">${(p.presentations||[]).map(v => `${v.ml}ml: S/${v.price||0} (Stock:${v.stock})`).join(' | ')}</small></div><div style="display:flex;gap:5px;"><button class="btn-outline-sm" onclick="editProd('${p.id}')">Editar</button><button class="btn-danger-sm" onclick="delProd('${p.id}')">✕</button></div></div>`).join('');
}
window.editProd = (id = null) => {
  document.getElementById('productForm').reset();
  document.getElementById('prodCategory').innerHTML = '<option value="">Sin categoría</option>' + allCategories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  const vc = document.getElementById('variantsContainer'); vc.innerHTML = '';
  if (id) {
    const p = allProducts.find(x => x.id === id);
    document.getElementById('prodId').value = p.id; document.getElementById('prodName').value = p.name; document.getElementById('prodBrand').value = p.brand || ''; document.getElementById('prodCategory').value = p.category_id || ''; document.getElementById('prodDescription').value = p.description || ''; document.getElementById('prodSoldOut').checked = !p.active; document.getElementById('prodCurrentImage').value = p.image_url || '';
    (p.presentations || []).forEach(v => addVarRow(v.ml, v.price || '', v.stock));
  } else { document.getElementById('prodId').value = ''; document.getElementById('prodCurrentImage').value = ''; addVarRow(100, '', 0); }
  document.getElementById('editProductModal').classList.remove('hidden');
};
function addVarRow(ml = 100, price = '', stock = 0) {
  const div = document.createElement('div'); div.className = 'variant-row';
  div.innerHTML = `<input type="number" class="v-ml" value="${ml}" placeholder="ml" required/><input type="number" step="0.01" class="v-pr" value="${price}" placeholder="Precio S/"/><input type="number" class="v-st" value="${stock}" placeholder="Stock" required/><button type="button" class="btn-danger-sm" onclick="this.parentElement.remove()">✕</button>`;
  document.getElementById('variantsContainer').appendChild(div);
}
window.delProd = async (id) => { if (!confirm('¿Eliminar perfume?')) return; await db.from('perfumes').delete().eq('id', id); loadAdmin(); };
document.getElementById('productForm').addEventListener('submit', async (e) => {
  e.preventDefault(); const btn = document.getElementById('saveProductBtn'); btn.disabled = true; btn.textContent = 'Guardando...';
  try {
    let imgUrl = document.getElementById('prodCurrentImage').value; const file = document.getElementById('prodImageFile').files[0];
    if (file) { const fname = `${Date.now()}.${file.name.split('.').pop()}`; const { error: upErr } = await db.storage.from('perfumes').upload(fname, file); if (upErr) throw upErr; imgUrl = db.storage.from('perfumes').getPublicUrl(fname).data.publicUrl; }
    const isOut = document.getElementById('prodSoldOut').checked;
    const payload = { name: document.getElementById('prodName').value.trim(), brand: document.getElementById('prodBrand').value.trim(), category_id: document.getElementById('prodCategory').value || null, description: document.getElementById('prodDescription').value.trim(), active: !isOut, image_url: imgUrl };
    let pid = document.getElementById('prodId').value;
    if (pid) await db.from('perfumes').update(payload).eq('id', pid); else { const { data } = await db.from('perfumes').insert(payload).select().single(); pid = data.id; }
    await db.from('presentations').delete().eq('perfume_id', pid);
