//By using 'var' we can do hoist 
console.log(myName) //undefined //hoisted //you can hoist before declare an var varibale
var myName = 'asma'
console.log(myName)

var mNum
console.log(mNum) //undefined //hoisted
mNum = '12345'
console.log(mNum)

//Cannot access 'myLet' before initialization
//-->console.log(myLet)
let myLet = 'tt'
console.log(myLet)

//Cannot access 'myLet' before initialization
//console.log(testLet) //you can't hoist before declare an let varibale and it will go to TDZ
let testLet
console.log(testLet) //undefined //hoisted
testLet = 'test'
console.log(testLet)

//Cannot access 'mycard' before initialization
//console.log(mycard) //TDZ
const mycard = 'debit'
console.log(mycard)

//Cannot access 'myPan' before initialization
//console.log(myPan) //TDZ
//const myPan //SyntaxError: Missing initializer in const declaration
//You cannot just declare a const without giving it a value.
console.log(myPan) //undefined //hoisted
myPan = 1234
console.log(myPan)


/*
All three (var, let, const) are hoisted,
but only var is initialized at hoisting (with undefined).
let and const remain uninitialized until the line of declaration, leading to a Temporal Dead Zone (TDZ).
*/