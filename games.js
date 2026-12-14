/* ============================================================
   SITE SETTINGS - change the name, tagline and footer here.
   Colors live at the top of style.css (the :root / dark blocks).
   ============================================================ */
const SITE = {
  name: "Unblocked Arcade",
  tagline: "Seventeen quick games. No downloads, no sign-ups. Pick one and play.",
  footer: "Made with plain HTML, CSS and JavaScript. All games on this site are original and free to use."
};

/* ============================================================
   GAME LIST - the homepage builds itself from this array.
   To add a game:
   1. Make a folder games/<id>/ with an index.html (or use an embed URL).
   2. Put a thumbnail at images/<id>.svg (or .png/.jpg).
   3. Add one object below.
   Fields: id (letters/numbers/hyphens), title, category, description,
   thumb, path (your game) OR embed (a URL whose owner allows embedding),
   how (how to play), credit (REQUIRED for any game that isn't yours).
   ============================================================ */
const GAMES = [
  { id:"snake", title:"Snake", category:"Arcade", description:"Eat, grow, and don't bite yourself.", thumb:"images/snake.svg", path:"games/snake/index.html", how:"Arrow keys or WASD to steer. On a phone, swipe. Press Space or tap to restart.", credit:"Original game written for this site." },
  { id:"2048", title:"2048", category:"Puzzle", description:"Slide and merge tiles to reach 2048.", thumb:"images/2048.svg", path:"games/2048/index.html", how:"Tap Start Game, then use the arrow keys or swipe to slide every tile. Matching numbers merge. Tap the round arrow to restart.", credit:"2048 by channingbreeze (github.com/channingbreeze/games, MIT License), lightly modified for this site. Swipe helper by Vegard Hanssen (phaser-swipe, MIT). Built with Phaser 2.6.2 (MIT)." },
  { id:"pong", title:"Pong", category:"Classic", description:"The original paddle duel against the computer.", thumb:"images/pong.svg", path:"games/pong/index.html", how:"Move the mouse, drag a finger, or use Up/Down (W/S) to move your left paddle.", credit:"Original game written for this site." },
  { id:"tictactoe", title:"Tic-Tac-Toe", category:"Classic", description:"Beat the computer, if you can.", thumb:"images/tictactoe.svg", path:"games/tictactoe/index.html", how:"You are X. Click a square. Get three in a row to win.", credit:"Original game written for this site." },
  { id:"memory", title:"Memory Match", category:"Puzzle", description:"Flip cards and find all eight pairs.", thumb:"images/memory.svg", path:"games/memory/index.html", how:"Click two cards. If they match they stay face up. Clear the board in as few moves as you can.", credit:"Original game written for this site." },
  { id:"breakout", title:"Breakout", category:"Arcade", description:"Bounce the ball and smash every brick.", thumb:"images/breakout.svg", path:"games/breakout/index.html", how:"Mouse, touch drag, or Left/Right keys move the paddle. Click, tap or press Space to launch the ball. You have 3 lives.", credit:"Original game written for this site." },
  { id:"minesweeper", title:"Minesweeper", category:"Puzzle", description:"Clear the field without hitting a mine.", thumb:"images/minesweeper.svg", path:"games/minesweeper/index.html", how:"Click to reveal. Numbers show nearby mines. Right-click (or turn on Flag mode on a phone) to place a flag. Your first click is always safe.", credit:"Original game written for this site." },
  { id:"flappy", title:"Flappy Reborn", category:"Action", description:"Tap to flap through the pipes. Earn medals.", thumb:"images/flappy.svg", path:"games/flappy/index.html", how:"Click, tap, or press Space / Up / W to flap and to start. Dodge the pipes; the gaps get tighter as you score. Silver medal at 10 points, gold at 30. Enter or Space to retry, M to mute. Your best score is saved.", credit:"Flappy bird clone from channingbreeze/games (github.com/channingbreeze/games), included under that repo's MIT License and revamped for this site (keyboard controls, saved best score, silver and gold medals, scaling). Built with Phaser 2.6.2 (MIT)." },
  { id:"whack", title:"Whack-a-Mole", category:"Action", description:"30 seconds. How many can you whack?", thumb:"images/whack.svg", path:"games/whack/index.html", how:"Press Start, then click or tap each mole as it pops up.", credit:"Original game written for this site." },
  { id:"simon", title:"Simon Says", category:"Puzzle", description:"Watch the pattern, then repeat it.", thumb:"images/simon.svg", path:"games/simon/index.html", how:"Press Start and watch the colors. Repeat the pattern by clicking, or press keys 1-4.", credit:"Original game written for this site." },
  { id:"puzzle", title:"Picture Puzzle", category:"Puzzle", description:"Swap the tiles to rebuild the picture before time runs out.", thumb:"images/puzzle.svg", path:"games/puzzle/index.html", how:"Drag one tile onto another to swap them. Put all nine tiles in the right order before the bar runs out (15 seconds).", credit:"Picture Puzzle (pintu) from channingbreeze/games (github.com/channingbreeze/games), included under that repo's MIT License, lightly modified for this site. Built with Phaser 2.6.2 (MIT)." },
  { id:"obsidian", title:"Obsidian", category:"Action", description:"First-person wave shooter. Survive as long as you can.", thumb:"images/obsidian.svg", path:"games/obsidian/index.html", how:"Click to start and lock the mouse. WASD to move, mouse to aim, click or Space to shoot (arrow keys also turn). Esc pauses. Clear each wave of enemies to face a bigger one.", credit:"Obsidian, supplied by the site owner." },
  { id:"tetris", title:"Tetris", category:"Puzzle", description:"Stack the falling blocks and clear lines.", thumb:"images/tetris.svg", path:"games/tetris/index.html", how:"Left/Right or A/D to move, Up or W to rotate, Down to soft drop, Space to hard drop. P pauses, R restarts. On a phone, use the buttons under the board.", credit:"Original falling-block game written for this site." },
  { id:"connect4", title:"Connect Four", category:"Classic", description:"Drop discs and line up four in a row.", thumb:"images/connect4.svg", path:"games/connect4/index.html", how:"You are yellow. Click a column (or press 1-7) to drop a disc. The computer is red. Connect four to win. Press R for a new game.", credit:"Original game written for this site." },
  { id:"invaders", title:"Space Invaders", category:"Action", description:"Shoot the marching aliens before they land.", thumb:"images/invaders.svg", path:"games/invaders/index.html", how:"Left/Right or A/D to move. Space or Up to shoot. P pauses, R restarts. On a phone, drag to move and tap to shoot. Clear a wave to face a faster one.", credit:"Original game written for this site." },
  { id:"jumper", title:"Sky Jumper", category:"Arcade", description:"Bounce up the platforms and climb as high as you can.", thumb:"images/jumper.svg", path:"games/jumper/index.html", how:"Left/Right or A/D to steer. Space or Enter to start or retry. P pauses. On a phone, drag or tap a side to steer. Your best height is saved.", credit:"Original game written for this site." },
   { id:"Mantel", title:"Mantel Hub", category:"Classic", description:"A hub of games that claude won't add", thumb:"images/logo.png", path:"games/Mantle/index.html", how:"It a game hub I don't think you need a how to for this." }
  /* Example of an embedded third-party game (only if the owner allows embedding):
  ,{ id:"example", title:"Example", category:"Arcade", description:"...", thumb:"images/example.svg", embed:"https://example.com/game/", how:"...", credit:"Game by Name, license, link" }
  */
];
