import postRepository from "../repositories/post.repository.js";

class PostService {
    async createPost(author, data) {
        return await postRepository.createPost({...data, author});
    }

    async getPostById(id) {
        const post = await postRepository.findPostById(id);
        if (!post) {
            throw new Error(`Post with id ${id} not found`);
        }
        return post;
    }

    async addLikePost(postId) {
       const post = await postRepository.addLikePost(postId);
       if (!post) {
           throw new Error(`Post with id ${postId} not found`);
       }
       return post;
    }

    async findPostsByAuthor(author) {
       return await postRepository.findPostsByAuthor(author);
    }

    async addComment(postId, commenter, message) {
        const comment = {user: commenter, message};
        const post = await postRepository.addComment(postId, comment);
        if (!post) {
            throw new Error(`Post with id ${postId} not found`);
        }
        return post;
    }

    async deletePost(postId) {
        const post = await postRepository.deletePost(postId);
        if (!post) {
            throw new Error(`Post with id ${postId} not found`);
        }
        return post;
    }

    async getPostByTags(tagsString) {
        const post = tagsString.split(',').map(tag => tag.trim().toLowerCase());
        return await postRepository.findPostByTags(post);
    }
    async getPostsByPeriod(dateFrom, dateTo) {
        return await postRepository.findPostByPeriodId(new Date(dateFrom), new Date(dateTo));
    }
    async updatePost(postId, data) {
        const post = await postRepository.findPostById(postId);
        if (!post) {
            throw new Error(`Post with id ${postId} not found`);
        }
        if (data.tags){
            data.tags.push(...post.tags);
        }
        return await postRepository.updatePost(postId, data);
    }
}

export default new PostService();