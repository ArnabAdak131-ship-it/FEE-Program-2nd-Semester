// let numbers = [1,2,3,4,5,6];
// let evenNumbers = numbers.filter(num=> num%2===0);
// console.log(evenNumbers);

// let marks = [35,80,60,25,90];
// let passed = marks.filter(mark=> mark>=40);
// console.log(passed);

// let students = [
//     {name: "Arnab", marks:85},
//     {name: "Shubh", marks: 85},
//     {name: "Kunal", marks: 85}
// ];
// let topStudents = students.filter(student => student.marks>70);
// console.log(topStudents);

// setTimeout(function(){
//     console.log("Hello after 3 seconds");
// },3000);

// setTimeout(()=>{
//     console.log("Welcome Arnab!");
// },2000);

//Cancel setTimeout:---
let timer = setTimeout(()=>{
    cconsole.log("This will not run");
},5000);
clearTimeout(timer)