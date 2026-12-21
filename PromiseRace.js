//ye Promise.race([]) ek array as arrgument leta hai or dekh tha hai kis server se data pehle aa raha hai 
//or bus ussii server ke data dikha tha hai baki server ke request khud hi terminate kkar deta hai 
let p1=new Promise((reslove,reject)=>{
  reslove("done1")
})
let p2=new Promise((reslove,reject)=>{
  reslove("done2")
})
let p3=new Promise((reslove,reject)=>{
  reslove("done3")
})
Promise.race([p1,p2,p3])
.then((result)=>{
    console.log(result)
})
