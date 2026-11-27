const http=require('http');
const students= [];
const server=http.createServer((req,res)=>{
    const {method,url}=req;
    if(method==='POST' && url==='/students'){
        let body="";
        req.on("data",(chunk)=>{
            body+=chunk.toString();
        });
        req.on("end",() => {
            const newStudent=JSON.parse(body);
            students.push(newStudent);
            res.writeHead(200,{'Content-type':'application/json'});
            res.end(JSON.stringify({
                    message:"Student created successfully",
                    data: newStudent,
                }));
            });
        }
});
server.listen(5000,()=>{
    console.log("Server running at http://localhost:5000/students");
});