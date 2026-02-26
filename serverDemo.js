// import http from "http";

var a = require("http"); //core module
a.createServer(function(request,response){
    response.writeHead(200,{'COntent-Type':'text/plain'});
    response.end("Hello World in Node.  \n ");
    
}).listen(8081);
console.log('server is running http://127.0.0.1:8081/')

