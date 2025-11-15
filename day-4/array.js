// const numArray = [1,2,3,4,5,6,7,8,9,0];
// let newArray = numArray.sort();
// // console.log(newArray);

// const newArr =  numArray.map(myFunction);
// function myFunction(numArray) {
//     return numArray*2;
// }
// console.log(newArr);
// console.log(numArray);

//taking a details
    const person =[
        {firstname: "Sujan",lastname: "Maharjan", address:"nardevi",rollno:10},
        {firstname:"Sunil", lastname:"Maharjan", address:"dallu",rollno:1}
    ];
    const details= person.map(studentDetails);
   function studentDetails(details) {
        return [
        "fullname:", details.firstname, details.lastname,
        "address:", details.address,
        "rollno:", details.rollno
         ].join(" ");
}
    // console.log(details);
    details.forEach(info => console.log(info));