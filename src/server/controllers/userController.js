export function createUserController(userService) {
    const valid = ({ email, password } = {}) =>
        typeof email === 'string' && email && typeof password === 'string' && password;

    function send(req, res, action, status, error) {
        if (!valid(req.body)) return res.status(400).json({ error: 'Faltan datos' });
        const user = action(req.body);
        if (!user) return res.status(status).json({ error });
        res.json(user);
    }

        const needsName = (handler) => (req, res) => {
        if (!req.body?.username?.trim()) {
            return res.status(400).json({ error: 'Falta el nombre de usuario' });
        }
        handler(req, res);
    };

    return {
        create: needsName((req, res) => send(req, res,
            b => userService.POST(b.username, b.email, b.password), 409, 'Ese correo ya existe')),
        login: (req, res) => send(req, res,
            b => userService.LOGIN(b.email, b.password), 401, 'Correo o contraseña incorrectos'),
        update: needsName((req, res) => send(req, res,
            b => userService.PUT(Number(req.params.id), b.username, b.email, b.password), 400, 'No se pudo actualizar')),
        remove: (req, res) => {
            const { password } = req.body ?? {};
            if (typeof password !== 'string' || !userService.DELETE(Number(req.params.id), password)) {
                return res.status(401).json({ error: 'Contraseña incorrecta' });
            }
            res.json({ ok: true });
        }
    };
}