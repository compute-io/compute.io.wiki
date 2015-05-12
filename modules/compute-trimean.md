#### [compute.trimean( arr[, opts] )](https://github.com/compute-io/trimean)

Computes the trimean of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var trimean = compute.trimean( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.
