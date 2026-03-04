const {auth}=require('../middleware/authentication/auth')
const {addnews,allnews,usernews,update,deletenews}=require('../services/news.service')

const app=require('express').Router()
app.post('/',auth,addnews)
app.get('/',auth,allnews)
app.get('/usernews',auth,usernews)
app.put('/',update)
app.delete('/',auth, deletenews)



module.exports=app
