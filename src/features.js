// src/features.js

// Adds an item to the recently viewed list.
// Rules: newest first, no duplicates, maximum of 5 items.
export function addToRecentlyViewed(recentList, newItem) {
  // 1. Dedupe: remove the item if it already exists in the list
  const filtered = recentList.filter(item => item.id !== newItem.id);
  
  // 2. Newest first: add the new item to the front of the array
  const updated = [newItem, ...filtered];
  
  // 3. Max 5: keep only the first 5 items
  return updated.slice(0, 5);
}