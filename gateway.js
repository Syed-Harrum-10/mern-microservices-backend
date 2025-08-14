const express = require("express")
const { createProxyMiddleware } = require("http-proxy-middleware")

const app = express()

app.use("/auth", createProxyMiddleware({ target: "http://localhost:5000", changeOrigin: true }))
app.use("/users", createProxyMiddleware({ target: "http://localhost:5001", changeOrigin: true }))

app.listen(4000, () => {
    console.log("API Gateway running on port 4000")
})
