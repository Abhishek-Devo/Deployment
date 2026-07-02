import express from 'express'

const app=express()


app.get('/health',(req,res)=>{
    res.send("server is fit ")
})
app.listen(3000,()=>{
    console.log("hello server ")
})