




const mongoose=require('mongoose')
const schema= mongoose.Schema({
    title:String,
    desc:String,
    createdBy:{type: mongoose.Schema.Types.ObjectId,
    ref:'user'  //id
    }
    
},{
    timestamps:true,
})
module.exports=mongoose.model('news',schema)