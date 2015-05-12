#### [compute.pcorr( arr1[, arr2,...] )](https://github.com/compute-io/pcorr)

Computes a [correlation matrix](http://en.wikipedia.org/wiki/Correlation_and_dependence#Correlation_matrices) for one or more numeric arrays.

``` javascript
var x = [ 1, 2, 3, 4, 5 ],
	y = [ 5, 4, 3, 2, 1 ];

var mat = compute.pcorr( x, y );
// returns [[1,-1],[-1,1]]
```