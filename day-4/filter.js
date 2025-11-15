const details=[
    {
        fullname:"Sujan Maharjan",
        address:"Nardevi",
        rollno:10,
        college:"kathmandu business campus"
 },
 {
     fullname:"Sunil Maharjan",
        address:"Dallu",
        rollno:1,
        college:"EIC"
 },
  {
     fullname:"Rajesh Maharjan",
        address:"Thankot",
        rollno:5,
        college:"Kmc"
 },
   {
     fullname:"Ujjwal Maharjan",
        address:"Balaju",
        rollno:7,
        college:"Apex"
 },
  {
     fullname:"Atit Maharjan",
        address:"Naikap",
        rollno:8,
        college:"Nccs"
 },
];

function student(minirollno) {
    return details.filter(students=>students.rollno>minirollno);
    
}
console.log(student(2));