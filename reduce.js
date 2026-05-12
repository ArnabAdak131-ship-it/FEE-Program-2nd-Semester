// let numbers = [1,2,3,4];
// let sum = numbers.reduce(function(total,num){
//     return total+num;
// },0);
// console.log(sum); //10


// let number = [2,3,4];
// let product = number.reduce(function(total,num){
//     return total*num;
// },1);
// console.log(product);


// let numbers = [10,5,25,8];
// let max = numbers.reduce(function(a,b){
//     return a>b?a:b;
// });
// console.log(max);


// let fruits = ["apple", "banana", "apple", "orange", "banana"];
// let count = fruits.reduce(function(acc,fruit){
//     acc[fruit] = (acc[fruit] || 0) + 1;
//     return acc;
// },{});
// console.log(count);


//Print Elements:---------------
// let numbers = [10,20,30];
// numbers.forEach(function(num){
//     console.log(num);
// });


//Using Index:-----------------
// let fruits = ["apple", "banana", "orange"];
// fruits.forEach(function(fruit,index){
//     console.log(index+" : "+fruit);
// });


//Sum Using forEach:-----------------
// let numbers = [1,2,3,4];
// let sum = 0;
// numbers.forEach(function(num){
//     sum+=num;
// });
// console.log(sum);


// let numbers = [10,15,25,5];
// let result = numbers.some(function(num){
//     return num>20;
// });
// console.log(result);


// let marks = [55,60,35,70];
// let hasFailed = marks.some(function(mark){
//     return mark<40;
// });
// console.log(hasFailed);


// let numbers = [10,20,30];
// let result = numbers.some(num => num>50);
// console.log(result);


// let numbers = [10,20,30,40];
// let result = numbers.every(num => num>0);
// console.log(result);


// let numbers = [10,-5,30];
// let result = numbers.every(num => num > 0);
// console.log(result);


// let students = [
//     {name: "Arnab", marks: 80},
//     {name: "Rahul", marks: 70},
//     {name: "Rahul", marks: 90}
// ];
// let allPassed = students.every(student => student.marks>=40);
// console.log(allPassed);


// let numbers = [1,3,5,8,10];
// let result = numbers.find(num => num%2==0);
// console.log(result);


// let numbers = [1,3,5];
// let result = numbers.find(num => num%2==0);
// console.log(result);


// let numbers = [1,3,5,8,10];
// let index = numbers.findIndex(num => num%2==0);
// console.log(index);


let numbers = [1,3,5];
let index = numbers.findIndex(num => num%2==0);
console.log(index);