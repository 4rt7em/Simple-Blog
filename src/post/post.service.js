// src/post/post.service.js
import pool from '../../db.js';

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
}
