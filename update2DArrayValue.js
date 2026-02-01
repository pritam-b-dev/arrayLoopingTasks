// ### Task 7
// Given a 2D array, update the value at second row first item to 99 and print the updated array.

// input:
// ```
// [
//   [1, 2],
//   [3, 4],
//   [5, 6]
// ]
// ```

// Expected Array:
// ```
// [
//   [1, 2],
//   [99, 4],
//   [5, 6]
// ]
// ```

let arr = [
  [1, 2],
  [3, 4],
  [5, 6],
];

for (val of arr) {
  if (val[0] === 3) {
    val[0] = 99;
  }
}
console.log(arr);
