const MENU = {
  Starters: [['🫓','Fire flatbread','Garlic butter, herbs',6],['🌽','Charred corn','Lime, cheese, chili',5],['🥟','Smoked empanadas','Three pieces, house sauce',7]],
  Grill: [['🥩','Skirt steak','250 g, chimichurri',19],['🍗','Half chicken','Wood roasted, lemon',14],['🍔','Brasa burger','Smoked cheddar, onions',12],['🐟','Grilled trout','Green salad',17]],
  Drinks: [['🍋','Mint lemonade','House made',4],['🍺','Craft lager','330 ml',5],['☕','Filter coffee','Local beans',3]],
  Sweet: [['🍮','Burnt flan','Caramel, cream',5],['🍫','Chocolate torte','Sea salt',6]],
};
const cart = new Map([['Skirt steak', { price: 19, qty: 1 }], ['Mint lemonade', { price: 4, qty: 2 }]]);
const $ = id => document.getElementById(id);
function renderMenu(cat) {
  $('menu').innerHTML = MENU[cat].map(([i, n, d, p]) => `<article class="dish"><span class="ico">${i}</span><div><h3>${n}</h3><p>${d}</p><b>$${p}</b></div><button data-n="${n}" data-p="${p}" aria-label="Add ${n}">+</button></article>`).join('');
  [...$('tabs').children].forEach(b => b.classList.toggle('on', b.textContent === cat));
}
function renderCart() {
  let total = 0; const lines = [];
  $('cart').innerHTML = [...cart].map(([n, { price, qty }]) => { total += price * qty; lines.push(`${qty} x ${n}`); return `<li><span>${qty} × ${n}</span><span>$${price * qty} <button data-r="${n}" aria-label="Remove ${n}">✕</button></span></li>`; }).join('') || '<li>Nothing yet.</li>';
  $('total').textContent = `$${total}`;
  $('send').href = `https://wa.me/15550100?text=${encodeURIComponent(`Table ${$('table').value}\n${lines.join('\n')}\nTotal: $${total}`)}`;
}
Object.keys(MENU).forEach(c => { const b = document.createElement('button'); b.textContent = c; b.onclick = () => renderMenu(c); $('tabs').append(b); });
document.addEventListener('click', e => {
  const { n, p, r } = e.target.dataset;
  if (n) { const item = cart.get(n) || { price: +p, qty: 0 }; item.qty++; cart.set(n, item); renderCart(); }
  if (r) { cart.delete(r); renderCart(); }
});
$('table').oninput = renderCart;
renderMenu('Grill'); renderCart();

// "Fly to order" feedback.
document.addEventListener('click', e => {
  if (!e.target.dataset.n) return;
  const a = e.target.getBoundingClientRect(), b = $('total').getBoundingClientRect();
  const dot = Object.assign(document.createElement('i'), { className: 'fly' });
  dot.style.left = `${a.x + 10}px`; dot.style.top = `${a.y + 10}px`; document.body.append(dot);
  const dx = b.x - a.x, dy = b.y - a.y;
  dot.animate([{ transform: 'none' }, { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 140}px) scale(1.4)` }, { transform: `translate(${dx}px, ${dy}px) scale(.3)` }], { duration: 750, easing: 'ease-in-out' }).onfinish = () => { dot.remove(); $('total').animate([{ transform: 'scale(1.5)' }, { transform: 'none' }], 300); };
});
// Rising embers behind the header.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const c = $('embers'), g = c.getContext('2d');
  const dots = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 2, v: 0.0008 + Math.random() * 0.0022 }));
  (function draw(t = 0) {
    c.width = c.clientWidth; c.height = c.clientHeight;
    for (const d of dots) { d.y -= d.v; if (d.y < 0) d.y = 1; g.fillStyle = `rgba(255,${140 + d.s * 40},70,${d.y * 0.8})`; g.beginPath(); g.arc(d.x * c.width + Math.sin(t / 900 + d.s * 9) * 10, d.y * c.height, d.s, 0, 7); g.fill(); }
    requestAnimationFrame(draw);
  })();
}
