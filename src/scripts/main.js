'use strict';

const Game = require('../modules/Game.class');
const { SELECTORS, BUTTON_TEXT, STATUS, KEYS } = require('./constants');

const game = new Game();
let previousBoard = null;

function render() {
  const gameBoard = game.getState();
  const score = game.getScore();
  const status = game.getStatus();

  const table = document.querySelector(SELECTORS.TABLE);
  const cells = table.getElementsByTagName(SELECTORS.CELLS);

  let index = 0;

  for (let row = 0; row < gameBoard.length; row++) {
    for (let col = 0; col < gameBoard[row].length; col++) {
      const value = gameBoard[row][col];
      const prevValue = previousBoard ? previousBoard[row][col] : 0;

      const cell = cells[index];

      cell.textContent = value === 0 ? '' : value;

      cell.className = 'field-cell';

      if (value !== 0) {
        cell.classList.add(`field-cell--${value}`);

        if (prevValue === 0) {
          cell.classList.add('tile-appear');
        }

        if (prevValue !== 0 && value !== prevValue) {
          cell.classList.add('tile-merge');
        }
      }

      index++;
    }
  }

  previousBoard = gameBoard.map((row) => [...row]);

  const scoreElement = document.querySelector(SELECTORS.SCORE);

  scoreElement.textContent = score;

  const messageWin = document.querySelector(SELECTORS.MESSAGE_WIN);
  const messageLose = document.querySelector(SELECTORS.MESSAGE_LOSE);
  const messageStart = document.querySelector(SELECTORS.MESSAGE_START);

  if (status === STATUS.WIN) {
    messageWin.classList.remove('hidden');
  } else if (status === STATUS.LOSE) {
    messageLose.classList.remove('hidden');
  } else if (status === STATUS.PLAYING) {
    messageWin.classList.add('hidden');
    messageLose.classList.add('hidden');
    messageStart.classList.add('hidden');
  }
}

const button = document.querySelector(SELECTORS.BUTTON);

button.addEventListener('click', () => {
  if (button.textContent === BUTTON_TEXT.START) {
    game.start();
    button.textContent = BUTTON_TEXT.RESTART;
    button.classList.replace('start', 'restart');
  } else {
    game.restart();
    game.start();
  }
  previousBoard = null;
  render();
});

document.addEventListener('keydown', (e) => {
  if (game.getStatus() !== STATUS.PLAYING) {
    return;
  }

  const keyMap = {
    [KEYS.RIGHT]: () => game.moveRight(),
    [KEYS.LEFT]: () => game.moveLeft(),
    [KEYS.UP]: () => game.moveUp(),
    [KEYS.DOWN]: () => game.moveDown(),
  };

  if (keyMap[e.key]) {
    keyMap[e.key]();
    render();
  }
});
