// Node'ning o'zidagi test vositasi: qo'shimcha kutubxona kerak emas
import test from "node:test";
import assert from "node:assert/strict";
import { STORE, PRODUCTS } from "../src/data.js";

test("do'kon sozlamalari to'g'ri", () => {
  assert.ok(STORE.name, "STORE.name bo'sh");
  assert.ok(STORE.phone, "STORE.phone bo'sh");
  assert.match(STORE.telegram, /^[A-Za-z0-9_]{5,32}$/, "Telegram username @ belgisisiz yozilsin");
  assert.ok(Number(STORE.shippingFee) >= 0, "shippingFee manfiy yoki son emas");
  assert.ok(Number(STORE.freeShippingFrom) >= 0, "freeShippingFrom manfiy yoki son emas");
});

test("mahsulotlar ro'yxati bo'sh emas", () => {
  assert.ok(Array.isArray(PRODUCTS) && PRODUCTS.length > 0);
});

test("har bir mahsulotda nom va to'g'ri narx bor", () => {
  for (const p of PRODUCTS) {
    assert.ok(p.name, `Nomsiz mahsulot: ${JSON.stringify(p)}`);
    assert.ok(Number.isFinite(p.price) && p.price > 0, `Narx xato: ${p.name}`);
  }
});

test("mahsulot id'lari takrorlanmaydi", () => {
  const ids = PRODUCTS.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length, "Bir xil yoki yo'q id bor");
});
