let canvas;
let world; 
let intervalIds = [];
let startScreenActive = true;
let fullscreenActive = false;
let endScreen;
let gameScreenActive = false;

/**
 * Initializes the canvas and creates a new game world with keyboard controls.
 */
function init() {
    canvas = document.getElementById('canvas');
    world = new World(canvas);
}

/**
 * This function disables the context menu
 */
// document.addEventListener('contextmenu', function(event) {
//     event.preventDefault();
// });

/**
 * Sets an interval with a ID and push it into an array.
 * @param {function} fn - The function to execute at each interval.
 * @param {number} time  - The interval time in milliseconds.
 * @returns {number} The ID of the interval created, for later reference or clearing.
 */
function setStoppableInterval(fn, time) {
    let id = setInterval(fn, time);
    intervalIds.push(id);
    return id;
}

/**
 * This function clear alle intervals
 */
function stopGame() {
    intervalIds.forEach(clearInterval);
    cancelAnimationFrame(world.endGameScreenAnimationId);
    mobileButtons();
    startScreenActive = true;
}

/**
 * This function enter the fullscreen
 */
function enterFullscreen(element) {
    if(element.requestFullscreen) {
      element.requestFullscreen();
    } else if(element.webkitRequestFullscreen) {  
      element.webkitRequestFullscreen();
    }
}

/**
* This function exit the fullscreen
*/
function exitFullscreen() {
    if(document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    }
}

/**
* The function checks whether the display is in landscape format.  
* The game can only be played in landscape format
*/
function checkOrientation() {
    if (window.innerHeight > window.innerWidth) {
        hideDisplayInNotLandscape();
    } else {
        showTheIcons();
    }
    window.addEventListener('resize', checkOrientation);
}

/**
 * This function hides the icons, if the display is not in landscape mode.
 */
function hideDisplayInNotLandscape() {
    document.getElementById('landscapeFormat').style.display = 'block'; 
    document.getElementById('canvas').style.display = 'none'; 
    document.getElementById('mobileBtn').classList.remove('mobile-btn');
    document.getElementById('mobileBtn').classList.add('d-none');
    document.getElementById('privacyBtn').classList.remove('privacy');
    document.getElementById('privacyBtn').classList.add('d-none');
    document.getElementById('start-game-icon').classList.remove('start-game-icon');
    document.getElementById('start-game-icon').classList.add('d-none');
    document.getElementById('sound-icon').classList.add('d-none');
    document.getElementById('fullscreen-icon-content').classList.remove('fullscreen-icon-content');
    document.getElementById('fullscreen-icon-content').classList.add('d-none');
    document.getElementById('gameWonScreen').classList.remove('game-win-screen');
    document.getElementById('gameWonScreen').classList.add('d-none');
}

/**
 * This function show the icons, if the display is in landscape mode.
 */
function showTheIcons() {
    document.getElementById('landscapeFormat').style.display = 'none'; 
    document.getElementById('canvas').style.display = 'block';
    showFullscreenIcons();
    mobileButtons();
    if(endScreen) {
        document.getElementById('gameWonScreen').classList.add('game-win-screen');
        document.getElementById('gameWonScreen').classList.remove('d-none');
    } 
    if(gameScreenActive) {
        document.getElementById('mobileBtn').classList.remove('d-none');
        document.getElementById('mobileBtn').classList.add('mobile-btn');
    } 
}

/**s
 * This funtion shows the fullscreen icon.
 */
function showFullscreenIcons() {
    if(!fullscreenActive) {
        document.getElementById('fullscreen-icon').classList.remove('d-none');
        document.getElementById('fullscreen-icon').classList.add('fullscreen-icon');
    }
}

/**
 * This function shows the mobil icons and mobile button 
 */
function mobileButtons() {
    ifStartscreenActive(); 
    ifStartscreenIsNotActive();
}

/**
 * This function shows the icon if the startscreen is active.
 */
function ifStartscreenActive() {
    if(startScreenActive) {
        document.getElementById('privacyBtn').classList.remove('d-none');
        document.getElementById('privacyBtn').classList.add('privacy');
        document.getElementById('start-game-icon').classList.remove('d-none');
        document.getElementById('start-game-icon').classList.add('start-game-icon');
        document.getElementById('sound-icon').classList.add('d-none');
        document.getElementById('fullscreen-icon-content').classList.remove('d-none');
        document.getElementById('fullscreen-icon-content').classList.add('fullscreen-icon-content');
    } 
}

