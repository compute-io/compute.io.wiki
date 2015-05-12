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
