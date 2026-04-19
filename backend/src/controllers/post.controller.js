const { generateCaption } = require("../services/ai.service");

async function createPostController(req, res) {
  const file = req.file;
  const base64ImageFile = new Buffer.from(file.buffer).toString("base64");
  const caption = await generateCaption(base64ImageFile);
  return res.status(200).json({
    caption,
  });
}

module.exports = {
  createPostController,
};
