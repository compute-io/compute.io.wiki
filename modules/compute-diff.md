#### [compute.diff( arr )](https://github.com/compute-io/diff)

Calculates the differences between adjacent elements in an `array`.

``` javascript
var arr = [ 2, 1, 3, 4 ];

var diff = compute.diff( arr );
// returns [ 1, -2, -1 ]
```

Note: the length of the returned `array` is one less than the length of the original `array`.
