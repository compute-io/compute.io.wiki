#### [compute.nangmean( arr )](https://github.com/compute-io/nangmean)

Computes the geometric mean over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var gmean = compute.nangmean( data );
```