// DealLedger filtering: pure functions over the deals data — search text,
// category, store, minimum discount and verdict filters, plus the sort orders.
// No DOM here; render.js draws what these return.

export const VERDICTS = {
  "new-low": { label: "New low", rank: 0 },
  "strong": { label: "Strong deal", rank: 1 },
  "good": { label: "Good price", rank: 2 },
  "routine": { label: "Routine sale", rank: 3 },
  "trap": { label: "List-price trap", rank: 4 },
};

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function savedUsd(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function filterDeals(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
    if (discountPct(d) < state.minDiscount) return false;
    return true;
  });
}

export function sortDeals(deals, order) {
  const by = {
    verdict: (a, b) => VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank || discountPct(b) - discountPct(a),
    pct: (a, b) => discountPct(b) - discountPct(a),
    saved: (a, b) => savedUsd(b) - savedUsd(a),
    price: (a, b) => a.sale - b.sale,
  }[order] || ((a, b) => 0);
  return [...deals].sort(by);
}

export function applyState(deals, state) {
  return sortDeals(filterDeals(deals, state), state.sort);
}
