const jwt = require("jsonwebtoken");
const redis = require("../db/cache")

async function identifyUser(req,res,next){
   
    const token = req.cookies.token
    
    if(!token){
        return res.status(401).json({
            message:"User Token not found in cookies"
        })
    }

    // read operations problem 
 
    const isTokenBlackListed = await redis.get(token);

    if(isTokenBlackListed){
        return res.status(401).json({
            message:"Invalid Token"
        })
    }

    try{
  
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
      
    req.user = decoded
    next()    
    }catch(err){
        return res.status(500).json({
            message:"Server Error",
            err:err.message
        })
    }

}

module.exports = identifyUser