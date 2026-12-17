export function createMessageController(messageService) {
    //el controlador llama al servicio y devuelve respuestas json 

    function getAll(req, res) {
        res.json(messageService.GET());
    }

    function getOne(req, res) {
        const message = messageService.GETID(Number(req.params.id));
        if (!message) return res.status(404).json({ error: 'Mensaje no encontrado' });
        res.json(message);
    }

    function create(req, res) {
        const { text } = req.body;
        if (!text || typeof text !== 'string') {
            return res.status(400).json({ error: 'Text es obligatorio' });
        }
        res.status(201).json(messageService.POST(text));
    }

    function update(req, res) {
        const { text } = req.body;
        if (!text || typeof text !== 'string') {
            return res.status(400).json({ error: 'Text es obligatorio' });
        }
        const message = messageService.PUT(Number(req.params.id), text);
        if (!message) return res.status(404).json({ error: 'Mensaje no encontrado' });
        res.json(message);
    }

    function remove(req, res) {
        const deleted = messageService.DELETE(Number(req.params.id));
        if (!deleted) return res.status(404).json({ error: 'Mensaje no encontrado' });
        res.status(204).end();
    }

    return { getAll, getOne, create, update, remove };
}