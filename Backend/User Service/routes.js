const { CREATE, READ, UPDATE, DELETEUser } = require('./controller')
const middleware = require("./middleware")

const router = require('express').Router()


router.post("/Profile", middleware, CREATE)
router.get("/Profile", middleware, READ)
router.put("/updateProfile", middleware, UPDATE)
router.delete("/deleteProfile", middleware, DELETEUser)


module.exports = router