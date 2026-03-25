
let answer = parseInt(prompt("Enter your last number"))
console.log(answer)
for (let i=1; i<=answer; i++){
   // to check for if they are all divisibe by 3 and 5
    if(i%3 === 0 && i%5 === 0){
        console.log("fizzbuzz")
    }
    // to check if it is divisble by 3
    else if(i%3 === 0){
        console.log("fizz")
    }
   // to check if it is divisible by 5
    else if(i%5 === 0){
        console.log("buzz")
    }

    // we print out all the values till it iterates to ur last number you inputed in the prompt 
    else{console.log(i)}
}