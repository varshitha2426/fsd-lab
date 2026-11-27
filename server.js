import http from 'http';
const server=http.createServer((req,res)=>{
    res.writeHead(200,{"Content-Type":"text/html"})
    res.write("</h1>My Server</h1>");
    res.write("<p>My own website</p>");
    res.end();
});
server.listen(3000,()=>{
    console.log("server running at http://localhost:3000");
});