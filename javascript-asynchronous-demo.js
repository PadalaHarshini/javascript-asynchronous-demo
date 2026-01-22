// console.log("first")
// for(let i=0;i<1000000000000;i++){}// to simulate a long running task
// console.log("second")
// console.log("start")
// setTimeout(()=>{// asynchronous function same acts like a sleep in java
//     console.log("middle")
// },5000)// after 5 seconds this function will be executed
// console.log("end")
//3 members ordred food
//person1 ordered food biryani(5 seconds)
//person2 ordered food samosa(2 seconds)
//person3 ordered food water (1 second)
//if the waiter serves food in synchronous way then
// person1 will get food after 5 seconds
// person2 will get food after 7 seconds(5+2)   
// person3 will get food after 8 seconds(5+2+1)
//total time taken is 8 seconds
//if the waiter serves food in asynchronous way then    
// person1 will get food after 5 seconds
// person2 will get food after 2 seconds
// person3 will get food after 1 second
console.log("person1 ordered food biryani")//non-blocking synchronous will executed by the single thread jsengine
setTimeout(()=>{//block asynchronous function
    console.log("person1 received food biryani")
},5000)//callback function are functions passed as arguments to other functions
console.log("person2 ordered food samosa")//non-blocking synchronous
setTimeout(()=>{//block asynchronous
    console.log("person2 received food samosa")
},2000)
console.log("person3 ordered  water")//non-blocking synchronous
setTimeout(()=>{//block asynchronous
    console.log("person3 received  water")
},1000)
console.log("thank you visit again")//non-blocking synchronous
//why thankyou visit again is printed before the food is received because
//settimeout is asynchronous function it will not block the main thread
//it will execute the callback function after the specified time in simple words
//settimeout will not wait for the time to complete it will move to next line
//and execute it
//only the main thread of javascript engine will execute the non-blocking synchronous code,blocking asynchronous code will be executed by the event loop
//event loop is a mechanism that allows javascript to perform non-blocking operations
//even though javascript is single-threaded
//once the order is finished by the chef the cheif will notify the event loop
//settimeout is called by then 5 seconds it is moved to callback queue
//in this 2 callback function are involved
//1. settimeout callback function
//2. event loop callback function
//synchronous blocking(long running task)
//  ,synchronous non-blocking(example console.log)
// ,asynchronous blocking(settimeout)
// ,asynchronous non-blocking(fetch api call)
