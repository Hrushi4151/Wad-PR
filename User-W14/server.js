const express = require('express');
const fs=require('fs');
const path=require('path');

const app=express();

app.use(express.json());
app.use(express.static("public"));

app.get("/users",(req,res)=>{
    res.json(JSON.parse(fs.readFileSync("users.json","utf-8")));
})

app.listen(3000,()=>{
    console.log("server is running on port 3000");
})