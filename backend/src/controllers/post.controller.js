const { generateCaption } = require("../services/ai.service");
const { v4: uuidv4 } = require("uuid");
const postModel = require("../models/post.model");
const { uploadFile } = require("../services/storage.service");

async function createPostController(req, res) {
  const file = req.file;
  const base64ImageFile = new Buffer.from(file.buffer).toString("base64");
  const caption = await generateCaption(base64ImageFile);
  const result = await uploadFile(file.buffer, `${uuidv4()}`);
  const post = await postModel.create({
    image: result.url,
    caption: caption,
    user: req.user._id,
  });
  return res.status(201).json({
    message: "Post created successfully",
    post,
  });
}

module.exports = {
  createPostController,
};
