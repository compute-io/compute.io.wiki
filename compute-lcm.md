#### [compute.lcm( arr[, accessor] )](https://github.com/compute-io/lcm)

Computes the [least common multiple](http://en.wikipedia.org/wiki/Least_common_multiple) (lcm) of two or more `integers`. 

``` javascript
var val = compute.lcm( [21, 6] );
// returns 42
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	{'x':8},
	{'x':12},
	{'x':16}
];

function getValue( d, i ) {
	return d.x;
}

var val = compute.lcm( data, getValue );
// returns 48
```

If provided an `array` with a length less than `2`, the method returns `null`.

__Note__: the method also provides a variadic interface. See [compute-lcm](https://github.com/compute-io/lcm) for additional details.
