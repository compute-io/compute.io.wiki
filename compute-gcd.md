#### [compute.gcd( arr[, accessor] )](https://github.com/compute-io/gcd)

Computes the [greatest common divisor](http://en.wikipedia.org/wiki/Greatest_common_divisor) (gcd) of two or more `integers`. 

``` javascript
var val = compute.gcd( [48, 18] );
// returns 6
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	{'x':48},
	{'x':18},
	{'x':30}
];

function getValue( d, i ) {
	return d.x;
}

var val = compute.gcd( data, getValue );
// returns 6
```

If provided an `array` with a length less than `2`, the method returns `null`.

__Note__: the method also provides a variadic interface. See [compute-gcd](https://github.com/compute-io/gcd) for additional details.

