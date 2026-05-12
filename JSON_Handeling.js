// let obj={name:"Arnab", age:30};
// let jsonString=JSON.stringify(obj);
// console.log(jsonString);


let jsonData = '{"name":"Arnab","age":30}';
let obj = JSON.parse(jsonData);
console.log(obj.name); 
console.log(obj.age);
