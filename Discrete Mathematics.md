<a name="gcd"></a>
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



<a name="lcm"></a>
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
