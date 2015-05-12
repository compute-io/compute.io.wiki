#### [compute.nanhmean( arr )](https://github.com/compute-io/nanhmean)

Computes the harmonic mean over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var hmean = compute.nanhmean( data );
```