#### [compute.nanqmean( arr )](https://github.com/compute-io/nanqmean)

Computes the quadratic mean (root mean square) over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var qmean = compute.nanqmean( data );
```