#### [compute.quantile( arr, p[, opts] )](https://github.com/compute-io/quantile)

Computes a quantile for a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var q = compute.quantile( data, 0.25 );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var opts = {
	'sorted': true
};

var data = [ 2, 2, 3, 4, 7 ];

var q = compute.quantile( data, 0.25, opts );
```