import mongoose from "mongoose";
import User from '../models/userModel.js'
import validator from 'validator'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

const TOKEN_EXPIRES_IN = '30d';

export async function register(req,res) {
    try {
        const {name,email,password} = req.body;
        
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message : 'all fields are required here'
            })
        }
        if(!validator.isEmail(email)){
            return res.status(400).json({
                success: false,
                message : 'invalid email'
            })
        }
        const exists = await User.findOne({email}).lean();
        if (exists) {
            return res.status(409).json({
                success: false,
                message : 'user already exists'
            })      }

        const newID = new mongoose.Types.ObjectId();
        const hashedPassword = await bcrypt.hash(password,10);
        const user =  new User({
            _id:newID,
            name,
            email,
            password : hashedPassword
        });
        await user.save();

        if(!JWT_SECRET) throw new Error('JW_SECRET is not found on the server');

       const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
  expiresIn: TOKEN_EXPIRES_IN,
});

        return res.status(200).json({
            success:true,
            message:'account created successfully',
            token,
            user: {id: user._id.toString(),name:user.name,email:user.email}
        })
    }
    catch(error){
        console.error('register error : ',error);
        return res.status(500).json({
            success:false,
            message: 'server error'
        })
    }
}

//login 

export async function login(req,res){
    try {
        const {email,password}=req.body;
        if(!email||!password){
            return res.status(400).json({
                success : false,
                message :'all fields are required here'
            });
        }
        const user= await User.findOne({email});
        if(!user) {
            return res.status(401).json({
                success: false,
                message:'invalid email or password'
            });
        }
        const isMatch= await bcrypt.compare(password,user.password);
        if(!isMatch) {
            return res.status(401).json({
                success: false,
                message:'invalid email or password'
            });
        }
        const token = jwt.sign({id : user._id.toString()},JWT_SECRET,{expiresIn : TOKEN_EXPIRES_IN});
        return res.status(200).json({
            success:true,
            message:'login successful',
            token,
            user: {id: user._id.toString(),name:user.name,email:user.email}
        })
        
        
    } catch(error){
        console.error('login error : ',error);
        return res.status(500).json({
            success:false,
            message: 'server error'
        })
    }
}
