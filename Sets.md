<a name="unique"></a>
#### [compute.unique( arr[, sorted] )](https://github.com/compute-io/unique)

Removes duplicate values to determine the subset containing all unique values of a numeric `array`.

``` javascript
var data = [ 2, 4, 2, 7, 3 ];

compute.unique( data );
```

If the input `array` is already sorted in __ascending__ order, set the `sorted` flag to `true`.

Note: mutates the input `array`.
