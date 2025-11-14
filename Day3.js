// 1. Function is a section of reusable code that can be called with different inputs to perform a specific task.
// Hoisted. 
// Has its own this, arguments. 
// Good for methods + constructors

// Example 1: A simple function that adds two numbers
function add(a, b) {
    return a + b;
}
console.log(add(2, 3)); // Output: 5

/////////////////////////////////////////////////////////////////////////////////


// 2. Closure is a function defined inside another function that has access to the outer function's variables.
// Allows for private variables, state maintenance and memoization.

// Example 1: Closure that maintains a counter
function createCounter() {
    let count = 0; // private variable
    function increment() {
        count++;
        return count;
    };

    function getCount() {
        return count;
    }

    return { increment, getCount };
}
const counter = createCounter();

console.log(counter.increment()); // Output: 1
console.log(counter.increment()); // Output: 2
console.log(counter.increment()); // Output: 3

console.log(counter.count); // Output: undefined (count is private);

console.log(counter.getCount()); // Output: 3

// Example 2: Closure for creating a greeting function
function createGreeting(greeting) {
    return function(name) {
        return `${greeting}, ${name}!`;
    };
}
const sayHello = createGreeting("Hello");
console.log(sayHello("Alice")); // Output: Hello, Alice!


////////////////////////////////////////////////////////////////////////////////


// 3. Function Expressions is a way to define a function as values and variables.
// Used In : Callbacks, Event Listeners, closueres

// Example 1: Function expression to multiply two numbers
const multiply = function(a, b) {
    return a * b;
};
console.log(multiply(4, 5)); // Output: 20

// Example 2: TimeOut function
setTimeout(function() {
    console.log("This message is shown after 2 seconds");
}, 2000);

// Example 3: map method with function expression
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(function(num) {
    return num * num;
});
console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]

/////////////////////////////////////////////////////////////////////////////////


// 4. Arrow Functions is a shorter syntax for writing function expressions.
// It is good for simple that is uesd once. (parameters) => some code.
// Not hoisted.
// Does not have its own this, arguments. 
// good for callbacks.

// Example 1: Arrow function to subtract two numbers
const subtract = (a, b) => a - b;
console.log(subtract(10, 4)); // Output: 6

// Example 2: Arrow function with reduce function
const nums = [1, 2, 3, 4, 5];

const total = nums.reduce((accumulator, currentValue) => accumulator + currentValue);
console.log(total); // Output: 15

// Example 3: Arrow function with filter method
const mixedNums = [10, -5, 0, 15, -20, 25];

const positiveNums = mixedNums.filter(num => num > 0);
console.log(positiveNums); // Output: [10, 15, 25]

/////////////////////////////////////////////////////////////////////////////////

// Exercise: counter()
function counter() {
    let count = 0; // private variable
    function increment() {
        count++;
        return count;
    }
    return {increment};
}

const myCounter = counter();
console.log(myCounter.increment()); // Output: 1
console.log(myCounter.increment()); // Output: 2

// Excerise: once(fn)
function once(fn) {
    let done = false;
    let result;

    result = function(...args) {
        if (!done) {
            result = fn(...args);
            done = true;
        }
        return result;
    };
}

const initialize = once(() => console.log("Initialized"));
initialize(); // Output: "Initialized
initialize(); // No output

// Exercise: memoize(fn)
function memoize(fn) {
    const cache = new Map();

    return function(...args) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            return cache.get(key);
        }

        const result = fn(...args);
        cache.set(key, result);
        return result;
    };
}

const slowSquare = n => {
  console.log("Computing...");
  return n * n;
};
const memoizedSquare = memoize(slowSquare);
console.log(memoizedSquare(4)); // Output: Computing... 16
console.log(memoizedSquare(4)); // Output: 16 (cached result)

/////////////////////////////////////////////////////////////////////////////////
