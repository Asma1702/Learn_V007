function findDirection(direction){
if(direction=='N')
    console.log('Go to North');
else if(direction == 'S')
    console.log('Go to South');
else if(direction=='E')
    console.log('Go to East');
else if(direction=='W')
    console.log('Go to West'); 
else
    console.log('Wrong direction');
    
}

function findPath(direction){
    switch(true){
    case direction=='N':
    console.log('Go to North');
    break

    case direction == 'S':
    console.log('Go to South');
    break

    case direction == 'E':
    console.log('Go to East');
    break

    case direction == 'W':
    console.log('Go to West');
    break

    default:
    console.log('Wrong direction');
    break

    }
}

findDirection('W')
findPath('A')

//for
console.log('simple for: ');
for(let i=0;i<5;i++){
    console.log(i);
    
}

/* function(i1) { ... } → Defines an anonymous function passed as an argument to forEach.
forEach() itself is a method, so after the anonymous function is fully defined (with { ... }), we need a ) to close the forEach() call. */
console.log('for each: ');
let fruits = ['apple', 'banana', 'cucumber']
fruits.forEach(function (i1){
    console.log(i1);
    
})

//for in
console.log('for in: ');
let veg = ['a', 'b', 'c']
for(v in veg){
    console.log("veg: "+v);
}
//for of
console.log('for of: ');
let ele = ['m', 'n', 'o']
for(let i of ele){
    console.log("ele: "+i);
}