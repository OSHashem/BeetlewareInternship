// If-Else Statements Examples

// Example 
let yourage = 0;

if(yourage > 100) {
    console.log("Are you a ghost?");
}
else if (yourage == 0) {
    console.log("You are just born!");// only this block will execute if age is exactly 0
}
else if (yourage >= 18) {
    console.log("You are old enough to join.");
}
else {
    console.log("You must be 18 or older to join.");
}


//////////////////////////////////////////////////////////////////

// Ternary Operator is a Shortcut for If-Else Statements 
// Condition ? expressionIfTrue : expressionIfFalse

// example
let yourAge = 21;
yourAge >= 18 ? console.log("You are an adult.") : console.log("You are a minor.");
 
let isMember = true;
let discount = isMember ? 0.1 : 0;
console.log(`Your discount is ${discount * 100}%`);

//////////////////////////////////////////////////////////////////

// Switch

// example 
let day = 1;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log(`${day} is not a day`);
}

//////////////////////////////////////////////////////////////////

// For Loops

// example
for (let i = 2; i <= 10; i+=2) {
    console.log(`Iteration number: ${i}`);
}

//////////////////////////////////////////////////////////////////

//  While Loops

// example 1
let loggedIn = false;
let username;
let password;

while(!loggedIn){
    username = window.prompt(`Enter your username`);
    password = window.prompt(`Enter your password`);

    if(username === "myUsername" && password === "myPassword"){
        loggedIn = true;
        console.log("You are logged in!");
    }
    else{
        console.log("Invalid credentials! Please try again");
    }
}

// example
let user;

do {//Will execute at least once then check the condition
    user = prompt("Enter your username (at least 3 characters): ");
}
while (user === "" || user === null);


///////////////////////////////////////////////////////////////////

// Array

// example
let fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits[0]);// Output: Apple

fruits[1] = "Blueberry"; // Modifying an element
console.log(fruits[1]); // Output: Blueberry

fruits.push("Date"); // Adding an element to the end
console.log(fruits); // Output: ["Apple", "Blueberry", "Cherry", "Date"]

fruits.unshift("Mango"); // Adding an element to the beginning
console.log(fruits); // Output: ["Mango", "Apple", "Blueberry", "Cherry", "Date"]

console.log(`Number of fruits: ${fruits.length}`); // Output: 5

//Looping through an array
for (let fruit of fruits) {
    console.log(fruit);
}

fruits.sort().reverse(); // reverted sort alphabetically 
console.log(fruits); // Output: ["Date", "Cherry", "Blueberry", "Apple", "Mango"]

// example 2 (Map function) accepts a function as an argument and applies it to each element of the array, returning a new array with the results.
let numbers = [1, 2, 3, 4, 5];

let squaredNumbers = numbers.map(square);// creating a new array with new squared values

function square(num) {
    return num * num;
};

console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]

// example 3 (Map function)
const dates = ['2024-01-01', '2024-02-14', '2024-12-25'];
const formattedDates = dates.map(formatDate);

function formatDate(element) {
    const parts = element.split("-");
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

// example 4 (filter function) creates a new array with all elements that pass the test implemented by the provided function.
const mixedNumbers = [10, -5, 0, 15, -20, 25];
const positiveNumbers = mixedNumbers.filter(isPositive);// creating a new array with only positive numbers

function isPositive(number) {
    return number > 0;
}

console.log(positiveNumbers); // Output: [10, 15, 25]

// example 5 (reduce function) executes a reducer function on each element of the array, resulting in a single output value.
const values = [1, 2, 3, 4, 5];
const sum = values.reduce(sumUp);// summing up all the values in the array
const max = values.reduce(findMax);

function sumUp(accumulator, currentValue) {
    return accumulator + currentValue;
}

function findMax(accumulator, currentValue) {
    return Math.max(accumulator, currentValue);
}   

console.log(sum); // Output: 15
console.log(max); // Output: 5


// Example 6 (Spread/expand Operator)
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArr = [...arr1, ...arr2]; // combining two arrays

console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6]

// Example 7 (Destructuring) 
const person = {
    myName: "Alice",
    age: 30,
    city: "New York"
};
const { myName, age, city } = person; // extracting values from object directly into variables
console.log(myName); // Output: Alice

// deliverable

// 1. capitalize array of strings
const words = ["hello", "world", "javascript", "is", "fun"];
const capitalizedWords = words.map(capitalize);

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
console.log(capitalizedWords); // Output: ["Hello", "World", "Javascript", "Is", "Fun"]


// 2. average of numbers
const nums = [10, 20, 30, 40, 50];

const average = arr => arr.reduce((a,b) => a + b, 0) / arr.length;
    
const averageValue = average(nums);
console.log(averageValue); // Output: 30


// 5. pick certain keys from object
const car = {
    make: "Toyota",
    model: "Camry",
    year: 2020,
    color: "blue"
};

const pick = (obj, keys) =>
  keys.reduce((acc, key) => {
    if (key in obj) acc[key] = obj[key];
    return acc;
  }, {});
  
const pickedCar = pick(car, ["make", "model"]);
console.log(pickedCar); // Output: { make: "Toyota", model: "Camry" }
