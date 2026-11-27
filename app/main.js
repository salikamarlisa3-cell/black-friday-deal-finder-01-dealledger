// DealLedger page wiring: reads the starting filter state from the URL hash
// (so a filtered view can be linked or photographed, e.g. #cat=Audio&min=40),
// fills the filter controls from the data, and re-renders on every change.

import { DEALS } from "./deals.js";
import { VERDICTS, applyState, categoriesOf, storesOf } from "./filters.js";
import { renderGrid, renderSummary } from "./render.js";

const state = { query: "", category: "all", store: "all", verdict: "all", minDiscount: 0, sort: "verdict" };

function readHash() {
  const p = new URLSearchParams(location.hash.replace(/^#\/?/, ""));
  if (p.get("q")) state.query = p.get("q");
  if (p.get("cat")) state.category = p.get("cat");
  if (p.get("store")) state.store = p.get("store");
  if (p.get("verdict")) state.verdict = p.get("verdict");
  if (p.get("min")) state.minDiscount = Number(p.get("min")) || 0;
  if (p.get("sort")) state.sort = p.get("sort");
}

function fillSelect(id, values, allLabel) {
  const sel = document.getElementById(id);
  sel.replaceChildren();
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = allLabel;
  sel.append(all);
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    sel.append(opt);
  }
  return sel;
}

function writeHash() {
  const p = new URLSearchParams();
  if (state.query) p.set("q", state.query);
  if (state.category !== "all") p.set("cat", state.category);
  if (state.store !== "all") p.set("store", state.store);
  if (state.verdict !== "all") p.set("verdict", state.verdict);
  if (state.minDiscount) p.set("min", String(state.minDiscount));
  if (state.sort !== "verdict") p.set("sort", state.sort);
  const s = p.toString();
  history.replaceState(null, "", s ? "#" + s : location.pathname);
}

function refresh() {
  writeHash();
  const shown = applyState(DEALS, state);
  renderGrid(document.getElementById("grid"), shown);
  renderSummary(document.getElementById("summary"), shown.length, DEALS.length, storesOf(DEALS).length);
}

function main() {
  readHash();
  const search = document.getElementById("search");
  search.value = state.query;
  search.addEventListener("input", () => { state.query = search.value; refresh(); });

  const cat = fillSelect("category", categoriesOf(DEALS), "All categories");
  cat.value = state.category;
  cat.addEventListener("change", () => { state.category = cat.value; refresh(); });

  const store = fillSelect("store", storesOf(DEALS), "All stores");
  store.value = state.store;
  store.addEventListener("change", () => { state.store = store.value; refresh(); });

  const verdict = fillSelect("verdict", Object.keys(VERDICTS).map((k) => k), "Any verdict");
  verdict.querySelectorAll("option").forEach((o) => { if (o.value !== "all") o.textContent = VERDICTS[o.value].label; });
  verdict.value = state.verdict;
  verdict.addEventListener("change", () => { state.verdict = verdict.value; refresh(); });

  const min = document.getElementById("min-discount");
  min.value = String(state.minDiscount);
  min.addEventListener("change", () => { state.minDiscount = Number(min.value) || 0; refresh(); });

  const sort = document.getElementById("sort");
  sort.value = state.sort;
  sort.addEventListener("change", () => { state.sort = sort.value; refresh(); });

  refresh();
}

main();
