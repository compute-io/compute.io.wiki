#### [compute.quantiles( arr, num[, opts] )](https://github.com/compute-io/quantiles)

Computes quantiles for a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var arr = compute.quantiles( data, 3 );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var opts = {
	'sorted': true
};

var data = [ 2, 2, 3, 4, 7 ];

var arr = compute.quantiles( data, 2, opts );
```

