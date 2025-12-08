import userAccountService from '../services/userAccount.service.js';

class UserAccountController {
    async register(req, res, next) {
        try {
            const user = await userAccountService.register(req.body);
            return res.status(201).json(user);
        } catch (error) {
            return next(error);
        }
    }

    async login(req, res, next) {
        //TODO
    }

    async deleteUser(req, res, next) {
        try {
            const user = await userAccountService.removeUser(req.params.body);
            return res.json(user);
        } catch (error) {
            return next(error);
        }
    }

    async updateUser(req, res, next) {
        try {
            const user = await userAccountService.updateUser(req.params.user, req.body);
            return res.json(user);
        } catch (error) {
            return next(error);
        }
    }

    async addRole(req, res, next) {
        const {user, role} = req.params;
        try {
            const userRoles = await userAccountService.changeRoles(user, role, true);
            return res.json(userRoles);
        } catch (error) {
            return next(error);
        }
    }

    async deleteRole(req, res, next) {
        const {user, role} = req.params;
        try {
            const userRoles = await userAccountService.changeRoles(user, role, false);
            return res.json(userRoles);
        } catch (error) {
            return next(error);
        }
    }

    async changePassword(req, res, next) {
        //TODO
    }

    async getUser(req, res, next) {
        try {
            const user = await userAccountService.getUser(req.params.user);
            return res.json(user);
        }catch(error) {
            return next(error);
        }
    }
}

export default new UserAccountController();