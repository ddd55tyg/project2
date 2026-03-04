const newsmodel=require('../models/news.model')


module.exports.addnews= async(req,res)=>{
const{title,desc}=req.body
    await newsmodel.insertMany({title,desc,createdBy:req.id}) 
    res.json({message:"success"})

}
module.exports.allnews= async(req,res)=>{

let news= await newsmodel.find({}).populate('createdBy','name email  -_id')
res.json({message:"success",news})
}
module.exports.usernews= async(req,res)=>{
    const createdBy=req.header('id')
let news= await newsmodel.find({createdBy})
res.json({message:"success",news})
}

module.exports.update= async(req,res)=>{
const{title,desc,_id}=req.body
    await newsmodel.findByIdAndUpdate({_id},{title,desc}) 
    res.json({message:"success"})
}

    module.exports.deletenews= async(req,res)=>{
const{_id}=req.body
    await newsmodel.deleteOne({_id}) 
    res.json({message:"success"})

}


