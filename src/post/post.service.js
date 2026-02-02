// src/post/post.service.js
import pool from '../../db.js';
import {
  findPostById,
  updatePost,
  deletePost
} from './post.repository.js';

export class PostsService {
  async createPost({ title, content, userId }) {
    const result = await pool.query(
      `INSERT INTO posts (title, content, user_id)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title, content, userId]
    );
    return result.rows[0];
  }


   async updatePost({ postId, title, content, user }) {
    const post = await findPostById(postId);

    if (!post) {
      throw new Error('Post not found');
    }

    // Ownership or admin check
    if (post.user_id !== user.id && user.role !== 'ADMIN') {
      throw new Error('Forbidden');
    }

    return updatePost({
      id: postId,
      title,
      content
    });
  }

  async deletePost({ postId, user }) {
    const post = await findPostById(postId);

    if (!post) {
      throw new Error('Post not found');
    }

    if (post.user_id !== user.id && user.role !== 'ADMIN') {
      throw new Error('Forbidden');
    }

    await deletePost(postId);
  }

}
