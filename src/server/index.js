import express from 'express';
import path from 'path';
import { createServer } from 'http';


// Registro de usuarios conectados
import { createConnectionService } from './services/connectionService.js';
import { createConnectionController } from './controllers/connectionController.js';
import { createConnectionRoutes } from './routes/connection.js';
import { createTimeController } from './controllers/timeController.js';
import { createTimeRoutes } from './routes/time.js';

import { setupGameWebSocket } from './websocket/gameWebSocket.js';

const connectionService = createConnectionService();
const connectionController = createConnectionController(connectionService);
const connectionRoutes = createConnectionRoutes(connectionController);

const timeController = createTimeController();
const timeRoutes = createTimeRoutes(timeController);

// Servidor
const app = express();
const PORT = 8000;

// Middleware
app.use(express.json());
app.set('json spaces', 2);

app.use(express.static(path.join(import.meta.dirname, '..', '..', 'dist')));
app.use('/api/connected', connectionRoutes);
app.use('/api/time', timeRoutes);

// Log peticiones
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
    console.log(err.stack);
    res.status(500).json({
        error: 'Internal server error'
    });
});

const server = createServer(app);
setupGameWebSocket(server);

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});