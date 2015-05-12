#### [compute.nanvariance( arr )](https://github.com/compute-io/nanvariance)

Computes the sample variance over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var s2 = compute.nanvariance( data );
```