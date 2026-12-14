function iterator(){
 let num=0;
   return{
     next(){
        if(num<=3){
           return{ values:num++,
            properties:`done false` } }   
   return{ values:"undefiend",
            properties:`done true` } } } }
let tt1=new iterator()
console.log(tt1.next())
console.log(tt1.next())
console.log(tt1.next())
console.log(tt1.next())
console.log(tt1.next())
