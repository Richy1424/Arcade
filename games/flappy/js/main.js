
var game = new Phaser.Game(288, 505, Phaser.CANVAS, 'game');

// Font data is embedded so the game also works when index.html is opened straight from a folder
var FONT_XML = '<font>\n  <info face="04b_19" size="72" bold="0" italic="0" charset="" unicode="" stretchH="100" smooth="1" aa="1" padding="2,2,2,2" spacing="0,0" outline="0"/>\n  <common lineHeight="72" base="62" scaleW="399" scaleH="512" pages="1" packed="0"/>\n  <pages>\n    <page id="0" file="flappyfont.png"/>\n  </pages>\n  <chars count="63">\n    <char id="97" x="2" y="2" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="98" x="2" y="67" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="99" x="2" y="132" width="42" height="58" xoffset="-3" yoffset="5" xadvance="41" page="0" chnl="15"/>\n    <char id="100" x="2" y="192" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="101" x="2" y="257" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="102" x="2" y="322" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="103" x="2" y="387" width="42" height="63" xoffset="-3" yoffset="10" xadvance="41" page="0" chnl="15"/>\n    <char id="104" x="46" y="2" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="105" x="46" y="67" width="22" height="63" xoffset="-3" yoffset="0" xadvance="21" page="0" chnl="15"/>\n    <char id="106" x="46" y="132" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="107" x="70" y="67" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="108" x="90" y="2" width="22" height="63" xoffset="-3" yoffset="0" xadvance="21" page="0" chnl="15"/>\n    <char id="109" x="2" y="452" width="63" height="58" xoffset="-3" yoffset="5" xadvance="62" page="0" chnl="15"/>\n    <char id="110" x="46" y="197" width="42" height="58" xoffset="-3" yoffset="5" xadvance="41" page="0" chnl="15"/>\n    <char id="111" x="46" y="257" width="42" height="58" xoffset="-3" yoffset="5" xadvance="41" page="0" chnl="15"/>\n    <char id="112" x="46" y="317" width="42" height="63" xoffset="-3" yoffset="10" xadvance="41" page="0" chnl="15"/>\n    <char id="113" x="46" y="382" width="42" height="63" xoffset="-3" yoffset="10" xadvance="41" page="0" chnl="15"/>\n    <char id="114" x="67" y="447" width="42" height="58" xoffset="-3" yoffset="5" xadvance="41" page="0" chnl="15"/>\n    <char id="115" x="90" y="132" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="116" x="114" y="2" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="117" x="114" y="67" width="42" height="58" xoffset="-3" yoffset="5" xadvance="41" page="0" chnl="15"/>\n    <char id="118" x="90" y="197" width="42" height="58" xoffset="-3" yoffset="5" xadvance="41" page="0" chnl="15"/>\n    <char id="119" x="90" y="257" width="63" height="58" xoffset="-3" yoffset="5" xadvance="62" page="0" chnl="15"/>\n    <char id="120" x="134" y="127" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="121" x="134" y="192" width="42" height="63" xoffset="-3" yoffset="10" xadvance="41" page="0" chnl="15"/>\n    <char id="122" x="158" y="2" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="65" x="90" y="317" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="66" x="90" y="382" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="67" x="111" y="447" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="68" x="134" y="317" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="69" x="134" y="382" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="70" x="155" y="447" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="71" x="178" y="67" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="72" x="202" y="2" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="73" x="178" y="132" width="22" height="63" xoffset="-3" yoffset="0" xadvance="21" page="0" chnl="15"/>\n    <char id="74" x="178" y="197" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="75" x="202" y="132" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="76" x="222" y="67" width="32" height="63" xoffset="-3" yoffset="0" xadvance="31" page="0" chnl="15"/>\n    <char id="77" x="246" y="2" width="63" height="63" xoffset="-3" yoffset="0" xadvance="62" page="0" chnl="15"/>\n    <char id="78" x="178" y="262" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="79" x="178" y="327" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="80" x="199" y="392" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="81" x="222" y="197" width="42" height="68" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="82" x="246" y="132" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="83" x="256" y="67" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="84" x="222" y="267" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="85" x="243" y="332" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="86" x="243" y="397" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="87" x="266" y="197" width="63" height="63" xoffset="-3" yoffset="0" xadvance="62" page="0" chnl="15"/>\n    <char id="88" x="290" y="132" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="89" x="300" y="67" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="90" x="311" y="2" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="58" x="199" y="462" width="22" height="42" xoffset="-3" yoffset="10" xadvance="21" page="0" chnl="15"/>\n    <char id="49" x="266" y="262" width="27" height="63" xoffset="-3" yoffset="0" xadvance="26" page="0" chnl="15"/>\n    <char id="50" x="287" y="327" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="51" x="295" y="262" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="52" x="331" y="197" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="53" x="334" y="132" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="54" x="344" y="67" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="55" x="355" y="2" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="56" x="287" y="392" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="57" x="331" y="327" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="48" x="339" y="262" width="42" height="63" xoffset="-3" yoffset="0" xadvance="41" page="0" chnl="15"/>\n    <char id="32" x="0" y="0" width="0" height="0" xoffset="-3" yoffset="0" xadvance="31" page="0" chnl="15"/>\n  </chars>\n</font>';

