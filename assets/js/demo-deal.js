/* Ukázka enginu: rozdání čtyř rukou na stránce hry. Texty se vkládají přes textContent. */
(function () {
  'use strict';
  var lang = document.documentElement.lang === 'cs' ? 'cs' : 'en';
  var NAMES = {
    cs: { N: 'Sever', E: 'Východ', S: 'Jih', W: 'Západ', pts: 'bodů' },
    en: { N: 'North', E: 'East', S: 'South', W: 'West', pts: 'points' }
  }[lang];
  var SYMBOL = { S: '♠', H: '♥', D: '♦', C: '♣' };

  var board = document.getElementById('board');
  var seedInput = document.getElementById('seed');
  var info = document.getElementById('seed-info');

  function show(seed) {
    var d = Bridgester.deal(seed);
    board.textContent = '';
    Bridgester.SEATS.forEach(function (seat) {
      var hand = d[seat];
      var box = document.createElement('div');
      box.className = 'seat seat-' + seat;

      var h = document.createElement('h3');
      h.appendChild(document.createTextNode(NAMES[seat] + ' '));
      var pts = document.createElement('span');
      pts.className = 'pts';
      pts.textContent = '(' + Bridgester.hcp(hand) + ' ' + NAMES.pts + ')';
      h.appendChild(pts);
      box.appendChild(h);

      var suits = Bridgester.bySuit(hand);
      Bridgester.SUITS.forEach(function (s) {
        var line = document.createElement('div');
        line.className = 'suit' + (s === 'H' || s === 'D' ? ' red' : '');
        var cards = suits[s].replace(/T/g, '10').split('').join(' ').replace(/1 0/g, '10');
        line.textContent = SYMBOL[s] + ' ' + (cards || '–');
        box.appendChild(line);
      });
      board.appendChild(box);
    });
    info.textContent = (lang === 'cs' ? 'Číslo rozdání: ' : 'Deal number: ') + d.seed;
  }

  document.getElementById('deal').addEventListener('click', function () {
    var v = parseInt(seedInput.value, 10);
    if (isNaN(v)) { v = Math.floor(Math.random() * 1000000); }
    seedInput.value = v;
    show(v);
  });

  show(1);
})();
