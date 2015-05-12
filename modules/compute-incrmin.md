#### [compute.incrmin()](https://github.com/compute-io/incrmin)

Returns a method to compute a minimum value incrementally.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var min = compute.incrmin(),
	m;

for ( var i = 0; i < data.length; i++ ) {
	m = min( data[ i ] );
	console.log( m );
}
console.log( min() );
```