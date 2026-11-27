const fs=require('fs');
fs.writeFile('example.txt','hello this is node.js file.', (err)=>{
    if (err) throw err;
    console.log('file created successfully');
    fs.readFile('example.txt','utf-8',(err,data)=>{
        if (err) throw err;
        console.log("File content: ");
        console.log(data);
        fs.appendFile('example.txt','\nWelocme to node.js file',(err)=>{
            if (err) throw err;
            console.log('data appended successfully');
        });
    });
});