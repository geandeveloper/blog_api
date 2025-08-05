import { Router } from 'express';
import { BlogPostController } from '../controllers/blogPostController';

const router = Router();

router.get('/', BlogPostController.getAllPosts);
router.post('/', BlogPostController.createPost);
router.get('/:id', BlogPostController.getPostById);
router.post('/:id/comments', BlogPostController.addComment);

export default router;