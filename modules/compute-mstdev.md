#### [compute.mstdev( arr, window )](https://github.com/compute-io/mstdev)

Computes a moving (sliding window) sample standard deviation over a numeric `array`.

``` javascript
var data = [ 1, 5, 0, 10, 2 ];

var arr = compute.mstdev( data, 3 );
// returns [ ~2.6, 5, ~5.3 ]
```
