// src/__tests__/features.test.js
import { describe, it, expect } from 'vitest';
import { addToRecentlyViewed } from '../features.js';

describe('addToRecentlyViewed (Digit 9)', () => {
  it('adds a new item to the front of the list', () => {
    const list = [{ id: 1, name: 'Nasi Lemak' }];
    const newItem = { id: 2, name: 'Mee Goreng' };
    const result = addToRecentlyViewed(list, newItem);
    
    expect(result[0]).toEqual(newItem); // Newest is first
    expect(result.length).toBe(2);
  });

  it('dedupes and moves existing item to the front', () => {
    const list = [{ id: 1, name: 'Nasi Lemak' }, { id: 2, name: 'Mee Goreng' }];
    const existingItem = { id: 1, name: 'Nasi Lemak' };
    
    const result = addToRecentlyViewed(list, existingItem);
    
    expect(result.length).toBe(2); // Still 2 items, no duplicate
    expect(result[0].id).toBe(1); // Now at the front
  });

  it('enforces a maximum of 5 items (Edge Case)', () => {
    // Create a list of 5 items
    const list = Array.from({ length: 5 }, (_, i) => ({ id: i, name: `Item ${i}` }));
    const newItem = { id: 99, name: 'New Item' };
    
    const result = addToRecentlyViewed(list, newItem);
    
    expect(result.length).toBe(5); // Should not exceed 5
    expect(result[0].id).toBe(99); // New item is at the front
  });
});