# Choosing a search algorithm

## One lookup

For one lookup in unsorted data, a linear scan avoids the cost of sorting.

## Repeated lookups

For a sorted array, binary search takes $O(\log n)$ time per lookup. If the data rarely changes, sorting once can save work across many searches.

**Check your understanding.** Which assumption allows binary search to discard all values to the left of 12 when looking for 19?
