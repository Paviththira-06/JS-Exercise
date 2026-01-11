
let numbers = [1, 2, 36, 7];

// 1. Access First and Last Elements
console.log("First element:", numbers[0]);
console.log("Last element:", numbers[numbers.length - 1]);


// 2. Add Elements (at end and beginning)
// Push to end
numbers.push(99);
// Unshift to beginning
numbers.unshift(0);
console.log("Array after adding elements:", numbers); // [0, 1, 2, 36, 7, 99]


// 3. Remove Elements (first and last)
numbers.shift(); // removes 0 from the beginning
numbers.pop();   // removes 99 from the end
console.log("Array after removing elements:", numbers); // [1, 2, 36, 7]


// 4. Loop Through Array (for loop)
console.log("Looping with for loop:");
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}


// 5. Use forEach()
console.log("Looping with forEach():");
numbers.forEach(function(number) {
  console.log(number);
});


// 6. Find Maximum and Minimum
console.log("Maximum value:", Math.max(...numbers));
console.log("Minimum value:", Math.min(...numbers));


// 7. Check for Element (36 exists?)
console.log("Does 36 exist?:", numbers.includes(36)); // true
console.log("Does 100 exist?:", numbers.includes(100)); // false


// 8. Sum of Elements (using reduce for demonstration)
const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Sum of elements:", sum);


// 9. Sort Array (ascending order)
// Note: sort modifies the array in place. It needs a comparator function for numbers.
const sortedNumbers = [...numbers].sort((a, b) => a - b);
console.log("Sorted array (ascending):", sortedNumbers);


// 10. Reverse Array (using spread to not modify original)
const reversedNumbers = [...numbers].reverse();
console.log("Reversed array:", reversedNumbers);


// 11. Filter Numbers (greater than 5)
const filteredNumbers = numbers.filter(number => number > 5);
console.log("Numbers greater than 5:", filteredNumbers); // [36, 7]



// 1. Create and Access Arrays Sample Array: [10, 15, 20, 25, 30] Access the first and last element.
var sampleArray = [10, 15, 20, 25, 30];
console.log("Part 2 - First element:", sampleArray[0]);
// Using the modern .at() method for the last element:
console.log("Part 2 - Last element using .at(-1):", sampleArray.at(-1));


// 2. Filter and Find Sample Array: [10, 15, 20, 25, 30] Filter the array to return only even numbers.
const evenNumbers = sampleArray.filter(number => number % 2 === 0);
console.log("Even numbers in sample array:", evenNumbers); // [10, 20, 30]


// 3. Find the student with grade "A". Sample Array:
const students = [ { name: 'Alice', grade: 'B' }, { name: 'Bob', grade: 'A' }, { name: 'Charlie', grade: 'C' } ];
const studentWithAnA = students.find(student => student.grade === 'A');
console.log("Student with grade A:", studentWithAnA);


// 4. Calculate the sum of all numbers using reduce(). Sample Array: [10, 15, 20, 25, 30]
const sumReduce = sampleArray.reduce((acc, curr) => acc + curr, 0);
console.log("Sum using reduce():", sumReduce);


// 5. Merge the two arrays using the spread operator. Sample Arrays: [1,2,3] and [4,5,6]
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const mergedArray = [...arr1, ...arr2];
console.log("Merged array using spread:", mergedArray);


// 6. Extract the first two elements using destructuring. Sample Array: [100, 200, 300, 400]
const [first, second, ...rest] = [100, 200, 300, 400];
console.log(`Destructured first two: ${first}, ${second}`);


// 7. Flatten the nested array using flat(). Sample Array: [[1,2],[3,4],[5,6]]
const nestedArray = [[1, 2], [3, 4], [5, 6]];
const flatArray = nestedArray.flat();
console.log("Flattened array:", flatArray);


// 8. Rest Parameter Create a function average(...scores) that returns the average of any number of scores.
function average(...scores) {
  if (scores.length === 0) return 0;
  const total = scores.reduce((acc, score) => acc + score, 0);
  return total / scores.length;
}
console.log("Average of scores:", average(10, 20, 30, 40)); // 25


// 9. Check if the number 25 exists in the array using includes(). Sample Array: [10, 15, 20, 25, 30]
const checkArray = [10, 15, 20, 25, 30];
console.log("Does 25 exist in checkArray?:", checkArray.includes(25));


// 10. Convert the string to an array of characters using Array.from(). Sample String: 'HELLO'
const helloString = 'HELLO';
const charArray = Array.from(helloString);
console.log("String converted to array:", charArray); // ['H', 'E', 'L', 'L', 'O']


// Access the last element using .at(-1). Sample Array: [5,10,15,20,25]
const sampleArray = [5, 10, 15, 20, 25];

const lastElement = sampleArray.at(-1);

console.log("The last element of the array is:", lastElement); // Output: 25
