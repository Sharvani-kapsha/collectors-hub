import type { Product } from "../types";

const COLLECTION_KEY = "collectorsHubCollection";
const WISHLIST_KEY = "collectorsHubWishlist";
const SELLING_KEY = "collectorsHubSelling";

// --------------------
// Get Owned Collection
// --------------------

export function getCollection(): Product[] {
  const data = localStorage.getItem(COLLECTION_KEY);

  if (!data) {
    return [];
  }

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// --------------------
// Get Wishlist
// --------------------

export function getWishlist(): Product[] {
  const data = localStorage.getItem(WISHLIST_KEY);

  if (!data) {
    return [];
  }

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// --------------------
// Get Selling
// --------------------

export function getSelling(): Product[] {
  const data = localStorage.getItem(SELLING_KEY);

  if (!data) {
    return [];
  }

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// --------------------
// Add to Collection
// --------------------

export function addToCollection(product: Product): boolean {
  const collection = getCollection();

  const alreadyExists = collection.some(
    (item) => item.id === product.id
  );

  if (alreadyExists) {
    return false;
  }

  localStorage.setItem(
    COLLECTION_KEY,
    JSON.stringify([...collection, product])
  );

  return true;
}

// --------------------
// Add to Wishlist
// --------------------

export function addToWishlist(product: Product): boolean {
  const wishlist = getWishlist();

  const alreadyExists = wishlist.some(
    (item) => item.id === product.id
  );

  if (alreadyExists) {
    return false;
  }

  localStorage.setItem(
    WISHLIST_KEY,
    JSON.stringify([...wishlist, product])
  );

  return true;
}

// --------------------
// Add to Selling
// --------------------

export function addToSelling(product: Product): boolean {
  const selling = getSelling();

  const alreadyExists = selling.some(
    (item) => item.id === product.id
  );

  if (alreadyExists) {
    return false;
  }

  localStorage.setItem(
    SELLING_KEY,
    JSON.stringify([...selling, product])
  );

  return true;
}

// --------------------
// Remove from Collection
// --------------------

export function removeFromCollection(id: number): void {
  const collection = getCollection();

  const updatedCollection = collection.filter(
    (item) => item.id !== id
  );

  localStorage.setItem(
    COLLECTION_KEY,
    JSON.stringify(updatedCollection)
  );
}

// --------------------
// Remove from Wishlist
// --------------------

export function removeFromWishlist(id: number): void {
  const wishlist = getWishlist();

  const updatedWishlist = wishlist.filter(
    (item) => item.id !== id
  );

  localStorage.setItem(
    WISHLIST_KEY,
    JSON.stringify(updatedWishlist)
  );
}

// --------------------
// Remove from Selling
// --------------------

export function removeFromSelling(id: number): void {
  const selling = getSelling();

  const updatedSelling = selling.filter(
    (item) => item.id !== id
  );

  localStorage.setItem(
    SELLING_KEY,
    JSON.stringify(updatedSelling)
  );
}

// --------------------
// Move Between Collections
// --------------------

export function moveItem(
  id: number,
  from: "Owned" | "Wishlist" | "Selling",
  to: "Owned" | "Wishlist" | "Selling"
): boolean {

  if (from === to) {
    return false;
  }

  let sourceItems: Product[] = [];

  // Get items from the source collection
  if (from === "Owned") {
    sourceItems = getCollection();
  }

  if (from === "Wishlist") {
    sourceItems = getWishlist();
  }

  if (from === "Selling") {
    sourceItems = getSelling();
  }

  const item = sourceItems.find(
    (item) => item.id === id
  );

  if (!item) {
    return false;
  }

  // Add to destination
  if (to === "Owned") {
    addToCollection(item);
  }

  if (to === "Wishlist") {
    addToWishlist(item);
  }

  if (to === "Selling") {
    addToSelling(item);
  }

  // Remove from source
  if (from === "Owned") {
    removeFromCollection(id);
  }

  if (from === "Wishlist") {
    removeFromWishlist(id);
  }

  if (from === "Selling") {
    removeFromSelling(id);
  }

  return true;
}