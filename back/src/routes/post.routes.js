import express from 'express';
const postRouter = express.Router();

import multer from 'multer';

import {createPostController} from '../controllers/post.controller.js';

const upload = multer({storage:multer.memoryStorage()});
console.log("upload =>",upload);
postRouter.post('/upload',upload.single("image"),createPostController);

export default postRouter;