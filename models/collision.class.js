class Collision extends MovableObject{
    level = level1;
    world;
    endBossHit = false;

    constructor(world) {
        super();
        this.world = world;
        this.collisionsObjects();
        this.checkEnd = setInterval(() => this.checkEndbossStatus(), 200);
        this.animateEndboss = setInterval(() => this.moveEndboss(), 500);
        this.endbossWalkToCharacter = setInterval(() => this.moveEndbossToCharacter(), 200);
        this.hurtEndboss = setInterval(() => this.endbossAnimation(), 50);
    }

    /**
    * This function sets up a timer that repeatedly checks for collisions and throwable objects every 200 milliseconds.
    */
    collisionsObjects() {
        this.collisionChecked = setStoppableInterval(() => {
            this.collectSalsaBottle();
            this.collectCoins();
            this.checkCollisionsWithObject();
            this.checkCollisionsWithSmallObject();
            this.salsaBottleSplashOnGround();
            this.collisionSalsaBottleWithEnemy();
            this.collisionSalsaBottleWithSmallEnemy();
            this.checkCollisionWithEndboss();
            this.collisionSalsaBottleWithEndboss();
        }, 50);
    }

    /**
    * Checks for collisions between the character and enemies in the level.
    */
    checkCollisionsWithObject() {
        this.level.enemies.forEach((enemy) => {
            this.collisionFromAboveChicken(enemy);
            this.collisionsWithObjectEnemy(enemy, enemy.defeated);
        });
    }

     /**
    * This function collect salsa bottles when the character collides with them.
    */
     collectSalsaBottle() { 
        this.level.salsaBottle.forEach(bottle => {
            if(this.world.character.isColliding(bottle)) {
                this.world.bottles.collectedBottles++;
                this.world.score.score += 10;
                if(!this.world.sound.playSound) {
                    this.world.sound.bottle_collect.play();
                }
                this.world.bottles.setCollectedBottles(this.world.bottles.collectedBottles);
                clearInterval(bottle.salsaBottle);
                this.level.salsaBottle = this.level.salsaBottle.filter(b => b !== bottle);
            }
        })
        this.checkThrowObjects();
    }

       /**
    * Checks if the 'D' key is pressed and if there are collected bottles, if so, creates a new ThrowableObject and adds it to the throwableObjectarray.
    */
       checkThrowObjects() {
        if(this.world.keyboard.keyboardD && !this.level.endboss.bottleHit && !endScreen && this.world.bottles.collectedBottles > 0) {
            let bottle = new ThrowableObject(this.world.character.x +100, this.world.character.y +100);
            this.world.throwableObjects.push(bottle);
            this.world.bottles.collectedBottles--;
            this.world.bottles.setCollectedBottles(this.world.bottles.collectedBottles);
            this.level.endboss.bottleHit = true;
            this.resetBottleHit();
        }
        this.world.keyboard.keyboardD = false;
    }

        /**
    * This function collect coins when the character collides with them.
    */
    collectCoins() {
        this.level.coin.forEach(coins => {
            if(this.world.character.isColliding(coins)) {
                this.world.statusBarCoins.collectedCoins++;
                this.world.score.score += 10;
                if(!this.world.sound.playSound) {
                    this.world.sound.coin_sound.play();
                }
                this.world.statusBarCoins.setCollectedCoins(this.world.statusBarCoins.collectedCoins);
                this.level.coin = this.level.coin.filter(c => c !== coins);
                }
            })
        }

    /**
    * Checks for collisions between the character and small chicken in the level.
    */
    checkCollisionsWithSmallObject() {
        this.level.smallEnemies.forEach((smallEnemy) => {
            this.collisionFromAboveSmallChicken(smallEnemy);
            this.collisionsWithObjectEnemy(smallEnemy, smallEnemy.smallChickenDefeated);
        });
    }

    /**
    * If a collision occurs, the character takes damage.
    * @param {Array}  - Array being checked for collision with the character.
    * @param {boolean}  - Boolean being checked for collision with the character.
    */
    collisionsWithObjectEnemy(object, defeat) {
        if(this.world.character.isColliding(object) && !defeat) {
            this.world.character.hit(0.75);
            this.world.statusBarHealth.setPercentage(this.world.character.energy);
        }
    }

    /**
    * Checks for collisions between the character and endboss in the level.
    */
     checkCollisionWithEndboss() {
        let endBoss = this.level.endboss;
        let defeat = this.level.endboss.endbossDead;
        this.collisionsWithObjectEnemy(endBoss, defeat);
    }

      /**
    * If a collision occurs from above, the enemy is defeated.
    * @param {Array} enemy - The enemy array being checked for collision from above.
    */
    collisionFromAboveChicken(enemy) {
        let characterBottom = this.world.character.y + this.world.character.height - this.world.character.offset.bottom - 52.5;
        let enemyTop = enemy.y + enemy.offset.top;
        let isAbove = characterBottom < enemyTop;
        if (this.world.character.speedY < -15 && isAbove && this.world.character.isColliding(enemy)) {
            this.enemyIsDefeated(enemy); 
        }
    }

    /**
    * If a collision occurs from above, the enemy is defeated.
    * @param {Array} smallEnemy - The smallEnemy array being checked for collision from above.
    */
    collisionFromAboveSmallChicken(smallEnemy) {
        let characterBottom = this.world.character.y + this.world.character.height - this.world.character.offset.bottom - 52.5;
        let enemyTop = smallEnemy.y + smallEnemy.offset.top;
        let isAbove = characterBottom < enemyTop;
        if (this.world.character.speedY < -15 && isAbove && this.world.character.isColliding(smallEnemy)) {
            this.smallEnemyIsDefeated(smallEnemy); 
        }
    }

    /**
     * This function checks for collisions between throwableObjects and enemies.
     */
    collisionSalsaBottleWithEnemy() {
            this.level.enemies.forEach(enemy => {
                this.world.throwableObjects.forEach(bottle => {
                    if (bottle.isColliding(enemy)) {
                        this.salsaBottleBreaks(bottle);
                        this.enemyIsDefeated(enemy);
                }   
            });
        });
    }

    /**
     * This function checks for collisions between throwableObjects and smallEnemies.
     */
    collisionSalsaBottleWithSmallEnemy() {
        this.level.smallEnemies.forEach(smallEnemy => {
            this.world.throwableObjects.forEach(bottle => {
                if(bottle.isColliding(smallEnemy) && !smallEnemy.smallChickenDefeated) {
                    this.salsaBottleBreaks(bottle);
                    this.smallEnemyIsDefeated(smallEnemy);
                }
            });
        });
    }

    /**
     * Handles collisions between throwable salsa bottles and the Endboss.
     */
    collisionSalsaBottleWithEndboss() {
        this.world.throwableObjects.forEach(bottle => {
            if(bottle.isColliding(this.level.endboss) && !this.level.endboss.endbossDead) {
                this.salsaBottleBreaks(bottle);
                if(!this.world.sound.playSound) {
                    this.world.sound.chicken_endboss_sound.play();
                }
                this.level.endboss.hit(0.25);
                this.world.healthEndboss.setPercentageEndboss(this.level.endboss.energy);
                this.endBossHit = true;
                if (this.level.endboss.energy <= 0) {
                    this.level.endboss.endbossDead = true;
                    this.endbossIsDead();
                }
            }
        });
    }

    /**
     * Resets the bottle hit status after a short delay.
     */
    resetBottleHit() {
        if(this.level.endboss.bottleHit == true) {
            setTimeout(() => {
                this.level.endboss.bottleHit = false;
            }, 2000);
        }
    }

    /**
     * This function checks for collisions between throwableObjects and ground.
     */
    salsaBottleSplashOnGround() {
        this.world.throwableObjects.forEach(bottle => {
            if(bottle.y > 360) {
            this.salsaBottleBreaks(bottle);
            }
        });
    }

    /**
     * This function handles the process of breaking of a salsa bottle.
     * @param {object} bottle - The salsa bottle object that is breaking. 
     */
    salsaBottleBreaks(bottle) {
        if(!this.world.sound.playSound) {
            this.world.sound.bottle_smash.play();
        }
        clearInterval(bottle.animateFlyingBottle);
        clearInterval(bottle.animateThrowBottle);
        bottle.salsaBottleSplash();
        setTimeout(() => {
            this.world.throwableObjects = this.world.throwableObjects.filter(th => th !== bottle);
        }, 500);
    }

    /**
     * This function handles the process of defeating an enemy.
     * @param {object} smallEnemy is an object from the smallEnemies array
     */
    smallEnemyIsDefeated(smallEnemy) {
        if(!smallEnemy.smallChickenDefeated) {
            if(!this.world.sound.playSound) {
                this.world.sound.chicken_small_sound.play();
            }
            clearInterval(smallEnemy.smallChickenJump);
            clearInterval(smallEnemy.moveSmallChicken);
            clearInterval(smallEnemy.animateSmallChicken);
            this.world.score.score += 50;
            smallEnemy.loadImage('img/3_enemies_chicken/chicken_small/2_dead/dead.png');
            smallEnemy.smallChickenDefeated = true;
            setTimeout(() => {
                this.level.smallEnemies = this.level.smallEnemies.filter(s => s !== smallEnemy);
            }, 100);
        }
    }

    /**
     * This function handles the process of defeating an enemy.
     * @param {object} enemy is an object from the enemies array
     */
    enemyIsDefeated(enemy) {
        if(!enemy.defeated) {
            if(!this.world.sound.playSound) {
                this.world.sound.chicken_colliding_sound.play();
            }
            this.world.score.score += 100;
            clearInterval(enemy.moveChicken);
            clearInterval(enemy.animateChicken);
            enemy.loadImage('img/3_enemies_chicken/chicken_normal/2_dead/dead.png');
            enemy.defeated = true;
                setTimeout(() => {
                    this.level.enemies = this.level.enemies.filter(e => e !== enemy);
            }, 200);
        }   
    }

    /**
     * This function checks the endboss status
     */
    checkEndbossStatus() {
        if(this.world.character) {
            this.moveEndboss();
            this.moveEndbossToCharacter();  
        }
    }

    /**
     * Periodically checks the character's position and triggers Endboss movement if conditions are met.
     */
    moveEndboss() {
        if(this.world.character.x > 1700) { 
            this.level.endboss.playAnimation(this.level.endboss.IMAGES_ENDBOSS_ALERT);
        }
    }

    /**
     * Periodically monitors the character's position and triggers Endboss attack if conditions are met.
     */
    moveEndbossToCharacter() {
        this.level.endboss.playAnimation(this.level.endboss.IMAGES_ENDBOSS_WALK);
        this.level.endboss.playAnimation(this.level.endboss.IMAGES_ENDBOSS_ATTACK);
        if(this.endBossHit) {
            this.level.endboss.endbossMoveLeft();
            this.spawnSmallChickens(2);
        } 
        this.endBossHit = false;
    } 

    /**
     * This function creats new chickens.
     * @param {number} count 
     */
    spawnSmallChickens(count) {
        for (let i = 0; i < count; i++) {
            let chickenEnemy = new Chicken(); 
            chickenEnemy.x = this.level.endboss.x;
            chickenEnemy.speed = 2;
            level1.enemies.push(chickenEnemy); 
        }
    }

    /**
     * This function play the hurt animation
     */
    endbossAnimation() {
        this.level.endboss.endbossIsHurt();
    }

    /**
     * Stops all active animations and sets the Endboss state to dead.
     */
    endbossIsDead() {
        clearInterval(this.hurtEndboss);
        clearInterval(this.animateEndboss);
        clearInterval(this.endbossWalkToCharacter);
        clearInterval(this.checkEnd);
        clearInterval(this.level.endboss.endbossJump); 
        this.level.enemies = this.level.enemies.filter(enemy => !(enemy));
        this.level.endboss.endbossDeadAnimation();
        this.world.character.characterWinGame = true;
        setTimeout(() => { 
            this.world.winScreen()
        }, 500); 
    }
}