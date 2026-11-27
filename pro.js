const fs=require('fs/promises');
fs.writeFile('example.txt','Hello this node.js file')
  .then(()=>{
    console.log('file created successfully');
    return
fs.readFile('example.txt','utf-8');
  })
  .then((data)=>{
    console.log(data);
    return
fs.appendFile('example.txt','\nWelocme to node.js');
  })
  .then(()=>{
    console.log('data appended successfully');
  })
  .catch((err)=>{
    console.log('Error: ',err);
  });