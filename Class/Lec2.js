// const arr=[3,4,5,8,6,2,1,0]
// arr.forEach((element)=>{
//     if(element%2==0)
//         console.log(element)
// })



// const obj={name:"Dennis"}
// console.log(obj.name)
// obj.name="richie"

// console.log(obj.name)


// function greet(){
//     console.log("Hello" + name)
//     console.log(`Hello` + name)
// }
// greet("Rahul")

// const factorial=function(n){
//     if(n==0||n==1){
//         return 1;
//     }
//     else{
//         return n*factorial(n-1)
//     }
// }
// console.log(factorial)


// const fibonacci = function(n) {
//     if (n == 0) {
//         return 0;
//     } else if (n == 1) {
//         return 1;
//     } else {
//         return fibonacci(n - 1) + fibonacci(n - 2);
//     }
// };

// console.log(fibonacci(5));  

// function product(a,b){
//     console.log(a*b)
// }
// product(5,6)


// const sales="Toyota"
// function Types(name){
//     return name==="Honda"?name:"Sorry"
// }

// const car={
//     mycar: "Saturn",
//     getcar: Types ("Honda"),
//     special: sales
// }
// console.log(car.carName)
// console.log(car.getcar)
// console.log(car.special)



// const student={name: "Ram",age:21,hobby:"cricket"}
// for(const key in student){
//     console.log(key,student[key])
// }



// const student={name: "Ram",age :21,hobby:"cricket"}
// for(const key in student){
//     console.log(student[key]);   
// }


// const str="Javascript"
// for(const char of str){
//     console.log(char)
// }


// const str="Javascript"
// for(const char of str){
//     if(char)
// }


const colors=["Red","Yellow","Blue"]
for(const[index,color] of colors.entries()){
    console.log(index,color);
}