//for loop
// for(let i=0;i<=10;i++){
//     console.log("sujan");
// }

//syntax of for loop
//for(initialexpression;condition;updateexpression)

// let number=0;
// const n= 5;

// for(i=0;i<=n;i++){
//     number=number +i;
// }
// console.log(number);

// const fruits=["apple","banana","cherry"];

// for(let i=0;i<fruits.length;i++){
//     console.log(fruits[i]);
// }

//foreach method call a function and iteratives over the elements of an array.
// let sum=0;
// const number=[55,20,30,22];

// number.forEach(myFuction);
// function myFuction(items){
//     sum=sum+items;
// }
// console.log(sum);

// updating array
// let person=['sujan','rajesh','sunil'];
// person.forEach(myFunction);

// function myFunction(student,index,arr){
//     arr[index]=student;


// }
// console.log(person);

//arrow function

// let person=['sujan','sunil','sujan'];

// person.forEach(element => {
//     console.log(person);
// });

// let a=5;
// a++;
// console.log(a);

// let a=5;

// console.log(a++);
// console.log(a++);

// let a=6;

// console.log(++a);
// console.log(a++);
// 



// let b=5;
// b++;
// console.log(b);

// let students=['sujan','rajesh','sunil'];
// students.forEach(myFunction);

// function myFunction(item,index,arr){
//     arr[index]=item;
// }
// console.log(students);
// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }

// let person=['sujan','ram','hari','sunil'];

// for(let i=3; i>=0 ;i--){
//     console.log(person[i]);
// }

// let num=5;

// for(let i=1;i<10;i++){
//     //  result= num*i;
//     console.log( 5*i );

// }

// for (let i=0;i<=20;i+=2){
//     console.log("Even Number:"+ i );
// }


// let person=[
//     {
//         name:"sujan",
//         city:"kathmandu"
//     }
// ];
// for(i=0;i<person.length;i++){
//     console.log(i, "My name is "+ person[i].name + "he lives in"+ person[i].city);
// }

// if condition
// let person=[
//         {name:"Sujan Maharjan", city:"Kathmandu"},
//         {name:"Sunil Maharjan", city:"Pokhara"},
//         {name:"Rajesh Maharjan", city:"Kathmandu"}
// ];
// for(i=0;i<person.length;i++){
//     if(person[i].city=="Kathmandu"){
//         console.log("My name is " + person[i].name + " he lives in"+ person[i].city);
//     }
// }

// let name=["sujan","Rajesh","Sunil","Ujjwal"];

// if(name=="sujan"){
//     console.log("name found");
// }
//tenory

// let number = 5;

// // (number % 2 == 0)? console.log("even") : console.log("odd");

// if (number % 2 == 0) {
//     console.log("even");
// } 
// else {
//     console.log("odd")
// }

// let number=[7,8,5,3,1,0,4];
// num = 7;
// const search = number.find(num => num === 7);
// if(num == search){
// console.log("the number is match");
// }
// else{
//     console.log("the number is not found");
// }

// let person = [
//     {name: "Sujan Maharjan", age: 16},
//     {name: "Ujjwal Maharjan", age: 15},
//     {name: "Sunil Maharjan", age: 30},
//     {name: "Rajesh Maharjan", age: 21}
// ];

// let adults = [];
// let teen = [];

// for (let i = 0; i < person.length; i++) {
//     if (person[i].age > 20) {
//         adults.push(person[i].name);
//     } else {
//         // console.log("This is teenage:\n" + person[i].name);
//         teen.push(person[i].name)
//     }
// }

// if (adults.length > 0) {
//     console.log("The is adult:");
//     console.log(adults.join("\n"));
// }

// if (teen.length > 0) {
//     console.log("The is adult:");
//     console.log(teen.join("\n"));
// }



// let day=6;

// switch (day) {
//     case 1:
//         console.log("Sunday");
//         break;

//      case 2:
//         console.log("Monday");
//         break;
    
//      case 3:
//         console.log("Tuesday");
//         break;

//     case 4:
//         console.log("Wednesday");
//         break;

//      case 5:
//         console.log("Thursday");
//         break;

//      case 6:
//         console.log("Friday");
//         break;

//      case 7:
//         console.log("Saturday");
//         break;

//     default:
//         console.log("week is only upto seven days");
//         break;
// }

let person = prompt("Please enter your name", "Harry Potter");
console.log(person);



