import { useEffect, useMemo, useState } from "react";
import { STORE, CATEGORIES, PRODUCTS } from "./data.js";

const fmt = (n) => n.toLocaleString("ru-RU").replace(/,/g, " ") + " " + STORE.currency;

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  }, [key, value]);
  return [value, setValue];
}

function ProductCard({ p, qty, onAdd, onInc, onDec, fav, onFav }) {
  return (
    <article className="card">
      <div className="card-img" style={{ "--c": p.color }}>
        {p.image ? <img src={p.image} alt={p.name} /> : <span className="emoji">{p.emoji}</span>}
        {p.badge && <span className="badge">{p.badge}</span>}
        <button
          className={"fav" + (fav ? " on" : "")}
          onClick={onFav}
          aria-label="Sevimlilarga qo'shish"
        >
          {fav ? "❤️" : "🤍"}
        </button>
      </div>
      <div className="card-body">
        <h3>{p.name}</h3>
        <div className="rating">⭐ {p.rating}</div>
        <div className="price-row">
          <span className="price">{fmt(p.price)}</span>
          {p.oldPrice && <span className="old">{fmt(p.oldPrice)}</span>}
        </div>
        {qty === 0 ? (
          <button className="btn add" onClick={onAdd}>
            🛒 Savatga
          </button>
        ) : (
          <div className="stepper">
            <button onClick={onDec}>−</button>
            <span>{qty}</span>
            <button onClick={onInc}>+</button>
          </div>
        )}
      </div>
    </article>
  );
}

