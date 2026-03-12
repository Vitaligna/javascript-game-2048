import { SELECTORS, BUTTON_TEXT, STATUS, KEYS, CLASSES } from './constants.js';

import Game from '../modules/Game.class.js';

const game = new Game();
let previousBoard = [];

const table = document.querySelector(SELECTORS.TABLE);
const cells = table.getElementsByTagName(SELECTORS.CELLS);
const scoreElement = document.querySelector(SELECTORS.SCORE);
const button = document.querySelector(SELECTORS.BUTTON);

const messageWin = document.querySelector(SELECTORS.MESSAGE_WIN);
const messageLose = document.querySelector(SELECTORS.MESSAGE_LOSE);
const messageStart = document.querySelector(SELECTORS.MESSAGE_START);

function render() {
  const board = game.getState();
  const score = game.getScore();
  const status = game.getStatus();

  let index = 0;

  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      const value = board[row][col];
      const prevValue = previousBoard[row] ? previousBoard[row][col] : 0;

      const cell = cells[index];

      cell.textContent = value === 0 ? '' : value;
      cell.className = CLASSES.CELL;

      if (value !== 0) {
        cell.classList.add(`${CLASSES.CELL}--${value}`);

        if (prevValue === 0) {
          cell.classList.add(CLASSES.CELL_NEW);
        }

        if (prevValue !== 0 && prevValue !== value) {
          cell.classList.add(CLASSES.CELL_MERGED);
        }
      }

      index++;
    }
  }

  previousBoard = board.map((row) => [...row]);

  scoreElement.textContent = score;

  messageWin.classList.add(CLASSES.HIDDEN);
  messageLose.classList.add(CLASSES.HIDDEN);

  if (status === STATUS.WIN) {
    messageWin.classList.remove(CLASSES.HIDDEN);
  }

  if (status === STATUS.LOSE) {
    messageLose.classList.remove(CLASSES.HIDDEN);
  }

  if (status === STATUS.PLAYING) {
    messageStart.classList.add(CLASSES.HIDDEN);
  }
}

button.addEventListener('click', () => {
  if (button.textContent === BUTTON_TEXT.START) {
    game.start();

    button.textContent = BUTTON_TEXT.RESTART;
    button.classList.replace(CLASSES.BUTTON_START, CLASSES.BUTTON_RESTART);
  } else {
    game.restart();
    game.start();
  }

  previousBoard = [];
  render();
});

document.addEventListener('keydown', (e) => {
  if (game.getStatus() !== STATUS.PLAYING) {
    return;
  }

  const actions = {
    [KEYS.LEFT]: () => game.moveLeft(),
    [KEYS.RIGHT]: () => game.moveRight(),
    [KEYS.UP]: () => game.moveUp(),
    [KEYS.DOWN]: () => game.moveDown(),
  };

  if (actions[e.key]) {
    actions[e.key]();
    render();
  }
});
