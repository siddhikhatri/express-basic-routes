const express = require("express"); //third party module
const app=express()
const port=3000
app.get('/',(req,res)=>res.send("Hello World"))
app.get('/about',(req,res)=>res.send("Hello About"))
app.get('/contact',(req,res)=>res.send("Hello Contact"))
app.get('/profile',(req,res)=>res.send("Hello Profile"))


app.listen(port,()=>console.log(`Example App listening At http://localhost:${port}`))
