const User=require('../model/User');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const sendEmail=require('../utils/sendEmail');
const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'30d'});
};
//Register a new user
const registerUser=async(req,res)=>{
    const {name,email,password}=req.body;
    try{
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }

        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);
       // todo: Hash the password before saving it to the database for security purposes.
//TODO: Implement password hashing using bcrypt or a similar library to enhance security.
//TODO: Otp sending for verification of email address before creating the user account.
//TODO: Welcome mail to be sent to the user after successful registration.
        const user=await User.create({name,email,password:hashedPassword});
       if(user){
        const otp=Math.floor(100000 + Math.random() * 900000).toString();
        const message=`Welcome to ShopNest,${name}! Thank you for registering. Your OTP for email verification is: ${otp}. Please use this OTP to verify your email address.`;
        await sendEmail(email,"Welcome to ShopNest - Email Verification",message);
        res.status(201).json({message:"User created successfully",user});
       }
    }
   
    catch(error){
        res.status(500).json({
            _id:user._id,
        name:user.name,
        email:user.email,
        role:user.role,
        token:generateToken(user._id),
    });
    }
     else{
        res.status(400).json({message:"Invalid user data"});
    }
    //login use
    const loginUser=async(req,res)=>{
        const {email,password}=req.body;
        try{
            const user=await User.findOne({email});
            if(user&&(await bcrypt.compare(password,user.password))){
                res.json({
                    _id:user._id,
                    name:user.name,
                    email:user.email,
                    role:user.role,
                    token:generateToken(user._id),
                });
            }
            else{
                res.status(401).json({message:"Invalid email or password"});
            }
        }
        catch(error){
            res.status(500).json({message:"Internal server error"});
        }
    
};
const getUsers=asynsc(req,res)=>{
    try{
        const user=await User.find({}).select('-password');
        res.json(user);
    }
    catch(error){
        res.status(500).json({message:"Server error"});
    }
module.exports={registerUser};