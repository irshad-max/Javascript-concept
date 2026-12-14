function* generators(){
    console.log("first")
    yield 10;
    console.log("second")
    yield 20;
    console.log("third")
    yield 30
}
let gen=generators()
console.log(gen.next())
console.log(gen.next())
console.log(gen.next())
console.log(gen.next())
