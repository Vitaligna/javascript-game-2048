'use strict';

const Game = require('../modules/Game.class');
const { SELECTORS, BUTTON_TEXT, STATUS, KEYS } = require('./constants');

const game = new Game();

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

      cells[index].textContent = value === 0 ? '' : value;
      cells[index].className = 'field-cell';

      if (value !== 0) {
        cells[index].classList.add(`field-cell--${value}`);
        cells[index].classList.add('tile-appear');
      }

      index++;
    }
  }

  const scoreElement = document.querySelector(SELECTORS.SCORE);

  scoreElement.textContent = score;

  const messageWin = document.querySelector(SELECTORS.MESSAGE_WIN);
  const messageLose = document.querySelector(SELECTORS.MESSAGE_LOSE);
  const messageStart = document.querySelector(SELECTORS.MESSAGE_START);

  if (status === STATUS.WIN) {
    messageWin.classList.remove('hidden');
  } else if (status === STATUS.LOSE) {
    messageLose.classList.remove('hidden');
  } else {
    messageStart.classList.add('hidden');
    messageLose.classList.add('hidden');
  }
}

const button = document.querySelector(SELECTORS.BUTTON);

button.addEventListener('click', () => {
  const buttonText = button.textContent;

  if (buttonText === BUTTON_TEXT.START) {
    game.start();

    button.textContent = BUTTON_TEXT.RESTART;
    button.classList.replace('start', 'restart');

    render();
  } else {
    game.restart();
    game.start();

    render();
  }
});

document.addEventListener('keydown', (e) => {
  if (game.getStatus() !== STATUS.PLAYING) {
    return;
  }

  switch (e.key) {
    case KEYS.RIGHT:
      game.moveRight();
      break;

    case KEYS.LEFT:
      game.moveLeft();
      break;

    case KEYS.UP:
      game.moveUp();
      break;

    case KEYS.DOWN:
      game.moveDown();
      break;
  }

  render();
});
