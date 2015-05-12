#### [compute.mprod( arr, window[, accessor] )](https://github.com/compute-io/mprod)

Computes a moving product over an `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var arr = compute.mprod( data, 2 );
// returns [ 8, 8, 14, 21 ]
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	[2],
	[1],
	[3]
];

function getValue( d ) {
	return d[ 0 ];
}

var arr = compute.mprod( data, 2, getValue );
// returns [ 2, 3 ]
```
