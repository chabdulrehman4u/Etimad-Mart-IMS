import { useMemo } from 'react';
import { stockValuation } from '../utils/stockValuation';

const currency = new Intl.NumberFormat('en-PK', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const money = paisa => 'Rs. ' + currency.format(paisa / 100);

export default function StockValuation({ products, filtered, status }) {
  const totals = useMemo(() => stockValuation(products), [products]);
  if (status === 'pending') return <p role="status">Loading stock valuation…</p>;
  if (status === 'error' || !totals) {
    return <p role="alert" className="text-amber-800">Stock valuation unavailable. Check product quantities and prices or reload the page.</p>;
  }

  const { units, inStock, original, wholesale, profit } = totals;
  const metrics = [
    ['Available units', units.toLocaleString('en-PK'), inStock + ' in stock · ' + (products.length - inStock) + ' out of stock'],
    ['Original stock value', money(original), 'Original price × available units'],
    ['Wholesale stock value', money(wholesale), 'Wholesale price × available units'],
    ['Potential gross profit', money(profit), 'Wholesale value less original cost'],
  ];

  return (
    <section aria-label="Stock valuation" className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <h2 className="font-semibold text-gray-800 mb-3">
        Stock valuation · {filtered ? 'Filtered products' : 'All products'} ({products.length})
      </h2>
      <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value, detail], index) => (
          <div key={label} className={`rounded-lg p-3 ${index === 3 ? (profit < 0 ? 'bg-red-50 text-red-900' : 'bg-emerald-50 text-emerald-900') : 'bg-gray-50 text-gray-900'}`}>
            <dt className="text-sm font-medium">{label}</dt>
            <dd className="text-xl font-bold tabular-nums my-1 break-words">{value}</dd>
            <dd className="text-xs text-gray-600">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
