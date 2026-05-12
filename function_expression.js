function greet()
{
    console.log("Hello");
}
//Function Expression(Not hoisted)
const greetExp = function() {
    console.log("Hello from expression");
}
greet();
greetExp();