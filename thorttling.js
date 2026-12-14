function throttling(fn,delay){
    let lasttimer=0
    return function(...args){
        let now=Date.now()
           if(now-lasttimer>=delay){
            lasttimer=now
            fn(...args)
           }
    }
}
function showmeesage(){
    console.log("Function executed")
}
let callnow=new throttling(showmeesage,1000)
callnow()
setTimeout(()=>{
    callnow()
},2000)
