import express from 'express';

export function createUserRoutes(userController) {
    const router = express.Router();
    router.post('/', userController.create);
    router.post('/login', userController.login);
    router.put('/:id', userController.update);
    router.delete('/:id', userController.remove);
    return router;
}