#### [compute.idr( arr[, opts] )](https://github.com/compute-io/idr)

Computes the interdecile range of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var idr = compute.idr( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.
