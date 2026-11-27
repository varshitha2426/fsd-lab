import fs from 'fs';
fs.writeFileSync('sample.txt','Hello,this is Node.js file');
const data=fs.readFileSync('sample.txt','utf8');
console.log('File Content: ');
console.log(data);
fs.appendFileSync('sample.txt','\nWelcome to Node.js');
console.log('Data append successfully');
fs.renameSync('sample.txt','rename.txt');
console.log('file renamed successfully');