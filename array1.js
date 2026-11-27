const students=[
    {id:1,name:"Ravi",age:20},
    {id:2,name:"vani",age:24},
];
const newStudent={id:3,name:"Anil",age:22};
students.push(newStudent);
console.log("All students: ",students);
const studentReadID=2;
const student=students.find((stud)=>stud.id===studentReadID);
if(student){
    console.log(`Student with ID ${studentReadID}:`,student);
}
else{
    console.log(`Student with ID ${studentReadID}: not found`);
}
const studentUpdateId=3;
const updateStudent={id:3,name:"Anil",age:20};
const studentUpdateIndex=students.findIndex(
    (stu)=>stu.id===studentUpdateId,
);
if(studentUpdateIndex !== -1){
    students[studentUpdateIndex]={
        ...students[studentUpdateIndex],
        ...updateStudent
    };
    console.log('Updated student: ',students[studentUpdateIndex]);
}
else{
    console.log(`Student with ID ${studentReadID}: not found`);
}
const studentDeleteId=1;
const studentDeleteIndex=students.findIndex(
    (stu)=>stu.id===studentDeleteId,
);
if(studentDeleteIndex !==-1){
    const deletedStudent=students.splice(studentDeleteIndex,1);
    console.log("Student deleted:",deletedStudent[0]);
}else{
    console.log(`Student with ID ${studentDeleteIndex}:not found`);
}
console.log("Array after CRUD operations: ",students);