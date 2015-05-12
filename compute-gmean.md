#### [compute.gmean( arr[, accessor] )](https://github.com/compute-io/gmean)

Computes the geometric mean of an `array`. For numeric `arrays`,

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var gmean = compute.gmean( data );
// returns ~3.2
```

For non-numeric `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	[1,2],
	[2,4],
	[3,2],
	[4,7],
	[5,3]
];

function getValue( d ) {
	return d[ 1 ];
}

var gmean = compute.gmean( data, getValue );
// returns ~3.2
```