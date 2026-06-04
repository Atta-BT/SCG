/**
 * Remove duplicate items from an array based on an `id` property.
 * @template T
 * @param {T[]} items - Array of objects with an `id` field
 * @returns {T[]} Deduplicated array preserving first occurrence order
 */
export function deduplicateById(items) {
  const seen = new Map();
  const result = [];
  for (const item of items) {
    if (!seen.has(item.id)) {
      seen.set(item.id, true);
      result.push(item);
    }
  }
  return result;
}
