const express = require("express")
const app = express()
const route = require("./routes")

app.use('/', route)

app.listen(5001, ()=>{
    console.log("server is runing at 5001")
})