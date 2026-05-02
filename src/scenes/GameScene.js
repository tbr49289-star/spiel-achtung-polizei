import { Car } from '../objects/Car';
import { PoliceAI } from '../objects/Police';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    init(data) {
        this.carConfig = data.carConfig || {
            model: 'ferrari',
            engine: 'v8',
            tires: 'sport',
            color: '#ff0000',
            style: 'racing'
        };
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Créer la map de la ville (simple grille)
        this.createCityMap(width, height);

        // Groupe pour les voitures
        this.cars = this.physics.add.group();
        this.policeCars = this.physics.add.group();

        // Créer la voiture du joueur
        this.playerCar = new Car(this, width / 2, height / 2, this.carConfig);
        this.cars.add(this.playerCar);

        // Créer les voitures IA (3 adversaires)
        this.aiCars = [];
        for (let i = 0; i < 3; i++) {
            const randomX = width / 2 + (Math.random() - 0.5) * 400;
            const randomY = height / 2 + (Math.random() - 0.5) * 400;
            
            const aiCar = new Car(this, randomX, randomY, {
                model: ['mclaren', 'lamborghini', 'ferrari'][i],
                engine: 'v8',
                tires: 'sport',
                color: ['#0066ff', '#00ff00', '#ffff00'][i],
                isAI: true
            });
            this.cars.add(aiCar);
            this.aiCars.push(aiCar);
        }

        // Créer les voitures de police (2)
        this.police = [];
        for (let i = 0; i < 2; i++) {
            const police = new PoliceAI(this, 100 + i * 200, 100);
            this.policeCars.add(police);
            this.police.push(police);
        }

        // Collisions
        this.physics.add.collider(this.cars, this.cars);
        this.physics.add.overlap(this.playerCar, this.policeCars, this.onPoliceCrash, null, this);

        // Input
        this.keys = {
            up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
            down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
            left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
            right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT)
        };

        // État du jeu
        this.gameRunning = true;
        this.wantedLevel = 0;
        this.raceTime = 0;
        this.raceDistance = 0;

        // UI
        this.createUI();

        // Caméra suit le joueur
        this.cameras.main.startFollow(this.playerCar);
        this.cameras.main.setBounds(0, 0, 2000, 2000);
    }

    createCityMap(width, height) {
        // Créer un simple monde avec des murs
        this.physics.world.setBounds(0, 0, 2000, 2000);
        
        // Ajouter quelques obstacles
        this.obstacles = this.physics.add.staticGroup();

        // Routes (rectangles noirs)
        for (let i = 0; i < 10; i++) {
            this.add.rectangle(Math.random() * 2000, Math.random() * 2000, 150, 30, 0x333333);
        }

        // Collisions avec les murs du monde
        const walls = this.physics.add.staticGroup();
        walls.create(1000, 0, null).setScale(2000, 10).setVisible(false);
        walls.create(1000, 2000, null).setScale(2000, 10).setVisible(false);
        walls.create(0, 1000, null).setScale(10, 2000).setVisible(false);
        walls.create(2000, 1000, null).setScale(10, 2000).setVisible(false);

        this.physics.add.collider(this.cars, walls);
        this.physics.add.collider(this.policeCars, walls);
    }

    createUI() {
        // Wanted Level
        this.wantedText = this.add.text(16, 16, 'Wanted: ★☆☆☆☆', {
            fontSize: '20px',
            fill: '#ff0000'
        }).setScrollFactor(0);

        // Speed
        this.speedText = this.add.text(16, 50, 'Speed: 0', {
            fontSize: '16px',
            fill: '#00ff00'
        }).setScrollFactor(0);

        // Health
        this.healthText = this.add.text(16, 80, 'Health: 100%', {
            fontSize: '16px',
            fill: '#00ff00'
        }).setScrollFactor(0);

        // Race Info
        this.raceInfoText = this.add.text(this.cameras.main.width - 200, 16, 'Race Time: 0s', {
            fontSize: '16px',
            fill: '#ffff00'
        }).setScrollFactor(0);

        // Objective
        this.objectiveText = this.add.text(this.cameras.main.width / 2, this.cameras.main.height - 30, 
            'Escape the police! Beat the 3 AI cars!', {
            fontSize: '14px',
            fill: '#ffffff',
            align: 'center'
        }).setOrigin(0.5).setScrollFactor(0);
    }

    update() {
        if (!this.gameRunning) return;

        // Mise à jour du joueur
        this.playerCar.update(this.keys);

        // Mise à jour des IA
        this.aiCars.forEach(aiCar => {
            this.aiCarAI(aiCar);
        });

        // Mise à jour de la police
        this.police.forEach(policeCar => {
            policeCar.update(this.playerCar);
            
            // Augmenter le wanted level si proche
            const dist = Phaser.Math.Distance.Between(
                this.playerCar.x, this.playerCar.y,
                policeCar.x, policeCar.y
            );

            if (dist < 150) {
                this.wantedLevel = Math.min(this.wantedLevel + 0.01, 5);
                this.playerCar.setWantedLevel(this.wantedLevel);
            } else if (dist > 400) {
                this.wantedLevel = Math.max(this.wantedLevel - 0.005, 0);
            }
        });

        // Mise à jour des collisions avec police
        this.physics.overlap(this.playerCar, this.policeCars, this.onPoliceCrash, null, this);

        // Mise à jour de l'UI
        this.updateUI();

        // Vérification de la fin du jeu
        this.checkGameStatus();
    }

    aiCarAI(aiCar) {
        // Simple IA: rouler en cercle aléatoire
        if (!aiCar.aiMoveTimer) {
            aiCar.aiMoveTimer = 0;
            aiCar.aiTargetX = Math.random() * 2000;
            aiCar.aiTargetY = Math.random() * 2000;
        }

        aiCar.aiMoveTimer++;
        if (aiCar.aiMoveTimer > 300) {
            aiCar.aiTargetX = Math.random() * 2000;
            aiCar.aiTargetY = Math.random() * 2000;
            aiCar.aiMoveTimer = 0;
        }

        const angle = Phaser.Math.Angle.Between(
            aiCar.x, aiCar.y,
            aiCar.aiTargetX, aiCar.aiTargetY
        );

        aiCar.direction = Phaser.Math.Angle.RotateTo(aiCar.direction, angle, 2 * Math.PI / 180);
        aiCar.currentSpeed = aiCar.maxSpeed * 0.8;
    }

    updateUI() {
        // Wanted stars
        const stars = '★'.repeat(Math.floor(this.wantedLevel)) + '☆'.repeat(5 - Math.floor(this.wantedLevel));
        this.wantedText.setText(`Wanted: ${stars}`);

        // Speed
        const speed = Math.floor(this.playerCar.currentSpeed * 10);
        this.speedText.setText(`Speed: ${speed}`);

        // Health
        this.healthText.setText(`Health: ${this.playerCar.health}%`);

        // Race time
        this.raceTime += 0.016;
        this.raceInfoText.setText(`Race Time: ${Math.floor(this.raceTime)}s`);
    }

    onPoliceCrash() {
        this.playerCar.takeDamage(5);
        if (this.playerCar.health <= 0) {
            this.endGame(false);
        }
    }

    checkGameStatus() {
        // Vérifier si tous les AI sont à distance
        let allBeaten = true;
        this.aiCars.forEach(aiCar => {
            const dist = Phaser.Math.Distance.Between(
                this.playerCar.x, this.playerCar.y,
                aiCar.x, aiCar.y
            );
            if (dist < 200) {
                allBeaten = false;
            }
        });

        if (allBeaten && this.raceTime > 30) {
            this.endGame(true);
        }
    }

    endGame(victory) {
        this.gameRunning = false;
        
        const text = victory ? 'YOU WIN!' : 'GAME OVER!';
        const color = victory ? '#00ff00' : '#ff0000';

        this.add.text(this.cameras.main.width / 2, this.cameras.main.height / 2, text, {
            fontSize: '64px',
            fill: color,
            align: 'center'
        }).setOrigin(0.5).setScrollFactor(0);

        this.time.delayedCall(3000, () => {
            this.scene.start('MenuScene');
        });
    }
}
