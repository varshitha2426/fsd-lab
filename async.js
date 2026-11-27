import fs from 'fs';
const data="Hello,Everyone";
console.log(1);
fs.writeFile('sample.txt',data,(err)=>{
    if (err){
        console.log(err);
    }
    console.log("data written asynchronously successfully");
});
fs.readFile('sample.txt',(err,readData)=>{
    if (err){
        console.log(err);
        return;
    }
    console.log("data read successfully");
});