- [reverse](#reverse)
- [shuffle](#shuffle)
- [circshift](#circshift)

---
<a name="reverse"></a>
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


===
<a name="shuffle"></a>
#### [compute.shuffle( arr )](https://github.com/compute-io/shuffle)

Generates a random permutation of (shuffles) an `array` in place.

``` javascript
var arr = [ 1, 2, 3, 4 ];

compute.shuffle( arr );
```

Note: the `array` is mutated.


===
<a name="circshift"></a>
#### [compute.circshift( x, k )](https://github.com/compute-io/circshift)

Circularly shifts elements/characters. `x` may be an `array` or a `string`. `k` is an `integer` specifying the number of positions to shift. The sign of `k` specifies the shift direction.

``` javascript
compute.circshift( [1,2,3,4,5], 2 );
// returns [4,5,1,2,3]

var str = compute.circshift( 'beepboop', -3 );
// returns 'pboopbee'
```

Note: if provided an `array`, the `array`, is mutated.

