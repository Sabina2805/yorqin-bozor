// ====== SOZLAMALAR (o'zingiznikiga almashtiring) ======
export const STORE = {
  name: "Yorqin Bozor",
  slogan: "Hayotingizga rang qo'shing!",
  // Buyurtmalar shu Telegram username ga yuboriladi (@ belgisisiz)
  telegram: "yorqin_bozor_admin",
  phone: "+998 90 123 45 67",
  currency: "so'm",
  freeShippingFrom: 300000,
  shippingFee: 25000,
};

// ====== MAHSULOTLAR ======
// emoji o'rniga rasm kerak bo'lsa: image: "/rasmlar/nom.jpg" qo'shing (public/ papkaga joylang)
export const CATEGORIES = [
  { id: "all", name: "Hammasi", emoji: "✨" },
  { id: "elektronika", name: "Elektronika", emoji: "🎧" },
  { id: "kiyim", name: "Kiyim", emoji: "👕" },
  { id: "uy", name: "Uy-ro'zg'or", emoji: "🏠" },
  { id: "sport", name: "Sport", emoji: "⚽" },
  { id: "gozallik", name: "Go'zallik", emoji: "💄" },
];

export const PRODUCTS = [
  { id: 1, name: "Simsiz quloqchin", category: "elektronika", price: 189000, oldPrice: 249000, emoji: "🎧", color: "#7C3AED", rating: 4.8, badge: "Hit" },
  { id: 2, name: "Smart soat", category: "elektronika", price: 349000, oldPrice: 450000, emoji: "⌚", color: "#06B6D4", rating: 4.6, badge: "-22%" },
  { id: 3, name: "Portativ kolonka", category: "elektronika", price: 159000, emoji: "🔊", color: "#F97316", rating: 4.5 },
  { id: 4, name: "Powerbank 20000 mAh", category: "elektronika", price: 129000, oldPrice: 169000, emoji: "🔋", color: "#10B981", rating: 4.7, badge: "Yangi" },
  { id: 5, name: "Oversize futbolka", category: "kiyim", price: 89000, emoji: "👕", color: "#EC4899", rating: 4.4 },
  { id: 6, name: "Sport krossovka", category: "kiyim", price: 299000, oldPrice: 380000, emoji: "👟", color: "#EF4444", rating: 4.9, badge: "Hit" },
  { id: 7, name: "Qishki kurtka", category: "kiyim", price: 459000, emoji: "🧥", color: "#3B82F6", rating: 4.6 },
  { id: 8, name: "Quyosh ko'zoynagi", category: "kiyim", price: 75000, emoji: "🕶️", color: "#F59E0B", rating: 4.3, badge: "Yangi" },
  { id: 9, name: "Elektr choynak", category: "uy", price: 135000, oldPrice: 165000, emoji: "🫖", color: "#14B8A6", rating: 4.5 },
  { id: 10, name: "Keramik krujka to'plami", category: "uy", price: 69000, emoji: "☕", color: "#F472B6", rating: 4.7 },
  { id: 11, name: "LED stol lampasi", category: "uy", price: 99000, emoji: "💡", color: "#FACC15", rating: 4.4, badge: "Yangi" },
  { id: 12, name: "Yumshoq pled", category: "uy", price: 119000, emoji: "🛋️", color: "#A855F7", rating: 4.8 },
  { id: 13, name: "Futbol to'pi", category: "sport", price: 109000, emoji: "⚽", color: "#22C55E", rating: 4.6 },
  { id: 14, name: "Yoga gilami", category: "sport", price: 85000, oldPrice: 110000, emoji: "🧘", color: "#8B5CF6", rating: 4.5, badge: "-23%" },
  { id: 15, name: "Gantel to'plami 2×5 kg", category: "sport", price: 175000, emoji: "🏋️", color: "#EF4444", rating: 4.7 },
  { id: 16, name: "Velosiped dubulg'asi", category: "sport", price: 95000, emoji: "🚴", color: "#0EA5E9", rating: 4.4 },
  { id: 17, name: "Pomada to'plami", category: "gozallik", price: 79000, emoji: "💄", color: "#E11D48", rating: 4.6, badge: "Hit" },
  { id: 18, name: "Atir (50 ml)", category: "gozallik", price: 219000, oldPrice: 280000, emoji: "🌸", color: "#D946EF", rating: 4.9 },
  { id: 19, name: "Yuz uchun krem", category: "gozallik", price: 65000, emoji: "🧴", color: "#FB923C", rating: 4.3 },
  { id: 20, name: "Soch feni", category: "gozallik", price: 189000, emoji: "💇", color: "#6366F1", rating: 4.5, badge: "Yangi" },
];
