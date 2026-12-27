import { userManager } from './UserManager.js';

export function showAuthUI(onLogin) {
    let user = null;

    const box = document.createElement('div');

    
        box.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:10;background:#ffffff;color:#000;padding:24px;border-radius:8px';
    box.innerHTML = `
        <form>
            <div style="display:flex; flex-direction:column; gap:12px; justify-content:center;">
                <input name="username" placeholder="Nombre de usuario">
                <input name="email" type="email" placeholder="Correo" required>
                <input name="password" type="password" placeholder="Contraseña" required>
            </div>
            <div style="display:flex;gap:12px;justify-content:center;margin-top:24px">
                <button value="login">Entrar</button>
                <button value="register">Registrarse</button>
                <button value="update" hidden>Guardar cambios</button>
                <button type="button" id="delete" hidden>Eliminar cuenta</button>
                <button type="button" id="close">Cerrar</button>
            </div>
            <p style="text-align:center;margin-bottom:0"></p>
        </form>`;
    document.body.appendChild(box);

    const form = box.querySelector('form');
    const msg = box.querySelector('p');
    const button = (value) => box.querySelector(`button[value="${value}"]`);
    const play = box.querySelector('#play');

    // Evita que el juego capture las teclas mientras escribes
    box.addEventListener('keydown', (e) => e.stopPropagation());

    ['mousedown', 'mouseup', 'touchstart', 'touchend'].forEach((type) =>
    box.addEventListener(type, (e) => e.stopPropagation())
    );

    function showSession() {
        msg.textContent = `Hola, ${user.username}`;
        button('login').hidden = button('register').hidden = true;
        button('login').disabled = button('register').disabled = true;
        button('update').hidden = false;
        box.querySelector('#delete').hidden = false;
    }

    // Si ya había iniciado sesión, se mantiene al reabrir la cajita
    user = userManager.user;
    if (user) showSession();

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const action = e.submitter?.value || (user ? 'update' : 'login');
        const { username, email, password } = Object.fromEntries(new FormData(form));

        try {
            if (action === 'update') {
                user = await userManager.update(username, email, password);
                msg.textContent = 'Datos actualizados';
            } else {
                if (action === 'register') {
                    await userManager.register(username, email, password);
                }
                user = await userManager.login(email, password);
                showSession();
            }
        } catch (err) {
            msg.textContent = err.message;
        }
    });

    box.querySelector('#close').addEventListener('click', () => box.remove());

        box.querySelector('#delete').addEventListener('click', async () => {
    const password = form.elements.password.value;
    if (!password) {
        msg.textContent = 'Escribe tu contraseña para eliminar la cuenta';
        return;
    }
    if (!confirm('¿Seguro que quieres eliminar tu cuenta?')) return;

    try {
        await userManager.remove(password);
        user = null;
        form.reset();
        button('login').hidden = button('register').hidden = false;
        button('login').disabled = button('register').disabled = false;
        button('update').hidden = true;
        box.querySelector('#delete').hidden = true;
        msg.textContent = 'Cuenta eliminada';
    } catch (err) {
        msg.textContent = err.message;
    }
    });

    return box;
}