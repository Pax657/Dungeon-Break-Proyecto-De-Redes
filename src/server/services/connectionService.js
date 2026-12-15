export function createConnectionService() {

    const sessions = new Map();

    function updateConnection(sessionId) {
        const now = Date.now();
        sessions.set(sessionId, now);
        return sessions.size;
    }

    // Cada X segundos, comprobar si hay alguna session en la cual la fecha + DELTA < Date.now() -> borrar.
    return { updateConnection };
}