const express = require("express")
const app = express()
const route = require("./routes")

app.use("/", route)


app.listen(PORT, ()=>{
    console.log(`Server is runing at ${PORT}`)
})