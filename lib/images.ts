/**
 * Picsum tabanlı görsel URL üretici.
 * Seed kullandığımız için aynı seed her zaman aynı görseli verir — refresh'te değişmez.
 */
export function pic(seed: string | number, w = 1200, h = 1600) {
  return `https://picsum.photos/seed/${encodeURIComponent(String(seed))}/${w}/${h}`;
}

export function picBlur(seed: string | number, w = 40, h = 40) {
  return `https://picsum.photos/seed/${encodeURIComponent(String(seed))}/${w}/${h}?blur=4`;
}
