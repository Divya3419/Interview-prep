function outer(){
    let name="Tanya mittal"
    function inner(){
        console.log(name)
    }
    inner()
}

outer()



var x = 10;

function test() {
  console.log(x);

  var x = 20;
}

test();