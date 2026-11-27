const  n = 5;
// right angle triangle 


for(let i =1; i<=n; i++){
    let row="";
   for(let j=1; j<=i; j++){
     row +="*"
   }
   console.log(row);
   
}

// inverted right triangle 

for(let i=1; i<=n; i++){
    let row="";
    for(let j=5;j>=i; j--){
        row += "*"
    }
    console.log(row);
}

// mirror right triangle 

for(let i =1; i<=n; i++){
    let row ="";
    for(let s=1; s<=n-i; s++) row +=" ";
    for(let j=1; j<=2*i -1; j++){
        row+="*";
    }
    console.log(row);
};




