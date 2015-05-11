* [polyval](#polyval)
* [find](#find)
* [dims](#dims)
* [issorted](#issorted)
* [flatten](#flatten)

---
<a name="polyval"></a>
#### [compute.polyval( coef, x[, opts] )](https://github.com/compute-io/polynomial)

Evaluates a polynomial whose coefficients are defined by `coef`. `x` may be either a single `numeric` value or an `array` of values at which to evaluate to the polynomial.

``` javascript
var coef = [ 4, 2, 6, -17 ];

var vals = compute.polyval( coef, [ 10, -3] );
// returns [ 4243, -125 ]
```

For object `arrays`, provide an accessor `function` for accessing `array` values.

``` javascript
var coefs = [ 4, 2, 6, -17 ];

var data = [
    ['beep', 10],
    ['boop', -3]
];

function getValue( d, i ) {
    return d[ 1 ];
}

var vals = compute.polyval( coefs, data, {
    'accessor': getValue
});
// returns [ 4243, -125 ]
```

For additional `options`, see [compute-polynomial](https://github.com/compute-io/polynomial).



===
<a name="find"></a>
#### [compute.find( arr, [opts,] clbk )](https://github.com/compute-io/find)

Finds `array` elements which satisfy a test condition.

``` javascript
var arr = [ 2, 1, 3, 4 ];

var opts = {
	'k': -2,
	'returns': '*'
};

function condition( val ) {
	return val < 4;
}

var results = compute.find( arr, opts, condition );
// returns [ [2,3], [1,1] ]
```

For further documentation, see the [compute-find](https://github.com/compute-io/find) module.


===
<a name="dims"></a>
#### [compute.dims( arr[, max] )](https://github.com/compute-io/dims)

Computes `array` dimensions, including nested `arrays`.

``` javascript
var data, d;

data = [ 1, 2 ];
d = compute.dims( data );
// returns [2]

data = [ [1,2], [1,2] ];
d = compute.dims( data );
// returns [2,2]
```

To limit the number of dimensions returned, set the `max` option.



===
<a name="issorted"></a>
#### [compute.issorted( arr[, comparator] )](https://github.com/compute-io/issorted)

Returns a `boolean` indicating if an input `array` is sorted.

``` javascript
var bool = compute.issorted( [ 2, 3, 5, 4 ] );
// returns false
```

By default, the method assumes __ascending__ order. To impose an arbitrary sort order, provide a `comparator` function.

``` javascript
function descending( a, b ) {
	return b - a;
}

var bool = compute.issorted( [ 5, 4, 3, 2 ], descending );
// returns true
```


===
<a name="flatten"></a>
#### [compute.flatten( arr[, options] )](https://github.com/compute-io/flatten)

Flattens an `array`.

``` javascript
var arr = [ 1, [2, [3, [4, [ 5 ], 6], 7], 8], 9 ];

var out = compute.flatten( arr );
// returns [ 1, 2, 3, 4, 5, 6, 7, 8, 9 ]
```

For method `options`, such as limiting depth, deep copying, and function generation, see [compute-flatten](https://github.com/compute-io/flatten).
