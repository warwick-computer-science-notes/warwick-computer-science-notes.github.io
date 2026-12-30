# Linear search

Find **12** in the list `[3, 5, 8, 12, 17, 21, 30]`.

## Scan from the left

Compare each value with the target. The first three comparisons fail. The fourth succeeds, so the answer is index **3** using zero-based indexing.

## What if the target is missing?

For an unsorted list, even the final value could be a match. In the worst case, a scan of $n$ values takes $n$ comparisons.
