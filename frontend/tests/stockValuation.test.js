import test from 'node:test';
import assert from 'node:assert/strict';
import { stockValuation } from '../src/utils/stockValuation.js';

test('weights each price by stock across pages, excluding sold-out rows', () => {
  const products = [
    ...Array(12).fill({ stock: 2, originalPrice: 10.01, wholesalePrice: 12 }),
    { stock: 3, originalPrice: 2.25, wholesalePrice: 3.5 },
    { stock: 0, originalPrice: 999, wholesalePrice: 1000 },
  ];
  assert.deepEqual(stockValuation(products), {
    units: 27, inStock: 13, original: 24699, wholesale: 29850, profit: 5151,
  });
});

test('empty filters and negative margins', () => {
  assert.deepEqual(stockValuation([]), { units: 0, inStock: 0, original: 0, wholesale: 0, profit: 0 });
  assert.equal(stockValuation([{ stock: 2, originalPrice: 1, wholesalePrice: 0 }]).profit, -200);
});

test('incomplete records do not silently understate totals', () => {
  assert.equal(stockValuation([{ stock: 1, wholesalePrice: 5 }]), null);
  assert.equal(stockValuation([{ stock: -1, originalPrice: 4, wholesalePrice: 5 }]), null);
});
