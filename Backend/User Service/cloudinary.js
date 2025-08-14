const cloudinary = require("cloudinary").v2

cloudinary.config({
    api_key: process.env.api_key,
    api_secret: process.env.api_secret,
    cloud_name: process.env.cloud_name
})


module.exports = cloudinary

