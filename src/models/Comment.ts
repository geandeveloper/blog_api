import pool from '../database/connection';
import { Comment, CreateCommentDto } from '../types';

export class CommentModel {
  static async create(postId: number, data: CreateCommentDto): Promise<Comment> {
    const query = `
      INSERT INTO comments (post_id, author_name, content)
      VALUES ($1, $2, $3)
      RETURNING id, post_id, author_name, content, created_at;
    `;
    
    const result = await pool.query(query, [postId, data.author_name, data.content]);
    return result.rows[0];
  }
}