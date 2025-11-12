//Primitive Data Types in JavaScript

// Numbers
let age = 25;

console.log(typeof age); // Output: number
console.log(`You are ${age} years old`); // Output: 25

// Strings
let firstName = "John 222Doe";

console.log(typeof firstName); // Output: string
console.log(`Hello, my name is ${firstName}`); // Output: Hello, my name is John Doe

// Booleans
let isStudent = true;

console.log(typeof isStudent); // Output: boolean
console.log(`Am I a student? ${isStudent}`); // Output: true

/////////////////////////////////////////////////////////////////

// Variable is a container for storing data values.
// Avoid var completely (creates bugs via hoisting & scope leaks)

//Declaring a variable and assigning a value to it
let x = 5;

console.log(x); // Output: 5


/////////////////////////////////////////////////////////////////

// Const is a variable that cannot be changed once it is assigned a value. Use const by default


// capital letters for constant values is usually only done with primitive data types (numbers and booleans)

// cant reassign a const variable (will throw an error)
const PI = 3.14;
let radius = 5;
let area = PI * radius * radius;

////////////////////////////////////////////////////////////////

// type conversion is changing the data type of a value to another (number string boolean)

let myAge = "33";
myAge+=1; 
console.log(`Happy Birthday! You are now ${myAge}`); // Output: 331
console.log(typeof myAge); // Output: string

// converting string to number
let myRealAge = Number(myAge);
myRealAge+=1;
console.log(`Happy Birthday! You are now ${myRealAge}`); // Output: 34
console.log(typeof myRealAge); // Output: number

//More examples
let a = "pizza";
let b = "pizza";
let c = "pizza"; 

a = Number(a); // NaN
b = String(b); // "pizza"
c = Boolean(c); // true, as non-empty strings are always true

let d = "0";
let e = "0";
let f = "0";

d = Number(d); // 0, as it doesnt have any alphabetic characters
e = String(e); // "0"
f = Boolean(f); // true, as non-empty strings are always true

let g = "";
let h = "";
let i = "";

g = Number(g); // 0, as empty string converts to 0
h = String(h); // "", remains an empty string
i = Boolean(i); // false, as empty strings are false. could be used if checking if a user has entered any input.

let j ;
let k ;
let l; 
    
j = Number(j); // NaN, as undefined converts to NaN
k = String(k); // "undefined"
l = Boolean(l); // false, as undefined is false in boolean context. could be used if checking if a variable has been assigned a value.

/////////////////////////////////////////////////////////////////

// variable scope is the accessibility of a variable in different parts of the code. (local vs global scope)
// function cant see what is in other functions

let w = 3; // global scope

function1();

function function1() {
    console.log(`Inside function: w = ${w}`); // Output: 3
}

function function2() {
    let w = 2; // local scope
    console.log(`Inside function: w = ${w}`); // Output: 2
}


///////////////////////////////////////////////////////////////

// Hoisting is JavaScript moves declarations to the top of their scope before execution.

//  var is hoisted and initialized with undefined.
console.log(m); // undefined (hoisted)
var m = 5;

// let & const are hoisted but uninitialized (Temporal Dead Zone).
console.log(n); // ReferenceError
let n = 5;