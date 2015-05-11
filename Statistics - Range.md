<a name="range"></a>
#### [compute.range( arr[, accessor] )](https://github.com/compute-io/range)

Computes the arithmetic range of an `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var range = compute.range( data );
// returns [2,7]
```

For object `arrays`, provide an accessor `function` for accessing `array` values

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

var range = compute.range( data, getValue );
// returns [2,7]
```



<a name="nanrange"></a>
#### [compute.nanrange( arr[, accessor] )](https://github.com/compute-io/nanrange)

Computes the arithmetic range of an `array` ignoring non-numeric values.

``` javascript
var data = [ 2, null, 4, 2, NaN, 7, 3 ];

var range = compute.nanrange( data );
// returns [2,7]
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	[1,2],
	[2,null],
	[3,4],
	[5,2],
	[6,NaN],
	[7,7],
	[8,3]
];

function getValue( d ) {
	return d[ 1 ];
}

var range = compute.nanrange( data, getValue );
// returns [2,7]
```
