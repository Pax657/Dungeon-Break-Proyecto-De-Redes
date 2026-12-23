export function createUserController(userService) {
    const valid = ({ email, password } = {}) =>
        typeof email === 'string' && email && typeof password === 'string' && password;

    function send(req, res, action, status, error) {
        if (!valid(req.body)) return res.status(400).json({ error: 'Faltan datos' });
        const user = action(req.body);
        if (!user) return res.status(status).json({ error });
        res.json(user);
    }

    return {
        create: (req, res) => send(req, res,
            b => userService.POST(b.email, b.password), 409, 'Ese correo ya existe'),
        login: (req, res) => send(req, res,
            b => userService.LOGIN(b.email, b.password), 401, 'Correo o contraseña incorrectos'),
        update: (req, res) => send(req, res,
            b => userService.PUT(Number(req.params.id), b.email, b.password), 400, 'No se pudo actualizar')
    };
}