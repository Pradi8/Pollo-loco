class MovableObject extends DrawableObject {
    anotherDirection = false;
    speed = 0.15;
    fallSpeed = 50;
    speedY = 0; 
    acceleration = 2.5; 
    energy = 10;
    lastHit = 0;
   
    offset = {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    };
  
    /**
     * Applies gravity to the object, causing it to fall unless it is above ground.
     * Uses a setInterval to continuously update the object's vertical position based on its speed.
     */
    applyGravity(positionY) {
        setStoppableInterval(() => {
            if(this.y < positionY || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }
        }, 1000 / 25); 
    }

    /**
     * Checks if the object is above the ground.
     * @returns True if the object is above ground or is a ThrowableObject, otherwise false.
     */
    isAboveGround() {
        if(this instanceof ThrowableObject) {
            return true;
        } else {
            return this.y < 140;
        } 
    }

    /**
     * Checks for a collision with another object.
     * @param {Object} mO - The object to check for collision against.
     * @returns True if there is a collision, otherwise false.
     */
    isColliding(mO) {
        return this.x + this.width - this.offset.right > mO.x + mO.offset.left &&
        this.y + this.height - this.offset.bottom > mO.y + mO.offset.top &&
        this.x + this.offset.left < mO.x + mO.width - mO.offset.right &&
        this.y + this.offset.top < mO.y + mO.height - mO.offset.bottom;
    }

    /**
     * Reduces the object's energy when hit.
     * If energy falls below zero, it is set to zero. Otherwise, the lastHit time is updated.
     */
    hit(damage ) {
        this.energy -= damage;
        if(this.energy < 0) {
            this.energy = 0
            this.currentImage = 0;
        } else {
            this.lastHit = new Date().getTime();
        }
    }

    /**
     * Checks if the object is currently hurt.
     * @returns True if the object was hit within the last 0.5 seconds, otherwise false.
     */
    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit; 
        timepassed = timepassed / 1000; 
        return timepassed < 0.5;
    }

    /**
     * Checks if the object is dead (energy is zero).
     * @returns True if the object's energy is zero, otherwise false.
     */
    isDead() {
        return this.energy == 0;
    }

    /**
     * Moves the object to the right by its speed.
     */
    moveRight() {
        this.x += this.speed;
    }

    /**
     * Moves the object to the left by its speed.
     */
    moveLeft() {
        this.x -= this.speed; 
    }

    /**
     * Makes the object jump by setting its vertical speed (speedY).
     */
    jump() {
        this.speedY = 25;
    }

    /**
     * Makes the object fall down by adding fallSpeed to its y position.
     */
    fallDown() {
        this.y += this.fallSpeed;
    }

    /**
     * Plays an animation by cycling through an array of images.
     * @param {Array} images 
     */
    playAnimation(images) {
        let i = this.currentImage % images.length; // let i = 0 % 6;  => i = 0 , 1, 2, 3, 4, 5, 6 
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    }
}