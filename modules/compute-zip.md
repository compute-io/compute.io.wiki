#### [compute.zip( arr1, arr2,...[, opts] )](https://github.com/compute-io/zip)

Returns an `array` of `arrays`, where the ith element (tuple) in the returned `array` contains the ith elements of the input `arrays`.

``` javascript
var zipped = compute.zip( [1,2], ['a','b'] );
// returns [ [1,'a'], [2,'b'] ]
```

For function `options`, see the [compute-zip](https://github.com/compute-io/zip) module.


