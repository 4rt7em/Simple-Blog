// src/post/post.controller.js

import { Router } from "express";
import { PostsService } from "./post.service.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const postsRouter = Router();
const postsService = new PostsService();

// CREATE post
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

// UPDATE post
postsRouter.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'title and content are required' });
    }

    const updated = await postsService.updatePost({
      postId: req.params.id,
      title,
      content,
      user: req.session.user
    });

    res.json(updated);
  } catch (err) {
    if (err.message === 'Post not found') {
      return res.status(404).json({ message: err.message });
    }
    if (err.message === 'Forbidden') {
      return res.status(403).json({ message: err.message });
    }
    next(err);
  }
});

// DELETE post
postsRouter.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await postsService.deletePost({
      postId: req.params.id,
      user: req.session.user
    });

    res.status(204).send();
  } catch (err) {
    if (err.message === 'Post not found') {
      return res.status(404).json({ message: err.message });
    }
    if (err.message === 'Forbidden') {
      return res.status(403).json({ message: err.message });
    }
    next(err);
  }
});

