#### [compute.dims( arr[, max] )](https://github.com/compute-io/dims)

Computes `array` dimensions, including nested `arrays`.

``` javascript
var data, d;

data = [ 1, 2 ];
d = compute.dims( data );
// returns [2]

data = [ [1,2], [1,2] ];
d = compute.dims( data );
// returns [2,2]
```

To limit the number of dimensions returned, set the `max` option.
