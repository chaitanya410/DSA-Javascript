let matrix = [
    [1,1,1],
    [2,2,2],
    [3,3,3]
]

console.log(matrix);

function transMatrix(mat1,mat2){
   let row;
   let col;
   for(row=0; row<matrix.length; row++){
       for(col=0;col<matrix.length; col++){
            mat2[col][row] = mat1[row][col];
       }
   }
   return mat2;

}

let transposedMatrix = [[],[],[]]

let result = transMatrix(matrix,transposedMatrix);
console.log(result);