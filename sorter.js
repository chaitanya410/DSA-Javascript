let arr = [1,5,6,8,9,4,5,6,3];

for(let i =1; i<= arr.length; i++){
    let temp;
    if(arr[i-1] > arr[i]){
      temp =arr[i-1];
      arr[i-1] = arr[i];
      arr[i] = temp;
      i = -1;
    }
    
}
console.log(arr);