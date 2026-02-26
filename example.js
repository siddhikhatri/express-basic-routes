var http=require("http")
var a=10
var b=20
var c=a+b
var msg=""
if(c==30)
{
    msg="C is 30"
}
else{
    msg="C is not 30"
}

http.createServer(function(req,res)
{
    res.writeHead(200,{'Content-Type' : 'text/html'})
    res.write("Value of A : " + a)
    
    res.write("value of B : " + b)
    res.write("Value of C : " + c)
    res.write(msg)
    res.end("<b> Hello World </b>")
}).listen(3000)