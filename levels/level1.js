let level1;

function initLevel() {
    level1 = new Level(
        [
            new Chicken(),
            new Chicken(),
            new Chicken(),
            new Chicken(),
        ],
        [
            new Cloud()
        ],
        [
            new Background('img/5_background/layers/air.png',-719),
            new Background('img/5_background/layers/3_third_layer/1.png',-719),
            new Background('img/5_background/layers/2_second_layer/1.png',-719),
            new Background('img/5_background/layers/1_first_layer/1.png',-719),
            new Background('img/5_background/layers/air.png',0),
            new Background('img/5_background/layers/3_third_layer/2.png',0 ),
            new Background('img/5_background/layers/2_second_layer/2.png',0),
            new Background('img/5_background/layers/1_first_layer/2.png',0),
            new Background('img/5_background/layers/air.png',721),
            new Background('img/5_background/layers/3_third_layer/1.png',721),
            new Background('img/5_background/layers/2_second_layer/1.png',721),
            new Background('img/5_background/layers/1_first_layer/1.png',721),
            new Background('img/5_background/layers/air.png',721 * 2),
            new Background('img/5_background/layers/3_third_layer/2.png',721 * 2),
            new Background('img/5_background/layers/2_second_layer/2.png',721 * 2),
            new Background('img/5_background/layers/1_first_layer/2.png',721 * 2),
            new Background('img/5_background/layers/air.png',721 * 3),
            new Background('img/5_background/layers/3_third_layer/1.png',721 * 3),
            new Background('img/5_background/layers/2_second_layer/1.png',721 * 3),
            new Background('img/5_background/layers/1_first_layer/1.png',721 * 3)
        ],
        [
            new Bottle(230 , 280),
            new Bottle(300, 340),
            new Bottle(450, 360),
            new Bottle(600, 340),
            new Bottle(900 , 340),
            new Bottle(1100, 340),
            new Bottle(1200, 360),
            new Bottle(1500, 280),
            new Bottle(1700, 360),
            new Bottle(1800, 300)
        ],
        [
            new Smallchicken(),
            new Smallchicken(),
            new Smallchicken(),
            new Smallchicken(),
            new Smallchicken(),
            new Smallchicken()
        ],
            new Endboss(),
        [
            new Coin(250, 160),
            new Coin(310, 150),
            new Coin(370, 140),
            new Coin(430, 150),
            new Coin(490, 160),
            new Coin(1200, 160),
            new Coin(1260, 150),
            new Coin(1320, 140),
            new Coin(1380, 150),
            new Coin(1440, 160)
        ]  
    );
}