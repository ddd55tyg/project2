

const usermodel=require('../models/user.model')
//npm i bcrypt
const bcrypt = require('bcrypt');
//npm i jsonwebtoken
var jwt =require('jsonwebtoken')
//npm i joi



module.exports.signup=async(req,res)=>{
   
    const{name,email,password,age}=req.body
    const user=await usermodel.findOne({email});
    if(user){
        res.json({message:"email already exists"});
     } else{
        bcrypt.hash(password, 4,  async function(err, hash) {
              await usermodel.insertMany({name,email,password:hash,age})
    res.json({message:"success"});
});
     }

 }
    

  module.exports.signin=async(req,res)=>{
    const{email,password}=req.body
    let user =await usermodel.findOne({email})
    if(user){
     const match = await bcrypt.compare(password, user.password);
if(match){
    let token=jwt.sign({role:'user',userid:user._id,name:user.name},'hamada')
    res.json({message:"success",token})
}else{
    res.json({message:"password incorrect"})
}
    }else{
        res.json({message:"email doesnt exist"})
    }
  }


