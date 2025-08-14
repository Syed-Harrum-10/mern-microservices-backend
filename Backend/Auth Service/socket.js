const express = require('express')
const app = express()
const http = require('http')
const { Server } = require("socket.io")

const server = http.createServer(app)
const io = new Server(server)

io.on('connect', (socket)=>{
    socket.on('message', (message)=>{
        console.log(message)
        io.emit('message', message)
    })
    socket.on('error', (err)=>{
        console.log(err)
    })
})

module.exports = io