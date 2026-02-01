// Given an array of student objects, print each student’s name and marks.

// ```
// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]
// ```

// # Expected ooutput:
// ```
// John scored 85
// Alice scored 90
// ```

let studentsArr = [
  { name: "John", marks: 85 },
  { name: "Alice", marks: 90 },
];

for (val of studentsArr) {
  console.log(val.name + " scored " + val.marks);
}
