const container = document.querySelector("#container");
const button = document.querySelector("#grid-size");

let numSquares = 16;
let opacity = 1;

button.addEventListener("click", () => {
  do {
    const input = prompt("How many squares per side should the grid have?");

    if (input === "" || input === null) return;

    numSquares = Number(input);
  } while (Number.isNaN(numSquares) || numSquares < 1 || numSquares > 100);

  container.replaceChildren();

  createGrid(numSquares);
});

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(gridSize) {
  for (let i = 0; i < gridSize ** 2; i++) {
    const div = document.createElement("div");

    div.classList.add("square");
    div.style.height = `${100 / gridSize}%`;

    container.appendChild(div);

    div.addEventListener("mouseenter", () => {
      div.style.backgroundColor = getRandomColor();
      div.style.opacity = opacity;

      if (opacity > 0) {
        opacity -= 0.1;
      }
    });
  }
}

createGrid(16);
