// src/post/post.controller.js

import { Router } from "express";
import { PostsService } from "./post.service.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const postsRouter = Router();
const postsService = new PostsService();

// POST /api/posts
postsRouter.post('/', requireAuth, async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      // Validation error
      return res.status(400).json({ message: 'title and content are required' });
    }

    const post = await postsService.createPost({
      title,
      content,
      userId: req.session.user.id // ownership enforced
    });

    res.status(201).json(post);
  } catch (err) {
    // Pass any error to global error handler
    next(err);
  }
});
