// we add here api for login , register , logout , get user profile , update user profile, payment gateway integration
import validator from 'validator';
import bycrypt from 'bcrypt';
import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import 'dotenv/config';

//api to register user

const registerUser =  async (req, res) => {
    try {
        const{name, email , password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({message: "Please fill all the fields"});
        }
        // validating email format
        if(!validator.isEmail(email)){
            return res.status(400).json({message: "Please enter a valid email"});
        }
        // validating strong password
        if(password.length < 8){
              return res.status(400).json({message: "Password must be at least 8 characters long"});
        }
        // hashing user Password
        const salt = await bycrypt.genSalt(10);
        const hashedPassword = await bycrypt.hash(password, salt);

        const userData ={
            name,
            email,
            password: hashedPassword
        }

        // saving user data to database
        const newUser = new userModel(userData);
        const user = await newUser.save();
        //id  of user for authentication

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
        res.json({success:true, token});



    }catch(error){
        console.log(error);
        res.json({success:false, message:error.message});
    }
          
}

//Api for user login

const loginUser = async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await userModel.findOne({email});
        if(!user){
           return res.json({success:false, message:"Invalid email or password"});
        }
        const isMatch = await bycrypt.compare(password, user.password);
        if(!isMatch){
            const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
            res.json({success:true, token});
        }else{
            res.json({success:false, message:"Invalid email or password"});
        }
    }catch(error){
        console.log(error);
        res.json({success:false, message:error.message});
    }
}
export {registerUser, loginUser};