// Sum of array:----------------------
// let numbers = [1,2,3,4];
// let sum = numbers.reduce(function(total,num){
//     return total + num;
// },0);
// console.log(sum);  // 10

// Product of array:-------------------
// let numbers = [2,3,4];
// let product = numbers.reduce(function(total,num){
//     return total*num;
// },1);
// console.log(product);

//Maximum of array:--------------------
// let numbers = [10,5,25,8];
// let max = numbers.reduce(function(a,b){
//     return a>b?a:b;
// });
// console.log(max);

//Counting occurrences:---------------------
let fruits=["apple", "banana", "apple", "orange", "banana"];
let count=fruits.reduce(function(acc,fruit){
    acc[fruit]=(acc[fruit]||0)+1;
    return acc;
}, {});
console.log(count);