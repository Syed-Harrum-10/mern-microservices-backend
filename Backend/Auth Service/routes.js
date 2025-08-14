const router = require("express").Router()
const {REGISTER, LOGIN , LOGOUT} = require("./controller")
const middleware = require("./middleware")


router.post("/register",  REGISTER)
router.post("/login",  LOGIN)
router.post('/logout', middleware ,LOGOUT)

module.exports = router