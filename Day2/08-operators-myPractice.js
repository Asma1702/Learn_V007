var x = 100, y = 50 , z = 10
var myName = 'RahulGandhiSharma'
var ok = true
var nok = false

function add()
{
    var add = x+y
    return add
}
function sub()
{
    var sub = x-y
    return sub
}
function mul()
{
    var mul = x*y
    return mul
}
function div()
{
    var div = x/y
    return div
}

console.log(add())
console.log(sub())
console.log(mul())
console.log(div())

function evenTest(){
if(x%y==0)
    console.log("Even")
else
    console.log("Add")
}

evenTest()

function testBooleanOne(){
    if(ok===1)
        console.log("ok===1: true");
    else
        console.log("ok===1: true");    
}
function testBooleanZero(){
    if(nok===0)
        console.log("nok===0: true");
    else
        console.log("nok===0: true");    
}
testBooleanOne()
testBooleanZero()
function testStrictEquality()
{
    if(x===100)
        console.log("testStrictEquality: x===100");
    else
        console.log("testStrictEquality: x!=100");
}
function testNonStrictEquality()
{
    if(x==100)
        console.log("testNonStrictEquality: x==100");
    else
        console.log("testNonStrictEquality: x!=100");
}
testStrictEquality()
testNonStrictEquality()

//false//here the boolean is not getting converted
function booleanTestStrictEquality(){
    if(1===ok)
        console.log("booleanTestStrictEquality: true");
    else
        console.log("booleanTestStrictEquality: false");
}
//true because in javascript loose equality your boolean to nummber true-->1
function booleanTestNonStrictEquality(){
    if(1==ok)
        console.log("booleanTestNonStrictEquality: true");
    else
        console.log("booleanTestNonStrictEquality: false");
}
booleanTestStrictEquality()
booleanTestNonStrictEquality()

function stringTestStrictEquality(){
    if(myName ==='RahulGandhiSharma'){
        console.log("stringTestStrictEquality: true");
        console.log("myName: "+myName);}
    else{
        console.log("stringTestStrictEquality: false"); 
        console.log("myName: "+myName);}            //output: false
}
//true because in javascript loose equality 
function stringTestNonStrictEquality(){
    if(myName =='RahulGandhiSharma')
        console.log("stringTestNonStrictEquality: true");           //output: true
    else
        console.log("stringTestNonStrictEquality: false");
}

stringTestStrictEquality()//True (both are strings and same exact value)
stringTestNonStrictEquality()//True (exact same string)

console.log("Actual: "+z);
z = ++z
console.log("PreIncrement: "+z);
z = z++
console.log("PostIncrement: "+z);
z = --z
console.log("PreDecrement: "+z);
z = z--
console.log("PostDecrement: "+z);