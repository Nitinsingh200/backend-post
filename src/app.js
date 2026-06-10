
require("dotenv").config();

const express = require("express");
const postModel = require("./model/post.model")

const uploadFile = require("./services/storage.service")
const multer = require('multer');

const cors = require("cors")

const app = express();
app.use(cors())
app.use(express.json());

const upload = multer({storage:multer.memoryStorage()})

app.post("/create-post", upload.single("image"),async(req,res)=>{
console.log(req.body);
console.log(req.file);
const result = await uploadFile(req.file.buffer);
const post = await postModel.create({
    image:result.url,
    caption:req.body.caption
})
return res.status(201).json({
     message:"post created successfully",
     post

})




})


app.get('/posts',async(req,res)=>{
    const posts = await postModel.find();

})

 



 module.exports=app;