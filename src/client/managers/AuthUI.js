import { userManager } from './UserManager.js';

export function showAuthUI(onLogin) {
    let user = null;

    const box = document.createElement('div');

    

        box.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:10;background:#ffffff;color:#000;padding:24px;border-radius:8px';
    box.innerHTML = `
        <form>
            <div style="display:flex;gap:8px;justify-content:center">
                <input name="email" type="email" placeholder="Correo" required>
                <input name="password" type="password" placeholder="Contraseña" required>
            </div>
            <div style="display:flex;gap:12px;justify-content:center;margin-top:24px">
                <button value="login">Entrar</button>
                <button value="register">Registrarse</button>
                <button value="update" hidden>Guardar cambios</button>
                <button type="button" id="play" hidden>Jugar</button>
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

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const action = e.submitter?.value || (user ? 'update' : 'login');
        const { email, password } = Object.fromEntries(new FormData(form));

        try {
            if (action === 'register') {
                await userManager.register(email, password);
                msg.textContent = 'Usuario creado, ya puedes entrar';
            } else if (action === 'login') {
                user = await userManager.login(email, password);
                msg.textContent = `Hola, ${user.email}`;
                button('login').hidden = button('register').hidden = true;
                button('login').disabled = button('register').disabled = true;
                button('update').hidden = play.hidden = false;
            } else {
                user = await userManager.update(email, password);
                msg.textContent = 'Datos actualizados';
            }
        } catch (err) {
            msg.textContent = err.message;
        }
    });

    play.addEventListener('click', () => {
        box.remove();
        onLogin(user);
    });

        box.querySelector('#close').addEventListener('click', () => box.remove());

    return box;
}