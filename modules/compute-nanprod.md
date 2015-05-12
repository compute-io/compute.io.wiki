#### [compute.nanprod( arr[, accessor] )](https://github.com/compute-io/nanprod)

Computes the product of an `array` ignoring any non-numeric values.

``` javascript
var data = [ 2, NaN, 4, 2, 7, NaN, 3 ];

var prod = compute.nanprod( data );
// returns 336
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	{'x':2},
	{'x':NaN},
	{'x':'beep'},
	{'x':1},
	{'x':3}
];

function getValue( d ) {
	return d.x;
}

var prod = compute.nanprod( data, getValue );
// returns 6
```
