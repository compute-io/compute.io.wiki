<a name="deg2rad"></a>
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


<a name="rad2deg"></a>
#### [compute.rad2deg( x )](https://github.com/compute-io/rad2deg)

Converts radians to degrees, where `x` may be a single `numeric` value or a numeric `array`.

``` javascript
var val = compute.rad2deg( Math.PI/2 );
// returns 90

var data = [ 0, Math.PI/4, Math.PI/2, 3*Math.PI/4, Math.PI ];
compute.rad2deg( data );
// returns [ 0, 45, 90, 135, 180 ]
```

Note: mutates the input `array`.
