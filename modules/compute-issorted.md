#### [compute.issorted( arr[, comparator] )](https://github.com/compute-io/issorted)

Returns a `boolean` indicating if an input `array` is sorted.

``` javascript
var bool = compute.issorted( [ 2, 3, 5, 4 ] );
// returns false
```

By default, the method assumes __ascending__ order. To impose an arbitrary sort order, provide a `comparator` function.

``` javascript
function descending( a, b ) {
	return b - a;
}

var bool = compute.issorted( [ 5, 4, 3, 2 ], descending );
// returns true
```
