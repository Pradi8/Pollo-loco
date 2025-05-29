class Cloud extends MovableObject {
    y = 20;
    height = 250;
    width = 500;

    constructor() {
        super().loadImage('img/5_background/layers/4_clouds/1.png');
        this.x = Math.random() * 500; // zufällige Zahl zwischen 0 und 700
        this.animate();
    }

    /**
     * Animates the object by moving it to the left.
     */
    animate() {
        this.moveLeft();
    }
}