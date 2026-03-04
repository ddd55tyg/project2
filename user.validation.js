

const Joi = require('joi');
let methods=['body','params']
let schema={
    body:Joi.object({
    name:Joi.string().required().min(3).max(10),
    email:Joi.string().email().required(),
    password:Joi.string().required().pattern(/^[a-zA-Z0-9]{3,30}$/),
    rapassword:Joi.string().valid(Joi.ref('password')),
    age:Joi.number().min(16).max(50).required()
}),
params :Joi.object({
    id:Joi.string().required().min(4).max(4),
})
}


module.exports.uservalidation=(req,res,next)=>{
    let errorarray=[];
    methods.map((key)=>{
 let{error}=schema[key].validate(req[key],{abortEarly:false});
    console.log(error)
    if(error){
         error.details.map((msg)=>{
            errorarray.push(msg.message)
         })
        }
        })
    if(errorarray.length>0){
          res.json(errorarray)


    }else{
        next()
    }
       
        }
    
