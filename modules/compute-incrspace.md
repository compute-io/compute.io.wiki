#### [compute.incrspace( start, stop[, increment] )](https://github.com/compute-io/incrspace)

Generates a linearly spaced numeric `array`. If an `increment` is not provided, the default `increment` is `1`.

``` javascript
var arr = compute.incrspace( 0, 11, 2 );
// returns [ 0, 2, 4, 6, 8, 10 ]
```