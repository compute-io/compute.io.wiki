#### [compute.circshift( x, k )](https://github.com/compute-io/circshift)

Circularly shifts elements/characters. `x` may be an `array` or a `string`. `k` is an `integer` specifying the number of positions to shift. The sign of `k` specifies the shift direction.

``` javascript
compute.circshift( [1,2,3,4,5], 2 );
// returns [4,5,1,2,3]

var str = compute.circshift( 'beepboop', -3 );
// returns 'pboopbee'
```

Note: if provided an `array`, the `array`, is mutated.
