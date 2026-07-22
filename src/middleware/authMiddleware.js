//verify token is correct for that user

import jwt from 'jsonwebtoken'

function authMiddleware (req,res,next){
    //writtern headers in index.html
    const token = req.headers['authorization']

    if(!token) {return res.status(401).json({message:"No token provided"})}

    jwt.verify(token,process.env.JWT_SECRET,(err, decoded)=>{
        if(err) {return res.status(401).json({message:"invalid token"})};

        //decoded arg give these
        req.userId = decoded.id;
        next();
    })
}

export default authMiddleware;
