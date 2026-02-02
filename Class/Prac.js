// let a=10
// console.log(a)
// a=20
// console.log(a)


// x=20
// if(false) {
//   var x = 10;
// }
// console.log(x); // ✅ 10 (accessible outside block)


// console.log(c); // undefined
// const c = 5;


// const x = 10;
// x = 20; // ❌ Error



// function greet(name = "Guest") {
//   console.log("Hello " + name);
// }

// greet();        // Hello Guest
// greet("Rahul"); // Hello Rahul



function test() {
  return 10;
  console.log("Hello"); // ❌ never runs
}
