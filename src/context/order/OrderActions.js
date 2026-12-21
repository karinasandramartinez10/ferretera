"use client";

const STORAGE_KEY = "orderItems";

const isValidItem = (item) => {
  const id = item?.product?.id;
  const quantity = Number(item?.quantity);
  return (
    (typeof id === "number" || (typeof id === "string" && id !== "")) &&
    typeof item.product.name === "string" &&
    Number.isInteger(quantity) &&
    quantity > 0
  );
};

const discardSavedOrder = (reason) => {
  console.warn("[order] Discarded an unreadable saved order", reason);
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is blocked, so there is nothing more to do.
  }
  return [];
};

// Storage can be full or blocked (private browsing); the cart keeps working in
// memory for this visit.
export const saveOrderToLocalStorage = (orderItems) => {
  try {
    if (orderItems.length === 0) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orderItems));
    }
  } catch (error) {
    console.warn("[order] Could not save the order", error?.name);
  }
};

// The saved order comes from the browser and may be from an older version of
// the store or edited by hand, and the whole store renders inside the provider
// that reads it. Entries without a product id and name or with a quantity that
// is not a positive whole number are dropped, and so are repeated products.
export const loadOrderFromLocalStorage = () => {
  if (typeof window === "undefined") return [];

  let parsed;
  try {
    const savedItems = localStorage.getItem(STORAGE_KEY);
    if (!savedItems) return [];
    parsed = JSON.parse(savedItems);
  } catch (error) {
    return discardSavedOrder(error?.message);
  }
  if (!Array.isArray(parsed)) return discardSavedOrder("not a list");

  const seenIds = new Set();
  const validItems = [];
  for (const item of parsed) {
    if (!isValidItem(item) || seenIds.has(String(item.product.id))) continue;
    seenIds.add(String(item.product.id));
    validItems.push({ ...item, quantity: Number(item.quantity) });
  }
  if (validItems.length !== parsed.length) {
    console.warn("[order] Dropped invalid saved items", parsed.length - validItems.length);
  }
  return validItems;
};
