<a name="hamdist"></a>
#### [compute.hamdist( a, b[, accessor] )](https://github.com/compute-io/hamming)

Computes the [Hamming distance](http://en.wikipedia.org/wiki/Hamming_distance) between two sequences of equal length.

``` javascript
var a = 'beep',
	b = 'boop';

var dist = compute.hamdist( a, b );
// returns 2

var c = [ 4, 2, 3, 4 ],
	d = [ 2, 4, 3, 1 ];

var dist = compute.hamdist( c, d );
// returns 3
```

To compute the [Hamming distance](http://en.wikipedia.org/wiki/Hamming_distance) between nested `array` values, provide an accessor `function` for accessing `array` values.

``` javascript
var a = [
	{'x':4},
	{'x':2},
	{'x':3},
	{'x':4}
];

var b = [
	[1,2],
	[2,4],
	[3,3],
	[4,1]
];

function getValue( d, i, j ) {
	if ( j === 0 ) {
		return d.x;
	}
	return d[ 1 ];
}

var dist = compute.hamdist( a, b, getValue );
// returns 3
```


<a name="tversky"></a>
#### [compute.tversky( a, b[, opts] )](https://github.com/compute-io/tversky-index)

Computes the [Tversky Index](http://en.wikipedia.org/wiki/Tversky_index) between two sequences.

``` javascript
var a = 'beep',
	b = 'boop';

var idx = compute.tversky( a, b );

var c = [ 4, 2, 3, 5, 7 ],
	d = [ 2, 4, 3, 1 ];

var idx = compute.tversky( c, d );
```
