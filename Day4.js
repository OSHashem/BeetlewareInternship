// This, is a reference to the object where THIS is used.
// It depends on how the function is called, not where it is written.

// There are 4 rules for how THIS gets its value:
// 1. Default Binding: In a regular function call, THIS refers to the global object (window in browsers).
// 2. Implicit Binding: When a function is called as a method of an object, THIS refers to that object.
// 3. Explicit Binding: Using call(), apply(), or bind() to explicitly set the value of THIS.
// 4. New Binding: When a function is used as a constructor with the new keyword, THIS refers to the newly created object.

// Example 1: Using 'this' in an object method (IMPLICIT BINDING)
const person = {
    name: "Alice",
    greet: function() {
        return `Hello, my name is ${this.name}`;
    }
};
console.log(person.greet()); // Output: Hello, my name is Alice

// Example 2: EXPLICIT BINDING using call, apply, bind
function introduce(city, country) {
    return `My name is ${this.name}, I live in ${city}, ${country}`;
}
const user = { name: "Bob" };

//Using call (immediate invocation with params)
console.log(introduce.call(user, "New York", "USA"));

//Using apply (same as call, but array params)
console.log(introduce.apply(user, ["Los Angeles", "USA"])); 

//Using bind (useful for event handlers)
const boundIntroduce = introduce.bind(user, "Chicago", "USA");
console.log(boundIntroduce()); // Output: My name is Bob, I live in Chicago, USA

// Example 3: NEW BINDING
function Person(name, age) {
    this.name = name;
    this.age = age;
}

// new creates a new object and this points to it.
const person1 = new Person("Charlie", 30);
console.log(person1.name); // Output: Charlie

// Note on Arrow Functions and 'this':
// Arrow functions do not have their own 'this'. They inherit 'this' from the surrounding lexical context.(window)
const person2 = { 
    name: "Diana", 
    age: 25,
    getInfo: () => {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
};
console.log(person2.getInfo()); // Output: Name: undefined, Age: undefined 


////////////////////////////////////////////////////////////////////////////////

// Prototype & Prototype Chain
// Prototype is an object that is associated with every functions and objects in JavaScript.
// Prototype Chain is used to build inheritance in JavaScript.

// Example 1: Prototype Inheritance
function Animal(name) {
    this.name = name;
}
Animal.prototype.speak = function() {
    return `${this.name} makes a noise.`;
}
const dog = new Animal("Dog");
console.log(dog.speak()); // Output: Dog makes a noise.
console.log(dog.__proto__ === Animal.prototype); // Output: true

//////////////////////////////////////////////////////////////////////////////////

// Constructor pattern is a special type of function that is used to create and initialize objects.
// Why use prototype? So all cars share one function instead of copying it.

function Car(brand, speed) {
  this.brand = brand;
  this.speed = speed;
}

Car.prototype.drive = function () {
  console.log(this.brand + " driving at " + this.speed);
};

const c = new Car("BMW", 200);
c.drive(); // BMW driving at 200

////////////////////////////////////////////////////////////////////////////////

// Method Borrowing with call()

// Example
const cat = {
  sound: "Meow",
  speak() {
    console.log(this.sound);
  }
};

const dogs = {
  sound: "Woof"
};

// We use call to “borrow” speak for the dog.
cat.speak.call(dogs); // Woof


