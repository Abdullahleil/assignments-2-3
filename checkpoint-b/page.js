// Checkpoint B — your behaviour. Build it to checkpoint-b/spec.md.
//
// The data is given to you:
import { items } from "./items.js";

// Draws an array of items into #list, replacing whatever was there.
export function renderItems(list) {
  const listElement = document.querySelector("#list");
  listElement.innerHTML = "";

  for (const item of list) {
    const tile = document.createElement("li");
    tile.classList.add("tile");
    tile.textContent = `${item.name} (${item.category})`;
    listElement.append(tile);
  }
}

// Only the electronics.
export function matching() {
  return items.filter((item) => item.category === "electronics");
}

// Draws everything now, and narrows the list when the button is clicked.
export function start() {
  renderItems(items);

  document.querySelector("#narrow").addEventListener("click", () => {
    renderItems(matching());
  });
}

// In the browser, set the page up straight away. (The tests call start()
// themselves, so this only runs on the real page, not under Node.)
if (typeof process === "undefined") {
  start();
}
