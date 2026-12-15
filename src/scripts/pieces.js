/* pieces.js: original piece artwork as an SVG sprite (45x45 grid). */
(function (root) {
  'use strict';
  var SHAPES = {
    p: '<path class="b" d="M22.5 9.5a4.6 4.6 0 0 0-3.7 7.3 6.2 6.2 0 0 0-2.6 5c0 2 .9 3.7 2.4 4.9-3.3 1.4-7.1 5-7.1 10.8h22c0-5.8-3.8-9.4-7.1-10.8a6.2 6.2 0 0 0 2.4-4.9 6.2 6.2 0 0 0-2.6-5 4.6 4.6 0 0 0-3.7-7.3z"/>' +
       '<path class="d" d="M18.6 26.9h7.8"/>',
    r: '<path class="b" d="M11.5 9h4.2v3.2h4.4V9h4.8v3.2h4.4V9h4.2v6l-3 2.6H14.5l-3-2.6z"/>' +
       '<path class="b" d="M14.5 17.6h16l1 13.4h-18z"/>' +
       '<path class="b" d="M12 31h21l1.6 3.6H10.4z"/>' +
       '<path class="b" d="M9 34.6h27V39H9z"/>' +
       '<path class="d" d="M14.5 17.6h16M13.5 31h18"/>',
    b: '<circle class="b" cx="22.5" cy="7.6" r="2.6"/>' +
       '<path class="b" d="M22.5 10.2c-5.2 3.9-8.4 9.3-8.4 14.2 0 3.3 1.8 5.5 4.2 6.6h8.4c2.4-1.1 4.2-3.3 4.2-6.6 0-4.9-3.2-10.3-8.4-14.2z"/>' +
       '<path class="b" d="M16.4 31h12.2v3.4H16.4z"/>' +
       '<path class="b" d="M9.5 39c2.2-2.6 6.6-4.6 13-4.6s10.8 2 13 4.6z"/>' +
       '<path class="d" d="M25.8 16.5l-4.6 6.3M20.3 26.5h4.4M22.5 24.3v4.4"/>',
    n: '<path class="b" d="M14 37c-.4-4 .8-7.1 3.4-9.6 1.4-1.4 2.4-2.6 2.8-4.3-1.6 1.2-3.6 1.6-5.4 1.4-1.4 1.2-3.1 1.6-4.4.8-1.2-.7-1.6-2-1-3.4l5-7.7c.8-1.3 1.9-2.3 3.2-3l.6-4.4 2.7 3 1.4-3.6 2.2 3.8c5.6.8 10.4 5.6 11.5 13 .8 5.4.2 10.6-.8 14.8z"/>' +
       '<path class="b" d="M10.5 37h24.5v3H10.5z"/>' +
       '<circle class="e" cx="17.6" cy="16.6" r="1.25"/>' +
       '<path class="d" d="M10.7 20.6l1.3.2M26.5 13.4c3 2.5 4.7 6.6 4.9 11.2"/>',
    q: '<circle class="b" cx="6.5" cy="12.5" r="2.3"/><circle class="b" cx="14.6" cy="9.3" r="2.3"/><circle class="b" cx="22.5" cy="8" r="2.3"/><circle class="b" cx="30.4" cy="9.3" r="2.3"/><circle class="b" cx="38.5" cy="12.5" r="2.3"/>' +
       '<path class="b" d="M9.5 27.5L6.8 14.6l6.4 9.2 1.3-12.4 4.8 11.7 3.2-12.6 3.2 12.6 4.8-11.7 1.3 12.4 6.4-9.2-2.7 12.9c-.4 1.5-1.2 2.9-2.2 3.9H11.7c-1-1-1.8-2.4-2.2-3.9z"/>' +
       '<path class="b" d="M11.7 31.4h21.6l1.2 3.4h-24z"/>' +
       '<path class="b" d="M9 34.8h27V39H9z"/>' +
       '<path class="d" d="M11 27.6c7.5-1.5 15.5-1.5 23 0"/>',
    k: '<path class="s" d="M22.5 5v7.2M19.2 8.4h6.6"/>' +
       '<path class="b" d="M22.5 13.5c-2.3 0-3.7 2.1-3.7 4.3 0 1.4.5 2.5 1.1 3.4-4.4-3.2-11.3-1.9-12.6 3.2-1.2 4.6 2.3 7.9 4.7 9.1h21c2.4-1.2 5.9-4.5 4.7-9.1-1.3-5.1-8.2-6.4-12.6-3.2.6-.9 1.1-2 1.1-3.4 0-2.2-1.4-4.3-3.7-4.3z"/>' +
       '<path class="b" d="M11.4 33.5h22.2l1.3 2.2H10.1z"/>' +
       '<path class="b" d="M9.5 35.7h26V39.5h-26z"/>' +
       '<path class="d" d="M22.5 21.5v11.6M13 27.4c6-1.6 13-1.6 19 0"/>'
  };
  var STYLE = {
    w: '.b{fill:#fbf8f0;stroke:#1d1d1b;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}.d{fill:none;stroke:#1d1d1b;stroke-width:1.2;stroke-linecap:round}.s{fill:none;stroke:#1d1d1b;stroke-width:2.2;stroke-linecap:round}.e{fill:#1d1d1b}',
    b: '.b{fill:#2a2826;stroke:#0e0d0c;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}.d{fill:none;stroke:#d9d2c3;stroke-width:1.1;stroke-linecap:round}.s{fill:none;stroke:#0e0d0c;stroke-width:2.2;stroke-linecap:round}.e{fill:#d9d2c3}'
  };
  function pieceSvg(color, type) {
    // each piece is its own small SVG with scoped classes (unique prefix per colour)
    var pre = 'cp' + color;
    var css = STYLE[color].replace(/\.(b|d|s|e)\{/g, function (_, c) { return '.' + pre + c + '{'; });
    var body = SHAPES[type].replace(/class="(b|d|s|e)"/g, function (_, c) { return 'class="' + pre + c + '"'; });
    return '<svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><style>' + css + '</style>' + body + '</svg>';
  }
  var cache = {};
  function get(color, type) {
    var k = color + type;
    if (!cache[k]) cache[k] = pieceSvg(color, type);
    return cache[k];
  }
  var NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  root.ChessPieces = { get: get, NAMES: NAMES };
})(typeof window !== 'undefined' ? window : this);
