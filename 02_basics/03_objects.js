//Singleton

//Object literals

const mySym = Symbol("Key1")

const JsUser = {
    name : "Ritu",
    [mySym] : "myKey1",
    Age: 20,
    location: "Jaipur",
    email: "ritu@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
};

console.log(JsUser.email)
console.log(JsUser["email"])
console.log(JsUser[mySym])

 JsUser.email = "ritu@chatgpt.com"
// Object.freeze(JsUser)
// JsUser.email = "ritu@microsoft.com"
console.log(JsUser);

JsUser.greeting = function() {
    console.log("Hello JS user");
    };

JsUser.greetingTwo = function() {
    console.log(`Hello JS user, ${this.name}`);
    };

    JsUser.greeting();
    JsUser.greetingTwo();
    


