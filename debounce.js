function debounce(fn,delay){
    let timer
    return function(...agrs){
        clearTimeout(timer)
        timer=setTimeout(()=>{
            fn(...agrs)
        },delay) 
    }
}
function search(args){
    console.log("search :",args)
}
let bn=new debounce(search,500)
bn("j")
bn("ja")
bn("jav")
bn("java")

