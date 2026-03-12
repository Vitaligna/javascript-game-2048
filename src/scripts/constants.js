'use strict';

const SELECTORS = {
  TABLE: 'table',
  CELLS: 'td',
  SCORE: '.game-score',
  BUTTON: '.button',
  MESSAGE_WIN: '.message-win',
  MESSAGE_LOSE: '.message-lose',
  MESSAGE_START: '.message-start',
};

const BUTTON_TEXT = {
  START: 'Start',
  RESTART: 'Restart',
};

const STATUS = {
  PLAYING: 'playing',
  WIN: 'win',
  LOSE: 'lose',
};

const KEYS = {
  RIGHT: 'ArrowRight',
  LEFT: 'ArrowLeft',
  UP: 'ArrowUp',
  DOWN: 'ArrowDown',
};

module.exports = {
  SELECTORS,
  BUTTON_TEXT,
  STATUS,
  KEYS,
};
