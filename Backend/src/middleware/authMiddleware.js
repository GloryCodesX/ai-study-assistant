const jwt = require("jsonwebtoken");
const user = require('../models/user');

module.exports = async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Not authenticated' });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).select('-password');
    if (!user) return res.status(401).json({ message: 'User no longer exists' });

    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const protect =(req, res, next) =>{
    try{
        const authHeader =req.headers.authorization;
       
        //check if Authorization header exists
        if(!authHeader || typeof authHeader !== "string"|| !authHeader.startsWith("Bearer "))
            {
            return res.status(401).json({message:"Not authorized. No token provided.",});
        }

    //Get token
    const token = authHeader.split(" ")[1];
    //verify token
    const decoded =jwt.verify(
        token,
        process.env.JWT_SECRET
         );
    //store user information in request
    req.user =decoded;
    

    next();
    }
    catch (error){
        console.error("JWT verification error:", error.message);

        return res.status(401).json({message:"Not authorized. Invalid or expired token.",});
    }
};
module.exports = protect;