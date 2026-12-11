import { Ball } from "./Ball";
import { Paddle } from "./Paddle";

export class Game {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  lastTime: number = 0;
  running: boolean = false;
  ball: Ball;
  player: Paddle;
  opponent: Paddle;
  keys: Set<string> = new Set();

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.width = canvas.width;
    this.height = canvas.height;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Could not initialize Canvas 2D context.");
    }
    this.ctx = context;

    this.ball = new Ball(this.width / 2, this.height / 2, 8);
    this.player = new Paddle(30, this.height / 2 - 45, 12, 90);
    this.opponent = new Paddle(this.width - 42, this.height / 2 - 45, 12, 90);
    this.opponent.speed = 200;

    window.addEventListener("keydown", (e) => {
      this.keys.add(e.code);
      if (e.code === "ArrowUp" || e.code === "ArrowDown") e.preventDefault();
    });

    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener("blur", () => this.keys.clear());
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = 0;
    requestAnimationFrame(this.loop);
  }

  ballHitsPaddle(ball: Ball, paddle: Paddle): boolean {
    // closest point on the paddle to the ball's center
    const closestX = Math.max(
      paddle.positionX,
      Math.min(ball.positionX, paddle.positionX + paddle.width),
    );
    const closestY = Math.max(
      paddle.positionY,
      Math.min(ball.positionY, paddle.positionY + paddle.height),
    );

    const dx = ball.positionX - closestX;
    const dy = ball.positionY - closestY;

    // compare squared distance to squared radius
    return dx * dx + dy * dy <= ball.radius * ball.radius;
  }

  bounceOffPaddle(ball: Ball, paddle: Paddle): void {
    const paddleCenterY = paddle.positionY + paddle.height / 2;
    const offset = (ball.positionY - paddleCenterY) / (paddle.height / 2);
    const clamped = Math.max(-1, Math.min(1, offset));

    ball.velocityX = -ball.velocityX;
    ball.velocityY = clamped * 300;
  }

  resetRound(serveDirection: number): void {
    this.ball.reset(this.width / 2, this.height / 2, serveDirection);
    this.player.positionY = this.height / 2 - this.player.height / 2;
    this.opponent.positionY = this.height / 2 - this.opponent.height / 2;
  }

  loop = (currentTime: number): void => {
    if (!this.running) return;
    const deltaTime =
      this.lastTime === 0
        ? 0
        : Math.min((currentTime - this.lastTime) / 1000, 0.05);
    this.lastTime = currentTime;
    this.update(deltaTime);
    this.render();
    requestAnimationFrame(this.loop);
  };

  update(deltaTime: number): void {
    let playerDirection = 0;
    if (this.keys.has("ArrowUp") || this.keys.has("KeyW")) playerDirection -= 1;
    if (this.keys.has("ArrowDown") || this.keys.has("KeyS"))
      playerDirection += 1;
    this.player.update(deltaTime, playerDirection, this.height);

    let opponentDirection = 0;
    const opponentCenterY = this.opponent.positionY + this.opponent.height / 2;
    const diff = this.ball.positionY - opponentCenterY;

    if (diff < -10) {
      opponentDirection = -1;
    } else if (diff > 10) {
      opponentDirection = 1;
    }

    this.opponent.update(deltaTime, opponentDirection, this.height);

    this.ball.update(deltaTime, this.height);

    if (
      this.ball.velocityX < 0 &&
      this.ballHitsPaddle(this.ball, this.player)
    ) {
      this.bounceOffPaddle(this.ball, this.player);
      this.ball.positionX =
        this.player.positionX + this.player.width + this.ball.radius;
    }

    if (
      this.ball.velocityX > 0 &&
      this.ballHitsPaddle(this.ball, this.opponent)
    ) {
      this.bounceOffPaddle(this.ball, this.opponent);
      this.ball.positionX = this.opponent.positionX - this.ball.radius;
    }

    if (this.ball.positionX >= this.width) {
      this.player.score++;
      this.resetRound(1);
    }

    if (this.ball.positionX < 0) {
      this.opponent.score++;
      this.resetRound(-1);
    }
  }

  render(): void {
    const ctx = this.ctx;
    // Clear the previous frame.
    ctx.clearRect(0, 0, this.width, this.height);
    // Background.
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, this.width, this.height);
    // Center line.
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 14]);
    ctx.beginPath();
    ctx.moveTo(this.width / 2, 0);
    ctx.lineTo(this.width / 2, this.height);
    ctx.stroke();
    ctx.setLineDash([]);
    // Player score
    ctx.font = "100px monospace";
    ctx.fillStyle = "#555";
    ctx.fillText(
      this.player.score.toString(),
      this.width / 2 - 100 - 55,
      this.height / 2,
    );
    // Opponent score
    ctx.font = "100px monospace";
    ctx.fillStyle = "#555";
    ctx.fillText(
      this.opponent.score.toString(),
      this.width / 2 + 100,
      this.height / 2,
    );
    // Ball
    this.ball.render(ctx);
    // Player
    this.player.render(ctx);
    // Opponent
    this.opponent.render(ctx);
  }
}
