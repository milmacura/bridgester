/*
 * Bridgester engine – fáze A (základ pravidel pro výuku a hru u jednoho stolu)
 * Zatím umí: balíček karet, míchání se "seedem" (stejné číslo = stejné rozdání),
 * rozdání 4 rukou, počet bodů (HCP), rozložení barev a zápis ruky.
 * Dražba, hra zdvihů a skórování přibudou v dalších krocích.
 */
(function (global) {
  'use strict';

  var SUITS = ['S', 'H', 'D', 'C'];          // piky, srdce, káry, kříže
  var RANKS = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
  var SEATS = ['N', 'E', 'S', 'W'];
  var HCP = { A: 4, K: 3, Q: 2, J: 1 };

  // Malý, rychlý a opakovatelný generátor náhodných čísel (mulberry32).
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function newDeck() {
    var deck = [];
    SUITS.forEach(function (s) {
      RANKS.forEach(function (r) { deck.push({ suit: s, rank: r }); });
    });
    return deck;
  }

  function shuffle(deck, seed) {
    var rand = rng(seed);
    var d = deck.slice();
    for (var i = d.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = d[i]; d[i] = d[j]; d[j] = tmp;
    }
    return d;
  }

  function sortHand(hand) {
    return hand.slice().sort(function (x, y) {
      var si = SUITS.indexOf(x.suit) - SUITS.indexOf(y.suit);
      return si !== 0 ? si : RANKS.indexOf(x.rank) - RANKS.indexOf(y.rank);
    });
  }

  // Rozdání: vrací { N: [...], E: [...], S: [...], W: [...] }, každá ruka 13 karet.
  function deal(seed) {
    if (typeof seed !== 'number' || !isFinite(seed)) {
      seed = Math.floor(Math.random() * 4294967295);
    }
    var deck = shuffle(newDeck(), seed);
    var hands = { seed: seed };
    SEATS.forEach(function (seat, i) {
      hands[seat] = sortHand(deck.slice(i * 13, i * 13 + 13));
    });
    return hands;
  }

  function hcp(hand) {
    return hand.reduce(function (sum, c) { return sum + (HCP[c.rank] || 0); }, 0);
  }

  // Počet karet v každé barvě, např. { S: 4, H: 3, D: 3, C: 3 }
  function shape(hand) {
    var out = { S: 0, H: 0, D: 0, C: 0 };
    hand.forEach(function (c) { out[c.suit]++; });
    return out;
  }

  // Ruka jako text po barvách, např. { S: "AK95", H: "Q72", D: "J8", C: "T643" }
  function bySuit(hand) {
    var out = { S: '', H: '', D: '', C: '' };
    hand.forEach(function (c) { out[c.suit] += c.rank; });
    return out;
  }

  global.Bridgester = {
    SUITS: SUITS, RANKS: RANKS, SEATS: SEATS,
    newDeck: newDeck, shuffle: shuffle, deal: deal,
    hcp: hcp, shape: shape, bySuit: bySuit
  };
})(window);
