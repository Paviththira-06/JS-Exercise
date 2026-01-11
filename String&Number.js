// Q1-Write a program to round a floating number to 2 decimals and display it with a currency symbol using template literals.
// Q2-Get a user’s full name and display it in uppercase without extra spaces.
// Q3-Format a receipt like:Item: Keyboard Price: Rs 250.00 (padEnd() for alignment.)
// Q4-Convert "123abc" safely to a number and handle NaN using Number.isNaN().
// Q5-Create a function that takes a list of product prices and returns the total with commas (e.g., 1,234.56).
// Q6-Clean unwanted characters from a text input like "hello@@world@@!".

// n & s=6
// object=11+7
// Array=11+11
// Regx=19

//Q-1 Program to round a floating number to 2 decimals and display it with a currency symbol using template literal
let price=100.234;
let rounded_price = price.toFixed(2);
console.log(`Rs${rounded_price}`);


//Q-2 Get a user’s full name and display it in uppercase without extra spaces
let f_name=prompt("enter your full name");
let F_Name=f_name.trim().toUpperCase();
console.log(`Your name: ${F_Name}`);
// trim() → removes spaces before and after the name
//  toUpperCase() → converts all letters to uppercase.
// Template literal → combine text and variables easily



//Convert "123abc" safely to a number and handle NaN using Number.isNaN()
let word = "123abc";
let NumberValue = Number(word);
console.log(isNaN(word));
console.log(typeof (word));

// Clean unwanted characters from a text input like "hello@@world@@!"
let text = "hello@@world@@!";
let TextNew = text.replace(/@/g, '');
console.log(TextNew);



let person = {
  name: "Paviththira",
  age: 21,
  IntroduceYou: function(person) {
    console.log(`Hi, I am ${person.name} and I am ${person.age} years old.`);
  },
  greetStudent: function(student) {
    console.log(`Hello ${student.name}, Welcome to the Coding School!`);
  }
};


let Student = { name: "Paviththira" };

person.IntroduceYou(person);
person.greetStudent(Student);

// Dot notation
console.log(person.name);

// // Bracket notation
console.log(person["age"]);



// Add new property
person.email = "Paviththira@gmail.com";
console.log(person);

// Remove a property
delete person.email;
console.log(person)

// Check Property Existence
console.log("name" in person); 
console.log(person.hasOwnProperty("age")); 
console.log("email" in person); 

// Merge Two Objects
let course = {
       courseName: "JavaScript"
};

let studentCourse = { ...student, ...course };
console.log(studentCourse);


// let x=10;
// console.log(x += 5);
// console.log(x +=8);

// var z=200;
// let y=120;
// if (z>y)
//     {console.log("it is big number")}
// else
//     {console.log("it is small number")}

// for (x=1 x<=10 x++);
//   console.log(x);