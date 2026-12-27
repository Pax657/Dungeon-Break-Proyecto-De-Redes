import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function createUserService() {
    const users = new Map();
    let nextId = 1;

    const hash = (password, salt) => scryptSync(password, salt, 64);
    const publicData = ({ id, username, email }) => ({ id, username, email });
    const findByEmail = (email) => [...users.values()].find(u => u.email === email);

    function credentials(password) {
        const salt = randomBytes(16);
        return { salt, hash: hash(password, salt) };
    }

    function POST(username, email, password) {
        if (findByEmail(email)) return null;
        const user = { id: nextId++, username, email, ...credentials(password) };
        users.set(user.id, user);
        return publicData(user);
    }
    function LOGIN(email, password) {
        const user = findByEmail(email);
        if (!user || !timingSafeEqual(user.hash, hash(password, user.salt))) return null;
        return publicData(user);
    }

    function PUT(id, username, email, password) {
        const user = users.get(id);
        const other = findByEmail(email);
        if (!user || (other && other.id !== id)) return null;
        Object.assign(user, { username, email }, credentials(password));
        return publicData(user);
    }

        function DELETE(id, password) {
        const user = users.get(id);
        if (!user || !timingSafeEqual(user.hash, hash(password, user.salt))) return false;
        return users.delete(id);
    }

    return { POST, LOGIN, PUT, DELETE };function DELETE(id, password) {
        const user = users.get(id);
        if (!user || !timingSafeEqual(user.hash, hash(password, user.salt))) return false;
        return users.delete(id);
    }

    return { POST, LOGIN, PUT, DELETE };
}