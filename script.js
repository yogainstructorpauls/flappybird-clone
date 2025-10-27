import Input from './Input.js';
import Button from './Button.js';

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
const input = new Input(canvas);
const birdImg = new Image();
birdImg.src = "flappy-bird.png";

let pipes = [];
let score = 0;
let gameOver = false;
let currentScene = "menu";

const bird = { x: 100, y: 300, width: 50, height: 40, velocity: 0 };
const gravity = 0.5;
const jump = -10;
const pipeWidth = 80;
const pipeGap = 200;

const startButton = new Button(input, { text: "Start Game", x: 321, y: 250, width: 150, height: 50 });
const restartButton = new Button(input, { text: "Restart", x: 321, y: 300, width: 150, height: 50 });

function updateGameOver() {
  if (restartButton.clicked()) {
    resetGame();
    currentScene = "game";
  }
}

function drawGameOver() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "red";
  ctx.font = "60px Arial";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER", 390, 200);
  ctx.fillStyle = "black";
  ctx.font = "30px Arial";
  ctx.fillText("Score: " + score, 390, 250);
  restartButton.draw(ctx);
}

function createPipe() {
  const top = Math.random() * 250 + 50;
  pipes.push({ x: canvas.width, top: top, bottom: top + pipeGap, passed: false });
}

function drawMenu() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  startButton.draw(ctx);
}

function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
  ctx.fillStyle = "green";
  for (const pipe of pipes) {
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);
    ctx.fillRect(pipe.x, pipe.bottom, pipeWidth, canvas.height - pipe.bottom);
  }

  ctx.fillStyle = "black";
  ctx.font = "30px Arial";
  ctx.textAlign = "left";
  ctx.fillText("Score: " + score, 20, 40);
}

function updateGame() {
  if (gameOver) {
    currentScene = "gameover";
    return;
  }

  bird.velocity += gravity;
  bird.y += bird.velocity;

  if (pipes.length === 0 || pipes[pipes.length - 1].x < canvas.width - 300) createPipe();
  for (const pipe of pipes) {
    pipe.x -= 3;
    if (
      bird.x + bird.width > pipe.x &&
      bird.x < pipe.x + pipeWidth &&
      (bird.y < pipe.top || bird.y + bird.height > pipe.bottom)
    ) gameOver = true;

    if (!pipe.passed && pipe.x + pipeWidth < bird.x) {
      pipe.passed = true;
      score++;
    }
  }
  pipes = pipes.filter(pipe => pipe.x + pipeWidth > 0);
  if (bird.y + bird.height > canvas.height || bird.y < 0) gameOver = true;
  if (input.getKeyDown(" ")) {
    bird.velocity = jump;
  }
  if(input.getKeyDown("W")) {
    bird.velocity = jump;
  }
  if(input.getMouseButtonDown("MOUSEBUTTON0")) {
    bird.velocity = jump;
  }
}

function updateMenu() {
  if (startButton.clicked()) {
    resetGame();
    currentScene = "game";
  }
}

function resetGame() {
  bird.y = 300;
  bird.velocity = 0;
  pipes = [];
  score = 0;
  gameOver = false;
  createPipe();
}
function update() {
  if (currentScene === "menu") updateMenu();
  else if (currentScene === "game") updateGame();
  else if (currentScene === "gameover") updateGameOver();
}
function draw() {
  if (currentScene === "menu") drawMenu();
  else if (currentScene === "game") drawGame();
  else if (currentScene === "gameover") drawGameOver();
}
function gameLoop() {
  input.update();
  update();
  draw();
  requestAnimationFrame(gameLoop);
}
birdImg.onload = () => {
  currentScene = "menu";
  gameLoop();
};
