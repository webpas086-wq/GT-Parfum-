const PHONE = "51940686509";
const WA = "https://wa.me/" + PHONE;
const WAPATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

// c: ar = árabe, di = diseñador · s: set · shape: 0 recto, 1 cuadrado redondeado, 2 frasco, 3 esbelto
const P = [
  {n:"Hawas Malibú", b:"Rasasi", c:"ar", col:"#f2a65a", cap:"#3aa7b8", sh:1},
  {n:"Hawas Ice", b:"Rasasi", c:"ar", col:"#79c4e8", cap:"#e8eef2", sh:0},
  {n:"Hawas Kobra", b:"Rasasi", c:"ar", col:"#8a1c24", cap:"#151515", sh:3},
  {n:"Yum Yum", c:"ar", col:"#f3a7c0", cap:"#c9a24a", sh:2},
  {n:"Tag Uomo Rosso", c:"ar", col:"#b3262e", cap:"#1a1a1a", sh:0},
  {n:"Amber Oud Edition", b:"Al Haramain", size:"120 ml", c:"ar", col:"#c88a2e", cap:"#c9a24a", sh:3},
  {n:"Amber Aqua Dubai", b:"Al Haramain", size:"100 ml", c:"ar", col:"#3b8f8b", cap:"#c9a24a", sh:1},
  {n:"Khamrah Qahwa", b:"Lattafa", c:"ar", col:"#6b3a1e", cap:"#c9a24a", sh:0},
  {n:"Set Khamrah", b:"Lattafa", size:"Set 2 piezas", c:"ar", col:"#8a5224", cap:"#c9a24a", sh:0, set:2},
  {n:"Khamrah Hawa", b:"Lattafa", c:"ar", col:"#c7773d", cap:"#c9a24a", sh:2},
  {n:"Khamrah Dukhan", b:"Lattafa", c:"ar", col:"#3a2c28", cap:"#c9a24a", sh:0},
  {n:"9AM Dive", b:"Afnan", c:"ar", col:"#2a4a8a", cap:"#c9ced6", sh:1},
  {n:"Amber Oud Edition", b:"Al Haramain", size:"60 ml", c:"ar", col:"#c88a2e", cap:"#c9a24a", sh:3},
  {n:"Amber Oud Edition", b:"Al Haramain", size:"200 ml", c:"ar", col:"#c88a2e", cap:"#c9a24a", sh:3},
  {n:"Odyssey Mandarín Sky", b:"Armaf", size:"100 ml", c:"ar", col:"#f0b347", cap:"#202a44", sh:0},
  {n:"Odyssey Mandarín Sky", b:"Armaf", size:"200 ml", c:"ar", col:"#f0b347", cap:"#202a44", sh:0},
  {n:"Odyssey Go Mango", b:"Armaf", c:"ar", col:"#f08a3c", cap:"#202a44", sh:1},
  {n:"Odyssey Limoni", b:"Armaf", c:"ar", col:"#e5d94c", cap:"#202a44", sh:1},
  {n:"Dark Blue", b:"Hugo Boss", c:"di", col:"#16264a", cap:"#222222", sh:0},
  {n:"Club de Nuit Urban Man Elixir", b:"Armaf", c:"ar", col:"#1d2a3f", cap:"#bfa25a", sh:3},
  {n:"Opulent Dubai", c:"ar", col:"#a17a3d", cap:"#c9a24a", sh:2},
  {n:"Sublime", c:"ar", col:"#b9b2d8", cap:"#d9d9de", sh:1},
  {n:"The Kingdom", c:"ar", col:"#5a2d6f", cap:"#c9a24a", sh:0},
  {n:"Malachite", c:"ar", col:"#1f7a55", cap:"#c9a24a", sh:2},
  {n:"Set Yara Colección", b:"Lattafa", size:"4 piezas · 25 ml", c:"ar", col:"#e9a5c3", cap:"#e8e0d0", sh:1, set:4},
  {n:"Yara Tous", b:"Lattafa", c:"ar", col:"#d9a0a8", cap:"#e8e0d0", sh:2},
  {n:"Yara Candy", b:"Lattafa", c:"ar", col:"#ef8fb5", cap:"#e8e0d0", sh:2},
  {n:"Yara Pink", b:"Lattafa", c:"ar", col:"#f4b6cf", cap:"#e8e0d0", sh:2},
  {n:"Mayar", b:"Lattafa", c:"ar", col:"#e3b86f", cap:"#c9a24a", sh:1},
  {n:"Elixir", b:"Jean Paul Gaultier", size:"125 ml", c:"di", col:"#7a2a1f", cap:"#c9a24a", sh:0},
  {n:"Le Male Le Parfum", b:"Jean Paul Gaultier", size:"125 ml", c:"di", col:"#1f3b73", cap:"#c9ced6", sh:3},
  {n:"Nitro Red", c:"ar", col:"#c1272d", cap:"#1a1a1a", sh:0},
  {n:"Eros Flame", b:"Versace", size:"200 ml", c:"di", col:"#b5362a", cap:"#c9a24a", sh:1},
  {n:"Rave Women", c:"ar", col:"#c486c9", cap:"#e8e0d0", sh:2},
  {n:"Freeze", c:"ar", col:"#9fd5e6", cap:"#e8eef2", sh:0}
];

