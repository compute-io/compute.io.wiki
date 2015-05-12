#### [compute.nanstdev( arr )](https://github.com/compute-io/nanstdev)

Computes the sample standard deviation over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var stdev = compute.nanstdev( data );
```