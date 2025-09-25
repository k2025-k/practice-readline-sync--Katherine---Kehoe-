const input = require('readline-sync');

let name = input.question("What is your name? ");
console.log("Hello " + name);
let valueOne = input.question("True or False: Implicit conversion happens automatically when JavaScript tries to make sense of mixed data types ");
if (valueOne==="True")
    {console.log("Nice one " + name)}
        else {console.log("You were just kidding? Right " + name )};
let valueTwo = input.question("Which is the best variable choice? reallyvague12, console.log, Var, monTrouble. ");
if (valueTwo==="monTrouble") 
    {console.log("Good job, " + name)}
else {console.log ("Do better " + name)};
let dataTypeOne = input.question("Besides String() what is the other function to change a value to a string? ");
if (dataTypeOne===".ToString")
    {console.log("That's Right!")}
        else {console.log("NOPE!")};
let dataTypeTwo = input.question("In coding which comes first: (a) console.log, (b) let, or (c) output?");
if (dataTypeTwo==="b")
    {console.log("Correct")} 
        else {console.log ("Please consult your notes.")}
let operations = input.questionInt("How many variations of inputs can make a Boolean false? ");
if (operations===5)
    {console.log("Correct")}
        else {console.log("Incorrect, please review lessons")};