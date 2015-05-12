#### [compute.mvariance( arr, window )](https://github.com/compute-io/mvariance)

Computes a moving (sliding window) sample variance over a numeric `array`.

``` javascript
var data = [ 1, 5, 0, 10, 2 ];

var arr = compute.mvariance( data, 3 );
// returns [ 7, 25, 28 ]
```