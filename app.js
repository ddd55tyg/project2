const express = require('express')
const app = express()
const port = 3000
const mongoose=require('mongoose')
const cors = require('cors')
app.use(cors())
// npm i cors
app.use(express.json())
app.use('/users',require('./api/user.api'))
app.use('/news',require('./api/news.api'))






mongoose.connect("mongodb://localhost:27017/newsApi2")
app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))