class Timer {

   // Stores the number of seconds that have passed
    secondsPassed = 0;

   constructor(ctx) {
      this.ctx = ctx;
      this.x = 320;
      this.y = 50;
    }

   // Starts the timer and increases secondsPassed every second
   startTimer() {
        this.timer = setInterval(() => {
            this.secondsPassed++;
        }, 1000);
     }

   // Stops the timer by clearing the interval
   stopTimer() {
        clearInterval(this.timer);
     }

   // draws the timer on the canvas in the format MM:SS  
   drawTimer() {
      let minutes = Math.floor(this.secondsPassed / 60);
      let seconds = this.secondsPassed % 60;

      let time = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

      this.ctx.font = "30px Arial";
      this.ctx.fillStyle = "black";
      this.ctx.fillText(time, this.x, this.y);
    }
}