export class UserManager {

    constructor() {
        this.user = null; // usuario con la sesión iniciada
    }

    async request(url, method, body) {
        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        return data;
    }

     register(username, email, password) {
        return this.request('/api/users', 'POST', { username, email, password });
    }

    async login(email, password) {
        this.user = await this.request('/api/users/login', 'POST', { email, password });
        return this.user;
    }

    async update(username, email, password) {
        this.user = await this.request(`/api/users/${this.user.id}`, 'PUT', { username, email, password });
        return this.user;
    }

    async remove(password) {
        await this.request(`/api/users/${this.user.id}`, 'DELETE', { password });
        this.user = null;
    }
}

export const userManager = new UserManager();