#### [compute.argnanmax( arr )](https://github.com/compute-io/argnanmax)

Computes the maximum value of an `array` ignoring non-numeric values and returns the corresponding `array` indices.

``` javascript
var data = [ null, -2, -4, -2, null, -7, -3 ];

var idx = compute.argnanmax( data );
// returns [1,3]
```

