/* If declared outside any function → Global Scope
If declared inside a function → Function Scope
If declared any block scope (like inside {}) → Block Scope*
var - Does NOT have block scope (like inside {}
let and const - Does have block scope (like inside {}*/

/* Global scope */
var color = 'red'
let fruit = 'apple'
const sunrise = 'morning'

/* Function scope */
//function keyword is mandatory if I miss then greetings() is not defined
function greetings()
{
    var welcome = 'hi'
    let feel = 'happy'
    const emotion = 'gratitute'

    console.log("var FUNCTION scope: "+welcome)
    console.log("let FUNCTION scope: "+feel)
    console.log("const FUNCTION scope: "+emotion)

}

/* Block scope */
if(true)
{
    var myName = 'Rahul'
    let myAge = 75
    //const myPan = FDGA1234 //ReferenceError: FDGA1234 is not defined //Because FDGA1234 is not in quotes. JavaScript treats it as a variable name, and since it’s not defined
    const myPan = 'FDGA1234' 

    console.log("let BLOCK scope: "+myAge)
    console.log("const BLOCK scope: "+myPan)
}
console.log("var, there is NO BLOCK scope: "+myName)
//console.log("let scope: "+myAge)//ReferenceError: myAge is not defined
//console.log("const scope: "+myPan)//ReferenceError: myPan is not defined

greetings()

console.log("var GLOBAL block scope: "+color)
console.log("let GLOBAL block scope: "+fruit)
console.log("const GLOBAL block scope: "+sunrise)

