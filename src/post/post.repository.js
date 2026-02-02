//src/post/post.repository.js


import pool from '../../db.js';

export async function findPostById(id) {
  const result = await pool.query(
    'SELECT * FROM posts WHERE id = $1',
    [id]
  );
  return result.rows[0];
}

export async function updatePost({ id, title, content }) {
  const result = await pool.query(
    `UPDATE posts
     SET title = $1, content = $2
     WHERE id = $3
     RETURNING *`,
    [title, content, id]
  );
  return result.rows[0];
}

export async function deletePost(id) {
  await pool.query(
    'DELETE FROM posts WHERE id = $1',
    [id]
  );
}
