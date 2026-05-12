// let obj1={a:1};
// let obj2=Object.assign({},obj1);
// console.log(obj2);

// let obj1 = {a:1};
// let obj2 = {b:2};
// let merged = Object.assign({}, obj1, obj2);
// console.log(merged);

// const obj = {a:1};
// Object.assign(obj, {a:2},{b:3});
// console.log(obj);

// const obj = {a:1};
// const copy = obj;
// copy.a=5;
// console.log(obj.a);

// let a = [1,2,3,4];
// a.length=0;
// console.log(a);

// setInterval(function() {
//     console.log("Runs every 1 second.");
// },1000);

// let [a=5]=[undefined];
// console.log(a);

// let {a=5}={a:undefined};
// console.log(a);

// let {a=5}={a:null};
// console.log(a);

// let obj1 = {a:1, b:{c:2}};
// let obj2 = Object.assign({},obj1);
// obj2.b.c=99;
// console.log(obj1.b.c);

let obj = {a:1,b:{c:2}};
let copy = JSON.parse(JSON.stringify(obj));
copy.b.c=50;
console.log(obj.b.c);