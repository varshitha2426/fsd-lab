const http=require('http');
const server=http.createServer((req,res)=>{
    if(req.method=='POST' && req.url==='/students'){
        res.writeHead(200,{"Content-type":"text/html"});
        res.write("<h1>Student created</h1>");
        res.end();
    }
    else if(req.method=='GET' && req.url==='/students'){
        res.writeHead(200,{"Content-type":"text/html"});
        res.write("<h1>Students list</h1>");
        res.end();
    }
    else if(req.method=='PUT' && req.url.startsWith('/students')){
        res.writeHead(200,{"Content-type":"text/html"});
        res.write("<h1>Updated Details</h1>");
        res.end();
    }
    else if(req.method=='DELETE' && req.url.startsWith('/students')){
        res.writeHead(200,{"Content-type":"text/html"});
        res.write("<h1>Students deleted</h1>");
        res.end();
    }
    else{
        res.writeHead(404,{"Content-type":"text/html"});
        res.write("Page not found");
        res.end();
    }
});
server.listen(50000,()=>{
    console.log("Server running at http://localhost:50000/students");
});