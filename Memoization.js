function memosquare(){
    let cache={}
    return function(n){
        if(n in cache){
            console.log("getting form cache")
            return cache[n]
        }
        else{
            console.log("calculating...")
            let result =n*n
           return cache[n]=result
        }
    }
}
let square=memosquare()
console.log(square(5))
console.log(square(5))
console.log(square(5))