/**
 * This function shows the icon if the startscreen is not active.
 */
function ifStartscreenIsNotActive() {
    if(!startScreenActive) { 
        document.getElementById('privacyBtn').classList.remove('privacy');
        document.getElementById('privacyBtn').classList.add('d-none');
        document.getElementById('start-game-icon').classList.remove('start-game-icon');
        document.getElementById('start-game-icon').classList.add('d-none');
        document.getElementById('sound-icon').classList.remove('d-none');
    }
}

/**
 * This function takes you to the home screen
 */
function backToHomeScreen() {
    window.location.href = 'index.html';
}

/**
 * This function starts the game.
 */
function startGameIcon() {
    world.startGame();
}

/**
 * This function shows the privacy.
 */
function showPrivacy() {
    window.location.href = 'privacy.html';
}

/**
 * This function shows the legal notice.
 */
function showLegalNotice() {
    window.location.href = 'legal-notice.html';
}

/**
* This function shows the fullscreen.
*/
function showFullscreen() {
    let fullscreen = document.getElementById('fullscreen');
    enterFullscreen(fullscreen);
    fullscreenActive = true;
    document.getElementById('fullscreen-icon').classList.remove('fullscreen-icon');
    document.getElementById('fullscreen-icon').classList.add('d-none'); 
    document.getElementById('exit-fullscreen-icon').classList.remove('d-none');
    document.getElementById('exit-fullscreen-icon').classList.add('fullscreen-icon');
}

/**
* This function closes the fullscreen.
*/
function closeFullscreen() {
    exitFullscreen();
    fullscreenActive = false;
    document.getElementById('fullscreen-icon').classList.remove('d-none');
    document.getElementById('fullscreen-icon').classList.add('fullscreen-icon');
    document.getElementById('exit-fullscreen-icon').classList.remove('fullscreen-icon');
    document.getElementById('exit-fullscreen-icon').classList.add('d-none');
}

/**
 * This function stopps the soundeffects.
 */
function soundOff() {
    soundIcon();
    world.sound.saveSoundMode();
}

/**
 * Initializes the sound mode by loading the saved sound settings from local storage.
 */
function initializeSoundMode() {
    world.sound.loadSoundMode();                   
    if (world.sound.playSound === true) { 
        document.getElementById('sound-img-on').src = './img/11_icons_gamescreen/sound-off.png';
    } else if (world.sound.playSound === false) { 
        document.getElementById('sound-img-on').src = './img/11_icons_gamescreen/sound-on.png';
    }
}

/**
 * This function toggles the sound icon and updates the sound state accordingly.
 */
function soundIcon() {
    let soundImg = document.getElementById('sound-img-on'); 
    if (world.sound.playSound === true) {
        soundImg.src = './img/11_icons_gamescreen/sound-on.png';
        world.sound.playSound = false;
        if(!endScreen) {
            world.sound.playMenuMusic();
        }
    } else if(world.sound.playSound === false) {
        soundImg.src = './img/11_icons_gamescreen/sound-off.png';
        world.sound.playSound = true;
        world.sound.stopMenuMusic();
    }
}

/**
 * This button leads back to the start screen 
 */
function backToHomeButton() {
    endScreen = false;
    stopGame();
    resetKeyboard();
    world.drawStartScreen(); 
    document.getElementById('gameWonScreen').classList.remove('game-win-screen');
    document.getElementById('gameWonScreen').classList.add('d-none');
}

/**
 * This function restarts the game.
 */
function restartTheGame() {
    stopGame();
    resetKeyboard();
    world.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);;
    world.startNewGame();
    world.startGame();
    document.getElementById('gameWonScreen').classList.remove('game-win-screen');
    document.getElementById('gameWonScreen').classList.add('d-none');
    initializeSoundMode();
}

function resetKeyboard() {
    world.keyboard.keyboardLEFT = false;
    world.keyboard.keyboardRIGHT = false;
    world.keyboard.keyboardUP = false;
    world.keyboard.keyboardDOWN = false;
    world.keyboard.keyboardD = false;
}