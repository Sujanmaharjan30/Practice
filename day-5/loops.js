//for in loop
// let student={
//     name:"Sujan Maharjan",
//     rollno:"30",
//     college:"kathmandu businiess campus",
//     cource:"BCA"

// };

// for(const keys in student){
//     console.log(keys +":" + student[keys]);
// }

//for of
// let name="Sujan Maharjan";
// for(let student of name){
//     console.log(student);
// }

//for in loop
// const salaries = {
//     Jack: 24000,
//     Paul: 34000,
//     Monica: 55000
// };
// for(const month in salaries){
//     console.log(month +":"+salaries[month]);
// }

// for of using the map
//define map
// let map = new Map();
// map.set('name','Sujan');
// map.set('college','kathmandu business campus');

// for(let [keys,value] of map){
//     console.log(keys+"="+ value);
// }

//generator function
//  function* generatorFunc() {
  
//     yield 10;
//     yield 20;
//     yield 30;
// }

// const obj = generatorFunc();


// for (let value of obj) {
//     console.log(value);
// }

// function* generatorFunction(){
//     yield "sujan maharjan";
//     yield "sunil maharjan";
//     yield "rajesh maharjan";
// }
// const obj=generatorFunction();
// for(let value of obj){
//     console.log(value);
// }

//for each
// let student=['sujan','rajesh','sunil'];

// student.forEach(myFunction);

// function myFunction(item,index,arr){
//     arr[index]=item;

// }
// console.log(student);