# 🛍️ Yorqin Bozor — onlayn do'kon (React + Vite)

Yorqin ranglardagi to'liq ishlaydigan onlayn do'kon: katalog, qidiruv, toifalar, saralash,
sevimlilar, savat, buyurtma rasmiylashtirish va buyurtmani **Telegram** orqali sotuvchiga yuborish.
Savat va sevimlilar brauzerda saqlanadi (sahifa yangilansa ham yo'qolmaydi).

## 1. Ishga tushirish (kompyuteringizda)

[Node.js](https://nodejs.org) (18+) o'rnatilgan bo'lishi kerak.

```bash
npm install
npm run dev        # http://localhost:5173 da ochiladi
```

## 2. Do'koningizga moslashtirish

Hammasi **`src/data.js`** faylida:

- `STORE.telegram` — buyurtmalar keladigan Telegram username (`@`siz). **Albatta o'zingiznikiga almashtiring!**
- `STORE.phone`, `STORE.name`, `STORE.slogan` — telefon, do'kon nomi, shior
- `STORE.freeShippingFrom`, `STORE.shippingFee` — bepul yetkazish chegarasi va yetkazish narxi
- `PRODUCTS` — mahsulotlar ro'yxati (nom, narx, toifa, emoji, rang...)
- Haqiqiy rasm qo'shish: rasmni `public/rasmlar/` papkaga qo'yib, mahsulotga `image: "/rasmlar/nom.jpg"` yozing

## 3. Internetga chiqarish (haqiqiy ishga tushirish)

```bash
npm run build      # dist/ papkasi hosil bo'ladi
```

`dist/` papkasini istalgan statik hostingga joylang — bepul variantlar:

- **Netlify**: [app.netlify.com/drop](https://app.netlify.com/drop) sahifasiga `dist` papkani sudrab tashlang — 30 soniyada tayyor
- **Vercel**: `npx vercel` (yoki GitHub repozitoriyani ulang)
- **Cloudflare Pages / GitHub Pages**: build buyrug'i `npm run build`, papka `dist`

O'z domeningizni (masalan `yorqinbozor.uz`) hosting sozlamalaridan ulashingiz mumkin.

## 4. Docker bilan ishga tushirish

[Docker](https://docs.docker.com/get-docker/) o'rnatilgan bo'lishi kerak. Node.js shart emas.

```bash
# Production (nginx): http://localhost:8080
docker compose up -d --build

# To'xtatish
docker compose down
```

Faqat Docker (compose'siz):

```bash
docker build -t yorqin-bozor .
docker run -d -p 80:80 --restart unless-stopped --name yorqin-bozor yorqin-bozor
```

Ishlab chiqish rejimi (kodni o'zgartirsangiz brauzer o'zi yangilanadi, http://localhost:5173):

```bash
docker compose --profile dev up dev
```

**Serverga (VPS) joylash:** serverda Docker o'rnating, loyiha papkasini yuklang va
`docker compose up -d --build` ni ishga tushiring. Domen va HTTPS uchun oldiga
Caddy yoki Nginx Proxy Manager qo'ying (80 → 8080 portga yo'naltiring).

> `src/data.js` dagi o'zgarishlardan keyin qayta qurish kerak: `docker compose up -d --build`

## Buyurtma qanday ishlaydi?

Mijoz «Telegram orqali yuborish» tugmasini bosganda Telegram ochiladi va tayyor buyurtma matni
(mahsulotlar, summa, ism, telefon, manzil) sizning akkauntingizga yuborishga tayyor holda chiqadi.
Bu usul maxfiy kalitlarni oshkor qilmaydi va qo'shimcha server talab qilmaydi.

## Keyingi qadamlar (xohlasangiz)

- Onlayn to'lov: Click / Payme ulash (server tomoni kerak bo'ladi)
- Buyurtmalarni bazada saqlash: Supabase yoki Firebase
- Admin panel orqali mahsulotlarni boshqarish
