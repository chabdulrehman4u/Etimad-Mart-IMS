// Use integer paisa so the difference matches the two displayed PKR amounts.
export function stockValuation(products) {
  let units = 0;
  let inStock = 0;
  let original = 0;
  let wholesale = 0;

  for (const { stock, originalPrice, wholesalePrice } of products) {
    if (!Number.isFinite(stock) || stock < 0) return null;
    if (stock === 0) continue;
    if (![originalPrice, wholesalePrice].every(price => Number.isFinite(price) && price >= 0)) {
      return null;
    }
    inStock++;
    units += stock;
    original += Math.round(originalPrice * 100) * stock;
    wholesale += Math.round(wholesalePrice * 100) * stock;
  }

  return { units, inStock, original, wholesale, profit: wholesale - original };
}
