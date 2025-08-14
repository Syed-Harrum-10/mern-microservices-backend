const multer = require("multer")

const storage = multer.diskStorage({
    destination: (cb, file, req) => {
        cb(null, 'upload/')
    },
    filename: (cb, file, req) => {
        cb(null, file.originalname)
    }
})

const diskStore = multer({storage})
module.exports = diskStore

