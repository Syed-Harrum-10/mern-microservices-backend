const jwt = require('jsonwebtoken')

const middleware = (req, res) => {
    try {
        const Token = req.cookie.Token
        if(!Token){
            res.status(400).json({
                message: "No token found"
            })
        }
        const decode = jwt.verify(Token, process.env.Token)
        if(!decode){
            res.status(400).json({
                message: "Token is invalid"
            })
        }
        req.user = decode
    }catch (err){
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

module.exports = middleware