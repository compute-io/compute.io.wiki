#### [compute.flatten( arr[, options] )](https://github.com/compute-io/flatten)

Flattens an `array`.

``` javascript
var arr = [ 1, [2, [3, [4, [ 5 ], 6], 7], 8], 9 ];

var out = compute.flatten( arr );
// returns [ 1, 2, 3, 4, 5, 6, 7, 8, 9 ]
```

For method `options`, such as limiting depth, deep copying, and function generation, see [compute-flatten](https://github.com/compute-io/flatten).