// Revamp: best score is remembered between visits (never crashes if storage is blocked)
function loadBest(){ try { return +localStorage.getItem('flappy_best') || 0; } catch(e) { return 0; } }
function saveBest(n){ try { localStorage.setItem('flappy_best', n); } catch(e) {} }

game.States = {};

game.States.boot = function() {
    this.preload = function() {
    	if(typeof(GAME) !== "undefined") {
    		this.load.baseURL = GAME + "/";
    	}
        // Revamp: fit any screen/frame, keep the pixel art crisp
        this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL;
        this.scale.refresh();
        game.load.image('loading', 'assets/preloader.gif');
    };
    this.create = function() {
        game.stage.smoothed = false;
        Phaser.Canvas.setImageRenderingCrisp(game.canvas);
        game.state.start('preload');
    };
};

game.States.preload = function() {
    this.preload = function() {
        var preloadSprite = game.add.sprite(34, game.height/2, 'loading');
        game.load.setPreloadSprite(preloadSprite);
        game.load.image('background', 'assets/background.png');
        game.load.image('ground', 'assets/ground.png');
        game.load.image('title', 'assets/title.png');
        game.load.spritesheet('bird', 'assets/bird.png', 34, 24, 3);
        game.load.image('btn', 'assets/start-button.png');
        game.load.spritesheet('pipe', 'assets/pipes.png', 54, 320, 2);
        game.load.bitmapFont('flappy_font', 'assets/fonts/flappyfont/flappyfont.png', null, FONT_XML);
        game.load.image('play_tip', 'assets/instructions.png');
        game.load.spritesheet('medals', 'assets/medals.png', 44, 44, 2, 0, 4);
        game.load.audio('fly_sound', 'assets/flap.wav');
        game.load.audio('score_sound', 'assets/score.wav');
        game.load.audio('hit_pipe_sound', 'assets/pipe-hit.wav');
        game.load.audio('hit_ground_sound', 'assets/ouch.wav');
        game.load.image('ready_text', 'assets/get-ready.png');
        game.load.image('game_over', 'assets/gameover.png');
        game.load.image('score_board', 'assets/scoreboard.png');
    };
    this.create = function() {
        game.state.start('menu');
    };
};

game.States.menu = function() {
    this.create = function() {
        var bg = game.add.tileSprite(0, 0, game.width, game.height, 'background');
        var ground = game.add.tileSprite(0, game.height-112, game.width, 112, 'ground');
        bg.autoScroll(-10 ,0);
        ground.autoScroll(-100 ,0);
        var titleGroup = game.add.group();
        titleGroup.create(0, 0, 'title');
        var bird = titleGroup.create(190, 10, 'bird');
        bird.animations.add('fly');
        bird.animations.play('fly', 12, true);
        titleGroup.x = 35;
        titleGroup.y = 100;
        game.add.tween(titleGroup).to({y: 120}, 1000, null, true, 0, Number.MAX_VALUE, true);
        var btn = game.add.button(game.width/2, game.height/2, 'btn', function() {
            game.state.start('play');
        });
        btn.anchor.setTo(0.5, 0.5);
    };
};

