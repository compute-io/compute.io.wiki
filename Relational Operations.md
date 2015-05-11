- [eq](#eq)
- [neq](#neq)
- [gt](#gt)
- [geq](#geq)
- [lt](#lt)
- [leq](#leq)

---
<a name="eq"></a>
#### [compute.eq( arr, x[, opts] )](https://github.com/compute-io/eq)

Computes an element-wise comparison (equality) of an `array`, where `x` may either be an `array` of equal length or a single value (of any type).

The function returns an `array` with length equal to that of the input `array`. Each output `array` element is either `0` or `1`. A value of `1` means that an element is equal to a compared value and `0` means that an element is __not__ equal to a compared value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ],
	out;

out = compute.eq( data, 3 );
// returns [ 0, 0, 0, 0, 1 ]

out = compute.eq( data, [ 3, 4, 1, 7, 4 ] );
// returns [ 0, 1, 0, 1, 0 ]
```

For function `options`, see [compute-eq](https://github.com/compute-io/eq).


===
<a name="neq"></a>
#### [compute.neq( arr, x[, opts] )](https://github.com/compute-io/neq)

Computes an element-wise comparison (not equal) of an `array`, where `x` may either be an `array` of equal length or a single value (of any type).

The function returns an `array` with length equal to that of the input `array`. Each output `array` element is either `0` or `1`. A value of `1` means that an element is __not__ equal to a compared value and `0` means that an element is equal to a compared value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ],
	out;

out = compute.neq( data, 3 );
// returns [ 1, 1, 1, 1, 0 ]

out = compute.neq( data, [ 3, 4, 1, 7, 4 ] );
// returns [ 1, 0, 1, 0, 1 ]
```

For function `options`, see [compute-neq](https://github.com/compute-io/neq).


===
<a name="gt"></a>
#### [compute.gt( arr, x[, opts] )](https://github.com/compute-io/gt)

Computes an element-wise comparison (greater than) for each input `array` element. `x` may either be an `array` of equal length or a single value (`number` or `string`).

The function returns an `array` with a length equal to that of the input `array`. Each output `array` element is either `0` or `1`. A value of `1` means that an element is greater than a compared value and `0` means that an element is __not__ greater than a compared value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ],
	out;

out = compute.gt( data, 3.14 );
// returns [ 0, 1, 0, 1, 0 ]

out = compute.gt( data, [3, 5, 1, 4, 4 ] );
// returns [ 0, 0, 1, 1, 0 ]
```

For object `arrays`, provide an accessor `function` for accessing `array` values.

``` javascript
var data = [
	['beep', 5],
	['boop', 3],
	['bip', 8],
	['bap', 3],
	['baz', 2]
];

function getValue( d, i ) {
	return d[ 1 ];
}

var out = compute.gt( data, 4, {
	'accessor': getValue
});
// returns [ 1, 0, 1, 0, 0 ]
```

When comparing values between two object `arrays`, provide an accessor `function` which accepts `3` arguments.

``` javascript
var data = [
	['beep', 5],
	['boop', 3],
	['bip', 8],
	['bap', 3],
	['baz', 2]
];

var arr = [
	{'x': 4},
	{'x': 5},
	{'x': 6},
	{'x': 5},
	{'x': 3}
];

function getValue( d, i, j ) {
	if ( j === 0 ) {
		return d[ 1 ];
	}
	return d.x;
}

var out = compute.gt( data, arr, {
	'accessor': getValue
});
// returns [ 1, 0, 1, 0, 0 ]
```

For additional `options`, see [compute-gt](https://github.com/compute-io/gt).



===
<a name="geq"></a>
#### [compute.geq( arr, x[, opts] )](https://github.com/compute-io/geq)

Computes an element-wise comparison (greater than or equal to) for each input `array` element. `x` may either be an `array` of equal length or a single value (`number` or `string`).

The function returns an `array` with a length equal to that of the input `array`. Each output `array` element is either `0` or `1`. A value of `1` means that an element is greater than or equal to a compared value and `0` means that an element is __not__ greater than or equal to a compared value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ],
	out;

out = compute.geq( data, 3.14 );
// returns [ 0, 1, 0, 1, 0 ]

out = compute.geq( data, [3, 5, 1, 7, 4 ] );
// returns [ 0, 0, 1, 1, 0 ]
```

For object `arrays`, provide an accessor `function` for accessing `array` values.

``` javascript
var data = [
	['beep', 5],
	['boop', 3],
	['bip', 8],
	['bap', 3],
	['baz', 2]
];

function getValue( d, i ) {
	return d[ 1 ];
}

var out = compute.geq( data, 3, {
	'accessor': getValue
});
// returns [ 1, 1, 1, 1, 0 ]
```

When comparing values between two object `arrays`, provide an accessor `function` which accepts `3` arguments.

``` javascript
var data = [
	['beep', 5],
	['boop', 3],
	['bip', 8],
	['bap', 3],
	['baz', 2]
];

var arr = [
	{'x': 4},
	{'x': 3},
	{'x': 6},
	{'x': 5},
	{'x': 3}
];

function getValue( d, i, j ) {
	if ( j === 0 ) {
		return d[ 1 ];
	}
	return d.x;
}

var out = compute.geq( data, arr, {
	'accessor': getValue
});
// returns [ 1, 1, 1, 0, 0 ]
```

For additional `options`, see [compute-geq](https://github.com/compute-io/geq).




===
<a name="lt"></a>
#### [compute.lt( arr, x[, opts] )](https://github.com/compute-io/lt)

Computes an element-wise comparison (less than) for each input `array` element. `x` may either be an `array` of equal length or a single value (`number` or `string`).

The function returns an `array` with a length equal to that of the input `array`. Each output `array` element is either `0` or `1`. A value of `1` means that an element is less than a compared value and `0` means that an element is __not__ less than a compared value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ],
	out;

out = compute.lt( data, 3.14 );
// returns [ 1, 0, 1, 0, 1 ]

out = compute.lt( data, [3, 5, 1, 4, 4 ] );
// returns [ 1, 1, 0, 0, 1 ]
```

For object `arrays`, provide an accessor `function` for accessing `array` values.

``` javascript
var data = [
	['beep', 2],
	['boop', 4],
	['bip', 2],
	['bap', 7],
	['baz', 3]
];

function getValue( d, i ) {
	return d[ 1 ];
}

var out = compute.lt( data, 3.14, {
	'accessor': getValue
});
// returns [ 1, 0, 1, 0, 1 ]
```

When comparing values between two object `arrays`, provide an accessor `function` which accepts `3` arguments.

``` javascript
var data = [
	['beep', 5],
	['boop', 3],
	['bip', 8],
	['bap', 3],
	['baz', 2]
];

var arr = [
	{'x': 4},
	{'x': 5},
	{'x': 6},
	{'x': 5},
	{'x': 3}
];

function getValue( d, i, j ) {
	if ( j === 0 ) {
		return d[ 1 ];
	}
	return d.x;
}

var out = compute.lt( data, arr, {
	'accessor': getValue
});
// returns [ 0, 1, 0, 1, 1 ]
```

For additional `options`, see [compute-lt](https://github.com/compute-io/lt).


===
<a name="leq"></a>
#### [compute.leq( arr, x[, opts] )](https://github.com/compute-io/leq)

Computes an element-wise comparison (less than or equal to) for each input `array` element. `x` may either be an `array` of equal length or a single value (`number` or `string`).

The function returns an `array` with a length equal to that of the input `array`. Each output `array` element is either `0` or `1`. A value of `1` means that an element is less than or equal to a compared value and `0` means that an element is __not__ less than or equal to a compared value.

``` javascript
var data = [ 2, 4, 2, 7, 3 ],
	out;

out = compute.leq( data, 3.14 );
// returns [ 1, 0, 1, 0, 1 ]

out = compute.leq( data, [3, 5, 1, 7, 4 ] );
// returns [ 1, 1, 0, 1, 1 ]
```

For object `arrays`, provide an accessor `function` for accessing `array` values.

``` javascript
var data = [
	['beep', 5],
	['boop', 3],
	['bip', 8],
	['bap', 3],
	['baz', 2]
];

function getValue( d, i ) {
	return d[ 1 ];
}

var out = compute.leq( data, 3, {
	'accessor': getValue
});
// returns [ 0, 1, 0, 1, 1 ]
```

When comparing values between two object `arrays`, provide an accessor `function` which accepts `3` arguments.

``` javascript
var data = [
	['beep', 5],
	['boop', 3],
	['bip', 8],
	['bap', 3],
	['baz', 2]
];

var arr = [
	{'x': 4},
	{'x': 3},
	{'x': 6},
	{'x': 5},
	{'x': 3}
];

function getValue( d, i, j ) {
	if ( j === 0 ) {
		return d[ 1 ];
	}
	return d.x;
}

var out = compute.leq( data, arr, {
	'accessor': getValue
});
// returns [ 0, 1, 0, 1, 1 ]
```

For additional `options`, see [compute-leq](https://github.com/compute-io/leq).

