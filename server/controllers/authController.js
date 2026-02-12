import User from "../models/User.js ";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {

try {
    const { name, email, password } = req.body;

    const Userexists = await User.findOne({email});
    if(Userexists){
        res.status(400).json({message:"User already exists"})
    }

    const hashpassword = await bcrypt.hash(password, 10);

  let user = await User.create({
    name,email,password:hashpassword
  });
  if(user){
    res.status(201).json({message:"User registerd Successfully"});
  }
  
} catch (error) {
    res.status(500).json({message:error.message})
}
  

}

export const login = async (req,res)=> {
    try {
        
        const {email,password} = req.body;
        
        const user = await User.findOne({email})
        if(!user) return res.status(400).json({message:"User not found"})
            
        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch) return res.status(400).json({message:"Invalid credentials"});
            
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"1h"}
        )

        res.status(200).json({token,user:{id:user._id,name:user.name,email:user.email},message:"Login successfully!"})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const getProfile = async (req,res)=>{
    
}
