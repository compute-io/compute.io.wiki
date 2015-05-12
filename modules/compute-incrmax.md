#### [compute.incrmax()](https://github.com/compute-io/incrmax)

Returns a method to compute a maximum value incrementally.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var max = compute.incrmax(),
	m;

for ( var i = 0; i < data.length; i++ ) {
	m = max( data[ i ] );
	console.log( m );
}
console.log( max() );
```