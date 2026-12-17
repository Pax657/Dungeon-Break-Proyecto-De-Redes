export class MessageManager {

    constructor() {
        this.messages = []; //un array de todos los mensajes
    }

    async GET() {
        const response = await fetch('/api/messages');
        this.messages = await response.json();
        return this.messages;
    }

    async POST(text) {
        const response = await fetch('/api/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        if (!response.ok) throw new Error((await response.json()).error);
        const message = await response.json();
        this.messages.push(message);
        return message;
    }

    async PUT(id, text) {
        const response = await fetch(`/api/messages/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        if (!response.ok) throw new Error((await response.json()).error);
        const updated = await response.json();
        this.messages = this.messages.map(m => m.id === id ? updated : m); //recorre y si coincide lo updatea
        return updated;
    }

    async DELETE(id) {
        const response = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
        if(!response.ok) throw new Error((await response.json()).error);
        this.messages = this.messages.filter(m => m.id !== id); //array nuevo SIN el mensaje
    }
}

export const messageManager = new MessageManager();