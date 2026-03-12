// const employee={
//     calTax(){
//         console.log("Tax rate is 10%");
//     },
// };
// const karanArjun={
//     salary:50000,
// };
// karanArjun.__proto__=employee;
// class ToyotaCar{
//     constructor(brand,milage){
//         console.log("Creating a new object");
//         this.brand=brand;
//         this.milage=milage;
//     }
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("stop");
//     }
    
// }
// let fortuner=new ToyotaCar("fortuner",10);
// let lexus=new ToyotaCar("Lexus",12);
// class Pen{
//     hello(){
//         console.groupCollapsed("Hello!");
//     }
// }
// class Child extends Pen{}
// let obj=new Child();
class Person{
    constructor(){
        this.species="Homo sepiens";
    }
    eat(){
        console.log("eat")
    }
    // sleep(){
    //     console.log("sleep")
    // }
    // work(){
    //     console.log("do nothing")
    // }
}
// class Engineer extends Person{
//     constructor(branch){
//         super();//to invoke parent constructor
//         this.branch=branch;
//     }
//     work(){
//         console.log("solve problem,build something")
//     }
// }
// // class Doctor extends Person{
// //     work(){
// //         console.log("treat patient")
// //     }
// // }
// let engObj=new Engineer("Chemicl Engineer");
// let data="Secret Information";

// class User{
//     constructor(name,email){
//      this.name=name;
//     this.email=email;
//     }
//     viewData(){
//         console.log("Data = ",data);
//     }
// }
// class Admin extends User{
//     constructor(name,email){
//     super(name,email);
//     }
//     editData(){
//         data="some new value";
//     }
// }
// let student1=new User("Zumer","abc@email.com");
// let student2=new User("Faris","xyz@email.com");
// let student3=new User("Hashim Kardar","hk@email.com");
// let admin1=new Admin("Admin","admin@email.com");
let a=5;
let b=10;
console.log("a ", a);
console.log("b ", b);
console.log("a+b ", a+b);
console.log("a-b ", a-b);
try{
console.log("a+b ", a+c);
} catch(err){
    console.log(err);
}
console.log("a*b ", a*b);
console.log("a/b ", a/b);
console.log("a%b ", a%b);
console.log("a**b ", a**b);