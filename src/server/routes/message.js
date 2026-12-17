import express from 'express';

export function createMessageRoutes(messageController) {
    const router = express.Router();

    router.get('/', messageController.getAll);
    router.get('/:id', messageController.getOne);
    router.post('/', messageController.create);
    router.put('/:id', messageController.update);
    router.delete('/:id', messageController.remove);

    return router;
}