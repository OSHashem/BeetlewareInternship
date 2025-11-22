// Call Stack, where JS tracks execution.

// Example of a simple call stack in JavaScript
function a() {
  console.log("A");
  b();
  console.log("A end");
}

function b() {
  console.log("B");
}

a(); // Output: A, B, A end

// Overflowing the Call Stack
function overflow() {
    overflow();
}
overflow(); // RangeError: Maximum call stack size exceeded. Because the stack keeps growing and never empties.

////////////////////////////////////////////////////////////////////////////////


// Heap, Where objects live in memory.
// The heap is used for dynamic memory allocation, where objects and data structures are stored.
// You can have huge objects (heap) without causing stack overflow.

// Example of creating objects in the heap
let obj1 = { name: "Object 1" };

console.log(obj1); // Output: { name: "Object 1" }
// obj1 is stored in the heap memory.
// The stack stores only a reference to it.

/////////////////////////////////////////////////////////////////////////////////

// Call Stack vs Heap Summary:

// Call Stack:
// - Manages function execution.
// - Limited size, can overflow with deep recursion.
// - Stores function calls and local variables

// Heap:
// - Manages dynamic memory allocation.
// - Larger size, can hold large objects.
// - Stores objects and data structures.

////////////////////////////////////////////////////////////////////////////////

// Task queue (Macrotasks) 
// The macrotask queue is where asynchronous tasks are queued to be executed after the current call stack is empty, after all synchronous code has run.

// Examples of macrotasks include:
// - setTimeout
// - setInterval
// - Event listeners (like click, keypress events)
// - I/O operations (like reading files, network requests)
// - UI rendering tasks

// Example of a macrotask using setTimeout
console.log("Start");
setTimeout(() => {
  console.log("This is a macrotask");
}, 0);
console.log("End");
// Output: Start, End, This is a macrotask
// The macrotask (setTimeout) is executed after the current call stack is empty.    


// Example of macrotask using setInterval
let count = 0;

const intervalId = setInterval(() => {
    count++;
    console.log(`Interval count: ${count}`);
    
    if (count === 3) {
        clearInterval(intervalId); // Stop the interval after 3 executions
    }
}, 1000);
// Output every second: Interval count: 1, Interval count: 2, Interval count: 3
// Each interval callback is queued as a macrotask.


// Example of macrotask using setImmediate (Node.js specific)
console.log("Before setImmediate");
setImmediate(() => {
  console.log("This is a macrotask from setImmediate");
});
console.log("After setImmediate");
// Output: Before setImmediate, After setImmediate, This is a macrotask from setImmediate
// The setImmediate callback is queued as a macrotask.

////////////////////////////////////////////////////////////////////////////////


// Microtask Queue, is where microtasks are queued to be executed immediately after the current operation completes and before the next macrotask is processed.
// Microtasks run BEFORE any macro-task.
// Rule: After every stack empty, JS flushes microtasks first.

// Examples of microtasks include:
// - Promises (then, catch, finally)
// - MutationObserver callbacks
// - queueMicrotask
// - async/await (the code after await is a microtask)

// Example of a microtask using Promises
console.log("Start");
Promise.resolve().then(() => {
  console.log("This is a microtask");
});
console.log("End");
// Output: Start, End, This is a microtask
// The microtask (Promise) is executed after the current operation completes but before any macrotasks.


// Example of microtask using queueMicrotask
queueMicrotask(() => {
  console.log("This is a microtask from queueMicrotask");
}); 
console.log("Synchronous log");
// Output: Synchronous log, This is a microtask from queueMicrotask
// The queueMicrotask callback is queued as a microtask.


// Example of microtask using MutationObserver
const targetNode = document.createElement('div');
const observer = new MutationObserver((mutationsList, observer) => {
  console.log("This is a microtask from MutationObserver");
}
);
observer.observe(targetNode, { attributes: true });
targetNode.setAttribute('data-test', '123');
// Output: This is a microtask from MutationObserver
// The MutationObserver callback is queued as a microtask.


// Example of microtask using async/await
async function asyncFunction() {
  console.log("Before await");
  await Promise.resolve();
  console.log("After await");
}
asyncFunction();
console.log("Synchronous log after asyncFunction");
// Output: Before await, Synchronous log after asyncFunction, After await
// The code after await is queued as a microtask.

////////////////////////////////////////////////////////////////////////////////


// Task Queue vs Microtask Queue Summary:
// Task Queue (Macrotasks):
// - Executes after the current call stack is empty.
// - Examples: setTimeout, setInterval, event listeners, I/O operations.
// - Used for tasks that can be deferred until later.
// Microtask Queue:
// - Executes immediately after the current operation completes and before the next macrotask.
// - Examples: Promises, MutationObserver, process.nextTick, queueMicrotask, async/await.
// - Used for tasks that need to be executed as soon as possible after the current operation.

////////////////////////////////////////////////////////////////////////////////


// Event Loop Summary:
// The event loop is a mechanism that continuously checks the call stack and the task queues (macrotask and microtask) to determine what to execute next.
// It ensures that the JavaScript runtime remains responsive by processing tasks in the correct order.
// The event loop follows these steps:
// 1. Check if the call stack is empty.
// 2. If the call stack is empty, process all microtasks in the microtask queue.
// 3. After all microtasks are processed, take the first task from the macrotask queue and push it onto the call stack for execution.
// 4. Repeat the process indefinitely.

/////////////////////////////////////////////////////////////////////////////////


// Practical Examples of Event Loop:

// Example 1 demonstrating the event loop with both macrotasks and microtasks
console.log(1);

setTimeout(() => console.log(2), 0); // Macrotask

Promise.resolve().then(() => console.log(3)); // Microtask

console.log(4);
// Output: 1, 4, 3, 2

// Example 2 demonstrating the event loop with multiple microtasks and macrotasks
console.log("A"); // Synchronous

setTimeout(() => console.log("B"), 0); // Macrotask

Promise.resolve().then(() => {
  console.log("C"); // synchronous inside microtask
  setTimeout(() => console.log("D"), 0); // Macrotask
}); // Microtask

console.log("E"); // Synchronous

// Output: A, E, C, B, D
// Explanation:
// 1. "A" and "E" are logged first as they are synchronous.
// 2. The Promise's then callback is queued as a microtask, which logs "C" next.
// 3. The setTimeout callbacks for "B" and "D" are queued as macrotasks and executed after all microtasks, resulting in "B" followed by "D".

/////////////////////////////////////////////////////////////////////////////////
