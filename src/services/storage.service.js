const { ImageKit } = require("@imagekit/nodejs");
require("dotenv").config();

const ImageKitClient = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadFile(file) {
    const result = await ImageKitClient.files.upload({
        file ,
        fileName : "video" + Date.now(),
        folder : "lesson/videos"
    });

    return result;
}


module.exports = uploadFile;