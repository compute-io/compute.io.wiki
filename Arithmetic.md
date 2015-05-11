- [add](#add)
- [subtract](#subtract)
- [multiply](#multiply)
- [divide](#divide)
- [roundn](#roundn)
- [diff](#diff)

---
<a name="add"></a>
#### [compute.add( arr, x )](https://github.com/compute-io/add)

Computes an element-wise addition of a numeric `array`, where `x` may be an `array` of equal length or a `numeric` value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

compute.add( data, 5.5 );
```

Note: mutates the input `array`.


===
<a name="subtract"></a>
#### [compute.subtract( arr, x )](https://github.com/compute-io/subtract)

Computes an element-wise subtraction of a numeric `array`, where `x` may be an `array` of equal length or a `numeric` value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

compute.subtract( data, 5.5 );
```

Note: mutates the input `array`.



===
<a name="multiply"></a>
#### [compute.multiply( arr, x )](https://github.com/compute-io/multiply)

Computes an element-wise multiplication of a numeric `array`, where `x` may be an `array` of equal length or a `numeric` value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

compute.multiply( data, 5.5 );
```

Note: mutates the input `array`.



===
<a name="divide"></a>
#### [compute.divide( arr, x )](https://github.com/compute-io/divide)

Computes an element-wise division of a numeric `array`, where `x` may be an `array` of equal length or a `numeric` value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

compute.divide( data, 5.5 );
```

Note: mutates the input `array`.


===
<a name="roundn"></a>
#### [compute.roundn( x, n )](https://github.com/compute-io/roundn)

Rounds values to the nearest multiple of `10^n`. `x` may be either a single numeric value or an array of values. `n` must be an `integer`.

``` javascript
compute.roundn( Math.PI, -2 );
// returns 3.14

var x = compute.roundn( 111, 2 );
// returns 100

var data = [ 2.342, 4.943, 2.234, 7.992, 3.142 ];

compute.roundn( data, -2 );
// returns [...] where each value is rounded to nearest hundredth
```

Note: if provided an `array`, the `array` is mutated.


===
<a name="diff"></a>
#### [compute.diff( arr )](https://github.com/compute-io/diff)

Calculates the differences between adjacent elements in an `array`.

``` javascript
var arr = [ 2, 1, 3, 4 ];

var diff = compute.diff( arr );
// returns [ 1, -2, -1 ]
```

Note: the length of the returned `array` is one less than the length of the original `array`.
