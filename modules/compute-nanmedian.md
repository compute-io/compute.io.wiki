#### [compute.nanmedian( arr[, opts] )](https://github.com/compute-io/nanmedian)

Computes the median of an `array` ignoring non-numeric values.

``` javascript
var data = [ 2, null, 4, 2, NaN, 7, 3 ];

var median = compute.nanmedian( data );
// returns 3
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var data = [ 2, null, 2, 3, NaN, 4, 7 ];

var median = compute.nanmedian( data, {
	'sorted': true	
});
// returns 3
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	[1,2],
	[2,null],
	[3,4],
	[4,2],
	[5,NaN],
	[6,7],
	[7,3]
];

function getValue( d ) {
	return d[ 1 ];
}

var median = compute.nanmedian( data, {
	'accessor': getValue
});
// returns 3
```
