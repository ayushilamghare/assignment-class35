// Create example callback hell, promise chaining, 
// asyc await for register then login add product to cart checkout payment and mail trigger

// callbackhell
function signInUser(callback){
    setTimeout(()=>{
        console.log("Enter your, name, email and password")
        callback()
    }, 1000)
}

function loginUser(callback){
    setTimeout(()=>{
        console.log("Enter your email and password")
        callback()
    },1000)
}

function addProduct(callback){
    setTimeout(()=>{
        console.log("Product added")
        callback()
    })
}

function paymentForProduct(callback){
    setTimeout(()=>{
        console.log("Payment done")
        callback()
    },1000)
}

function triggerMail(){
     setTimeout(()=>{
        console.log(`Product Confired, thankyou for ordering 
            Payment: prepaid`)
    },1000)
}


signInUser(function(){
    loginUser(function(){
        addProduct(function(){
            paymentForProduct(function(){
                triggerMail()
            })
        })
    })
})



