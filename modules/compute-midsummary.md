#### [compute.midsummary( arr, n[, opts] )](https://github.com/compute-io/midsummary)

Computes the *n*% midsummary of a numeric `array`. `n` exists on the interval `[0.0, 0.50]` and specifies the proportion of values to discard in the distribution tails.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var ms = compute.midsummary( data, 0.25 );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.
