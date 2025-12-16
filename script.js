'use strict';
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');
const score0 = document.querySelector('#score--0');
const score1 = document.querySelector('#score--1');
const rollbtn = document.querySelector('.btn--roll');
const holdbtn = document.querySelector('.btn--hold');
const newbtn = document.querySelector('.btn--new');
const dice = document.querySelector('.dice');
const current0 = document.querySelector('#current--0');
const current1 = document.querySelector('#current--1');
let score = [0, 0];
score0.textContent = 0;
score1.textContent = 0;
dice.classList.add('hidden');
let activeplayer = 0;
let currentscore = 0;
let playing = true;

rollbtn.addEventListener('click', function () {
  if (playing) {
    const numb = Math.trunc(Math.random() * 6 + 1);
    console.log(numb);
    dice.classList.remove('hidden');
    dice.src = `dice-${numb}.png`;
    if (numb === 1) {
      currentscore = 0;
      document.querySelector(`#current--${activeplayer}`).textContent = 0;
      activeplayer = activeplayer == 0 ? 1 : 0;
      player0.classList.toggle('player--active');
      player1.classList.toggle('player--active');
    } else {
      currentscore += numb;
      document.querySelector(`#current--${activeplayer}`).textContent =
        currentscore;
    }
  }
});

holdbtn.addEventListener('click', function () {
  if (playing) {
    score[activeplayer] += currentscore;
    document.querySelector(`#score--${activeplayer}`).textContent =
      score[activeplayer];
    if (score[activeplayer] >= 100) {
      document
        .querySelector(`.player--${activeplayer}`)
        .classList.add('player--winner');

      playing = false;
      dice.classList.add('hidden');
      currentscore = 0;
      document.querySelector(`#current--${activeplayer}`).textContent = 0;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    }
    currentscore = 0;
    document.querySelector(`#current--${activeplayer}`).textContent = 0;
    activeplayer = activeplayer == 0 ? 1 : 0;
    player0.classList.toggle('player--active');
    player1.classList.toggle('player--active');
  }
});

newbtn.addEventListener('click', function () {
  score = [0, 0];
  score0.textContent = 0;
  score1.textContent = 0;
  current0.textContent = 0;
  current1.textContent = 0;
  dice.classList.add('hidden');

  activeplayer = 0;
  currentscore = 0;
  playing = true;
  player0.classList.remove('player--winner');
  player1.classList.remove('player--winner');
  player1.classList.remove('player--active');
  player0.classList.add('player--active');
});
