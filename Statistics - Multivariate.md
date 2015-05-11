<a name="covariance"></a>
#### [compute.covariance( arr1[, arr2,...,opts] )](https://github.com/compute-io/covariance)

Computes the [covariance](http://en.wikipedia.org/wiki/Covariance) between one or more numeric arrays.

``` javascript
var x = [ 1, 2, 3, 4, 5 ],
	y = [ 5, 4, 3, 2, 1 ];

var mat = compute.covariance( x, y );
// returns [[2.5,-2.5],[-2.5,2.5]]
```

For method options, see [compute-covariance](https://github.com/compute-io/covariance).



<a name="pcorr"></a>
#### [compute.pcorr( arr1[, arr2,...] )](https://github.com/compute-io/pcorr)

Computes a [correlation matrix](http://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices) for one or more numeric arrays.

``` javascript
var x = [ 1, 2, 3, 4, 5 ],
	y = [ 5, 4, 3, 2, 1 ];

var mat = compute.pcorr( x, y );
// returns [[1,-1],[-1,1]]
```
