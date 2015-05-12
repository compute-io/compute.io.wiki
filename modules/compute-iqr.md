#### [compute.iqr( arr[, opts] )](https://github.com/compute-io/iqr)

Computes the interquartile range of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var iqr = compute.iqr( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.

