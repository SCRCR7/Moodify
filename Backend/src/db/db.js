const { default: mongoose } = require("mongoose");


async function connectDb(){
   await mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Database is connected")
    })
}


module.exports = connectDb