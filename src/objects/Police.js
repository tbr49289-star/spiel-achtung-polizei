export class PoliceAI extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, config = {}) {
        super(scene, x, y, 'police');
        
        scene.physics.world.enable(this);
        scene.add.existing(this);

        // Propriétés
        this.maxSpeed = 280;
        this.acceleration = 250;
        this.deceleration = 180;
        this.currentSpeed = 0;
        this.rotationSpeed = 4.5;
        this.direction = 0;

        // IA
        this.targetCar = null;
        this.detectionRange = 300;
        this.isChasing = false;
        this.moveDecisionTimer = 0;
        this.moveDecisionInterval = 0.5;

        // Visual
        this.setScale(0.8);
        this.setTint(0x0066ff);

        this.scene = scene;
    }

    update(playerCar, deltaTime) {
        if (!playerCar) return;

        this.updateAI(playerCar);
        this.updateMovement();
    }

    updateAI(playerCar) {
        const distToPlayer = Phaser.Math.Distance.Between(
            this.x, this.y,
            playerCar.x, playerCar.y
        );

        // Détection du joueur
        if (distToPlayer < this.detectionRange) {
            this.isChasing = true;
            this.targetCar = playerCar;
        } else if (distToPlayer > this.detectionRange * 1.5) {
            this.isChasing = false;
        }

        // Si en poursuite, aller vers le joueur
        if (this.isChasing && this.targetCar) {
            this.chaseTarget(this.targetCar);
        } else {
            // Patrouille
            this.patrol();
        }
    }

    chaseTarget(target) {
        // Calculer l'angle vers la cible
        const angle = Phaser.Math.Angle.Between(
            this.x, this.y,
            target.x, target.y
        );

        // Tourner vers la cible progressivement
        this.direction = Phaser.Math.Angle.RotateTo(this.direction, angle, this.rotationSpeed * Math.PI / 180);

        // Accélérer
        this.currentSpeed = Math.min(this.currentSpeed + this.acceleration * 0.016, this.maxSpeed);
    }

    patrol() {
        // Rouler droit avec des changements de direction aléatoires
        this.moveDecisionTimer += 0.016;

        if (this.moveDecisionTimer > this.moveDecisionInterval) {
            this.moveDecisionTimer = 0;
            
            // Petit changement de direction aléatoire
            if (Math.random() < 0.3) {
                this.direction += (Math.random() - 0.5) * 0.5;
            }
        }

        // Décélération progressive
        this.currentSpeed = Math.max(this.currentSpeed - this.deceleration * 0.016, 120);
    }

    updateMovement() {
        this.setRotation(this.direction);
        this.setVelocity(
            Math.cos(this.direction) * this.currentSpeed,
            Math.sin(this.direction) * this.currentSpeed
        );
    }

    isWithinChaseRange(target) {
        const dist = Phaser.Math.Distance.Between(this.x, this.y, target.x, target.y);
        return dist < this.detectionRange;
    }

    getDistanceToTarget(target) {
        return Phaser.Math.Distance.Between(this.x, this.y, target.x, target.y);
    }
}
