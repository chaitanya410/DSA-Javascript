const fruits = ['apple', 'ananas', 'banana', 'cherry', 'date', 'elderberry'];

//o/p = {a: ['apple', 'ananas'], b: ['banana'], c: ['cherry'], d: ['date'], e: ['elderberry']}

const transformer = fruits.reduce((acc, curr)=>{
    console.log("acc", acc);
    console.log("curr", curr);
     let firstWord = curr[0];
     if(!acc[firstWord]){
        
        acc[firstWord] = [];
        console.log(acc[firstWord]);
     }
     acc[firstWord].push(curr);
     return acc;

},{});

console.log("transformer", transformer);
