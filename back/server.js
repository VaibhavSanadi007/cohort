import express from 'express';
import authRouter from './src/routes/auth.routes.js';
import postRouter from './src/routes/post.routes.js';
const app = express();

app.use(express.json());

app.use('/auth',authRouter);
app.use('/post',postRouter);

app.listen('3000',()=>{
  console.log("server success");
});