const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const redis = require("../db/cache")
async function registerController(req, res) {
    try {
        const { username, email, password } = req.body;

        const isAlreadyExist = await userModel.findOne({
            $or: [{ username }, { email }]
        });

        if (isAlreadyExist) {
            return res.status(400).json({
                message: "Username or email already exist"
            });
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            username,
            email,
            password: hash
        });

        const token = jwt.sign(
            {
                userId: user._id,
                username
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax"
        });

        return res.status(201).json({
            message: "User created successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
}


async function loginController(req,res) {


    try{
        const {username,email,password} = req.body
    
    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    }).select("+password")

    if(!user){
        return res.status(401).json({
            message:"User not exist"
        })
    }

    const isPasswordValid = await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({
        userId:user._id,
        username
    },process.env.JWT_SECRET,{
        expiresIn:"3d"
    })


    res.cookie("token",token);

    return res.status(200).json({
        message:"Login Sucessfully",
        user
    })

    }catch(err){
        return res.status(500).json({
            message:"Server error",
            error:err.message
        })
    }

        
}



async function getMeController(req,res){

   const userId=req.user.userId

   
   const user = await userModel.findById(userId)

    res.status(200).json({
        message:"user",
        user
    })
    
}


async function logoutController(req,res){
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            message:"Token Undefine"
        })
    }

    redis.set(token,Date.now().toString(),"EX",60*60);
    // {
    //     token:value-Date
    // }
    
    res.clearCookie("token");

    res.status(200).json({
        message:"Token Deleted and Blacklisted",

    })
}


module.exports = {
    registerController,
    loginController,
    getMeController,
    logoutController
};
