# Binary search

The list `[3, 5, 8, 12, 17, 21, 30]` is sorted. This lets us discard half the remaining candidates at each step.

## Check the middle

The middle value is **12**, so the same search now takes one comparison.

## Try a missing value

Search for **19**. Start at 12 and keep the right half. At 21, keep the left half. Only 17 remains. It is too small, so the search ends without a match.
