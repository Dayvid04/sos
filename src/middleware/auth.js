import jwt from "jsonwebtoken";

const protect=(req,res,next)=>{
    const authHeader=req.headers.authorization;
    if(authHeader && authHeader.startsWith("Bearer ")){
        return res.status(401).json({message:"no token ptovided"});

        const token=authHeader.split('')[1];
        try{
            req.user=jwt.verify(token,process.env.JWT_SECRET);
            next();
            
        }catch (err){
            res.status(401).json({message:"invalid token"});

        }
    }
}
export default protect;