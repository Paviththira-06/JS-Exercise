// Q1-Write a JavaScript statement to create an empty object named person.
// create an object called person with properties name and age.Then, create a function inside the object called IntroduceYou that takes a person object as a parameter and logs a message to the console.
// Create a function inside the person object called greetStudent that takes a student object as a parameter and logs this message:
// Write a JavaScript program to access object properties using dot notation and bracket notation.
// Write a JavaScript program to add a new property to an existing object.
// Add a new property email with the value "shan@example.com" to the person object.
// Write a JavaScript program to remove a property from an object using the delete keyword.
// Write a JavaScript program to check whether a property exists in an object using the in operator or hasOwnProperty() method.

// Create two objects, student and course, and merge them into a new object named studentCourse using the spread operator or Object.assign().

// Write a program to check if an object has a specific property named address.
// If it exists, log 'Address is there', otherwise log 'Address not found'.

// Create an object book with properties title, author, and year.
// Then convert it into a JSON string.

// Create an array of objects called students.
// Each object in the array should have the following properties:

// Property	Type	Example Value
// name	string	"Asha"
// age	number	21
// gpa	number	3.7


let person = {};


// Create an object called person with properties name and age.
person = {
  name: "John",
  age: 30,

  // Then, create a function inside the object called IntroduceYou that takes a person object as a parameter and logs a message.
  IntroduceYou: function(personObj) {
    console.log(`Hello, my name is ${personObj.name} and I am ${personObj.age} years old.`);
  },

  // Create a function inside the person object called greetStudent that takes a student object as a parameter and logs this message:
  greetStudent: function(studentObj) {
    console.log(`Hello, ${studentObj.name}! Welcome to the course.`);
  }
};

// Example usage of the methods:
person.IntroduceYou(person);
var student = { name: "Jane", age: 22 };
person.greetStudent(student);


// Write a JavaScript program to access object properties using dot notation and bracket notation.
let book = {
  title: " Galaxy",
  author: "john",
  year: 1999,
  "main genre": "Sci-Fi" // Property with a space needs bracket notation
};
console.log("Dot notation access:", book.title);
console.log("Bracket notation access:", book["author"]);
console.log("Bracket notation for special keys:", book["main genre"]);


// Write a JavaScript program to add a new property to an existing object.
// Add a new property email with the value "shan@example.com" to the person object.
person.email = "shan@example.com";
console.log("After adding email:", person.email);


// Write a JavaScript program to remove a property from an object using the delete keyword.
delete person.email;
console.log("After deleting email:", person.email); // Output: undefined


// Write a JavaScript program to check whether a property exists in an object using the in operator or hasOwnProperty() method.
console.log("Does 'name' exist in person? ('in' operator):", 'name' in person);
console.log("Does 'age' exist in person? (hasOwnProperty()):", person.hasOwnProperty('age'));


// Create two objects, student and course, and merge them into a new object named studentCourse using the spread operator or Object.assign().
let studentDetails = { studentName: "Jane Doe", grade: "A" };
let courseDetails = { courseName: "JavaScript 101", credits: 3 };

// Using the spread operator (modern ES6+ syntax)
let studentCourse = { ...studentDetails, ...courseDetails };
console.log("Merged object (studentCourse):", studentCourse);


// Write a program to check if an object has a specific property named address.
// If it exists, log 'Address is there', otherwise log 'Address not found'.
if (person.hasOwnProperty('address')) {
  console.log('Address is there');
} else {
  console.log('Address not found');
}


// Create an object book with properties title, author, and year.
// Then convert it into a JSON string.
let myBook = {
  title: "1984",
  author: "George Orwell",
  year: 1949
};
let bookJsonString = JSON.stringify(myBook);
console.log("Book object as JSON string:", bookJsonString);


// Create an array of objects called students.
// Each object in the array should have the following properties: name (string), age (number), gpa (number).
let students = [
  {
    name: "Asha",
    age: 21,
    gpa: 3.7
  },
  {
    name: "billgates",
    age: 22,
    gpa: 3.5
  },
  {
    name: "john",
    age: 20,
    gpa: 3.9
  }
];

console.log("Array of students:", students);




// Create an object representing a student and destructure name and age.
var student = {
  name: "Alice",
  age: 25
};

// Destructuring assignment
const { name, age } = student;
console.log(`Student name: ${name}, Age: ${age}`);


// Use shorthand syntax to create an object inside a function.
function createPerson(name, age) {
  // Shorthand syntax: property names match variable names
  return { name, age };
}

const newPerson = createPerson("Bob", 40);
console.log("Object created with shorthand syntax:", newPerson);


// Clone and update an object using the spread operator {...}.
const originalUser = { id: 101, status: "active", role: "user" };

// Clone and update 'status' to 'inactive'
const updatedUser = { ...originalUser, status: "inactive" };
console.log("Updated user object:", updatedUser);


// Convert an object to array using Object.entries() and back using Object.fromEntries().
const settings = { theme: 'dark', fontSize: 16, notifications: true };

// Object to Array of key/value pairs
const settingsArray = Object.entries(settings);
console.log("Object converted to Array (Object.entries):", settingsArray);

// Array back to Object
const settingsObject = Object.fromEntries(settingsArray);
console.log("Array converted back to Object (Object.fromEntries):", settingsObject);


// Write a method inside an object that calculates tax based on salary.
const payroll = {
  employeeName: "Charlie",
  salary: 60000,
  calculateTax: function() {
    // Simple 20% tax calculation
    const taxRate = 0.20;
    return this.salary * taxRate;
  }
};

const taxAmount = payroll.calculateTax();
console.log(`Tax for ${payroll.employeeName}: $${taxAmount}`);


// Use optional chaining to access a nested property safely.
const userProfile = {
  id: 1,
  details: {
    address: {
      city: "New York"
    }
  }
};

// Access zipCode safely. If any property in the chain is undefined, it returns undefined instead of throwing an error.
const zipCode = userProfile.details.address.zipCode?.value; 
const city = userProfile.details.address?.city;

console.log("Accessing missing zipCode with optional chaining:", zipCode); // Output: undefined
console.log("Accessing existing city with optional chaining:", city); // Output: New York


// Merge two objects (e.g., user info and contact info).
const userInfo = { firstName: "lux", lastName: "david" };
const contactInfo = { phone: "09555-1234", email: "david@example.com" };

// Merging using the spread operator
const fullProfile = { ...userInfo, ...contactInfo };
console.log("Merged full profile:", fullProfile);



