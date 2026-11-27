//left box right box and temp

const unsortedArray = [2,5,7,8,9,4,5,3,6];
console.log("length", unsortedArray.length);
// i =  1, 0 ,

//lets sort this array 
function arrSorter(arr){
    let temp;
    for(let i=1; i <arr.length; i++){
        if(arr[i-1] > arr[i]){
            temp = arr[i-1];
            arr[i-1] = arr[i];
            arr[i] = temp;   
            i = -1;   
        }
      
    } 
    return arr;
}

let sortedArr = arrSorter(unsortedArray);
console.log(sortedArr);
