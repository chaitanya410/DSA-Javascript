const arr = [10,2,5,7,8,9,4,5,3,6];

//largest i       2 5 7 8 9 
 //second  i     -i 2 5 7 8

function secondLargest(){
    let largest = -Infinity;
    let second = -Infinity;

    for(i=0; i<arr.length; i++){
        if(arr[i] > largest){
            second = largest;
            largest = arr[i];
        }
        else if(arr[i] > second && arr[i] !== largest){
            second = arr[i];
        }

    }
    return second;
}

console.log(secondLargest(arr));

