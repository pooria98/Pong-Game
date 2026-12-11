import "./style.css";
import { Game } from "./Game";

const gameMenu = document.querySelector(".game-menu") as HTMLDivElement;
const startButton = document.getElementById(
  "start-button",
) as HTMLButtonElement;

startButton.onclick = () => {
  gameMenu.style.display = "none";
  const canvas = document.createElement("canvas");
  canvas.textContent = "Canvas is not supported on this browser";
  canvas.width = 1000;
  canvas.height = 600;
  document.body.appendChild(canvas);
  const game = new Game(canvas);
  game.start();
};
