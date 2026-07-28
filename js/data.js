/* ==========================================================================
   LUMEN — Product Data
   Single source of truth for the catalog. Every page includes this file
   before its own script, so `PRODUCTS` is available globally.
   ========================================================================== */

const PRODUCTS = [
  { id: 1,  name: "Aria Wireless Headphones",     category: "Headphones",  price: 8999,  oldPrice: 11999, rating: 4.6, seed: "aria-headphones",   badge: "New",     desc: "Adaptive noise cancellation, 40-hour battery, and a warm, spacious soundstage tuned for long listening sessions." },
  { id: 2,  name: "Pulse Sport Earbuds",          category: "Headphones",  price: 3499,  oldPrice: null,  rating: 4.3, seed: "pulse-earbuds",     badge: null,      desc: "Sweat-resistant true wireless earbuds with secure ear-hooks, built for runs, lifts, and everything between." },
  { id: 3,  name: "Cirrus Studio Monitors",       category: "Headphones",  price: 15999, oldPrice: 18999, rating: 4.8, seed: "cirrus-studio",     badge: "Bestseller", desc: "Reference-grade over-ear headphones for mixing and mastering, with a flat response and plush memory-foam pads." },
  { id: 4,  name: "Halo Smartwatch Series 5",     category: "Watches",     price: 12499, oldPrice: 14999, rating: 4.5, seed: "halo-watch-5",      badge: "New",     desc: "AMOLED always-on display, 10-day battery, and full sleep + heart-rate tracking in a sandblasted titanium case." },
  { id: 5,  name: "Ember Chronograph",             category: "Watches",     price: 6999,  oldPrice: null,  rating: 4.2, seed: "ember-chrono",      badge: null,      desc: "A hand-assembled analog chronograph with a sapphire crystal face and genuine leather strap." },
  { id: 6,  name: "Tide Dive Watch 200m",         category: "Watches",     price: 9499,  oldPrice: 10999, rating: 4.7, seed: "tide-dive",         badge: null,      desc: "200m water resistance, unidirectional bezel, and lumed hands built for open water." },
  { id: 7,  name: "Nova X13 Ultrabook",           category: "Laptops",     price: 74999, oldPrice: 82999, rating: 4.7, seed: "nova-x13",          badge: "Bestseller", desc: "13-inch 2.8K OLED display, 32GB RAM, and an all-day battery in a 1.1kg magnesium shell." },
  { id: 8,  name: "Forge 15 Creator Laptop",       category: "Laptops",     price: 98999, oldPrice: null,  rating: 4.6, seed: "forge-15",          badge: null,      desc: "A discrete GPU, 165Hz display, and a color-accurate panel built for editors and 3D artists." },
  { id: 9,  name: "Drift Chromebook 14",          category: "Laptops",     price: 27999, oldPrice: 31999, rating: 4.1, seed: "drift-chromebook",  badge: null,      desc: "Lightweight, fanless, and fast to boot — a dependable everyday machine for browsing and docs." },
  { id: 10, name: "Vertex Pro Smartphone",        category: "Mobiles",     price: 54999, oldPrice: 59999, rating: 4.6, seed: "vertex-pro",        badge: "New",     desc: "A 120Hz LTPO display, triple camera system, and two-day battery life in an aerospace-aluminum frame." },
  { id: 11, name: "Vertex Lite 5G",                category: "Mobiles",     price: 21999, oldPrice: null,  rating: 4.2, seed: "vertex-lite",       badge: null,      desc: "5G-ready with a 6.5-inch display and a 5000mAh battery that easily lasts a full day." },
  { id: 12, name: "Zenith Fold",                   category: "Mobiles",     price: 129999,oldPrice: 139999,rating: 4.4, seed: "zenith-fold",       badge: "Bestseller", desc: "A book-style foldable with a crease-resistant hinge and a full-size cover display." },
  { id: 13, name: "Stride Running Shoes",         category: "Shoes",       price: 4999,  oldPrice: 6499,  rating: 4.5, seed: "stride-running",    badge: null,      desc: "Responsive foam midsole and a breathable knit upper, tuned for long-distance comfort." },
  { id: 14, name: "Ascent Trail Boots",            category: "Shoes",       price: 7499,  oldPrice: null,  rating: 4.6, seed: "ascent-trail",      badge: "New",     desc: "Waterproof leather and an aggressive lug sole built to grip loose rock and wet trail." },
  { id: 15, name: "Cloudwalk Slip-Ons",           category: "Shoes",       price: 3299,  oldPrice: 3999,  rating: 4.0, seed: "cloudwalk-slip",    badge: null,      desc: "A featherlight everyday shoe with a sock-like fit and a machine-washable upper." },
  { id: 16, name: "Drift Denim Jacket",            category: "Fashion",     price: 3999,  oldPrice: 4999,  rating: 4.3, seed: "drift-denim",       badge: null,      desc: "Stonewashed heavyweight denim with a relaxed fit and brushed-flannel lining." },
  { id: 17, name: "Monsoon Rain Shell",           category: "Fashion",     price: 5499,  oldPrice: null,  rating: 4.4, seed: "monsoon-shell",     badge: "New",     desc: "A fully seam-sealed waterproof shell that packs down to the size of a water bottle." },
  { id: 18, name: "Oakline Wool Sweater",         category: "Fashion",     price: 2799,  oldPrice: 3499,  rating: 4.1, seed: "oakline-sweater",   badge: null,      desc: "Merino wool knit with a ribbed hem, soft against skin and warm without the bulk." },
  { id: 19, name: "Anchor Leather Backpack",      category: "Accessories", price: 4499,  oldPrice: 5299,  rating: 4.7, seed: "anchor-backpack",   badge: "Bestseller", desc: "Full-grain leather with a padded 15-inch laptop sleeve and brass hardware that ages beautifully." },
  { id: 20, name: "Kilo Steel Water Bottle",      category: "Accessories", price: 999,   oldPrice: null,  rating: 4.5, seed: "kilo-bottle",       badge: null,      desc: "Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 12." },
  { id: 21, name: "Solstice Polarized Sunglasses",category: "Accessories", price: 2199,  oldPrice: 2799,  rating: 4.3, seed: "solstice-sun",      badge: null,      desc: "Scratch-resistant polarized lenses in a lightweight titanium-alloy frame." },
  { id: 22, name: "Beacon 4K Projector",          category: "Electronics", price: 34999, oldPrice: 39999, rating: 4.4, seed: "beacon-projector",  badge: "New",     desc: "Native 4K resolution, auto keystone correction, and built-in streaming apps." },
  { id: 23, name: "Circuit Mesh Router AX6000",   category: "Electronics", price: 11999, oldPrice: 13999, rating: 4.6, seed: "circuit-router",    badge: null,      desc: "Whole-home WiFi 6 mesh coverage with seamless roaming and gigabit ports." },
  { id: 24, name: "Fathom Portable SSD 2TB",      category: "Electronics", price: 15499, oldPrice: null,  rating: 4.8, seed: "fathom-ssd",        badge: "Bestseller", desc: "2000MB/s transfer speeds in a shock-resistant aluminum body that fits in your palm." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

/** Build a deterministic placeholder image URL for a product. */
function productImage(product, size = 500) {
  return `https://picsum.photos/seed/${product.seed}/${size}/${size}`;
}

/** Look up a single product by id (ids arrive as strings from the URL). */
function getProductById(id) {
  return PRODUCTS.find(p => String(p.id) === String(id));
}

/** Format a number as Indian Rupees, e.g. 8999 -> "₹8,999". */
function formatPrice(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}
