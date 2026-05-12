// function greet(name,callback){
//     console.log("Hello " + name);
//     callback();
// }
// function sayBye(){
//     console.log("Goodbye!");
// }
// greet("Arnab", sayBye)


// function outer(){
//     let count=0;
//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;
// }
// let counter=outer();
// counter(); //1
// counter(); //2
// counter(); //3


// function counter(){
//     let count=0; //Private varibale
//     return {
//         increment:function(){
//             count++;
//             console.log(count);
//         },
//         decrement: function(){
//             count--;
//             console.log(count);
//         }
//     };
// }
// let c=counter();
// c.increment(); //1
// c.increment(); //2
// c.decrement(); //1
// console.log(c.count); //undefined


//FUNCTION_FACTORY:-----------
// function greetFactory(greeting){
//     return function(name){
//         console.log(greeting+", "+name);
//     };
// }
// let sayHello = greetFactory("Hello");
// let sayHi = greetFactory("Hi");
// sayHello("Arnab");
// sayHi("Arnab");


//Multiplier Factory:-----
// function createMultiplier(multiplier){
//     return function(number){
//         return number*multiplier;
//     };
// }
// let double=createMultiplier(2);
// let triple=createMultiplier(3);
// console.log(double(5)); //10
// console.log(triple(5)); //15


//MAP-Function:--------
// let numbers=[1,2,3,4,5];
// let squares=numbers.map(num=>num*num);
// console.log(squares);

// let names=["arnab", "angel", "rohit"];
// let upperNames=names.map(name=>name.toUpperCase());
// console.log(upperNames);