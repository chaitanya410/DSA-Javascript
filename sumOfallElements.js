const arr = [1,2,3,4,5,6,7,8,9,10];


const sum =arr.reduce((acc,curr)=>{
        acc += curr;  
        return acc;
        // 1,3,4,10,15,21,28,36,45,55
    },0)


console.log('sumOfAllElements :',sum)