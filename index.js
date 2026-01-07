import express from 'express';
import { postsRouter } from './src/post/post.controller.js';
import dotenv from 'dotenv';
import { checkDbConnection } from './db.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

async function main(){
  await checkDbConnection(); // stop server if DB is down

  app.use(express.json())
  app.use('/api/posts', postsRouter)

  app.use((req,res)=>{
    res.status(404).json({message: 'Not Found'})
  })

  app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
  })
}

main();