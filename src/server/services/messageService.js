export function createMessageService() {
    //el servicio guarda los datos como tal

    const messages = new Map();
    let nextId = 1;

    function GET() {
        return [...messages.values()];
    }

    function GETID(id) {
        return messages.get(id) ?? null; //?? null evita que crashee si no metes una id válida
    }

    function POST(text) {
        const message = { id: nextId++, text, createdAt: new Date().toISOString() };
        messages.set(message.id, message);
        return message;
    }

    function PUT(id, text) {
        const message = messages.get(id);
        if (!message) return null;
        message.text = text;
        message.updatedAt = new Date().toISOString();
        return message;
    }

    function DELETE(id) {
        return messages.delete(id);
    }

    return { GET, GETID, POST, PUT, DELETE };
}