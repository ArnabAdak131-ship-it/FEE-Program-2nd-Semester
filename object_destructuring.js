// let person = {name:"Alice", age:25, city:"London"};
// let {name,age} = person;
// console.log(name); //Alice
// console.log(age); //25


// let student={
//     name: "Arnab",
//     marks: 90
// };
// let {name: studentName, marks:score}=
// student;

// console.log(studentName);
// console.log(score);


// let student = {
//     name: "Arnab"
// };
// let {name,marks = 60} = student;
// console.log(name);
// console.log(marks);


// const marks={
//     section1: {alpha:15, beta:16},
//     section2: {alpha:-31, beta:19}
// };
// const{section1:{alpha:alpha1,beta:beta1}}=marks;
// console.log(alpha1, beta1);


// let student = {
//     name: "Arnab",
//     address: {
//         city: "Jammu",
//         pincode: 184144
//     }
// };
// let {address:{city,pincode}}=student;
// console.log(city);
// console.log(pincode);


let student = {
    name: "Arnab",
    marks: 90,
    age: 19,
};
let{name, ...rest}=student;
console.log(name);
console.log(rest);