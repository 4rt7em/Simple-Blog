//post.service.test.js
//Posts CRUD check without DB

import { PostsService } from '../../src/post/post.service.js';
import pool from '../../db.js';

jest.mock('../../db.js', () => ({
  query: jest.fn(),
}));

describe('PostsService', () => {
  let service;

  beforeEach(() => {
    service = new PostsService();
    jest.clearAllMocks();
  });

  it('creates a post', async () => {
    const fakePost = { id: 1, title: 'Hello', content: 'World', user_id: 1 };
    pool.query.mockResolvedValue({ rows: [fakePost] });

    const post = await service.createPost({ title: 'Hello', content: 'World', userId: 1 });

    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO posts'),
      ['Hello', 'World', 1]
    );
    expect(post).toEqual(fakePost);
  });
});
