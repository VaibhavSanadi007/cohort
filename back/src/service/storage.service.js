import ImageKit from "imagekit";
import dotenv from 'dotenv';
dotenv.config();

const imagekit = new ImageKit({
  publicKey : process.env.PUBLIC_KEY_IMAGEKIT,
  privateKey: process.env.PRIVATE_KEY_IMAGEKIT,
  urlEndpoint: process.env.URLENDPOINT_IMAGEKIT
});

export const uploadFile = async (file1,filename)=>{
  const response = await imagekit.upload({
    file:file1,
    fileName:filename,
    folder:'cohort-ai-social'
  });
  return response;
};

export default uploadFile;