//Data types

//string
// let Name ="Wabi";
// console.log(Name);

//number
// let age = 20;
// console.log(age);

//boolean

// let x;
// console.log(x);

//  let y = null;
//  console.log(y);

//Array
// let fruits = ["apple", "banana", "orange"];
// console.log(fruits);

// let numbers = [1, 2, 3, 4, 5];
// console.log(numbers);


//Viriables

// const name = "Wabi";
// let age = 20;
// let isStudent = true;

// console.log(name);
// console.log(age);
// console.log(isStudent);

//constant
// const PI = 3.14;
// console.log(PI);
// const GRAVITY = 9.8;
// console.log(GRAVITY);

// //var
//     var name = "Wabi";
//     var age = 20;
//     var isStudent = true;
//     console.log(name);
//     console.log(age);
//     console.log(isStudent);


//func
// function f(x,y,z) {
//     console.log(2*x**2+1);
// }
// f(2,3,4);


// function add(a, b) {
//     return a + b;
// }
// add(2, 3); // returns 5


//arrow func
// const add = (a, b) => {
//     return a + b;
// };
// console.log(add(2, 3)); // returns 5


//Conditions
// let age = 20;
// if (age >= 18) {
//     console.log("You are an adult.");
// } else {
//     console.log("You are a minor.");
// }

//Ternary Operator

// let age = 20;
// let result = age >= 18 ? "You are an adult." : "You are a minor.";
// console.log(result);

// //Loops
// for (let i = 0; i < 20; i++) {
//     console.log(i);
// }

// // while loop
// let i = 0;
// while (i < 5) {
//     console.log(i);
//     i++;
// }







//==
// let x = 5;
// console.log(x == 5); // true
// console.log(x == "5"); // true


//===
// let name1 = "Wabi";
// let name2 = "Wabf";
// console.log(name1 === name2); // false



// let data = document.getElementById("data");
// let btn = document.getElementById("btn");
// btn.addEventListener("mouseover", function() {
//     data.innerHTML="ON"
// })

let data = document.getElementById("inputData");
let btn = document.getElementById("btn");
btn.addEventListener("click", function() {
    let inputValue = data.value;
    alert("You entered: " + inputValue);
})









