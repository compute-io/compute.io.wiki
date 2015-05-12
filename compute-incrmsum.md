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
