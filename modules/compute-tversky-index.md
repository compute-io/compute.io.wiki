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
