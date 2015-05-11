<a name="stdev"></a>
#### [compute.stdev( arr )](https://github.com/compute-io/stdev)

Computes the sample standard deviation of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var stdev = compute.stdev( data );
```


<a name="nanstdev"></a>
#### [compute.nanstdev( arr )](https://github.com/compute-io/nanstdev)

Computes the sample standard deviation over an `array` of values ignoring any non-numeric values.

``` javascript
var data = [ 2, 4, NaN, 2, 7, NaN, 3 ];

var stdev = compute.nanstdev( data );
```

<a name="incrstdev"></a>
#### [compute.incrstdev()](https://github.com/compute-io/incrstdev)

Returns a method to compute a sample standard deviation incrementally.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var stdev = compute.incrstdev(),
	sigma;

for ( var i = 0; i < data.length; i++ ) {
	sigma = stdev( data[ i ] );
	console.log( sigma );
}
console.log( stdev() );
```

<a name="mstdev"></a>
#### [compute.mstdev( arr, window )](https://github.com/compute-io/mstdev)

Computes a moving (sliding window) sample standard deviation over a numeric `array`.

``` javascript
var data = [ 1, 5, 0, 10, 2 ];

var arr = compute.mstdev( data, 3 );
// returns [ ~2.6, 5, ~5.3 ]
```

<a name="incrmstdev"></a>
#### [compute.incrmstdev( window )](https://github.com/compute-io/incrmstdev)

Returns a method to compute a moving sample standard deviation incrementally. `window` sets the window size, i.e., the number of values over which to compute a moving sample standard deviation.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var mstdev = compute.incrmstdev( 3 ),
	sigma;

for ( var i = 0; i < data.length; i++ ) {
	sigma = mstdev( data[ i ] );
	console.log( sigma );
}
console.log( mstdev() );
```