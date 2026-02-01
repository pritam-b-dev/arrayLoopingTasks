// ### Task 4

// Reverse the words of a sentence. Only the position of the word will be reversed. check out the output

// **Input:**
// `const statement = 'I am a hard working person'`

// **Output:**

// `'person working hard a am I'`
const statement = "I am a hard working person";
let res = [];
let newStatement = statement.split(" ");
for (let i = newStatement.length - 1; i >= 0; i--) {
  res.push(newStatement[i]);
}
console.log(res);
const reversedSentence = res.join(" ");
console.log(reversedSentence);
