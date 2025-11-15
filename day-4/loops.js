//for loop
// const name=["Steve Day","Peter Sherman","Harriet Morris"];
// let text = "";
// for(i=0;i<name.length;i++){
//    text += name[i] + "<br>";
// }
// console.log(name);

//array
// let person="Sujan Maharjan";
// let character=person.at(2);
// console.log(character);

//this is the example of at
// const fruits=["apple","banana","grapes","orange"];
// console.log(fruits.at(2));

//search() method it is used with the string to find the positiion of the subarray.
// const summary = "my name is sujan maharjan";
// const findWord = /maharjan/; 

// const found = summary.search(findWord);

// if (found !== -1) {
//   console.log(`Keyword found at index ${found}`);
// } else {
//   console.log("Keyword not found.");
// }
// console.log(found);

//split()  method split a string into array and method return the new array
// let text = "How are you doing today?";
// const myArray = text.split(" ", 5);
// console.log(myArray);

// const summary="hello sujan maharjan";
// const describe=summary.split(" ");
// console.log(describe);

// const summary="hello sujan maharjan";
// const describe=summary.split("");
// console.log(describe);

//trim() method removes the whitespace from the end of a string
// const summary="       hello my name is sujan maharjan       ";
// const trimming=summary.trim();
// console.log(trimming);

//length return the length of the string
// const summary="hello my name is sujan maharjan";
// const trimming=summary.length;
// console.log(trimming);

//toLowerCase() convert the string into the lowercase letter
// const summary="HELLO MY NAME IS SUJAN MAHARJAN";
// const trimming=summary.toLowerCase();
// console.log(trimming);

//toUpperCase() convert the string into the uppercase letter
// const summary="hello my name is sujan maharjan";
// const trimming=summary.toUpperCase();
// console.log(trimming);

//match() method matches a string against a regular expression
// const summary="hello my name is sujan maharjan";
// const trimming=summary.match(/jan/);
// console.log(trimming);

//matchall() method matches a string against a regular expression
// const summary = "hello my name is sujan maharjan.hello my name is sujan sujan sujan";
// const trimming = [...summary.matchAll(/sujan/gi)];
// console.log(trimming);

 