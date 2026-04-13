import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import user from "../Database/models/users.js";

export const Register = async (req, res) => {
  try {
    const { password, ...userData } = req.body;

    // Check if user exists
    const existing = await User.findOne({
      where: { email: userData.email }
    });

    if (existing) {
      return res.status(409).json({
        message: "User already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const userAccount = await User.create({
      ...userData,
      password: hashedPassword
    });

    return res.status(201).json({
      message: "User account created successfully",
      user: userAccount
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

//Make login 
export const login=async(req,res)=>{
    try{

        //check if user is in databasse 
        const { email,password}=req.body;
        const user=await user.findOne({where:{email}});
        if(!user)
            return res.status(404).json({message:"user not found in the system"});
        //hash password
        const hashpassword=await bcrypt.hash(password);
        //compare user input and existing one
        const isMatch=await bcrypt.compare(user.password,hashpassword);
        if(!isMatch)
            return res.status(400).json({message:"invalid credentials"});
        //generate token 
        const token=jwt.sign({id:user.id.role.user.role,fullName:user.fullNmae},
            process.env.JWT_SECRET,{expiresIn:"1d"});
        res.status(200).json({message:"login succesfuly",token});
    }catch(error){
        res.status(500).json({error:error.message});

    }

}