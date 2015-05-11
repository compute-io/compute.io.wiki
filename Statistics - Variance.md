<a name="variance"></a>
#### [compute.variance( arr[, opts] )](https://github.com/compute-io/variance)

Computes the variance of an `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var s2 = compute.variance( data );
// returns 4.3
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

var s2 = compute.variance( data, {
	'accessor': getValue
});
// returns 4.3
```

To compute the population variance (or a *biased* sample variance), set the `bias` option to `true`

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var value = compute.variance( data, {
	'bias': true
});
// returns 3.44
```


<a name="nanvariance"></a>
#### [compute.nanvariance( arr )](https://github.com/compute-io/nanvariance)

Computes the sample variance over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var s2 = compute.nanvariance( data );
```

<a name="incrvariance"></a>
#### [compute.incrvariance()](https://github.com/compute-io/incrvariance)

Returns a method to compute a sample variance incrementally.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var variance = compute.incrvariance(),
	s2;

for ( var i = 0; i < data.length; i++ ) {
	s2 = variance( data[ i ] );
	console.log( s2 );
}
console.log( variance() );
```

<a name="mvariance"></a>
#### [compute.mvariance( arr, window )](https://github.com/compute-io/mvariance)

Computes a moving (sliding window) sample variance over a numeric `array`.

``` javascript
var data = [ 1, 5, 0, 10, 2 ];

var arr = compute.mvariance( data, 3 );
// returns [ 7, 25, 28 ]
```

<a name="incrmvariance"></a>
#### [compute.incrmvariance( window )](https://github.com/compute-io/incrmvariance)

Returns a method to compute a moving sample variance incrementally. `window` sets the window size, i.e., the number of values over which to compute a moving sample variance.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var mvariance = compute.incrmvariance( 3 ),
	s2;

for ( var i = 0; i < data.length; i++ ) {
	s2 = mvariance( data[ i ] );
	console.log( s2 );
}
console.log( mvariance() );
```
