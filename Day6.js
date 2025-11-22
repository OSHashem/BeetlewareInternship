// Frames & Rendering (How the Browser Draws)
//  JS running  →  Recalculate styles  →  Layout  →  Paint  →  Composite 
// Browsers aim for smooth animation at 60 FPS (frames per second) on most devices.
// If JavaScript is still running, the browser cannot draw the frame.
// Any work that blocks the main thread longer than ≈16.7ms will cause a missed frame (stuttering/jank).

// Example: JS blocks rendering
requestAnimationFrame(() => {
  console.log("frame start");

  const start = performance.now();
  while (performance.now() - start < 120) {} // block for 120ms

  console.log("frame end");
});
// What happens:
// Browser calls your JS right before drawing
// JS blocks 120ms
// Browser misses up to 7 frames
// UI freezes (jank)

/////////////////////////////////////////////////////////////////////////////////

// Long Tasks
// A long task is any task that takes more than 50ms to complete.
// Long tasks can lead to poor user experience, as they block the main thread and prevent the browser from responding to user input or rendering updates.
// When a long task happens: No repaint, No user input, No CSS animations, No scrolling, No timers firing, No async callbacks

// Example: a loop that freezes the entire page
for (let i = 0; i < 200_000_000; i++) {
  // heavy
}
// Everything waits for this loop to finish.

//////////////////////////////////////////////////////////////////////////////////

// MICROTASK FLOODS (worse than long tasks)
// A microtask flood occurs when a large number of microtasks are queued up, causing the event loop to be overwhelmed.
// Microtasks run after the current JS finishes, before the browser can render. Meaning: If you keep scheduling microtasks, the browser never reaches rendering.

// Example: infinite microtask loop freezing the page
Promise.resolve().then(function loop() {
  // heavy work
  for (let i = 0; i < 5_000_000; i++) {}

  Promise.resolve().then(loop);
});

// This looks harmless, but:
// The browser never leaves the microtask queue
// It never repaints
// Infinite jank → the worst kind of freeze

//////////////////////////////////////////////////////////////////////////////////

// queueMicrotask allows you to schedule a microtask directly.

// Example: ordering
console.log("A");

queueMicrotask(() => console.log("B"));

console.log("C");
// Output: A, C, B

// But not for heavy work
queueMicrotask(() => {
  // heavy = browser can't render until it's done
});


//////////////////////////////////////////////////////////////////////////////////

// Ordering: fetch / then / await

// Example 1: .then ordering
console.log(1);

fetch("data.json").then(() => console.log(2));

console.log(3);
// Output: 1, 3, 2


// Example 2: async/await ordering
async function asyncFunction() {
  console.log("A");
  await fetch("data.json");
  console.log("B");
}
console.log("C");
asyncFunction();
console.log("D");
// Output: C, A, D, B

//////////////////////////////////////////////////////////////////////////////////

//6. Patterns That prevent Jank
// Types:
// Debounce, prevents a function from running too many times in a row (like when typing, scrolling, or resizing). 
// Throttle, ensures a function runs at most once every X milliseconds, even if it’s triggered faster.
// Chunking Work Using setTimeout(0), prevents very heavy synchronous task from blocking the main thread completely.
// Chunking with requestAnimationFrame, runs right before the browser paints, and lets you break work into frame-sized chunks (1 chunk per frame). So you spread the heavy task over many frames instead of blocking one.

// Example: Debouncing a search input
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const handleInput = debounce(() => {
  console.log("Searching…");
}, 300);
// Prevents 100 API calls while typing, making UI smooth by spacing out work.


// Example: Throttling a scroll event
function throttle(fn, delay) {
  let waiting = false;
  return (...args) => {
    if (waiting) return;
    fn(...args);
    waiting = true;
    setTimeout(() => (waiting = false), delay);
  };
}

window.addEventListener("scroll", throttle(() => {
  console.log("scroll event");
}, 200));
// Prevents 2000 scroll events per second from freezing UI.

// Example: Chunking with requestAnimationFrame
function process(items) {
  function frame() {
    let count = 0;

    while (count < 100 && items.length > 0) {
      doWork(items.shift());
      count++;
    }

    if (items.length > 0) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}
// Browser gets time to render between chunks

// Example: avoid blocking 200ms all at once
function processItems(items) {
  function chunk() {
    const part = items.splice(0, 500);

    part.forEach(doWork);

    if (items.length > 0) {
      setTimeout(chunk, 0); // allow paint
    }
  }
  chunk();
}
// Breaks CPU work into segments


