<a name="max"></a>
#### [compute.max( arr )](https://github.com/compute-io/max)

Computes the maximum value of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var max = compute.max( data );
// returns 7
```



<a name="argmax"></a>
#### [compute.argmax( arr )](https://github.com/compute-io/argmax)

Computes the maximum value of a numeric `array` and returns the corresponding `array` indices.

``` javascript
var data = [ 2, 4, 2, 7, 7, 3 ];

var idx = compute.argmax( data );
// returns [3,4]
```


<a name="nanmax"></a>
#### [compute.nanmax( arr )](https://github.com/compute-io/nanmax)

Computes the maximum value of a numeric `array` ignoring non-numeric values.

``` javascript
var data = [ -2, -4, null, -2, null, -7, -3 ];

var max = compute.nanmax( data );
// returns -2
```


<a name="argnanmax"></a>
#### [compute.argnanmax( arr )](https://github.com/compute-io/argnanmax)

Computes the maximum value of an `array` ignoring non-numeric values and returns the corresponding `array` indices.

``` javascript
var data = [ null, -2, -4, -2, null, -7, -3 ];

var idx = compute.argnanmax( data );
// returns [1,3]
```


<a name="incrmax"></a>
#### [compute.incrmax()](https://github.com/compute-io/incrmax)

Returns a method to compute a maximum value incrementally.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var max = compute.incrmax(),
	m;

for ( var i = 0; i < data.length; i++ ) {
	m = max( data[ i ] );
	console.log( m );
}
console.log( max() );
```

<a name="mmax"></a>
#### [compute.mmax( arr, window )](https://github.com/compute-io/mmax)

Computes a moving maximum over a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var arr = compute.mmax( data, 2 );
```


<a name="cmax"></a>
#### [compute.cmax( arr )](https://github.com/compute-io/cmax)

Computes the cumulative maximum of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var arr = compute.cmax( data );
```
