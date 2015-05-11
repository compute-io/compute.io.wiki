<a name="l1norm"></a>
#### [compute.l1norm( arr )](https://github.com/compute-io/l1norm)

Computes the _L1_ norm (Manhattan/Taxicab norm) of an `array` of values.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var norm = compute.l1norm( data );
```

<a name="l2norm"></a>
#### [compute.l2norm( arr[, accessor] )](https://github.com/compute-io/l2norm)

Computes the _L2_ norm (Euclidean norm) of an `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var norm = compute.l2norm( data );
// returns ~9.06
```

For object `arrays`, provide an accessor `function` for accessing `numeric` values.

``` javascript
var data = [
	{'x':2},
	{'x':4},
	{'x':2},
	{'x':7},
	{'x':3}
];

function getValue( d, i ) {
	return d.x;
}

var norm = compute.l2norm( data, getValue );
// returns ~9.06
```

If provided an empty `array`, the method returns `null`.



<a name="linfnorm"></a>
#### [compute.linfnorm( arr )](https://github.com/compute-io/linfnorm)

Computes the infinity norm (Chebyshev/maximum/supremum/uniform norm) of an `array` of values.

``` javascript
var data = [ 2, 4, 2, -7, 3 ];

var norm = compute.linfnorm( data );
```

<a name="lpnorm"></a>
#### [compute.lpnorm( arr[, p] )](https://github.com/compute-io/lpnorm)

Computes the _Lp_ norm of an `array` of values.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

// Compute the L5 norm:
var norm = compute.lpnorm( data, 5 );
```


<a name="dot"></a>
#### [compute.dot( x, y[, accessor] )](https://github.com/compute-io/dot)

Computes the dot product between two `arrays` of equal length.

``` javascript
var val = compute.dot( [1,2,3], [4,5,6] );
// returns 32
```

For object arrays, provide an accessor `function` for accessing `numeric` values.

``` javascript
function getValue( d, i, j ) {
	if ( j === 0 ) {
		return d.x;
	}
	return d;
}

var x = [
	{'x':1},
	{'x':2},
	{'x':3}
];

var y = [ 4, 5, 6 ];

var val = compute.dot( x, y, getValue );
// returns 32
```

If provided empty `arrays`, the method returns `null`.



<a name="cross"></a>
#### [compute.cross( x, y )](https://github.com/compute-io/cross)

Computes the cross product between two `arrays` of length `3`.

``` javascript
var val = compute.cross( [1,2,3], [4,5,6] );
```