game.States.play = function() {
    this.create = function() {
        this.bg = game.add.tileSprite(0, 0, game.width, game.height, 'background');
        this.pipeGroup = game.add.group();
        this.pipeGroup.enableBody = true;
        this.ground = game.add.tileSprite(0, game.height-112, game.width, 112, 'ground');
        this.bird = game.add.sprite(50, 150, 'bird');
        this.bird.animations.add('fly');
        this.bird.animations.play('fly', 12, true);
        this.bird.anchor.setTo(0.5, 0.5);
        game.physics.enable(this.bird, Phaser.Physics.ARCADE);
        this.bird.body.gravity.y = 0;
        game.physics.enable(this.ground, Phaser.Physics.ARCADE);
        this.ground.body.immovable = true;
        this.soundFly = game.add.sound('fly_sound');
		this.soundScore = game.add.sound('score_sound');
		this.soundHitPipe = game.add.sound('hit_pipe_sound');
		this.soundHitGround = game.add.sound('hit_ground_sound');
        this.scoreText = game.add.bitmapText(game.world.centerX - 20, 30, 'flappy_font', '0', 36);
        this.readyText = game.add.image(game.width/2, 40, 'ready_text');
        this.playTip = game.add.image(game.width/2, 300, 'play_tip');
        this.readyText.anchor.setTo(0.5, 0);
        this.playTip.anchor.setTo(0.5, 0);
        this.hasStarted = false;
        game.time.events.loop(900, this.generatePipes, this);
        game.time.events.stop(false);
        game.input.onDown.addOnce(this.startGame, this);
        // Revamp: keyboard controls (Space / Up / W flap, Enter or Space to retry, M mutes)
        game.input.keyboard.addKeyCapture([Phaser.Keyboard.SPACEBAR, Phaser.Keyboard.UP]);
        [Phaser.Keyboard.SPACEBAR, Phaser.Keyboard.UP, Phaser.Keyboard.W, Phaser.Keyboard.ENTER].forEach(function(code) {
            game.input.keyboard.addKey(code).onDown.add(this.keyAction, this);
        }, this);
        game.input.keyboard.addKey(Phaser.Keyboard.M).onDown.add(function() { game.sound.mute = !game.sound.mute; });
    };
    this.keyAction = function() {
        if(!this.hasStarted) { this.startGame(); return; }
        if(!this.gameIsOver) { this.fly(); return; }
        if(this.gameOverGroup) game.state.start('play');
    };
    this.update = function() {
        if(!this.hasStarted) return;
        game.physics.arcade.collide(this.bird, this.ground, this.hitGround, null, this);
        game.physics.arcade.overlap(this.bird, this.pipeGroup, this.hitPipe, null, this);
        if(!this.bird.inWorld) this.hitCeil();
        if(this.bird.angle < 90) this.bird.angle += 2.5;
        this.pipeGroup.forEachExists(this.checkScore, this);
    };
    this.generatePipes = function() {
        var gap = Math.max(120, 150 - (this.score || 0) * 2); // gap shrinks as you score
        var difficulty = 100; // difficulty越大越简单
        var position = 50 + Math.floor((505 - 112 - difficulty - gap) * Math.random());
        var topPipeY = position - 320;
        var bottomPipeY = position + gap;
        if(this.resetPipe(topPipeY, bottomPipeY)) return;
        var topPipe = game.add.sprite(game.width, topPipeY, 'pipe', 0, this.pipeGroup);
        var bottomPipe = game.add.sprite(game.width, bottomPipeY, 'pipe', 1, this.pipeGroup);
        this.pipeGroup.setAll('checkWorldBounds', true);
        this.pipeGroup.setAll('outOfBoundsKill', true);
        this.pipeGroup.setAll('body.velocity.x', -this.gameSpeed);
    };
    this.startGame = function() {
        if(this.hasStarted) return;
        this.gameSpeed = 200;
        this.gameIsOver = false;
        this.hasHitGround = false;
        this.hasStarted = true;
        this.score = 0;
        this.bg.autoScroll(-(this.gameSpeed/10), 0);
        this.ground.autoScroll(-this.gameSpeed, 0);
        this.bird.body.gravity.y = 1150;
        this.readyText.destroy();
        this.playTip.destroy();
        game.input.onDown.add(this.fly, this);
        game.time.events.start();
    };
    this.stopGame = function() {
		this.bg.stopScroll();
		this.ground.stopScroll();
		this.pipeGroup.forEachExists(function(pipe) {
			pipe.body.velocity.x = 0;
		}, this);
		this.bird.animations.stop('fly', 0);
		game.input.onDown.remove(this.fly, this);
		game.time.events.stop(true);
	};
    this.fly = function() {
        this.bird.body.velocity.y = -350;
        game.add.tween(this.bird).to({angle: -30}, 100, null, true, 0, 0, false);
        this.soundFly.play();
    };
    this.hitCeil = function() {
		this.soundHitPipe.play();
		this.gameOver();
	};
    this.hitPipe = function() {
		if(this.gameIsOver) return;
		this.soundHitPipe.play();
		this.gameOver();
	};
    this.hitGround = function() {
		if(this.hasHitGround) return;
		this.hasHitGround = true;
		this.soundHitGround.play();
		this.gameOver(true);
	};
    this.gameOver = function(show_text) {
		this.gameIsOver = true;
		this.stopGame();
		if(show_text) this.showGameOverText();
	};
    this.showGameOverText = function() {
		this.scoreText.destroy();
		game.bestScore = Math.max(game.bestScore || 0, loadBest());
		if(this.score > game.bestScore) { game.bestScore = this.score; saveBest(this.score); }
		this.gameOverGroup = game.add.group();
		var gameOverText = this.gameOverGroup.create(game.width/2, 0, 'game_over');
		var scoreboard = this.gameOverGroup.create(game.width/2, 70, 'score_board');
		var currentScoreText = game.add.bitmapText(game.width/2 + 60, 105, 'flappy_font', this.score+'', 20, this.gameOverGroup);
		var bestScoreText = game.add.bitmapText(game.width/2 + 60, 153, 'flappy_font', game.bestScore+'', 20, this.gameOverGroup);
		// Revamp: medal at 10+ points (silver), 30+ points (gold)
		if(this.score >= 10) {
			var medal = game.add.sprite(78, 138, 'medals', this.score >= 30 ? 1 : 0, this.gameOverGroup);
			medal.anchor.setTo(0.5, 0.5);
		}
		var replayBtn = game.add.button(game.width/2, 210, 'btn', function() {
			game.state.start('play');
		}, this, null, null, null, null, this.gameOverGroup);
		gameOverText.anchor.setTo(0.5, 0);
		scoreboard.anchor.setTo(0.5, 0);
		replayBtn.anchor.setTo(0.5, 0);
		this.gameOverGroup.y = 30;
	};
    this.resetPipe = function(topPipeY, bottomPipeY) {
        var i = 0;
        this.pipeGroup.forEachDead(function(pipe) {
            if(pipe.y <= 0) {
                pipe.reset(game.width, topPipeY);
                pipe.hasScored = false;
            } else {
                pipe.reset(game.width, bottomPipeY);
            }
            pipe.body.velocity.x = -this.gameSpeed;
            i++;
        }, this);
        return i == 2;
    };
    this.checkScore = function(pipe) {
        if(!pipe.hasScored && pipe.y <= 0 && pipe.x <= this.bird.x - 17 - 54) {
            pipe.hasScored = true;
            this.scoreText.text = ++this.score;
            this.soundScore.play();
            return true; 
        }
        return false;
    };
};

game.state.add('boot', game.States.boot);
game.state.add('preload', game.States.preload);
game.state.add('menu', game.States.menu);
game.state.add('play', game.States.play);

game.state.start('boot');