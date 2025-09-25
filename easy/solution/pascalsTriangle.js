function generate(numRows) {
  let res = [];

  // The very first row is always [1]
  if (numRows >= 1) res.push([1]);

  // The second row is always [1, 1]
  if (numRows >= 2) res.push([1, 1]);

  // Build each row starting from the 3rd row (index 2)
  for (let i = 2; i < numRows; i++) {
    let first = 1;  // first number in a row is always 1
    let last = 1;   // last number in a row is always 1

    // previous row in the triangle
    let prevArr = res[i - 1];

    // Special case: if the row above has only 2 numbers (like [1,1])
    // then the new row is [1, 2, 1]
    if (prevArr.length === 2) {
      res.push([first, first + last, last]);
    } else {
      // Otherwise, calculate the "middle" numbers by adding neighbors
      let left = 0;
      let right = 1;
      let add = [];

      // Walk through the previous row, adding pairs of numbers
      while (right < prevArr.length) {
        add.push(prevArr[left] + prevArr[right]);
        left++;
        right++;
      }

      // New row is: first 1, then all the middle sums, then last 1
      res.push([first, ...add, last]);
    }
  }

  return res;
}

// Example: build 5 rows of Pascal's Triangle
console.log(generate(5));
