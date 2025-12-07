import {Router} from "express";
import postController from "../controllers/post.controller.js";
import validate from "../middlewares/validation.midldleware.js";

const router = Router();

router.post('/post/:author',validate('createPost'), postController.createPost)
router.get('/post/:id', postController.getPostById)
router.delete('/post/:id', postController.deletePost);
router.patch('/post/:id/like', postController.addLikePost);
router.get('/posts/author/:author', postController.findPostsByAuthor);
router.patch('/post/:id/comment/:commenter', validate('addComment'), postController.addComment);
router.get('/posts/tags', postController.getPostByTags);
router.get('/posts/period', validate('dateFormat', 'query'), postController.getPostsByPeriod);
router.patch('/post/:id',validate('updatePost'), postController.updatePost);

export default router;