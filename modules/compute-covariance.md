#### [compute.covariance( arr1[, arr2,...,opts] )](https://github.com/compute-io/covariance)

Computes the [covariance](http://en.wikipedia.org/wiki/Covariance) between one or more numeric arrays.

``` javascript
var x = [ 1, 2, 3, 4, 5 ],
	y = [ 5, 4, 3, 2, 1 ];

var mat = compute.covariance( x, y );
// returns [[2.5,-2.5],[-2.5,2.5]]
```

For method options, see [compute-covariance](https://github.com/compute-io/covariance).
