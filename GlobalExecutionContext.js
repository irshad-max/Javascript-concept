//if we use var before declared so it's give undefined beacuse in gec(global execution context) create a var as undefined 
console.log(name)
var name="irshad";
//but if we use let and const before declared so gec(global execution context)not create a variable of this (let and const)type thats why it give reference error
console.log(age)
let age=13
console.log(last_name)
const last_name="shah"
//memory phase ->var get a address and containg undefind
//execution phase ->let and const it's give error reference beacause first get a address than execute 
//but var first address before iniitialization if variable declared as a var 
