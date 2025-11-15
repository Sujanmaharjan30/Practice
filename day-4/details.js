    const details=[
        {
            fullname:"Sujan Maharjan",
            address:"Nardevi",
            rollno:10,
            college:"kathmandu business campus"
    },
    {
        fullname:"SunilMaharjan",
            address:"Dallu",
            rollno:1,
            college:"EIC"
    }
    ];
    const student=details.map(studentDetails);
    function studentDetails(student) {
        return[
            "Fullname:",student.fullname,
            "Address:",student.address,
            "RollNo:",student.rollno,
            "College:",student.college
        ].join(" ");
        
    }
    // console.log(student);
    student.forEach(info => console.log(info));    //prints each string on its own line