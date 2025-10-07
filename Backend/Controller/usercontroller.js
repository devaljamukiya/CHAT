const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const User = require('../Models/user');
const { Op } = require('sequelize');


const Registeruser = async (req,res) =>{
    try{
        const {username,email,password} = req.body;
        const existingemail = await User.findOne({where:{email}})

        if(existingemail){
            return res.status(400).json({message:'email already register'})
        }
        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            username,
            email,
            password:hashedPassword,
        })
        res.status(201).json({message:'user create succesfully',user})
        
    }
    catch(error){
        res.status(500).json({message:'user creating error',error:error.message})
    }

}

const Loginuser = async(req,res) =>{
    try{
        const {email, password} = req.body
        const user = await User.findOne({where:{email}})
        if(!user){
            return res.status(404).json({message:'user not found'})
        }
        const match = await bcrypt.compare(password, user.password)
        if (!match){
            return res.status(404).json({message:'invalid password'})
        }
        const token = jwt.sign({id:user.user_id,email:user.email},process.env.TOKEN_SECRET,{expiresIn:'1h'})
        console.log(token)

        res.json({message:'user login Succesfully',user,token})

    }
    catch(error){
        res.status(500).json({message:'user login error',error:error.message})
    }
}

const getalluser = async(req,res)=>{
    try{
        const user = await User.findAll({where:{user_id:{[Op.ne]:req.user.id}}})
        if(!user){
            return res.status(400).json({message:'user not found'})
            
        }
        res.status(201).json(user)
    }
    catch(error){
        res.status(500).json({message:'all user geting error..'})
    }
}

module.exports = {
    Registeruser,
    Loginuser,
    getalluser,
}