#### [compute.find( arr, [opts,] clbk )](https://github.com/compute-io/find)

Finds `array` elements which satisfy a test condition.

``` javascript
var arr = [ 2, 1, 3, 4 ];

var opts = {
	'k': -2,
	'returns': '*'
};

function condition( val ) {
	return val < 4;
}

var results = compute.find( arr, opts, condition );
// returns [ [2,3], [1,1] ]
```

For further documentation, see the [compute-find](https://github.com/compute-io/find) module.

