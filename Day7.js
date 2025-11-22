// Error = An Object that is created to represent a problem that occurs, often with user input or establishing a connection

// try { } = Encloses code that might potentially cause an error
// catch { } = Catch and handle any thrown Errors from try { }
// finally { } = (optional) Always executes. Used mostly for clean up. ex: close files, close connections, release resources

// Example
async function loadUser() {
  try {
    const res = await fetch("/user");
    if (!res.ok) throw new Error("Server error");
    return await res.json();
  } catch (err) {
    console.error("Failed:", err);
  } finally {
    console.log("Finished request");
  }
}

// finally runs even if:
// - request succeeds
// - request fails
// - request is aborted


////////////////////////////////////////////////////////////////////////////////////////////////////////

// Timeout Wrapper needed as fetch() never times out by itself.

// Example
function fetchWithTimeout(url, ms = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms); // If the server doesn’t answer by ms → reject the fetch.

  return fetch(url, { signal: controller.signal }) // controller.signal → used to tell fetch: listen for cancellation
    .finally(() => clearTimeout(timer)); // Because if fetch succeeds earlier than timeout: we must stop the timer, otherwise a leftover timeout will run (memory leaks → slow app → unexpected abort())
} 


////////////////////////////////////////////////////////////////////////////////////////////////////////


// Backoff spaces out retries to avoid overwhelming the server.
// Retrying can succeed — but retrying instantly is dangerous.
// Why Do We Need Retries With Backoff?
// - Network requests fail randomly for reasons that are not your fault
// - Wi-Fi drops for a second
// - server is temporarily overloaded

// Example
async function retryFetch(url, tries = 3, delay = 300) {
  try {
    return await fetch(url);
  } catch (err) {
    if (tries === 1) throw err; // rethrow the error → give up completely.

    // wait for <delay> milliseconds
    await new Promise(res => setTimeout(res, delay)); 

    // increase delay each retry
    return retryFetch(url, tries - 1, delay * 2); // You call the same function again
  }
}


