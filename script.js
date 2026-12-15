// Wanderly Travel — practice website. All data below is sample data.
const packages = [
  { name: "Hunza Valley Escape", type: "mountain", emoji: "🏔️", days: 5, price: 92000, rating: 4.9, blurb: "Sample mountain tour with lake views and village walks." },
  { name: "Skardu Adventure", type: "mountain", emoji: "⛰️", days: 6, price: 115000, rating: 4.8, blurb: "Sample high-altitude trip with desert and lake stops." },
  { name: "Gwadar Coast Break", type: "beach", emoji: "🏖️", days: 3, price: 64000, rating: 4.6, blurb: "Sample beach getaway with boat ride and sunset point." },
  { name: "Karachi City Weekend", type: "city", emoji: "🌆", days: 2, price: 38000, rating: 4.4, blurb: "Sample city break covering food streets and old town." },
  { name: "Lahore Heritage Tour", type: "city", emoji: "🕌", days: 3, price: 45000, rating: 4.7, blurb: "Sample heritage walk through forts, gates and bazaars." },
  { name: "Cholistan Desert Safari", type: "desert", emoji: "🐪", days: 4, price: 58000, rating: 4.5, blurb: "Sample desert camp night with jeep safari." },
  { name: "Swat Green Valley", type: "mountain", emoji: "🌲", days: 4, price: 71000, rating: 4.7, blurb: "Sample river-side stay with waterfall day trip." },
  { name: "Makran Coastal Drive", type: "beach", emoji: "🌊", days: 5, price: 88000, rating: 4.6, blurb: "Sample coastal road trip with hidden bays." }
];

const cardsEl = document.getElementById("cards");
const emptyEl = document.getElementById("empty");
const money = n => "PKR " + n.toLocaleString("en-PK");

function render() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const type = document.getElementById("typeFilter").value;
  const sort = document.getElementById("sort").value;
  let list = packages.filter(p =>
    (type === "all" || p.type === type) &&
    (p.name.toLowerCase().includes(q) || p.blurb.toLowerCase().includes(q)));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "popular") list.sort((a, b) => b.rating - a.rating);
  cardsEl.innerHTML = list.map(p => `
    <article class="card">
      <div class="emoji">${p.emoji}</div>
      <h3>${p.name}</h3><p>${p.blurb}</p>
      <div class="meta"><span>⭐ ${p.rating} · ${p.days} days</span><span class="price">${money(p.price)}</span></div>
    </article>`).join("");
  emptyEl.hidden = list.length > 0;
}
["search", "typeFilter", "sort"].forEach(id =>
  document.getElementById(id).addEventListener("input", render));
render();

document.getElementById("calcForm").addEventListener("submit", e => {
  e.preventDefault();
  const rate = +document.getElementById("calcType").value;
  const days = Math.min(30, Math.max(1, +document.getElementById("days").value || 1));
  const people = Math.min(20, Math.max(1, +document.getElementById("people").value || 1));
  const guide = document.getElementById("guide").checked ? 5000 * days : 0;
  const total = rate * days * people + guide;
  document.getElementById("calcResult").textContent =
    `Estimated total: ${money(total)} for ${people} traveller(s), ${days} day(s)${guide ? ", guide included" : ""}. Sample estimate only.`;
});

document.getElementById("bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const dest = document.getElementById("destination").value.trim();
  const date = document.getElementById("date").value;
  const msg = document.getElementById("bookMsg");
  const fail = t => { msg.textContent = t; msg.classList.add("error"); };
  if (name.length < 3) return fail("Please enter your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.");
  if (!dest) return fail("Please tell us your destination.");
  if (!date || new Date(date) < new Date(new Date().toDateString())) return fail("Please pick a future travel date.");
  msg.classList.remove("error");
  msg.textContent = `Thanks ${name}! Your sample request for ${dest} on ${date} was received (demo — nothing was sent).`;
  e.target.reset();
});

document.querySelectorAll(".faq button").forEach(btn =>
  btn.addEventListener("click", () => btn.parentElement.classList.toggle("open")));
