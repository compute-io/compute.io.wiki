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