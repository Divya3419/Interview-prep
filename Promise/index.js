let myPromise=new Promise(function(resolve,reject){
    let state=true
    if(state){
        resolve("done")
    }
    else{
        reject("not done")
    }
})
myPromise.then((res)=>{
    console.log(res)
})
.catch((err)=>{
    console.log(err)
})

