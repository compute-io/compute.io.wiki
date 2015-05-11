<a name="mean"></a>
#### [compute.mean( arr )](https://github.com/compute-io/mean)

Computes the arithmetic mean of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var mean = compute.mean( data );
```

<a name="nanmean"></a>
#### [compute.nanmean( arr )](https://github.com/compute-io/nanmean)

Computes the arithmetic mean over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var mean = compute.nanmean( data );
```


<a name="incrmean"></a>
#### [compute.incrmean()](https://github.com/compute-io/incrmean)

Returns a method to compute an arithmetic mean incrementally.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var mean = compute.incrmean(),
	mu;

for ( var i = 0; i < data.length; i++ ) {
	mu = mean( data[ i ] );
	console.log( mu );
}
console.log( mean() );
```


<a name="mmean"></a>
#### [compute.mmean( arr, window[, opts] )](https://github.com/compute-io/mmean)

Computes a moving arithmetic mean (sliding window average) over an `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var arr = compute.mmean( data, 2 );
// returns [ 3, 3, 4.5, 5 ]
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

var values = compute.mmean( data, 2, {
	'accessor': getValue	
});
// returns [ 3, 3, 4.5, 5 ]
```

By default, a new `array` is returned. To compute the means in place, i.e., mutate the input `array`, set the `copy` option to `false`.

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

var values = compute.mmean( data, 2, {
	'accessor': getValue,
	'copy': false	
});
// returns [ 3, 3, 4.5, 5 ]

console.log( values === copy );
// returns true
```


<a name="incrmmean"></a>
#### [compute.incrmmean( window )](https://github.com/compute-io/incrmmean)

Returns a method to compute a moving arithmetic mean incrementally. `window` sets the window size, i.e., the number of values over which to compute a moving mean.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var mmean = compute.incrmmean( 3 ),
	mu;

for ( var i = 0; i < data.length; i++ ) {
	mu = mmean( data[ i ] );
	console.log( mu );
}
console.log( mmean() );
```


<a name="stats-wmean"></a>

<a name="wmean"></a>
#### [compute.wmean( arr, weights )](https://github.com/compute-io/wmean)

Computes a weighted mean of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ],
	weights = [ 1, 2, 1, 4, 0 ];

var wmean = compute.wmean( data, weights );
```

<a name="stats-gmean"></a>

<a name="gmean"></a>
#### [compute.gmean( arr[, accessor] )](https://github.com/compute-io/gmean)

Computes the geometric mean of an `array`. For numeric `arrays`,

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var gmean = compute.gmean( data );
// returns ~3.2
```

For non-numeric `arrays`, provide an accessor `function` for accessing `array` values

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

var gmean = compute.gmean( data, getValue );
// returns ~3.2
```


<a name="nangmean"></a>
#### [compute.nangmean( arr )](https://github.com/compute-io/nangmean)

Computes the geometric mean over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var gmean = compute.nangmean( data );
```


<a name="stats-hmean"></a>

<a name="hmean"></a>
#### [compute.hmean( arr )](https://github.com/compute-io/hmean)

Computes the harmonic mean of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var hmean = compute.hmean( data );
```

<a name="nanhmean"></a>
#### [compute.nanhmean( arr )](https://github.com/compute-io/nanhmean)

Computes the harmonic mean over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var hmean = compute.nanhmean( data );
```


<a name="stats-qmean"></a>

<a name="qmean"></a>
#### [compute.qmean( arr )](https://github.com/compute-io/qmean)

Computes the quadratic mean (root mean square) of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var qmean = compute.qmean( data );
```


<a name="nanqmean"></a>
#### [compute.nanqmean( arr )](https://github.com/compute-io/nanqmean)

Computes the quadratic mean (root mean square) over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var qmean = compute.nanqmean( data );
```