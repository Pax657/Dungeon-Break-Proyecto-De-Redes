import Phaser from 'phaser';
import { showAuthUI } from '../managers/AuthUI.js';
import { userManager } from '../managers/UserManager.js';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    preload() {
        //load assets
        this.load.audio('menuMusic', 'assets/Sonidos/CancionPonponTororon.mp3');

        this.load.image('fondoMenu', 'assets/images/Background.png');

        this.load.image('Logo', 'assets/Sprites/Logo.png');
    }
        create() {
        // Para que la fuente esté cargada desde el principio
        document.fonts.load('72px TetrisFont').then(() => {
            this.crearMenu();
        });
    }
    crearMenu() {
        const { width, height } = this.scale;

        const background = this.add.image(width / 2, height / 2, 'fondoMenu')
            .setOrigin(0.5)
            .setDepth(-1);

        const scaleX = width / background.width;
        const scaleY = height / background.height;

        background.setScale(Math.max(scaleX, scaleY));

        this.music = this.sound.add('menuMusic', { loop: true, volume: 0.3 });
        this.music.play();

        /*this.add.text(width / 2, 200, 'DUNGEON BREAK DEMO', {
            fontSize: '128px',
            fontFamily: 'TetrisFont',
            color: '#ffffff'
        }).setOrigin(0.5);*/

        const logo = this.add.image(width / 2, 200, 'Logo').setOrigin(0.5, 0.3);
        logo.setScale(0.35);

        const playBtn = this.add.text(width / 2, 600, 'Local Play', {
            fontSize: '72px',
            fontFamily: 'TetrisFont',
            color: '#ffffff'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => playBtn.setStyle({ color: '#006eff' }))
            .on('pointerout', () => playBtn.setStyle({ color: '#ffffff' }))
            .on('pointerdown', () => {
                playBtn.disableInteractive();
                this.cameras.main.fadeOut(1000, 0, 0, 0, (camera, progress) => {
                    if (progress === 1) {
                        this.scene.start('JuegoScene');
                    }
                });
            });

        let authBox = null;

        const registerBtn = this.add.text(width / 2, 720, 'Registrarse', {
            fontSize: '72px',
            fontFamily: 'TetrisFont',
            color: '#ffffff'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => registerBtn.setStyle({ color: '#006eff' }))
            .on('pointerout', () => registerBtn.setStyle({ color: '#ffffff' }))
            .on('pointerdown', () => {
                if (authBox?.isConnected) return; // ya está abierta
                authBox = showAuthUI((user) => this.registry.set('user', user));
            });

        // Cierra la cajita al cambiar de escena
        this.events.once('shutdown', () => authBox?.remove());

        const creditsBtn = this.add.text(width / 2 + 750, 1000, 'Créditos', {
            fontSize: '64px',
            fontFamily: 'TetrisFont',
            color: '#ffffff'
        }).setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => creditsBtn.setStyle({ color: '#a2ff00' }))
            .on('pointerout', () => creditsBtn.setStyle({ color: '#ffffff' }))
            .on('pointerdown', () => {
                creditsBtn.disableInteractive();
                this.cameras.main.fadeOut(1000, 0, 0, 0, (camera, progress) => {
                    if (progress === 1) {
                        this.scene.start('CreditosScene');
                    }
                });
            });

        //parar música al cambiar    
        this.events.once('shutdown', () => {
            this.music.destroy();
        });

        this.cameras.main.fadeIn(500, 0, 0, 0);
    }
}
