// DealLedger rendering: builds the deal cards and the summary strip from the
// filtered deals. Every price, discount and verdict on a card comes from the
// deal's own fields, so what a screenshot shows is what the data says.

import { CHECKED } from "./deals.js";
import { VERDICTS, discountPct, savedUsd } from "./filters.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function dealCard(deal) {
  const card = el("article", "card verdict-" + deal.verdict);

  const top = el("div", "card-top");
  top.append(el("span", "tag", deal.category), el("span", "store", deal.store));
  card.append(top);

  card.append(el("h3", "product", deal.product));

  const prices = el("div", "prices");
  prices.append(
    el("span", "sale", money(deal.sale)),
    el("span", "was", money(deal.was)),
    el("span", "off", "-" + discountPct(deal) + "%"),
  );
  card.append(prices);
  card.append(el("p", "saved", "You save " + money(savedUsd(deal))));

  const verdict = el("div", "verdict");
  verdict.append(el("span", "badge", VERDICTS[deal.verdict].label), el("span", "evidence", deal.evidence));
  card.append(verdict);

  if (deal.also) card.append(el("p", "also", deal.also));

  const foot = el("div", "card-foot");
  const link = el("a", "go", "View at " + deal.store + " ->");
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  foot.append(link, el("span", "checked", "Checked " + CHECKED + " · " + deal.source));
  card.append(foot);
  return card;
}

export function renderGrid(grid, deals) {
  grid.replaceChildren();
  if (deals.length === 0) {
    grid.append(el("p", "empty", "No deals match those filters yet — loosen one and the ledger fills back up."));
    return;
  }
  for (const deal of deals) grid.append(dealCard(deal));
}

export function renderSummary(node, shown, total, stores) {
  node.textContent =
    shown + " of " + total + " checked deals shown · " + stores + " stores · prices read " + CHECKED + " (WIB)";
}
