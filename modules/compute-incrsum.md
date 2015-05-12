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