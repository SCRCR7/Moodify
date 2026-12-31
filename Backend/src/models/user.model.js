const mongoose = require("mongoose")


const userSchema = mongoose.Schema({
    username:{
        type:String,
        unique:[true,"Username must be unique"],
        required:[true,"Field Value must be required"]
    },
    email:{
        type:String,
        unique:[true,"Email must be unique"],
        required:[true,"Email is required"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        select:false
    }
})


// model

const userModel = mongoose.model("users",userSchema);


module.exports = userModel