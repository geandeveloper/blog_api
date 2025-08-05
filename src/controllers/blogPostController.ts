import { Request, Response } from 'express';
import { BlogPostModel } from '../models/BlogPost';
import { CommentModel } from '../models/Comment';
import { CreateBlogPostDto, CreateCommentDto } from '../types';

export class BlogPostController {
  static async getAllPosts(req: Request, res: Response): Promise<void> {
    try {
      const posts = await BlogPostModel.findAll();
      res.json({
        success: true,
        data: posts
      });
    } catch (error) {
      console.error('Error fetching posts:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  static async createPost(req: Request, res: Response): Promise<void> {
    try {
      const { title, content }: CreateBlogPostDto = req.body;

      if (!title || !content) {
        res.status(400).json({
          success: false,
          message: 'Title and content are required'
        });
        return;
      }

      if (title.length > 255) {
        res.status(400).json({
          success: false,
          message: 'Title must be 255 characters or less'
        });
        return;
      }

      const post = await BlogPostModel.create({ title, content });
      res.status(201).json({
        success: true,
        data: post
      });
    } catch (error) {
      console.error('Error creating post:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  static async getPostById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          message: 'Invalid post ID'
        });
        return;
      }

      const post = await BlogPostModel.findById(id);

      if (!post) {
        res.status(404).json({
          success: false,
          message: 'Post not found'
        });
        return;
      }

      res.json({
        success: true,
        data: post
      });
    } catch (error) {
      console.error('Error fetching post:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  static async addComment(req: Request, res: Response): Promise<void> {
    try {
      const postId = parseInt(req.params.id);
      const { author_name, content }: CreateCommentDto = req.body;

      if (isNaN(postId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid post ID'
        });
        return;
      }

      if (!author_name || !content) {
        res.status(400).json({
          success: false,
          message: 'Author name and content are required'
        });
        return;
      }

      if (author_name.length > 100) {
        res.status(400).json({
          success: false,
          message: 'Author name must be 100 characters or less'
        });
        return;
      }

      // Check if post exists
      const postExists = await BlogPostModel.exists(postId);
      if (!postExists) {
        res.status(404).json({
          success: false,
          message: 'Post not found'
        });
        return;
      }

      const comment = await CommentModel.create(postId, { author_name, content });
      res.status(201).json({
        success: true,
        data: comment
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }
}