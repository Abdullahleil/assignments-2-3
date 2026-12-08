// 06-modules/discounts.js — a module written for someone else to import.

// A NAMED export.
export function halfPrice(price) {
  return price / 2;
}

// A DEFAULT export.
const saleName = "Winter sale";
export default saleName;
