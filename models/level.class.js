class Level {
    enemies;
    clouds;
    backgrounds;
    salsaBottle;
    smallEnemies;
    endboss;
    coin;
    level_end_x = 2200;

    constructor(enemies, clouds, backgrounds, salsaBottle, smallEnemies, endboss, coin) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgrounds = backgrounds;
        this.salsaBottle = salsaBottle;
        this.smallEnemies = smallEnemies;
        this.endboss = endboss;
        this.coin = coin;
    }
}