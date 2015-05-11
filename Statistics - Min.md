<a name="min"></a>
#### [compute.min( arr )](https://github.com/compute-io/min)

Computes the minimum value of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var min = compute.min( data );
// returns 2
```

<a name="argmin"></a>
#### [compute.argmin( arr )](https://github.com/compute-io/argmin)

Computes the minimum value of a numeric `array` and returns the corresponding `array` indices.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var idx = compute.argmin( data );
// returns [0,2]
```

<a name="nanmin"></a>
#### [compute.nanmin( arr )](https://github.com/compute-io/nanmin)

Computes the minimum value of an `array` ignoring non-numeric values.

``` javascript
var data = [ null, 2, 4, 2, null, 7, 3 ];

var min = compute.nanmin( data );
// returns 2
```


<a name="argnanmin"></a>
#### [compute.argnanmin( arr )](https://github.com/compute-io/argnanmin)

Computes the minimum value of an `array` ignoring non-numeric values and returns the corresponding `array` indices.

``` javascript
var data = [ null, 2, 4, 2, null, 7, 3 ];

var idx = compute.argnanmin( data );
// returns [1,3]
```


<a name="incrmin"></a>
#### [compute.incrmin()](https://github.com/compute-io/incrmin)

Returns a method to compute a minimum value incrementally.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var min = compute.incrmin(),
	m;

for ( var i = 0; i < data.length; i++ ) {
	m = min( data[ i ] );
	console.log( m );
}
console.log( min() );
```

<a name="mmin"></a>
#### [compute.mmin( arr, window )](https://github.com/compute-io/mmin)

Computes a moving minimum over a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var arr = compute.mmin( data, 2 );
```


<a name="cmin"></a>
#### [compute.cmin( arr )](https://github.com/compute-io/cmin)

Computes the cumulative minimum of a numeric `array`.

``` javascript
var data = [ 7, 4, 2, 4, 3 ];

var arr = compute.cmin( data );
```