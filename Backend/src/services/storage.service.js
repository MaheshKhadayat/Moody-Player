const mongoose = require('mongoose')
const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.ImageKit_Public_Key,
  privateKey: process.env.ImageKit_Private_Key,
  urlEndpoint: process.env.ImageKit_Url_EndPoint
});


function uploadFile(file){
    return new Promise((resolve, reject) => {
        imagekit.upload({
          file:file.buffer.toString('base64'),
          fileName:(new mongoose.Types.ObjectId()).toString(),
          folder:"Music_folders",
        },(error,result)=>{
          if(error){
            reject(error)
          }else{
            resolve(result)
          }
        })
    })
}

module.exports = uploadFile;
