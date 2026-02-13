const express = require("express");
const app = express();
const uploadFile = require("./services/storage.services")
const multer = require("multer")
const postModel = require("./model/post.model")
const cors = require("cors")

const upload = multer({storage:multer.memoryStorage()})
app.use(cors())
app.use(express.json());

app.post("/create-post", upload.single("image"), async(req, res) => {
  const result = await uploadFile(req.file.buffer)
  const post = postModel.create({
    image:result.url,
    caption:req.body.caption
  })
  return res.status(201).json({message:"Post created!"})
});

app.get("/get-post", async (req, res)=>{
  const posts = await postModel.find()

  return res.status(200).json({message:"Post fetched successfully!", posts})
})

module.exports = app;