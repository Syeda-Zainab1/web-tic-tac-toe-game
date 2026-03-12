
// Async await
function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Weather Data");
        resolve(200);
        },2000);
    });
}
async function getWeatherData(){
    await api(); //1st call
    await api(); // 2nd call
}


//promise chain
// function asyncFunc(){
//     return new Promise((resolve,reject)=>{
//      setTimeout(()=>{
//       console.log("Data1");
//       resolve("success");
//      },3000);
//     });
// }
// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//      setTimeout(()=>{
//       console.log("Data2");
//       resolve("success");
//      },3000);
//     });
// }
// console.log("Fetching data1....");
// let p1=asyncFunc();
// p1.then((res)=>{
//     console.log(res);
//     console.log("Fetching data2....");
// let p2=asyncFunc2();
// p2.then((res)=>{
//     console.log(res);
// });
// });

// Asynchronus programming
// console.log("one");
// console.log("two");
// setTimeout(()=>{
//        console.log("hello!"); 
// },4000);//2s=2000ms;
// console.log("three");
// console.log("four");

//Callback
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallBack){
//     sumCallBack(a,b);
// }
// calculator(1,3,sum);
// nesting
// let age=70;
// if(age>=18){
//     if(age>=60){
// console.log("Senior")
//     } else{
//         console.log("Middle")
//     }
// } else {
//     console.log("Child");
// }
// for(let i=0; i<+5; i++){
//     let str="";
//     for(let j=0; j<=5; j++){
//      str=str + j;
//     }
//     console.log(i,str);
// }
function getData(dataId){
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        console.log("Data",dataId);
        resolve("success");
    },2000);
    });
}
async function getDataValue(){
    console.log("Getting data 1.......");
    await getData(1);
    console.log("Getting data 2.......");
    await getData(2);
    console.log("Getting data 3.......");
    await getData(3);
    console.log("Getting data .......");
    await getData(4);
}

// IIFE (Immedietly invoked function expression)
(async function(){
    console.log("Getting data 1.......");
    await getData(1);
    console.log("Getting data 2.......");
    await getData(2);
    console.log("Getting data 3.......");
    await getData(3);
    console.log("Getting data .......");
    await getData(4);
})();
// // Promise Chain
// console.log("Getting data 1.......");
// getData(1)
// .then((res)=>{
//     console.log("Getting data 2.......");
//     return getData(2);
// })
// .then((res)=>{
//     console.log("Getting data 3.......");
//     return getData(3);
// })

// .then((res)=>{
//     console.log(res);
// });


//callback hell function
// function getData(dataId,getNextData){
//       setTimeout(()=>{
//         console.log("Data",dataId);
//         if(getNextData){
//          getNextData();
//         }
//     },5000);
//     });
// //callback hell
// getData(1,()=>{
//     console.log("Getting data 2.......");
//     getData(2,()=>{
//         console.log("Getting data 3.......");
//         getData(3,()=>{
//             console.log("Getting data 4.......");
//             getData(4);
//         });
//     });
// });
// Promises
// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a promise");
//     reject("some error occured")
// });
// function getData(dataId,getNextData){
//     return new Promise((resolve,reject)=>{
// setTimeout(()=>{
//     //  console.log("Data",dataId);
//     //  resolve("Success");
//     reject("error");
//         if(getNextData){
//          getNextData();
//         }
//     },5000);

//     });
// }
// const getPromise=()=>{
//    return new Promise((resolve,reject)=>{
// console.log("I am Promise");
// //resolve("Sucsess");
// reject("Error");
//     });
// };
// let promise=getPromise();
// promise.then((res)=>{
//     console.log("Promise is fulfilled",res);
// });
// promise.catch((err)=>{
//     console.log("Promise is rejected",err);
// });
