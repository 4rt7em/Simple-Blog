import { Router } from "express";
import { PostsService } from "./post.service.js";

export const postsRouter = Router();

const postsService = new PostsService();

postsRouter.post('/', async (req,res)=>{
  const {title, content} = req.body;

  if (!title || !content){
    return res.status(400).json({message: 'title and content are required'});
  }

  const post = await postsService.createPost(req.body);
  res.status(201).json(post);
});