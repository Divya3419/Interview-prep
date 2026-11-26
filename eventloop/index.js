
console.log("start");
setTimeout(()=>{
    console.log("1")
})
setTimeout(()=>{
    console.log("2")
})

console.log("3")

Promise.resolve().then(()=>{
    console.log("4")
})
Promise.resolve().then(()=>{
    console.log("5")
})


