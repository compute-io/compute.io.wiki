<a name="sum"></a>
#### [compute.sum( arr[, accessor] )](https://github.com/compute-io/sum)

Computes the sum of an `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var sum = compute.sum( data );
// returns 18
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	[1,2],
	[2,4],
	[3,2],
	[4,7],
	[5,3]
];

function getValue( d ) {
	return d[ 1 ];
}

var sum = compute.sum( data, getValue );
// returns 18
```



<a name="nansum"></a>
#### [compute.nansum( arr )](https://github.com/compute-io/nansum)

Computes the sum of an `array` ignoring non-numeric values.

``` javascript
var data = [ 2, NaN, 4, 2, 7, NaN, 3 ];

var sum = compute.nansum( data );
// returns 18
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	[1,2],
	[2,NaN],
	[3,4],
	[4,2],
	[5,7],
	[6,NaN],
	[7,3]
];

function getValue( d ) {
	return d[ 1 ];
}

var sum = compute.nansum( data, getValue );
// returns 18
```


<a name="incrsum"></a>
#### [compute.incrsum()](https://github.com/compute-io/incrsum)

Returns a method to compute a sum incrementally.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var sum = compute.incrsum(),
	s;

for ( var i = 0; i < data.length; i++ ) {
	s = sum( data[ i ] );
	console.log( s );
}
console.log( sum() );
```


<a name="msum"></a>
#### [compute.msum( arr, window[, opts] )](https://github.com/compute-io/msum)

Computes a moving sum over an `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var values = compute.msum( data, 2 );
// returns [ 6, 6, 9, 10 ]
```

For object `arrays`, provide an accessor `function` for accessing `array` values.

``` javascript
var data = [
	{'x':2},
	{'x':4},
	{'x':2},
	{'x':7},
	{'x':3}
];

function getValue( d ) {
	return d.x;
}

var values = compute.msum( data, 2, {
	'accessor': getValue	
});
// returns [ 6, 6, 9, 10 ]
```

By default, a new `array` is returned. To compute the sums in place, i.e., mutate the input `array`, set the `copy` option to `false`.

``` javascript
var data = [
	{'x':2},
	{'x':4},
	{'x':2},
	{'x':7},
	{'x':3}
];

function getValue( d ) {
	return d.x;
}

var values = compute.msum( data, 2, {
	'accessor': getValue,
	'copy': false	
});
// returns [ 6, 6, 9, 10 ]

console.log( values === copy );
// returns true
```


<a name="incrmsum"></a>
#### [compute.incrmsum( window )](https://github.com/compute-io/incrmsum)

Returns a method to compute a moving sum incrementally. `window` sets the window size, i.e., the number of values over which to compute a moving sum.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var msum = compute.incrmsum( 3 ),
	sum;

for ( var i = 0; i < data.length; i++ ) {
	sum = msum( data[ i ] );
	console.log( sum );
}
console.log( msum() );
```


<a name="csum"></a>
#### [compute.csum( arr )](https://github.com/compute-io/csum)

Computes the cumulative sum of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var arr = compute.csum( data );
```
