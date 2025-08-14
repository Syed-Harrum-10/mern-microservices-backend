const model = require("./routes")
const cloudinary = require("./cloudinary")

const CREATE = async (req, res) => {
    try {
        const {username, avatarUrl, age} = req.body; 
        if(!username, !avatarUrl, !age) {
            res.status(400).json({
                message: "All fields are required."
            })
        }

        const uploadImage = await cloudinary.uploader.upload(req.file.path)
        if(!uploadImage){
            res.status(400).json({
                message: "No file upload"
            })
        }
        const createUser = await model.create({
            username,
            avatarUrl: uploadImage,
            age
        })

        res.status(201).json({
            message: "Profile created successfully",
            User: {
                username: createUser.username,
                age: createUser.age,
                role: createUser.role,
                avatarUrl: createUser.result.secure_url,
            }
        })

    }catch (err){
        res.status(500).json({
            message: "Profile created successfully"
        })
    }
}

const READ = async (req, res) => {
     try {
        const {id} = req.params;
        
        const readUser = await model.findById(id)
        if(!readUser){
            res.status(400).json({
                message: "No profile found"
            })
        }

        res.status(201).json({
            message: "Profile found successfully",
            User: {
                username: readUser.username,
                age: readUser.age,
                role: readUser.role,
                avatarUrl: readUser.result.secure_url,
            }
        })

    }catch (err){
        res.status(500).json({
            message: "Profile read successfully"
        })
    }
}

const UPDATE = async (req, res) => {
    try {
        const {username, avatarUrl, age} = req.body; 
        if(!username, !avatarUrl, !age) {
            res.status(400).json({
                message: "All fields are required."
            })
        }

        const uploadImage = await cloudinary.uploader.upload(req.file.path)
        if(!uploadImage){
            res.status(400).json({
                message: "No file upload"
            })
        }
        const {id} = req.params;

        const createUser = await model.findByIdAndUpdate(id,{
            username,
            avatarUrl: uploadImage,
            age
        })


        res.status(201).json({
            message: "Profile updated successfully",
            User: {
                username: createUser.username,
                age: createUser.age,
                role: createUser.role,
                avatarUrl: createUser.result.secure_url,
            }
        })

    }catch (err){
        res.status(500).json({
            message: "Profile updated successfully"
        })
    }
}

const DELETEUser = async (req, res) => {
    try {
        
        const {id} = req.params;

        const createUser = await model.findByIdAndDelete(id)


        res.status(201).json({
            message: "Profile deleted successfully",
        })

    }catch (err){
        res.status(500).json({
            message: "Profile deleted successfully"
        })
    }
}

module.exports = {
    CREATE,
    READ,
    UPDATE,
    DELETEUser
}