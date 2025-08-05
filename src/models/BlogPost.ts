import pool from '../database/connection';
import { BlogPost, BlogPostWithCommentCount, BlogPostWithComments, CreateBlogPostDto } from '../types';

export class BlogPostModel {
  static async findAll(): Promise<BlogPostWithCommentCount[]> {
    const query = `
      SELECT 
        bp.id,
        bp.title,
        bp.created_at,
        bp.updated_at,
        COALESCE(comment_counts.comment_count, 0) as comment_count
      FROM blog_posts bp
      LEFT JOIN (
        SELECT post_id, COUNT(*) as comment_count
        FROM comments
        GROUP BY post_id
      ) comment_counts ON bp.id = comment_counts.post_id
      ORDER BY bp.created_at DESC;
    `;
    
    const result = await pool.query(query);
    return result.rows;
  }

  static async findById(id: number): Promise<BlogPostWithComments | null> {
    const postQuery = `
      SELECT id, title, content, created_at, updated_at
      FROM blog_posts
      WHERE id = $1;
    `;
    
    const commentsQuery = `
      SELECT id, post_id, author_name, content, created_at
      FROM comments
      WHERE post_id = $1
      ORDER BY created_at ASC;
    `;

    const [postResult, commentsResult] = await Promise.all([
      pool.query(postQuery, [id]),
      pool.query(commentsQuery, [id])
    ]);

    if (postResult.rows.length === 0) {
      return null;
    }

    const post = postResult.rows[0];
    const comments = commentsResult.rows;

    return {
      ...post,
      comments
    };
  }

  static async create(data: CreateBlogPostDto): Promise<BlogPost> {
    const query = `
      INSERT INTO blog_posts (title, content)
      VALUES ($1, $2)
      RETURNING id, title, content, created_at, updated_at;
    `;
    
    const result = await pool.query(query, [data.title, data.content]);
    return result.rows[0];
  }

  static async exists(id: number): Promise<boolean> {
    const query = 'SELECT EXISTS(SELECT 1 FROM blog_posts WHERE id = $1)';
    const result = await pool.query(query, [id]);
    return result.rows[0].exists;
  }
}