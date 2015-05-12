#### [compute.nanmax( arr )](https://github.com/compute-io/nanmax)

Computes the maximum value of a numeric `array` ignoring non-numeric values.

``` javascript
var data = [ -2, -4, null, -2, null, -7, -3 ];

var max = compute.nanmax( data );
// returns -2
```