export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Fond
        this.add.rectangle(width / 2, height / 2, width, height, 0x0a0e27).setOrigin(0.5);

        // Titre
        this.add.text(width / 2, 60, 'RACING GAME', {
            fontSize: '48px',
            fontFamily: 'Arial Black',
            fill: '#ff0000',
            align: 'center'
        }).setOrigin(0.5);

        this.add.text(width / 2, 120, 'Police Chase Mode', {
            fontSize: '24px',
            fontFamily: 'Arial',
            fill: '#00ff00',
            align: 'center'
        }).setOrigin(0.5);

        // État de customisation
        this.carConfig = {
            model: 'ferrari',
            engine: 'v8',
            tires: 'sport',
            color: '#ff0000',
            style: 'racing'
        };

        // Affichage des options
        const startY = 200;
        const lineHeight = 60;

        // Modèle de voiture
        this.add.text(100, startY, 'Car Model:', {
            fontSize: '20px',
            fill: '#ffffff'
        });
        this.createCarModelButtons(400, startY);

        // Moteur
        this.add.text(100, startY + lineHeight, 'Engine:', {
            fontSize: '20px',
            fill: '#ffffff'
        });
        this.createEngineButtons(400, startY + lineHeight);

        // Pneus
        this.add.text(100, startY + lineHeight * 2, 'Tires:', {
            fontSize: '20px',
            fill: '#ffffff'
        });
        this.createTireButtons(400, startY + lineHeight * 2);

        // Couleur
        this.add.text(100, startY + lineHeight * 3, 'Color:', {
            fontSize: '20px',
            fill: '#ffffff'
        });
        this.createColorButtons(400, startY + lineHeight * 3);

        // Aperçu de la voiture
        this.createCarPreview(1100, 350);

        // Bouton Start
        const startButton = this.add.rectangle(width / 2, height - 80, 200, 50, 0x00ff00)
            .setInteractive()
            .on('pointerdown', () => this.startRace());

        this.add.text(width / 2, height - 80, 'START RACE', {
            fontSize: '24px',
            fontFamily: 'Arial Black',
            fill: '#000000',
            align: 'center'
        }).setOrigin(0.5);

        // Instructions
        this.add.text(width / 2, height - 30, 'Use Arrow Keys to Drive | Escape Police | Beat 3 Opponents', {
            fontSize: '14px',
            fill: '#ffff00',
            align: 'center'
        }).setOrigin(0.5);
    }

    createCarModelButtons(startX, y) {
        const models = ['ferrari', 'mclaren', 'lamborghini'];
        const buttonWidth = 110;
        const spacing = 130;

        models.forEach((model, index) => {
            const x = startX + index * spacing;
            const bg = this.add.rectangle(x, y, buttonWidth, 40, 0x333333)
                .setInteractive()
                .on('pointerdown', () => {
                    this.carConfig.model = model;
                    this.updatePreview();
                });

            this.add.text(x, y, model.toUpperCase(), {
                fontSize: '14px',
                fill: '#ffffff',
                align: 'center'
            }).setOrigin(0.5);
        });
    }

    createEngineButtons(startX, y) {
        const engines = ['v4', 'v6', 'v8', 'v12'];
        const buttonWidth = 80;
        const spacing = 100;

        engines.forEach((engine, index) => {
            const x = startX + index * spacing;
            const bg = this.add.rectangle(x, y, buttonWidth, 40, 0x333333)
                .setInteractive()
                .on('pointerdown', () => {
                    this.carConfig.engine = engine;
                    this.updatePreview();
                });

            this.add.text(x, y, engine.toUpperCase(), {
                fontSize: '14px',
                fill: '#ffffff',
                align: 'center'
            }).setOrigin(0.5);
        });
    }

    createTireButtons(startX, y) {
        const tires = ['economy', 'sport', 'racing', 'drift'];
        const buttonWidth = 90;
        const spacing = 110;

        tires.forEach((tire, index) => {
            const x = startX + index * spacing;
            const bg = this.add.rectangle(x, y, buttonWidth, 40, 0x333333)
                .setInteractive()
                .on('pointerdown', () => {
                    this.carConfig.tires = tire;
                    this.updatePreview();
                });

            this.add.text(x, y, tire.toUpperCase(), {
                fontSize: '12px',
                fill: '#ffffff',
                align: 'center'
            }).setOrigin(0.5);
        });
    }

    createColorButtons(startX, y) {
        const colors = [
            { name: 'RED', hex: '#ff0000' },
            { name: 'BLUE', hex: '#0066ff' },
            { name: 'GREEN', hex: '#00ff00' },
            { name: 'YELLOW', hex: '#ffff00' }
        ];
        const buttonSize = 35;
        const spacing = 70;

        colors.forEach((color, index) => {
            const x = startX + index * spacing;
            const circle = this.add.circle(x, y, buttonSize / 2, parseInt(color.hex.replace('#', ''), 16))
                .setInteractive()
                .on('pointerdown', () => {
                    this.carConfig.color = color.hex;
                    this.updatePreview();
                });

            this.add.text(x, y + 35, color.name, {
                fontSize: '10px',
                fill: '#ffffff',
                align: 'center'
            }).setOrigin(0.5);
        });
    }

    createCarPreview(x, y) {
        const preview = this.add.rectangle(x, y, 150, 150, 0x222222)
            .setStrokeStyle(2, 0x00ff00);

        this.previewCar = this.add.rectangle(x, y, 80, 40, parseInt(this.carConfig.color.replace('#', ''), 16))
            .setRotation(0);

        this.updatePreview();
    }

    updatePreview() {
        if (this.previewCar) {
            this.previewCar.setFillStyle(parseInt(this.carConfig.color.replace('#', ''), 16));
        }
    }

    startRace() {
        this.scene.start('GameScene', { carConfig: this.carConfig });
    }
}
