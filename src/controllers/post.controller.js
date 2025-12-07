import postService from "../services/post.service.js";

class PostController {
    async createPost(req, res, next) {
        try{
            const post = await postService.createPost(req.params.author, req.body);
            return res.status(201).json(post);
        }catch(error){
            return next(error);
        }
    }

    async getPostById(req, res, next) {
        try {
            const post = await postService.getPostById(req.params.id);
            return res.json(post);
        }catch(error){
            return next(error);
        }
    }

    async deletePost(req, res, next) {
        try {
            const post = await postService.deletePost(req.params.id);
            return res.json(post);
        }catch(error){
            return next(error);
        }
    }

    async addLikePost(req, res, next) {
        try {
            await postService.addLikePost(req.params.id);
            return res.sendStatus(204);
        }catch(error){
            return next(error);
        }
    }

    async findPostsByAuthor (req, res, next) {
        try {
            const post = await postService.findPostsByAuthor(req.params.author);
            return res.json(post);
        }catch(error){
            return next(error);
        }
    }

    async addComment(req, res, next) {
        try {
        const post = await postService.addComment(req.params.id, req.params.commenter, req.body.message);
        return res.json(post);
    }catch(error){
        return next(error);}
    }

    async getPostByTags(req, res, next) {
        let values;
        if (Array.isArray(req.query.values)) {
            values = req.query.values.reduce((acc, item) => acc + ',' + item);
        }else {
            values = req.query.values;
        }
        try {
            const posts = await postService.getPostByTags(values);
            return res.json(posts);
        }catch (error) {
            return next(error);
        }
    }

    async getPostsByPeriod(req, res, next) {
        try {
            const {dateFrom, dateTo} = req.query;
            const posts = await postService.getPostsByPeriod(dateFrom, dateTo);
            return res.json(posts);
        }catch(error){
            return next(error);
        }
    }

    async updatePost(req, res, next) {
        try {
            const post = await postService.updatePost(req.params.id, req.body);
            return res.json(post);
        }catch(error){
            return next(error);
        }
    }
}

export default new PostController();