export function createConnectionController(connectionService) {

    function heartbeat(req, res) {
        const connected = connectionService.updateConnection(req.body.sessionId);
        res.json( { connected });
    }

    return { heartbeat };
}