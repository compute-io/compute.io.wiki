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
