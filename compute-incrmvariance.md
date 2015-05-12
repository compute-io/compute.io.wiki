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
