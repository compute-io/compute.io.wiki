#### [compute.deg2rad( x )](https://github.com/compute-io/deg2rad)

Converts degrees to radians, where `x` may be a single `numeric` value or a numeric `array`.

``` javascript
var val = compute.deg2rad( 90 );
// returns pi/2

var data = [ 0, 45, 90, 135, 180 ];
compute.deg2rad( data );
// returns [ 0, pi/4, pi/2, 3pi/4, pi ]
```

Note: mutates the input `array`.