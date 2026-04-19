const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadFile(fileBuffer, filename) {
  try {
    const result = await imagekit.upload({
      file: fileBuffer,
      fileName: filename,
      folder: "captionme",
    });

    return result;
  } catch (error) {
    console.error("Image upload error:", error);
    throw error;
  }
}

module.exports = { uploadFile };
