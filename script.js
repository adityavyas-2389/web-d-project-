// 1. localStorage: store, get and remove data
function saveName() {
  let name = document.getElementById("name").value;
  localStorage.setItem("username", name);
}

function showName() {
  let name = localStorage.getItem("username");
  document.getElementById("storageResult").innerHTML = name;
}

function removeName() {
  localStorage.removeItem("username");
  document.getElementById("storageResult").innerHTML = "Name removed";
}


// 2. sessionStorage: store, get and remove data
function saveCity() {
  let city = document.getElementById("city").value;
  sessionStorage.setItem("city", city);
}

function showCity() {
  let city = sessionStorage.getItem("city");
  document.getElementById("sessionResult").innerHTML = city;
}

function removeCity() {
  sessionStorage.removeItem("city");
  document.getElementById("sessionResult").innerHTML = "City removed";
}


// 3. Fetch API using Promise: then() and catch()
function getPost() {
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      document.getElementById("apiResult").innerHTML = data.title;
    })
    .catch(function(error) {
      document.getElementById("apiResult").innerHTML = "Error: " + error.message;
    });
}


// 4. Fetch API using async/await
async function getPostAsync() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    let data = await response.json();

    document.getElementById("apiAsyncResult").innerHTML = data.title;
  } catch (error) {
    document.getElementById("apiAsyncResult").innerHTML = "Error: " + error.message;
  }
}


// 5. Promise: then() and catch()
function promiseExample() {
  let myPromise = new Promise(function(resolve, reject) {
    resolve("Promise completed!");
  });

  myPromise
    .then(function(result) {
      document.getElementById("promiseResult").innerHTML = result;
    })
    .catch(function(error) {
      document.getElementById("promiseResult").innerHTML = error;
    });
}


// 6. try...catch
function errorExample() {
  try {
    let result = x; // x is not defined, so JavaScript throws an error
  } catch (error) {
    document.getElementById("errorResult").innerHTML = "Something went wrong";
  }
}


// 7. Dynamic content
function changeText() {
  document.getElementById("dynamicText").innerHTML = "Text has been changed!";
}


// 8. setTimeout(): runs code one time after the given delay
function timeoutExample() {
  document.getElementById("timeoutResult").innerHTML = "Please wait...";

  setTimeout(function() {
    document.getElementById("timeoutResult").innerHTML = "Hello! This appeared after 2 seconds.";
  }, 2000);
}


// 9. setInterval(): runs code repeatedly after the given interval
let count = 0;
let intervalId;

function startInterval() {
  if (intervalId) {
    return; // Avoid starting more than one counter
  }

  intervalId = setInterval(function() {
    count++;
    document.getElementById("intervalResult").innerHTML = "Counter: " + count;
  }, 1000);
}

function stopInterval() {
  clearInterval(intervalId);
  intervalId = null;
}

// A callback is a function that is passed as an argument to another function and executed later.

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Rahul", sayBye);