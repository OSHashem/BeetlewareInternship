// 1. Type inference
// TypeScript automatically infers types from values, no need to manually type everything; inference keeps code cleaner.

// Examples
// let a = 10;          // inferred as number
// let b = "hello";     // inferred as string
// let c = [1, 2, 3];   // inferred as number[]

// function add(x: number, y: number) {
//   return x + y;      // return type inferred as number
// }

let something : null
let anotherThing : undefined

something = null

anotherThing = undefined


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// 2. Strict Mode Essentials

// tsconfig.json strict settings prevent common bugs:
// {
//   "compilerOptions": {
//     "strict": true, // enables all strict checks
//     "noImplicitAny": true, // prevents variables/functions from being implicitly 'any'
//     "strictNullChecks": true, // null/undefined must be explicitly handled
//     "strictFunctionTypes": true,
//     "strictBindCallApply": true,
//     "noImplicitThis": true,
//     "alwaysStrict": true
//   }
// }


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// 3. Unions & Intersections
// - Union Types (OR)
// - Intersection Types (AND)

//Example (Union)
function printId(id: number | string) {
  console.log("ID:", id);
}

printId(123);   // OK
printId("abc"); // OK
// printId(true); // Error


// Example (Intersection)
type Person = { name: string };
type Employee = { empId: number };

type Worker1 = Person & Employee; // must have both

const w: Worker1 = { name: "Omar", empId: 123 }; // ok


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// 4. Literal Types, restrict a value to exact literals

// Example 1
let direction: "up" | "down" | "left" | "right";

direction = "up";   // Ok
// direction = "forward"; // Error

// Example 2 (Useful for function parameters)
function move(dir: "up" | "down") { console.log(dir); }

move("up"); // Ok
// move("left"); // Error

// Example 3
let fruits = ['apples', 'pears', 'bananas', 'mangos']

fruits.push('peaches') // Ok
// fruits.push(20) // Error 


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// 5. Type Narrowing (Guard), helps TS figure out exact type at runtime.
// Could be used to solve issues/errors on 3.Union

// Example 1 (Using typeof)
function print(x: string | number) {
  if (typeof x === "string") {
    console.log(x.toUpperCase());
  } else {
    console.log(x + 1);
  }
}


// Example 2 (Using in)
type Cat = { meow: () => void };
type Dog = { bark: () => void };

function speak(animal: Cat | Dog) {
  if ("meow" in animal) animal.meow();
  else animal.bark();
}


// Example 3 Using instanceof
class Circle { radius: number = 0; }
class Square { side: number = 0; }

function area(shape: Circle | Square) {
  if (shape instanceof Circle) return Math.PI * shape.radius ** 2;
  else return shape.side ** 2;
}


// 6. Enums
// Pros: auto-numbering, readable, easy to iterate

// Example
enum Direction {
  Up,
  Down,
  Left,
  Right
}

let dir: Direction = Direction.Up;

// Practice: Convert JS Utility to TS

// Original JS
// function add(a, b) {
//   return a + b;
// }

// function formatUser(user) {
//   return `${user.name} (${user.age})`;
// }

// Converted to TS
// function add(a: number, b: number): number {
//   return a + b;
// }

// type User = { name: string; age: number };

// function formatUser(user: User): string {
//   return `${user.name} (${user.age})`;
// }

// {
//   "compilerOptions": {
//     "target": "ES2020",
//     "module": "ESNext",
//     "strict": true,
//     "noImplicitAny": true,
//     "outDir": "./dist"
//   },
//   "include": ["src/**/*"]
// }
