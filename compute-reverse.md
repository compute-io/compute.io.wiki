#### [compute.reverse( arr[, opts] )](https://github.com/compute-io/reverse)

Reverses an `array`.

``` javascript
var arr = [ 1, 2, 3, 4 ];

var out = compute.reverse( arr );
// returns [ 4, 3, 2, 1 ]
```

By default, the input `array` is __mutated__. To return a new `array`, set the `copy` option to `true`.

``` javascript
var arr = [ 1, 2, 3, 4 ];

var out = compute.reverse( arr, {
	'copy': true
});
// returns [ 4, 3, 2, 1 ];

console.log( arr === out );
// returns false
```