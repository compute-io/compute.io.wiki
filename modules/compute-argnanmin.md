#### [compute.argnanmin( arr )](https://github.com/compute-io/argnanmin)

Computes the minimum value of an `array` ignoring non-numeric values and returns the corresponding `array` indices.

``` javascript
var data = [ null, 2, 4, 2, null, 7, 3 ];

var idx = compute.argnanmin( data );
// returns [1,3]
```