// Cuerpo del frasco por forma: path, límites verticales del líquido, caja de etiqueta, cuello y tapa
const SH = [
  {d:"M22 44h56a6 6 0 0 1 6 6v74a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V50a6 6 0 0 1 6-6z", y0:44, y1:130, lab:[28,76,44,30], neck:[42,34,16,10], cap:[36,10,28,26,3]},
  {d:"M24 56h52a10 10 0 0 1 10 10v54a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10V66a10 10 0 0 1 10-10z", y0:56, y1:130, lab:[28,80,44,28], neck:[40,44,20,12], cap:[34,14,32,32,6]},
  {d:"M32 130c-12-1-17-9-17-20V80c0-14 8-24 21-27v-9h28v9c13 3 21 13 21 27v30c0 11-5 19-17 20z", y0:44, y1:130, lab:[30,84,40,26], neck:[38,36,24,8], cap:[38,8,24,30,12]},
  {d:"M30 38h40a4 4 0 0 1 4 4v84a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4V42a4 4 0 0 1 4-4z", y0:38, y1:130, lab:[32,70,36,40], neck:[43,28,14,10], cap:[39,8,22,22,2]}
];

function mix(hex, t, to){ // t 0..1 hacia 'to' (255 blanco o 0 negro)
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.round(v + (to - v) * t);
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
let uid = 0;
function bottle(p, tx, ty, sc, withLabel){
  const s = SH[p.sh], id = "b" + (uid++);
  const [lx, ly, lw, lh] = s.lab, [nx, ny, nw, nh] = s.neck, [cx, cy, cw, ch, cr] = s.cap;
  const word = p.n.split(" ")[0].toUpperCase().slice(0, 9);
  const lq = s.y0 + (s.y1 - s.y0) * 0.16;
  return `<g transform="translate(${tx} ${ty}) scale(${sc})">
    <defs>
      <clipPath id="${id}c"><path d="${s.d}"/></clipPath>
      <linearGradient id="${id}l" x1="0" x2="1"><stop offset="0" stop-color="${mix(p.col,.45,255)}"/><stop offset=".5" stop-color="${p.col}"/><stop offset="1" stop-color="${mix(p.col,.35,0)}"/></linearGradient>
      <linearGradient id="${id}k" x1="0" x2="1"><stop offset="0" stop-color="${mix(p.cap,.35,255)}"/><stop offset=".5" stop-color="${p.cap}"/><stop offset="1" stop-color="${mix(p.cap,.4,0)}"/></linearGradient>
    </defs>
    <ellipse cx="50" cy="133" rx="38" ry="4" fill="#000" opacity=".12"/>
    <rect x="${nx}" y="${ny}" width="${nw}" height="${nh + 2}" fill="#b9b4a8"/>
    <path d="${s.d}" fill="#fff" fill-opacity=".7"/>
    <g clip-path="url(#${id}c)">
      <rect x="0" y="${lq}" width="100" height="${s.y1 - lq + 2}" fill="url(#${id}l)"/>
      <rect x="0" y="${lq}" width="100" height="2" fill="#fff" opacity=".45"/>
      ${withLabel ? `<rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" fill="#faf8f2" opacity=".92"/>
      <text x="${lx + lw/2}" y="${ly + lh/2 + 2.2}" text-anchor="middle" font-family="Inter,Helvetica Neue,Arial,sans-serif" font-weight="800" font-size="${word.length > 7 ? 5.6 : 7}" fill="#111" letter-spacing=".4">${word}</text>` : ""}
      <rect x="22" y="40" width="7" height="96" fill="#fff" opacity=".38"/>
    </g>
    <path d="${s.d}" fill="none" stroke="#9c978b" stroke-width="1.2"/>
    <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="${cr}" fill="url(#${id}k)" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>
  </g>`;
}
function art(p){
  if (p.set === 2) return `<svg viewBox="0 0 160 140" role="img" aria-label="Set de dos perfumes">${bottle(p,-6,6,.9,true)}${bottle(p,64,6,.9,true)}</svg>`;
  if (p.set === 4) return `<svg viewBox="0 0 160 140" role="img" aria-label="Set de cuatro perfumes">${[0,1,2,3].map(i => bottle({...p, col:["#e9a5c3","#f4b6cf","#d9a0a8","#ef8fb5"][i]}, i*38-2, 30, .52, false)).join("")}</svg>`;
  return `<svg viewBox="0 0 100 140" role="img" aria-label="${p.n}">${bottle(p,0,0,1,true)}</svg>`;
}

const FILTERS = [["todos","Todos"],["ar","Árabes"],["di","Diseñador"],["set","Sets"]];
let cur = "todos", term = "";
const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const match = (p,f) => f === "todos" || (f === "set" ? !!p.set : p.c === f);

const OPTS = [["3","3 ml"],["5","5 ml"],["10","10 ml"],["f","Frasco"]];
const sel = {};
const getSel = i => sel[i] || (P[i].set ? "s" : "3");
function choice(p, k){
  if (k === "s") return "set completo";
  if (k === "f") return "frasco" + (p.size ? " " + p.size : "");
  return "decant de " + k + " ml";
}
function orderUrl(i){
  const p = P[i];
  return `${WA}?text=${encodeURIComponent(`Hola GT Parfum, quiero pedir: ${p.b ? p.b + " " : ""}${p.n} (${choice(p, getSel(i))})`)}`;
}
function renderChips(){
  const box = document.getElementById("chips");
  box.innerHTML = FILTERS.map(([k,l]) =>
    `<button type="button" data-f="${k}" aria-pressed="${k === cur}">${l}<span>${P.filter(p => match(p,k)).length}</span></button>`).join("");
}
function renderGrid(){
  const list = P.filter(p => match(p,cur) && (!term || norm([p.b||"",p.n,p.size||""].join(" ")).includes(term)));
  document.getElementById("count").textContent = list.length + (list.length === 1 ? " perfume" : " perfumes");
  document.getElementById("grid").innerHTML = list.length ? list.map(p => { const i = P.indexOf(p); const opts = p.set ? [["s","Set completo"]] : OPTS; return `
    <article class="card">
      <div class="vis">${art(p)}<span class="tag${p.set ? " set" : ""}">${p.set ? "Set" : p.c === "di" ? "Diseñador" : "Árabe"}</span></div>
      <div class="info">
        <small>${p.b || (p.c === "di" ? "Diseñador" : "Fragancia árabe")}</small>
        <h3>${p.n}</h3>
        <p class="size">${p.size || "Elige tu presentación"}</p>
        <div class="opts${p.set ? " one" : ""}" role="group" aria-label="Presentación de ${p.n}">
          ${opts.map(([k,l]) => `<button type="button" class="opt" data-i="${i}" data-k="${k}" aria-pressed="${k === getSel(i)}">${l}${k === "f" && p.size ? `<small>${p.size}</small>` : ""}</button>`).join("")}
        </div>
        <a class="order" href="${orderUrl(i)}" target="_blank" rel="noopener" aria-label="Pedir ${p.n} por WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${WAPATH}"/></svg>Pedir
        </a>
      </div>
    </article>`; }).join("") : `<p class="empty">No encontramos ese perfume. Escríbenos por WhatsApp y lo buscamos por ti.</p>`;
}
document.getElementById("grid").addEventListener("click", e => {
  const b = e.target.closest("button.opt"); if (!b) return;
  const i = +b.dataset.i; sel[i] = b.dataset.k;
  const card = b.closest(".card");
  card.querySelectorAll(".opt").forEach(o => o.setAttribute("aria-pressed", String(o === b)));
  card.querySelector(".order").href = orderUrl(i);
});
const drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim"),
      menuBtn = document.getElementById("menuBtn"), menuClose = document.getElementById("menuClose");
function setMenu(open, focus = true){
  drawer.classList.toggle("open", open); scrim.classList.toggle("open", open);
  drawer.inert = !open; menuBtn.setAttribute("aria-expanded", String(open));
  if (focus) (open ? menuClose : menuBtn).focus();
}
menuBtn.addEventListener("click", () => setMenu(true));
menuClose.addEventListener("click", () => setMenu(false));
scrim.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) setMenu(false); });
drawer.addEventListener("click", e => {
  const a = e.target.closest("a"), g = e.target.closest("button[data-go]");
  if (g) { cur = g.dataset.go; renderChips(); renderGrid(); setMenu(false, false); document.getElementById("catalogo").scrollIntoView(); }
  else if (a) setMenu(false, false);
});
document.getElementById("chips").addEventListener("click", e => {
  const b = e.target.closest("button[data-f]"); if (!b) return;
  cur = b.dataset.f; renderChips(); renderGrid();
});
document.getElementById("q").addEventListener("input", e => { term = norm(e.target.value.trim()); renderGrid(); });
document.getElementById("copy").addEventListener("click", async e => {
  const btn = e.currentTarget, out = document.getElementById("phone");
  try { await navigator.clipboard.writeText("+51940686509"); btn.textContent = "Copiado"; }
  catch (_) { const r = document.createRange(); r.selectNodeContents(out); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = "Selecciona y copia"; }
  setTimeout(() => btn.textContent = "Copiar número", 2200);
});
renderChips(); renderGrid();
