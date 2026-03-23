function signInUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Enter your, name, email and password")
            resolve()
        }, 1000)
    })
}

function loginUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Enter your email and password")
            resolve()
        }, 1000)
    })
}

function addProduct() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Product added")
            resolve()
        })
    })
}

function paymentForProduct() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Payment done")
            resolve()
        }, 1000)
    })
}

function triggerMail() {
    return new Promise((resolve)=>{
         setTimeout(() => {
        console.log(`Product Confired, thankyou for ordering 
            Payment: prepaid`)
    }, 1000)
    })
}

async function openApp(){
    try {
        await signInUser();
        await loginUser();
        await addProduct();
        await paymentForProduct();
        await triggerMail();
    } catch (error) {
        console.log(error)
    }
}

openApp()