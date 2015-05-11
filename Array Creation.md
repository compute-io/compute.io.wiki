* [linspace](#linspace)
* [incrspace](#incrspace)
* [indexspace](#indexspace)
* [logspace](#logspace)
* [datespace](#datespace)
* [incrdatespace](#incrdatespace)
* [zip](#zip)
* [unzip](#unzip)


---
<a name="linspace"></a>
#### [compute.linspace( start, stop[, length] )](https://github.com/compute-io/linspace)

Generates a linearly spaced numeric `array`. If a `length` is not provided, the default output `array` length is `100`.

``` javascript
var arr = compute.linspace( 0, 100, 6 );
// returns [ 0, 20, 40, 60, 80, 100 ]
```

===
<a name="incrspace"></a>
#### [compute.incrspace( start, stop[, increment] )](https://github.com/compute-io/incrspace)

Generates a linearly spaced numeric `array`. If an `increment` is not provided, the default `increment` is `1`.

``` javascript
var arr = compute.incrspace( 0, 11, 2 );
// returns [ 0, 2, 4, 6, 8, 10 ]
```


===
<a name="indexspace"></a>
#### [compute.indexspace( str, len )](https://github.com/compute-io/indexspace)

Generates a linearly spaced index `array` from a subsequence `string`. `len` specifies the output index `array` length.

``` javascript
var arr = compute.indexspace( ':', 5 );
// returns [ 0, 1, 2, 3, 4 ]

arr = compute.indexspace( '2:', 5 );
// returns [ 2, 3, 4 ]

arr = compute.indexspace( '1:4:2', 5 );
// returns [ 1, 3 ]

arr = compute.indexspace( '-3:', 5 );
// returns [ 2, 3, 4 ];

arr = compute.indexspace( ':-2', 5 );
// returns [ 0, 1, 2 ]

arr = compute.indexspace( ':', 0 );
// returns []
```

The subsequence `string` syntax is similar to Python's [slice](https://docs.python.org/2/tutorial/introduction.html) notation.

``` javascript
var str = '<start>:<stop>:<increment>';
```

The method also recognizes the `end` keyword, which refers to the last index; i.e., `len-1`. If specified as the `stop` index, `end` is __inclusive__ and equivalent to `<start>::<increment>`.

``` javascript
arr = compute.indexspace( 'end::-1', 5 );
// returns [ 4, 3, 2, 1, 0 ]

arr = compute.indexspace( ':end', 5 );
// returns [ 0, 1, 2, 3, 4 ]
```

Basic arithmetic (subtraction and division) may be performed on the `end` keyword. The result from division is __rounded up__ to the next integer.

``` javascript
arr = compute.indexspace( 'end-2::-1', 5 );
// returns [ 2, 1, 0 ];

arr = compute.indexspace( ':end/2', 5 );
// returns [ 0, 1 ]
```

For further details about syntax and additional examples, see [compute-indexspace](https://github.com/compute-io/indexspace).



===
<a name="logspace"></a>
#### [compute.logspace( a, b[, length] )](https://github.com/compute-io/logspace)

Generates a logarithmically spaced numeric `array`. If a `length` is not provided, the default output `array` length is `10`.

``` javascript
var arr = compute.logspace( 0, 2, 6 );
// returns [ 1, ~2.5, ~6.31, ~15.85, ~39.81, 100 ]
```


===
<a name="datespace"></a>
#### [compute.datespace( start, stop[, length, opts] )](https://github.com/compute-io/datespace)

Generates an `array` of linearly spaced [`Date`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) objects. If a `length` is not provided, the default output `array` length is `100`.

``` javascript
var stop = '2014-12-02T07:00:54.973Z',
	start = new Date( stop ) - 60000;

var arr = compute.datespace( start, stop, 6 );
/* returns [
	'Mon Dec 01 2014 22:59:54 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:06 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:18 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:30 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:42 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:54 GMT-0800 (PST)'
]
*/
```

For function `options`, see the [compute-datespace](https://github.com/compute-io/datespace) module.


===
<a name="incrdatespace"></a>
#### [compute.incrdatespace( start, stop[, increment, opts] )](https://github.com/compute-io/incrdatespace)

Generates an `array` of linearly spaced [`Date`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) objects. If an `increment` is not provided, the default `increment` is `day`.

``` javascript
var stop = '2014-12-02T07:00:54.973Z',
	start = new Date( stop ) - 60000;

var arr = compute.incrdatespace( start, stop, '8sec' );
/* returns [
	'Mon Dec 01 2014 22:59:54 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:06 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:18 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:30 GMT-0800 (PST)',
	'Mon Dec 01 2014 23:00:42 GMT-0800 (PST)'
]
*/
```

For function `options`, see the [compute-incrdatespace](https://github.com/compute-io/incrdatespace) module.


===
<a name="zip"></a>
#### [compute.zip( arr1, arr2,...[, opts] )](https://github.com/compute-io/zip)

Returns an `array` of `arrays`, where the ith element (tuple) in the returned `array` contains the ith elements of the input `arrays`.

``` javascript
var zipped = compute.zip( [1,2], ['a','b'] );
// returns [ [1,'a'], [2,'b'] ]
```

For function `options`, see the [compute-zip](https://github.com/compute-io/zip) module.



==
<a name="unzip"></a>
#### [compute.unzip( arr[, idx] )](https://github.com/compute-io/unzip)

Unzips a [zipped array](https://github.com/compute-io/zip) (i.e., a nested `array` of tuples).

``` javascript
var arr = [ [1,'a',3], [2,'b',4] ];

var out = compute.unzip( arr );
// returns [ [1,2], ['a','b'], [3,4] ];
```

To unzip specific tuple elements, you can provide an `array` of indices as an optional second argument.

``` javascript
var arr = [ [1,'a',3], [2,'b',4] ];

var out = compute.unzip( arr, [0,2] );
// returns [ [1,2], [3,4] ];
```
