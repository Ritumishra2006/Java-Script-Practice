// Primitive

// 7 types : String , Number, Boolean , null, undefined, Symbol, BigInt

const score = 100;
const scoreVal = 100.2

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);
const bigNumber = 328432853289509358n;


//Non-Primitive(Reference)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];

let myObj = {
    name: "Ritu",
    Age: 22,
    branch: "CSE AI"
}

const myFunction = function() {
console.log("Hello World");
}
console.log(typeof bigNumber);
console.log(typeof myObj);
console.log(typeof myFunction);
console.log(typeof anotherId);
console.log(typeof outsideTemp);


//================================================

// Stck (Premitive) , Heap (Heap-Primtive) 

let myYoutubename = "ritumishrakachannel"

let anothername = myYoutubename
anothername = "rituu"

console.log(myYoutubename);
console.log(anothername);

let userOne = {
    email: "user@google.com",
    upi: "user@ybl",
 }

 let userTwo = userOne
 userTwo.email = "ritu@gmail.com"

 console.log(userOne.email)
 console.log(userTwo.email)



