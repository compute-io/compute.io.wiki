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
