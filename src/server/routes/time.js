import express from 'express';

export function createTimeRoutes(timeController) {

    const router = express.Router();

    router.get('/', timeController.getTime);

    return router;
}