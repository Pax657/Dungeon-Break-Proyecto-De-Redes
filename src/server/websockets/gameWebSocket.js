import { WebSocketServer, WebSocket } from "ws";


const GOALS_TO_END = 3;
const BALL_SPEED = 400;
const LAUNCH_DELAY = 2000;

export function setupGameWebSocket(server) {

    const wss = new WebSocketServer({ server });

    let waitingPlayer = null;
    const players = new Map(); // ws -> {room, side, opponent}

    function closeRoom(ws) {
        const player = players.get(ws);
        if (player) {
            clearTimeout(player.room.launchTimer);
            players.delete(player.opponent);
            players.delete(ws);
        }
    }

    wss.on('connection', (ws) => {
        console.log('Player connected');

        if (waitingPlayer && waitingPlayer.readyState === WebSocket.OPEN) {
            // There are two players
            const player1 = waitingPlayer;
            const player2 = ws;
            waitingPlayer = null;

            const room = { players: [player1, player2], score: { left: 0, right: 0 }, launchTimer: null };
            players.set(player1, { room, side: 'left', opponent: player2 });
            players.set(player2, { room, side: 'right', opponent: player1 });

            send(player1, { type: 'start', side: 'left' });
            send(player2, { type: 'start', side: 'right' });

            launchBall(room);
            console.log('Room created');

        } else {
            // There is just one player
            waitingPlayer = ws;
            send(ws, { type: 'waiting' });
        }

        ws.on('message', (message) => {
            const player = players.get(ws);
            if (!player) return;

            const data = JSON.parse(message.toString());
            
            if (data.type === 'goal') {
                handleGoal(ws);
            } else {
                send(player.opponent, data);
            }

        });

        ws.on('close', () => {
            console.log('Player disconnected');

            if (waitingPlayer === ws) {
                waitingPlayer = null;
            }

            const player = players.get(ws);
            if (player) {
                send(player.opponent, {type: 'opponentLeft'});
                closeRoom(ws);
            }
        });
    });

    function launchBall(room) {
        room.launchTimer = setTimeout(() => {
            const angle = (Math.random() * 60 - 30) * Math.PI / 180;
            const direction = Math.random() < 0.5 ? 1 : -1;

            const launchMsg = {
                type: 'launch',
                x: 400,
                y: 300,
                vx: Math.cos(angle) * BALL_SPEED * direction,
                vy: Math.sin(angle) * BALL_SPEED
            }

            room.players.forEach(p => {
                send(p, launchMsg);
            });

        }, LAUNCH_DELAY);
    }

    function send(ws, data) {
        if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify(data));
        }
    }
}