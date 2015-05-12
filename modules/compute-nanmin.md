#### [compute.nanmin( arr )](https://github.com/compute-io/nanmin)

Computes the minimum value of an `array` ignoring non-numeric values.

``` javascript
var data = [ null, 2, 4, 2, null, 7, 3 ];

var min = compute.nanmin( data );
// returns 2
```