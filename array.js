const students=[
    {id:1,name:"Ravi",age:20},
    {id:2,name:"vani",age:24},
];
const newStudent={id:3,name:"Anil",age:22};
students.push(newStudent);//creates array
//students.unshift(newStudent);// adds record at begin of array
console.log("All students: ",students);
const studentReadID=2;
const student=students.find((stud)=>stud.id===studentReadID);
if(student){
    console.log("Student with ID ${studentReadID}:",student);
}
else{
    console.log("Student with ID ${studentReadID}: ",notfound);
}

