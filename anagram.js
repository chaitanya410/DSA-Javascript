// function isAnagram(str1, str2) {
//   const cleanStr1 = str1.split(" ").join("").toLowerCase();
//   console.log("cleanStr1", cleanStr1);
//   const cleanStr2 = str2.split(" ").join("").toLowerCase();
//   console.log("cleanStr2", cleanStr2);
//   console.log(cleanStr1.split("").sort().join(""));
//   console.log(cleanStr2.split("").sort().join(""));
//   return cleanStr1.split("").sort().join("") === cleanStr2.split("").sort().join("");
// }

// let str1 = "silent";
// let str2 = "listen";
// const logger = isAnagram(str1, str`2);
// console.log("logger", logger);


// what is anagram 
//anagram is something like a set of words that can be rearranged to form another word 
// how to detect if a word is anagram?
// convert string into array, then sort the array and join it back to string,
// finally compare the two strings, if they are equal then they are anagrams


let str1 = 'silent';
let str2 = 'listen';

function isAnagram(str1, str2){
  const cleanStr1 = str1.split('').join('').toLowerCase();
  const cleanStr2 = str2.split('').join('').toLowerCase();

  if(cleanStr1.split("").sort().join("") === cleanStr2.split("").sort().join("")){
    console.log("cleanStr1", cleanStr1, "cleanStr2", cleanStr2, "is Anagram");
    return true
  }
  return false;
  
}
const logger = isAnagram(str1,str2);
console.log("logger", logger);

