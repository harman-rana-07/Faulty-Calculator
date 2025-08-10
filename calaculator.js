let random=Math.random();

console.log(random);


let aString=prompt("Enter first number");
let bString=prompt("Enter second number");
let c=prompt("Enter operator")
let a=parseInt(aString);
let b=parseInt(bString);
function add(a,b){
    return a+b;
}
function sub(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}
function exponent(a,b){
    return a**b;
}

if (random<0.3) {
    if(c=="+"){
    console.log("Addition : "+multiply(a,b));
    }
    else if(c=="-"){
    console.log("Subtraction : "+add(a,b));
    }
    else if(c=="*"){
    console.log("Multiplication : "+sub(a,b));
    }
    else if(c=="/"){
    console.log("Division : "+exponent(a,b));
    }
    else{
    console.log("Exponent : "+divide(a,b));
    }

   
    
}

else{
    if(c=="+"){
    console.log("Addition : "+add(a,b));
    }
    else if(c=="-"){
    console.log("Subtraction : "+sub(a,b));
    }
    else if(c=="*"){
    console.log("Multiplication : "+multiply(a,b));
    }
    else if(c=="/"){
    console.log("Division : "+divide(a,b));
    }
    else{
    console.log("Exponent : "+exponent(a,b));
    }
    
}