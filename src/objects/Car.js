export class Car extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, config = {}) {
        super(scene, x, y, 'car');
        
        scene.physics.world.enable(this);
        scene.add.existing(this);

        // Propriétés du véhicule
        this.carModel = config.model || 'ferrari';
        this.engineType = config.engine || 'v8';
        this.tireType = config.tires || 'sport';
        this.carColor = config.color || '#ff0000';
        this.style = config.style || 'racing';

        // Paramètres de conduite
        this.maxSpeed = this.getMaxSpeedByEngine();
        this.acceleration = 300;
        this.deceleration = 200;
        this.currentSpeed = 0;
        this.rotationSpeed = 5;
        this.direction = 0;

        // État du véhicule
        this.isAI = config.isAI || false;
        this.wantedLevel = 0;
        this.health = 100;

        // Visual
        this.setScale(0.8);
        this.setTint(this.hexToInt(this.carColor));
    }

    update(keys) {
        if (!this.isAI) {
            this.handlePlayerInput(keys);
        }
        
        this.updateMovement();
    }

    handlePlayerInput(keys) {
        // Rotation
        if (keys.left) {
            this.direction = Phaser.Math.Angle.Normalize(this.direction - this.rotationSpeed * Math.PI / 180);
        }
        if (keys.right) {
            this.direction = Phaser.Math.Angle.Normalize(this.direction + this.rotationSpeed * Math.PI / 180);
        }

        // Accélération/Décélération
        if (keys.up) {
            this.currentSpeed = Math.min(this.currentSpeed + this.acceleration * 0.016, this.maxSpeed);
        } else if (keys.down) {
            this.currentSpeed = Math.max(this.currentSpeed - this.acceleration * 0.016, -this.maxSpeed * 0.5);
        } else {
            // Décélération naturelle
            if (this.currentSpeed > 0) {
                this.currentSpeed = Math.max(this.currentSpeed - this.deceleration * 0.016, 0);
            } else if (this.currentSpeed < 0) {
                this.currentSpeed = Math.min(this.currentSpeed + this.deceleration * 0.016, 0);
            }
        }
    }

    updateMovement() {
        // Mise à jour de la rotation
        this.setRotation(this.direction);

        // Mise à jour de la vélocité
        this.setVelocity(
            Math.cos(this.direction) * this.currentSpeed,
            Math.sin(this.direction) * this.currentSpeed
        );
    }

    getMaxSpeedByEngine() {
        const engineSpeeds = {
            'v4': 200,
            'v6': 250,
            'v8': 300,
            'v12': 350,
            'turbo': 400
        };
        return engineSpeeds[this.engineType] || 300;
    }

    hexToInt(hexColor) {
        return parseInt(hexColor.replace('#', ''), 16);
    }

    setWantedLevel(level) {
        this.wantedLevel = Math.max(0, level);
    }

    takeDamage(amount) {
        this.health -= amount;
        return this.health <= 0;
    }

    getTireGrip() {
        const tireGrips = {
            'economy': 0.8,
            'sport': 1.0,
            'racing': 1.2,
            'drift': 1.1
        };
        return tireGrips[this.tireType] || 1.0;
    }
}
