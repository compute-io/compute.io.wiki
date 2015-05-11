- [abs](#abs)
- [sqrt](#sqrt)
- [signum](#signum)
- [erf](#erf)
- [erfc](#erfc)
- [erfinv](#erfinv)
- [erfcinv](#erfcinv)

---
<a name="abs"></a>
#### [compute.abs( arr )](https://github.com/compute-io/abs)

Computes an element-wise absolute value for each element of a numeric `array`.

``` javascript
var data = [ 2, -4, 2, -7, 3 ];

compute.abs( data );
```

Note: mutates the input `array`.


===
<a name="sqrt"></a>
#### [compute.sqrt( arr )](https://github.com/compute-io/sqrt)

Computes an element-wise principal square root for each element of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

compute.sqrt( data );
```

Note: mutates the input `array`.


===
<a name="signum"></a>
#### [compute.signum( x[, opts] )](https://github.com/compute-io/signum)

Evaluates the signum function, where `x` may be a single `numeric` value or a numeric `array`.

``` javascript
var sgn = compute.signum( -10 );
// returns -1

var sgns = compute.signum( [ -10, -1, -0, 0, 1, 10 ] );
// returns [ -1, -1, -0, 0, 1, 1 ]
```

For object `arrays`, provide an accessor `function` for accessing `numeric` values.

``` javascript
var data = [
	[1,-10],
	[2,-1],
	[3,-0],
	[4,0],
	[5,1],
	[6,10]
];

function getValue( d, i ) {
	return d[ 1 ];
}

var sgns = compute.signum( data, {
	'accessor': getValue
});
// returns [ -1, -1, -0, 0, 1, 1 ]
```

For additional `options`, see [compute-signum](https://gitub.com/compute-io/signum).



===
<a name="erf"></a>
#### [compute.erf( x )](https://github.com/compute-io/erf)

Evaluates the error function, where `x` may be a single `numeric` value or a numeric `array`.

``` javascript
var data = [ -10, -1, 0, 1, 10 ];

var x = compute.erf( data );
```


===
<a name="erfc"></a>
#### [compute.erfc( x )](https://github.com/compute-io/erfc)

Evaluates the complementary error function, where `x` may be a single `numeric` value or a numeric `array`.

``` javascript
var data = [ -10, -1, 0, 1, 10 ];

var x = compute.erfc( data );
```


===
<a name="erfinv"></a>
#### [compute.erfinv( x )](https://github.com/compute-io/erfinv)

Evaluates the inverse error function, where `x` may be a single `numeric` value or a numeric `array`.

``` javascript
var data = [ -1, -0.5, 0, 0.5, 1 ];

var x = compute.erfinv( data );
```


===
<a name="erfcinv"></a>
#### [compute.erfcinv( x )](https://github.com/compute-io/erfcinv)

Evaluates the inverse complementary error function, where `x` may be a single `numeric` value or a numeric `array`.

``` javascript
var data = [ 0, 0.5, 1, 1.5, 2 ];

var x = compute.erfcinv( data );
```