export default function App() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");
  const [onlyFav, setOnlyFav] = useState(false);
  const [cart, setCart] = useLocalStorage("yb-cart", {}); // { id: qty }
  const [favs, setFavs] = useLocalStorage("yb-favs", []);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useLocalStorage("yb-form", { name: "", phone: "", address: "", note: "" });
  const [orderNo, setOrderNo] = useState(null);

  const visible = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
        (!onlyFav || favs.includes(p.id))
    );
    if (sort === "cheap") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "expensive") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, query, sort, onlyFav, favs]);

  const items = PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const shipping = subtotal === 0 || subtotal >= STORE.freeShippingFrom ? 0 : STORE.shippingFee;
  const total = subtotal + shipping;
  const leftForFree = Math.max(0, STORE.freeShippingFrom - subtotal);

  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const dec = (id) =>
    setCart((c) => {
      const n = { ...c };
      if (n[id] > 1) n[id] -= 1;
      else delete n[id];
      return n;
    });
  const remove = (id) =>
    setCart((c) => {
      const n = { ...c };
      delete n[id];
      return n;
    });
  const toggleFav = (id) =>
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const phoneOk = /^\+?\d[\d\s()-]{8,}$/.test(form.phone.trim());
  const formOk = form.name.trim().length > 1 && phoneOk && form.address.trim().length > 4;

  function submitOrder(e) {
    e.preventDefault();
    if (!formOk || items.length === 0) return;
    const no = "YB-" + Date.now().toString().slice(-6);
    const lines = items.map((i, n) => `${n + 1}. ${i.name} × ${i.qty} = ${fmt(i.qty * i.price)}`);
    const text = [
      `🛍️ Yangi buyurtma ${no}`,
      "",
      ...lines,
      "",
      `Mahsulotlar: ${fmt(subtotal)}`,
      `Yetkazib berish: ${shipping === 0 ? "Bepul" : fmt(shipping)}`,
      `JAMI: ${fmt(total)}`,
      "",
      `👤 ${form.name}`,
      `📞 ${form.phone}`,
      `📍 ${form.address}`,
      form.note ? `💬 ${form.note}` : "",
    ]
      .filter((l) => l !== "")
      .join("\n");

    // Buyurtmalar tarixini brauzerda saqlab qo'yamiz
    try {
      const old = JSON.parse(localStorage.getItem("yb-orders") || "[]");
      old.push({ no, date: new Date().toISOString(), total, items: items.map((i) => ({ id: i.id, qty: i.qty })) });
      localStorage.setItem("yb-orders", JSON.stringify(old));
    } catch {
      /* ignore */
    }

    window.open(`https://t.me/${STORE.telegram}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setOrderNo(no);
    setCart({});
    setCheckout(false);
    setCartOpen(false);
  }

  return (
    <>
      <div className="topbar">
        🚚 {fmt(STORE.freeShippingFrom)} dan yuqori xaridga yetkazib berish <b>bepul!</b> · 📞 {STORE.phone}
      </div>

      <header className="header">
        <div className="wrap header-in">
          <a className="logo" href="#top">
            <span className="logo-ic">🛍️</span>
            <span>
              <b>{STORE.name}</b>
              <small>{STORE.slogan}</small>
            </span>
          </a>
          <div className="search">
            <span>🔍</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mahsulot qidirish..."
              aria-label="Qidirish"
            />
          </div>
          <button className={"icon-btn" + (onlyFav ? " active" : "")} onClick={() => setOnlyFav((v) => !v)} title="Sevimlilar">
            ❤️ <span className="hide-sm">{favs.length}</span>
          </button>
          <button className="icon-btn cart-btn" onClick={() => setCartOpen(true)}>
            🛒 <span className="hide-sm">Savat</span>
            {count > 0 && <i className="count">{count}</i>}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="wrap hero-in">
          <div>
            <span className="pill">🔥 Kuz-qish chegirmalari</span>
            <h1>
              Rang-barang <em>xaridlar</em> —<br />
              qulay narxlarda!
            </h1>
            <p>Sifatli mahsulotlar, tez yetkazib berish va oson buyurtma. Savatga soling — qolganini biz hal qilamiz.</p>
            <a href="#catalog" className="btn hero-btn">
              Xarid qilishni boshlash →
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span style={{ "--d": "0s" }}>🎧</span>
            <span style={{ "--d": ".6s" }}>👟</span>
            <span style={{ "--d": "1.2s" }}>💄</span>
            <span style={{ "--d": "1.8s" }}>⌚</span>
          </div>
        </div>
      </section>

      <section className="perks wrap">
        <div>🚚<b>Tez yetkazish</b><small>1–3 kun ichida</small></div>
        <div>🔒<b>Xavfsiz</b><small>Qabul qilganda to'lov</small></div>
        <div>↩️<b>Qaytarish</b><small>7 kun ichida</small></div>
        <div>💬<b>Yordam</b><small>Telegram orqali 24/7</small></div>
      </section>

      <main className="wrap" id="catalog">
        <div className="cats">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={"chip" + (category === c.id ? " on" : "")}
              onClick={() => setCategory(c.id)}
            >
              <span>{c.emoji}</span> {c.name}
            </button>
          ))}
        </div>

        <div className="toolbar">
          <h2>
            {onlyFav ? "Sevimlilar" : category === "all" ? "Barcha mahsulotlar" : CATEGORIES.find((c) => c.id === category).name}
            <small> · {visible.length} ta</small>
          </h2>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Saralash">
            <option value="popular">Ommabop</option>
            <option value="cheap">Avval arzon</option>
            <option value="expensive">Avval qimmat</option>
            <option value="rating">Reyting bo'yicha</option>
          </select>
        </div>

        {visible.length === 0 ? (
          <div className="empty">
            <div>😕</div>
            <p>Hech narsa topilmadi. Boshqa so'z yoki toifani sinab ko'ring.</p>
          </div>
        ) : (
          <div className="grid">
            {visible.map((p) => (
              <ProductCard
                key={p.id}
                p={p}
                qty={cart[p.id] || 0}
                onAdd={() => add(p.id)}
                onInc={() => add(p.id)}
                onDec={() => dec(p.id)}
                fav={favs.includes(p.id)}
                onFav={() => toggleFav(p.id)}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="wrap footer-in">
          <div>
            <b>{STORE.name}</b>
            <p>{STORE.slogan}</p>
          </div>
          <div>
            <b>Aloqa</b>
            <p>📞 {STORE.phone}</p>
            <p>✈️ <a href={`https://t.me/${STORE.telegram}`} target="_blank" rel="noopener noreferrer">@{STORE.telegram}</a></p>
          </div>
          <div>
            <b>To'lov</b>
            <p>Naqd yoki karta orqali, buyurtma yetkazilganda.</p>
          </div>
        </div>
        <div className="copy">© {new Date().getFullYear()} {STORE.name}. Barcha huquqlar himoyalangan.</div>
      </footer>

      {/* Savat paneli */}
      <div className={"overlay" + (cartOpen ? " show" : "")} onClick={() => setCartOpen(false)} />
      <aside className={"drawer" + (cartOpen ? " open" : "")} aria-hidden={!cartOpen}>
        <div className="drawer-head">
          <h2>🛒 Savat ({count})</h2>
          <button className="x" onClick={() => setCartOpen(false)} aria-label="Yopish">✕</button>
        </div>

        {items.length === 0 ? (
          <div className="empty small">
            <div>🛒</div>
            <p>Savat hozircha bo'sh</p>
            <button className="btn" onClick={() => setCartOpen(false)}>Xarid qilish</button>
          </div>
        ) : (
          <>
            <div className="ship-bar">
              {leftForFree > 0 ? (
                <span>Bepul yetkazishgacha yana <b>{fmt(leftForFree)}</b></span>
              ) : (
                <span>🎉 Yetkazib berish <b>bepul!</b></span>
              )}
              <div className="track">
                <i style={{ width: Math.min(100, (subtotal / STORE.freeShippingFrom) * 100) + "%" }} />
              </div>
            </div>

            <div className="drawer-list">
              {items.map((i) => (
                <div className="line" key={i.id}>
                  <div className="thumb" style={{ "--c": i.color }}>{i.emoji}</div>
                  <div className="line-info">
                    <b>{i.name}</b>
                    <span>{fmt(i.price)}</span>
                    <div className="stepper sm">
                      <button onClick={() => dec(i.id)}>−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => add(i.id)}>+</button>
                    </div>
                  </div>
                  <div className="line-end">
                    <b>{fmt(i.qty * i.price)}</b>
                    <button className="trash" onClick={() => remove(i.id)} aria-label="O'chirish">🗑️</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-foot">
              <div className="sum"><span>Mahsulotlar</span><span>{fmt(subtotal)}</span></div>
              <div className="sum"><span>Yetkazib berish</span><span>{shipping === 0 ? "Bepul" : fmt(shipping)}</span></div>
              <div className="sum total"><span>Jami</span><span>{fmt(total)}</span></div>
              <button className="btn big" onClick={() => setCheckout(true)}>Buyurtma berish →</button>
            </div>
          </>
        )}
      </aside>

      {/* Buyurtma oynasi */}
      {checkout && (
        <div className="modal-wrap" onClick={() => setCheckout(false)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submitOrder}>
            <div className="drawer-head">
              <h2>📦 Buyurtmani rasmiylashtirish</h2>
              <button type="button" className="x" onClick={() => setCheckout(false)} aria-label="Yopish">✕</button>
            </div>
            <label>
              Ismingiz
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Masalan: Aziz" required />
            </label>
            <label>
              Telefon raqam
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+998 90 123 45 67"
                inputMode="tel"
                required
              />
              {form.phone && !phoneOk && <em className="err">Telefon raqamni to'g'ri kiriting</em>}
            </label>
            <label>
              Manzil
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Shahar, tuman, ko'cha, uy" required />
            </label>
            <label>
              Izoh (ixtiyoriy)
              <textarea rows="2" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Qo'shimcha istaklar..." />
            </label>
            <div className="sum total"><span>To'lash kerak</span><span>{fmt(total)}</span></div>
            <button className="btn big" disabled={!formOk}>✈️ Telegram orqali yuborish</button>
            <p className="hint">Tugmani bosganingizda Telegram ochiladi va tayyor buyurtma matni sotuvchiga yuboriladi. To'lov mahsulot yetkazilganda.</p>
          </form>
        </div>
      )}

      {/* Muvaffaqiyat */}
      {orderNo && (
        <div className="modal-wrap" onClick={() => setOrderNo(null)}>
          <div className="modal done" onClick={(e) => e.stopPropagation()}>
            <div className="big-emoji">🎉</div>
            <h2>Rahmat!</h2>
            <p>Buyurtma raqami: <b>{orderNo}</b></p>
            <p>Telegram oynasida «Yuborish» tugmasini bosing — sotuvchi siz bilan tez orada bog'lanadi.</p>
            <button className="btn big" onClick={() => setOrderNo(null)}>Davom etish</button>
          </div>
        </div>
      )}
    </>
  );
}
