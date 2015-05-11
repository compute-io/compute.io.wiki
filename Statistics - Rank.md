<a name="median"></a>
#### [compute.median( arr[, opts] )](https://github.com/compute-io/median)

Computes the median of an `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var median = compute.median( data );
// returns 3
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var data = [ 2, 2, 3, 4, 7 ];

var median = compute.median( data, {
	'sorted': true	
});
// returns 3
```

For object `arrays`, provide an accessor `function` for accessing numeric `array` values

``` javascript
var data = [
	[1,2],
	[2,4],
	[3,2],
	[4,7],
	[5,3]
];

function getValue( d ) {
	return d[ 1 ];
}

var median = compute.median( data, {
	'accessor': getValue
});
// returns 3
```


<a name="nanmedian"></a>
#### [compute.nanmedian( arr[, opts] )](https://github.com/compute-io/nanmedian)

Computes the median of an `array` ignoring non-numeric values.

``` javascript
var data = [ 2, null, 4, 2, NaN, 7, 3 ];

var median = compute.nanmedian( data );
// returns 3
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var data = [ 2, null, 2, 3, NaN, 4, 7 ];

var median = compute.nanmedian( data, {
	'sorted': true	
});
// returns 3
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	[1,2],
	[2,null],
	[3,4],
	[4,2],
	[5,NaN],
	[6,7],
	[7,3]
];

function getValue( d ) {
	return d[ 1 ];
}

var median = compute.nanmedian( data, {
	'accessor': getValue
});
// returns 3
```


<a name="quantile"></a>
#### [compute.quantile( arr, p[, opts] )](https://github.com/compute-io/quantile)

Computes a quantile for a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var q = compute.quantile( data, 0.25 );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var opts = {
	'sorted': true
};

var data = [ 2, 2, 3, 4, 7 ];

var q = compute.quantile( data, 0.25, opts );
```


<a name="quantiles"></a>
#### [compute.quantiles( arr, num[, opts] )](https://github.com/compute-io/quantiles)

Computes quantiles for a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var arr = compute.quantiles( data, 3 );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var opts = {
	'sorted': true
};

var data = [ 2, 2, 3, 4, 7 ];

var arr = compute.quantiles( data, 2, opts );
```



<a name="nanquantiles"></a>
#### [compute.nanquantiles( arr, num[, opts] )](https://github.com/compute-io/nanquantiles)

Computes quantiles for an `array` ignoring non-numeric values. `num` specifies the number of quantiles to compute.

``` javascript
var data = [ 2, 4, null, 2, 7, NaN, 3 ];

var arr = compute.nanquantiles( data, 3 );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var opts = {
	'sorted': true
};

var data = [ 2, 2, null, 3, 4, NaN, 7 ];

var arr = compute.nanquantiles( data, 2, opts );
// returns [ 2, 3, 7 ]
```

For object `arrays`, provide an accessor `function` for accessing `array` values

``` javascript
var data = [
	[1,2],
	[2,2],
	[3,null],
	[4,3],
	[5,4],
	[6,NaN],
	[7,7]
];

function getValue( d ) {
	return d[ 1 ];
}

var opts = {
	'sorted': true,
	'accessor': getValue
};

var arr = compute.nanquantiles( data, 2, opts );
// returns [2, 3, 7 ]
```



<a name="iqr"></a>
#### [compute.iqr( arr[, opts] )](https://github.com/compute-io/iqr)

Computes the interquartile range of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var iqr = compute.iqr( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.


<a name="idr"></a>
#### [compute.idr( arr[, opts] )](https://github.com/compute-io/idr)

Computes the interdecile range of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var idr = compute.idr( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.


<a name="midrange"></a>
#### [compute.midrange( arr[, sorted] )](https://github.com/compute-io/midrange)

Computes the mid-range (mid-extreme) of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var mr = compute.midrange( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` flag to `true`.


<a name="midhinge"></a>
#### [compute.midhinge( arr[, opts] )](https://github.com/compute-io/midhinge)

Computes the midhinge of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var mh = compute.midhinge( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.


<a name="midsummary"></a>
#### [compute.midsummary( arr, n[, opts] )](https://github.com/compute-io/midsummary)

Computes the *n*% midsummary of a numeric `array`. `n` exists on the interval `[0.0, 0.50]` and specifies the proportion of values to discard in the distribution tails.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var ms = compute.midsummary( data, 0.25 );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.



<a name="midmean"></a>
#### [compute.midmean( arr[, sorted] )](https://github.com/compute-io/midmean)

Computes the midmean of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var mm = compute.midmean( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` flag to `true`.


<a name="lmidmean"></a>
#### [compute.lmidmean( arr[, sorted] )](https://github.com/compute-io/lmidmean)

Computes the lower midmean of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3, 7, 5 ];

var lmm = compute.lmidmean( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` flag to `true`.


<a name="umidmean"></a>
#### [compute.umidmean( arr[, sorted] )](https://github.com/compute-io/umidmean)

Computes the upper midmean of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3, 7, 5 ];

var umm = compute.umidmean( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` flag to `true`.


<a name="truncmean"></a>
#### [compute.truncmean( arr, discard[, opts] )](https://github.com/compute-io/truncmean)

Computes the [truncated mean](http://en.wikipedia.org/wiki/Truncated_mean) of an `array`. The `discard` parameter specifies how many values are excluded from both ends of the input `array` when computing the statistic. `discard` may either be expressed as a percentage on the interval `[0,0.5]` or as an `integer` less than half the input `array` length.

``` javascript
var data = [ 2, 4, 5, 3, 8, 2, 4, 4, 100, 0 ];

var mu = compute.truncmean( data, 0.1 );
// returns 4
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` option to `true`.

``` javascript
var data = [ 0, 2, 2, 3, 4, 4, 4, 5, 8, 100 ];

var mu = compute.truncmean( data, 2, {
	'sorted': true
});
// returns ~3.67
```

For non-numeric `arrays`, provide an accessor `function` for accessing numeric `array` values.

``` javascript
var data = [
    {'x':2},
    {'x':4},
    {'x':5},
    {'x':3},
    {'x':8},
    {'x':2},
    {'x':4},
    {'x':4},
    {'x':100},
    {'x':0}
];

function getValue( d ) {
	return d.x;
}

var mu = compute.truncmean( data, 0.1, {
	'accessor': getValue
});
// returns 4
```

For additional options, see [compute-truncmean](https://github.com/compute-io/truncmean).


<a name="trimean"></a>
#### [compute.trimean( arr[, opts] )](https://github.com/compute-io/trimean)

Computes the trimean of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

var trimean = compute.trimean( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` options flag to `true`.
