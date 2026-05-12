// let numbers = [10,20,30];
// let[a,b,c] = numbers;
// console.log(a); //10
// console.log(b); //20
// console.log(c); //30


// let[x,,z]= [1,2,3];
// console.log(x); //1
// console.log(z); //3


// let numbers = [10,20,30];
// let {[0]:x, [1]:y}= numbers;
// console.log(x);
// console.log(y);


// const numbers = [10,20,30,40,50,60,70];
// const[a,b,...rest]=numbers;
// console.log(a);
// console.log(b);
// console.log(rest);


// let firstName="Arnab";
// let lastName="Adak";
// [firstName,lastName]=[lastName,firstName];
// console.log(firstName);
// console.log(lastName);


function getValues(){
    return[1,2,3];
}
let[a,b,c]=getValues();
console.log(a,b,c); //1 2 3
