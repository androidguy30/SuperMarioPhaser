// ============================================================
// Super Mario Demo — Phaser 3
// All sprites are procedurally generated (no external assets)
// ============================================================

const TILE = 32;
const LEVEL_H = 15;
const LEVEL_W = 220;

// ───────── device detection ─────────

function isTouchDevice() {
    return ('ontouchstart' in window) ||
           (navigator.maxTouchPoints > 0) ||
           (navigator.msMaxTouchPoints > 0);
}

// ───────── pixel-art drawing helpers ─────────

function px(ctx, data, palette) {
    for (let y = 0; y < data.length; y++) {
        for (let x = 0; x < data[y].length; x++) {
            const c = palette[data[y][x]];
            if (c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); }
        }
    }
}

function makeTextures(scene) {
    const R='#D00000', Br='#8C4A00', S='#FCBC3C', Bl='#0040C8', K='#000',
          W='#FFF', Gb='#804010', Gd='#C06020', Gt='#E0A060';

    // ── Mario stand 16×16 ──
    const _=0,r=1,b=2,s=3,o=4,y=5;
    const pal={0:null,1:R,2:Br,3:S,4:Bl,5:S};

    const mStand=[
        [_,_,_,_,_,r,r,r,r,r,_,_,_,_,_,_],
        [_,_,_,_,r,r,r,r,r,r,r,r,r,_,_,_],
        [_,_,_,_,b,b,b,s,s,_,s,_,_,_,_,_],
        [_,_,_,b,s,b,s,s,s,_,s,s,s,_,_,_],
        [_,_,_,b,s,b,b,s,s,s,_,s,s,s,_,_],
        [_,_,_,b,b,s,s,s,s,_,_,_,_,_,_,_],
        [_,_,_,_,_,s,s,s,s,s,s,s,_,_,_,_],
        [_,_,_,_,r,r,o,r,r,r,_,_,_,_,_,_],
        [_,_,_,r,r,r,o,r,r,o,r,r,r,_,_,_],
        [_,_,r,r,r,r,o,o,o,o,r,r,r,r,_,_],
        [_,_,s,s,r,o,y,o,o,y,o,r,s,s,_,_],
        [_,_,s,s,s,o,o,o,o,o,o,s,s,s,_,_],
        [_,_,s,s,o,o,o,o,o,o,o,o,s,s,_,_],
        [_,_,_,_,o,o,o,_,_,o,o,o,_,_,_,_],
        [_,_,_,b,b,b,_,_,_,_,b,b,b,_,_,_],
        [_,_,b,b,b,b,_,_,_,_,b,b,b,b,_,_],
    ];
    const mRun1=[
        [_,_,_,_,_,r,r,r,r,r,_,_,_,_,_,_],
        [_,_,_,_,r,r,r,r,r,r,r,r,r,_,_,_],
        [_,_,_,_,b,b,b,s,s,_,s,_,_,_,_,_],
        [_,_,_,b,s,b,s,s,s,_,s,s,s,_,_,_],
        [_,_,_,b,s,b,b,s,s,s,_,s,s,s,_,_],
        [_,_,_,b,b,s,s,s,s,_,_,_,_,_,_,_],
        [_,_,_,_,_,s,s,s,s,s,s,s,_,_,_,_],
        [_,_,_,r,r,r,o,r,r,_,_,_,_,_,_,_],
        [_,_,r,r,r,r,o,r,r,o,r,r,_,s,_,_],
        [_,_,r,r,r,r,o,o,o,o,r,r,s,s,_,_],
        [_,_,_,_,r,o,y,o,o,y,o,s,s,_,_,_],
        [_,_,_,_,o,o,o,o,o,o,s,s,_,_,_,_],
        [_,_,_,_,o,o,o,o,o,o,o,_,_,_,_,_],
        [_,_,_,_,_,_,o,o,o,_,_,_,_,_,_,_],
        [_,_,_,_,_,b,b,b,_,_,_,_,_,_,_,_],
        [_,_,_,_,_,_,b,b,b,_,_,_,_,_,_,_],
    ];
    const mRun2=[
        [_,_,_,_,_,r,r,r,r,r,_,_,_,_,_,_],
        [_,_,_,_,r,r,r,r,r,r,r,r,r,_,_,_],
        [_,_,_,_,b,b,b,s,s,_,s,_,_,_,_,_],
        [_,_,_,b,s,b,s,s,s,_,s,s,s,_,_,_],
        [_,_,_,b,s,b,b,s,s,s,_,s,s,s,_,_],
        [_,_,_,b,b,s,s,s,s,_,_,_,_,_,_,_],
        [_,_,_,_,_,s,s,s,s,s,s,s,_,_,_,_],
        [_,_,_,_,r,r,o,r,r,r,_,_,_,_,_,_],
        [s,_,r,r,r,r,o,r,r,o,r,r,r,_,_,_],
        [s,s,r,r,r,r,o,o,o,o,r,r,r,r,_,_],
        [_,s,s,r,o,y,o,o,y,o,r,_,_,_,_,_],
        [_,_,s,s,o,o,o,o,o,o,_,_,_,_,_,_],
        [_,_,_,o,o,o,o,o,o,o,_,_,_,_,_,_],
        [_,_,_,_,_,_,o,o,o,_,_,_,_,_,_,_],
        [_,_,_,_,_,_,_,b,b,b,_,_,_,_,_,_],
        [_,_,_,_,_,_,b,b,b,_,_,_,_,_,_,_],
    ];
    const mJump=[
        [_,_,_,_,_,_,_,_,_,_,_,s,_,_,_,_],
        [_,_,_,_,_,r,r,r,r,r,_,_,_,_,_,_],
        [_,_,_,_,r,r,r,r,r,r,r,r,r,_,_,_],
        [_,_,_,_,b,b,b,s,s,_,s,_,_,_,_,_],
        [_,_,_,b,s,b,s,s,s,_,s,s,s,_,_,_],
        [_,_,_,b,s,b,b,s,s,s,_,s,s,s,_,_],
        [_,_,_,b,b,s,s,s,s,_,_,_,_,_,_,_],
        [_,_,_,_,_,s,s,s,s,s,s,s,_,_,_,_],
        [_,_,r,r,r,r,o,r,r,o,_,_,_,_,_,_],
        [_,r,r,r,r,r,o,r,r,o,r,_,_,s,_,_],
        [b,b,r,r,r,r,o,o,o,o,r,r,s,s,_,_],
        [b,b,_,r,o,y,o,o,y,o,r,s,s,_,_,_],
        [_,_,_,_,o,o,o,o,o,o,s,s,_,_,_,_],
        [_,_,_,o,o,o,o,o,o,o,o,_,_,_,_,_],
        [_,_,b,b,o,_,_,_,o,o,_,_,_,_,_,_],
        [_,_,_,_,_,_,_,_,_,b,b,b,_,_,_,_],
    ];
    const mDead=[
        [_,_,_,_,_,r,r,r,r,r,_,_,_,_,_,_],
        [_,_,_,_,r,r,r,r,r,r,r,r,r,_,_,_],
        [_,_,_,_,b,b,b,s,s,_,s,_,_,_,_,_],
        [_,_,_,b,s,b,s,s,s,_,s,s,s,_,_,_],
        [_,_,_,b,s,b,b,s,s,s,_,s,s,s,_,_],
        [_,_,_,b,b,s,s,s,s,_,_,_,_,_,_,_],
        [_,_,_,_,_,s,s,s,s,s,s,s,_,_,_,_],
        [_,_,_,_,r,r,o,r,r,r,_,_,_,_,_,_],
        [_,_,_,r,r,r,o,r,r,o,r,r,r,_,_,_],
        [_,_,r,r,r,r,o,o,o,o,r,r,r,r,_,_],
        [_,_,s,s,r,o,y,o,o,y,o,r,s,s,_,_],
        [_,_,s,s,s,o,o,o,o,o,o,s,s,s,_,_],
        [_,_,s,s,o,o,o,o,o,o,o,o,s,s,_,_],
        [_,b,b,b,_,o,o,o,o,o,o,_,b,b,b,_],
        [_,b,b,_,_,_,_,_,_,_,_,_,_,b,b,_],
        [_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],
    ];

    const texList = [
        ['mario-stand',mStand],['mario-run1',mRun1],['mario-run2',mRun2],
        ['mario-jump',mJump],['mario-dead',mDead]
    ];
    texList.forEach(([name,data])=>{
        const t=scene.textures.createCanvas(name,16,16);
        px(t.context,data,pal); t.refresh();
    });

    // ── Goomba 16×16 ──
    const gPal={0:null,1:Gb,2:Gd,3:W,4:K,5:Gt};
    const goombaData=[
        [0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0],
        [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0],
        [0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0],
        [0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0],
        [0,0,1,1,3,3,1,1,1,3,3,1,1,1,0,0],
        [0,1,1,3,3,4,1,1,1,3,4,3,1,1,1,0],
        [0,1,1,3,4,4,1,1,1,4,4,3,1,1,1,0],
        [1,1,1,1,1,1,4,4,4,1,1,1,1,1,1,1],
        [1,1,1,1,1,4,4,5,4,4,1,1,1,1,1,1],
        [0,1,1,1,4,4,5,5,5,4,4,1,1,1,0,0],
        [0,0,0,4,4,5,5,5,5,5,4,4,0,0,0,0],
        [0,0,4,4,5,5,5,5,5,5,5,4,4,0,0,0],
        [0,0,0,0,5,5,5,5,5,5,5,0,0,0,0,0],
        [0,0,0,5,5,5,0,0,0,5,5,5,0,0,0,0],
        [0,0,5,5,5,5,0,0,0,5,5,5,5,0,0,0],
        [0,5,5,5,5,5,0,0,0,5,5,5,5,5,0,0],
    ];
    const gt=scene.textures.createCanvas('goomba',16,16);
    px(gt.context,goombaData,gPal); gt.refresh();

    // goomba flat
    const gf=scene.textures.createCanvas('goomba-flat',16,8);
    const gfc=gf.context;
    gfc.fillStyle=Gd; gfc.fillRect(0,2,16,6);
    gfc.fillStyle=Gb; gfc.fillRect(2,0,12,2);
    gfc.fillStyle=W;  gfc.fillRect(4,3,2,2); gfc.fillRect(10,3,2,2);
    gf.refresh();

    // ── ground tile ──
    const gr=scene.textures.createCanvas('ground',16,16);
    const gc=gr.context;
    gc.fillStyle='#C84C0C'; gc.fillRect(0,0,16,16);
    gc.fillStyle='#E09050'; gc.fillRect(1,1,14,6);
    gc.fillStyle='#A03808'; gc.fillRect(0,8,16,1); gc.fillRect(7,0,1,8);
    gc.fillStyle='#602000'; gc.fillRect(0,15,16,1);
    gr.refresh();

    // ── brick ──
    const br=scene.textures.createCanvas('brick',16,16);
    const bc=br.context;
    bc.fillStyle='#C84C0C'; bc.fillRect(0,0,16,16);
    bc.fillStyle='#E09050'; bc.fillRect(1,1,6,6); bc.fillRect(9,1,6,6); bc.fillRect(1,9,14,6);
    bc.fillStyle='#A03808';
    bc.fillRect(0,0,16,1); bc.fillRect(0,8,16,1);
    bc.fillRect(0,0,1,16); bc.fillRect(8,0,1,8); bc.fillRect(15,0,1,16);
    br.refresh();

    // ── question block ──
    const qb=scene.textures.createCanvas('question',16,16);
    const qc=qb.context;
    qc.fillStyle='#E09050'; qc.fillRect(0,0,16,16);
    qc.fillStyle='#FCBC3C'; qc.fillRect(1,1,14,14);
    qc.fillStyle='#C84C0C';
    qc.fillRect(0,0,16,1); qc.fillRect(0,15,16,1);
    qc.fillRect(0,0,1,16); qc.fillRect(15,0,1,16);
    qc.fillStyle='#E09050';
    qc.fillRect(6,3,4,2); qc.fillRect(8,5,2,2);
    qc.fillRect(6,7,2,2); qc.fillRect(6,10,2,2);
    qb.refresh();

    // ── used block ──
    const ub=scene.textures.createCanvas('used-block',16,16);
    const uc=ub.context;
    uc.fillStyle='#A08060'; uc.fillRect(0,0,16,16);
    uc.fillStyle='#806040';
    uc.fillRect(0,0,16,1); uc.fillRect(0,15,16,1);
    uc.fillRect(0,0,1,16); uc.fillRect(15,0,1,16);
    ub.refresh();

    // ── coin ──
    const cn=scene.textures.createCanvas('coin',8,12);
    const cc=cn.context;
    cc.fillStyle='#FCBC3C'; cc.fillRect(2,0,4,12); cc.fillRect(1,1,6,10); cc.fillRect(0,2,8,8);
    cc.fillStyle='#E09050'; cc.fillRect(3,2,2,8);
    cn.refresh();

    // ── pipe top ──
    const pt=scene.textures.createCanvas('pipe-top',32,16);
    const pc=pt.context;
    pc.fillStyle='#00A800'; pc.fillRect(0,0,32,16);
    pc.fillStyle='#00D800'; pc.fillRect(2,1,10,14);
    pc.fillStyle='#006800';
    pc.fillRect(0,0,32,1); pc.fillRect(0,15,32,1);
    pc.fillRect(0,0,1,16); pc.fillRect(31,0,1,16); pc.fillRect(24,1,2,14);
    pt.refresh();

    // ── pipe body ──
    const pb=scene.textures.createCanvas('pipe-body',28,16);
    const pbc=pb.context;
    pbc.fillStyle='#00A800'; pbc.fillRect(0,0,28,16);
    pbc.fillStyle='#00D800'; pbc.fillRect(2,0,8,16);
    pbc.fillStyle='#006800';
    pbc.fillRect(0,0,1,16); pbc.fillRect(27,0,1,16); pbc.fillRect(20,0,2,16);
    pb.refresh();

    // ── cloud ──
    const cl=scene.textures.createCanvas('cloud',48,24);
    const clc=cl.context;
    clc.fillStyle='#FFF';
    clc.beginPath(); clc.arc(14,16,10,0,Math.PI*2);
    clc.arc(24,10,12,0,Math.PI*2); clc.arc(36,16,10,0,Math.PI*2); clc.fill();
    cl.refresh();

    // ── bush ──
    const bu=scene.textures.createCanvas('bush',48,16);
    const buc=bu.context;
    buc.fillStyle='#00A800';
    buc.beginPath(); buc.arc(12,12,10,0,Math.PI*2);
    buc.arc(24,8,12,0,Math.PI*2); buc.arc(36,12,10,0,Math.PI*2); buc.fill();
    bu.refresh();

    // ── hill ──
    const hi=scene.textures.createCanvas('hill',64,32);
    const hc=hi.context;
    hc.fillStyle='#00A800';
    hc.beginPath(); hc.moveTo(0,32); hc.quadraticCurveTo(32,-10,64,32); hc.fill();
    hi.refresh();

    // ── flag pole ──
    const po=scene.textures.createCanvas('pole',4,160);
    const poc=po.context;
    poc.fillStyle='#AAA'; poc.fillRect(0,0,4,160);
    poc.fillStyle='#080'; poc.fillRect(0,0,4,2);
    po.refresh();

    // ── flag ──
    const fl=scene.textures.createCanvas('flag',16,16);
    const flc=fl.context;
    flc.fillStyle='#00A800';
    flc.beginPath(); flc.moveTo(0,0); flc.lineTo(16,8); flc.lineTo(0,16); flc.closePath(); flc.fill();
    fl.refresh();

    // ── castle ──
    const ca=scene.textures.createCanvas('castle',64,64);
    const cac=ca.context;
    cac.fillStyle='#C84C0C'; cac.fillRect(4,16,56,48);
    cac.fillRect(4,8,12,8); cac.fillRect(24,4,16,12); cac.fillRect(48,8,12,8);
    cac.fillStyle='#A03808';
    cac.fillRect(4,8,4,4); cac.fillRect(12,8,4,4);
    cac.fillRect(24,4,4,4); cac.fillRect(32,0,4,4); cac.fillRect(36,4,4,4);
    cac.fillRect(48,8,4,4); cac.fillRect(56,8,4,4);
    cac.fillStyle=K;
    cac.fillRect(22,40,20,24);
    cac.beginPath(); cac.arc(32,40,10,Math.PI,0); cac.fill();
    cac.fillRect(28,22,8,8);
    ca.refresh();

    // ── touch button textures ──
    const btnSize = 56;

    // left arrow button
    const lb = scene.textures.createCanvas('btn-left', btnSize, btnSize);
    const lbc = lb.context;
    lbc.fillStyle = 'rgba(255,255,255,0.25)';
    lbc.beginPath(); lbc.arc(btnSize/2,btnSize/2,btnSize/2-2,0,Math.PI*2); lbc.fill();
    lbc.fillStyle = '#FFF';
    lbc.beginPath(); lbc.moveTo(36,12); lbc.lineTo(16,28); lbc.lineTo(36,44); lbc.closePath(); lbc.fill();
    lb.refresh();

    // right arrow button
    const rb = scene.textures.createCanvas('btn-right', btnSize, btnSize);
    const rbc = rb.context;
    rbc.fillStyle = 'rgba(255,255,255,0.25)';
    rbc.beginPath(); rbc.arc(btnSize/2,btnSize/2,btnSize/2-2,0,Math.PI*2); rbc.fill();
    rbc.fillStyle = '#FFF';
    rbc.beginPath(); rbc.moveTo(20,12); rbc.lineTo(40,28); rbc.lineTo(20,44); rbc.closePath(); rbc.fill();
    rb.refresh();

    // jump button (A)
    const jb = scene.textures.createCanvas('btn-jump', 72, 72);
    const jbc = jb.context;
    jbc.fillStyle = 'rgba(255,80,80,0.3)';
    jbc.beginPath(); jbc.arc(36,36,34,0,Math.PI*2); jbc.fill();
    jbc.fillStyle = '#FFF'; jbc.font = 'bold 28px monospace'; jbc.textAlign = 'center'; jbc.textBaseline = 'middle';
    jbc.fillText('A', 36, 36);
    jb.refresh();
}

// ───────── Boot Scene ─────────

class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }
    create() {
        makeTextures(this);
        this.scene.start('TitleScene');
    }
}

// ───────── Title Scene ─────────

class TitleScene extends Phaser.Scene {
    constructor() { super('TitleScene'); }
    create() {
        this.cameras.main.setBackgroundColor('#6B8CFF');
        const cx = this.scale.width / 2;
        const touch = isTouchDevice();

        this.add.text(cx, 100, 'SUPER MARIO', {
            fontFamily: 'monospace', fontSize: '48px', color: '#FFF',
            stroke: '#D00000', strokeThickness: 6
        }).setOrigin(0.5);

        this.add.text(cx, 155, 'PHASER 3 DEMO', {
            fontFamily: 'monospace', fontSize: '20px', color: '#FCBC3C',
        }).setOrigin(0.5);

        // Show Mario sprite
        this.add.image(cx, 250, 'mario-stand').setScale(6);

        const startText = touch ? 'TAP TO START' : 'PRESS ANY KEY TO START';
        const blink = this.add.text(cx, 360, startText, {
            fontFamily: 'monospace', fontSize: '18px', color: '#FFF',
        }).setOrigin(0.5);

        this.tweens.add({ targets: blink, alpha: 0, duration: 500, yoyo: true, repeat: -1 });

        const controlsText = touch
            ? 'ON-SCREEN BUTTONS to move and jump'
            : 'ARROW KEYS / WASD to move     UP / W / SPACE to jump';

        this.add.text(cx, 420, controlsText, {
            fontFamily: 'monospace', fontSize: '12px', color: '#DDD',
        }).setOrigin(0.5);

        const startGame = () => this.scene.start('GameScene');
        this.input.keyboard.once('keydown', startGame);
        if (touch) this.input.once('pointerdown', startGame);
    }
}

// ───────── Game Scene ─────────

class GameScene extends Phaser.Scene {
    constructor() { super('GameScene'); }

    init() {
        this.score = 0;
        this.coins = 0;
        this.timeLeft = 400;
        this.isDead = false;
        this.levelComplete = false;
        this.facing = 'right';
    }

    create() {
        const wW = LEVEL_W * TILE, wH = LEVEL_H * TILE;
        this.cameras.main.setBackgroundColor('#6B8CFF');
        this.physics.world.setBounds(0, 0, wW, wH);

        // ── decorations ──
        [300,900,1500,2200,3000,3700,4500,5200,5900,6500].forEach(x =>
            this.add.image(x, 40+Math.random()*30, 'cloud').setScale(2).setScrollFactor(0.3).setDepth(0));
        [0,800,1800,3000,4200,5400,6600].forEach(x =>
            this.add.image(x+100, wH-48, 'hill').setScale(2).setScrollFactor(0.5).setDepth(0));
        [200,600,1400,2000,2800,3400,4000,4800,5600,6200].forEach(x =>
            this.add.image(x, wH-32, 'bush').setScale(2).setScrollFactor(0.7).setDepth(0));

        // ── static groups ──
        this.groundG = this.physics.add.staticGroup();
        this.brickG  = this.physics.add.staticGroup();
        this.questG  = this.physics.add.staticGroup();

        // ── build level ──
        this.buildLevel();

        // ── coins ──
        this.coinG = this.physics.add.group();
        this.spawnCoins();

        // ── enemies ──
        this.goombaG = this.physics.add.group();
        this.spawnGoombas();

        // ── flag ──
        this.buildFlag();

        // ── Mario ──
        this.mario = this.physics.add.sprite(3*TILE, 10*TILE, 'mario-stand');
        this.mario.setScale(2).setSize(12,15).setOffset(2,1).setBounce(0)
            .setCollideWorldBounds(true).setDepth(10);
        this.mario.body.setMaxVelocityX(250);

        // ── colliders / overlaps ──
        this.physics.add.collider(this.mario, this.groundG);
        this.physics.add.collider(this.mario, this.brickG, this.hitBrick, null, this);
        this.physics.add.collider(this.mario, this.questG, this.hitQuestion, null, this);
        this.physics.add.collider(this.goombaG, this.groundG);
        this.physics.add.collider(this.goombaG, this.brickG);
        this.physics.add.collider(this.goombaG, this.questG);
        this.physics.add.collider(this.goombaG, this.goombaG);
        this.physics.add.overlap(this.mario, this.coinG, this.collectCoin, null, this);
        this.physics.add.overlap(this.mario, this.goombaG, this.touchGoomba, null, this);
        this.physics.add.overlap(this.mario, this.flagZone, this.reachFlag, null, this);

        // ── camera ──
        this.cameras.main.startFollow(this.mario).setBounds(0,0,wW,wH).setDeadzone(50,50);

        // ── input ──
        this.keys = this.input.keyboard.addKeys({
            left: 'LEFT', right: 'RIGHT', up: 'UP',
            a: 'A', d: 'D', w: 'W', space: 'SPACE'
        });

        // ── touch controls ──
        this.touchLeft = false;
        this.touchRight = false;
        this.touchJump = false;
        this.touchJumpTriggered = false;
        this.isTouch = isTouchDevice();

        if (this.isTouch) {
            this.createTouchControls();
        }

        // ── HUD ──
        const sty = { fontFamily:'monospace', fontSize:'16px', color:'#FFF', align:'center' };
        this.hudScore = this.add.text(20,10,  '', sty).setScrollFactor(0).setDepth(100);
        this.hudCoin  = this.add.text(200,10, '', sty).setScrollFactor(0).setDepth(100);
        this.hudWorld = this.add.text(380,10, 'WORLD\n  1-1', sty).setScrollFactor(0).setDepth(100);
        this.hudTime  = this.add.text(530,10, '', sty).setScrollFactor(0).setDepth(100);
        this.refreshHUD();

        // ── timer ──
        this.time.addEvent({ delay:1000, loop:true, callback:()=>{
            if (this.isDead || this.levelComplete) return;
            this.timeLeft--;
            this.refreshHUD();
            if (this.timeLeft <= 0) this.die();
        }});
    }

    createTouchControls() {
        const gW = this.scale.width, gH = this.scale.height;
        const pad = 16;
        const btnY = gH - 56;

        // ── Left button ──
        this.btnLeft = this.add.image(pad + 28, btnY, 'btn-left')
            .setScrollFactor(0).setDepth(200).setAlpha(0.7).setInteractive();

        // ── Right button ──
        this.btnRight = this.add.image(pad + 28 + 72, btnY, 'btn-right')
            .setScrollFactor(0).setDepth(200).setAlpha(0.7).setInteractive();

        // ── Jump button ──
        this.btnJump = this.add.image(gW - pad - 44, btnY - 8, 'btn-jump')
            .setScrollFactor(0).setDepth(200).setAlpha(0.7).setInteractive();

        // Use pointer events for multi-touch support
        const setupButton = (btn, onDown, onUp) => {
            btn.on('pointerdown', () => { onDown(); btn.setAlpha(1); });
            btn.on('pointerup', () => { onUp(); btn.setAlpha(0.7); });
            btn.on('pointerout', () => { onUp(); btn.setAlpha(0.7); });
        };

        setupButton(this.btnLeft,
            () => { this.touchLeft = true; },
            () => { this.touchLeft = false; }
        );
        setupButton(this.btnRight,
            () => { this.touchRight = true; },
            () => { this.touchRight = false; }
        );
        setupButton(this.btnJump,
            () => { this.touchJump = true; this.touchJumpTriggered = true; },
            () => { this.touchJump = false; }
        );

        // Enable multi-touch
        this.input.addPointer(2);
    }

    refreshHUD() {
        this.hudScore.setText('MARIO\n '+String(this.score).padStart(6,'0'));
        this.hudCoin.setText('COINS\n  x'+String(this.coins).padStart(2,'0'));
        this.hudTime.setText('TIME\n '+this.timeLeft);
    }

    // ── level builder ──

    tile(type, tx, ty) {
        const x = tx*TILE+TILE/2, y = ty*TILE+TILE/2;
        let t;
        if (type==='ground')   t = this.groundG.create(x,y,'ground');
        else if (type==='brick')  { t = this.brickG.create(x,y,'brick'); t.setData('type','brick'); }
        else if (type==='question'){ t = this.questG.create(x,y,'question'); t.setData('used',false); }
        t.setScale(2).refreshBody();
        return t;
    }

    buildLevel() {
        const gaps = [[69,71],[86,89],[153,156]];
        for (let x=0; x<LEVEL_W; x++) {
            if (gaps.some(g=>x>=g[0]&&x<=g[1])) continue;
            this.tile('ground',x,LEVEL_H-1);
            this.tile('ground',x,LEVEL_H-2);
        }

        // bricks
        [[9,[20,22,24]],[9,[77,78,79]],[5,[80,81,82,83,84,85,86,87]],
         [9,[91,92,93,94]],[5,[91,92,93]],[9,[100,101]],
         [9,[118,119,120]],[5,[129,130,131]],[9,[129,130,131]],[9,[168,169,170]]
        ].forEach(([ty,xs])=>xs.forEach(tx=>this.tile('brick',tx,ty)));

        // question blocks
        [[16,9],[21,9],[23,9],[21,5],[78,9],[94,9],[106,9],[109,9],[109,5],[112,9],[130,5],[170,9]]
            .forEach(([tx,ty])=>this.tile('question',tx,ty));

        // pipes
        [[28,2],[38,3],[46,4],[57,4],[163,2],[179,2]].forEach(([tx,h])=>this.buildPipe(tx,h));

        // stairs
        this.stairs(134,8); this.stairs(140,4,true); this.stairs(195,9);
    }

    buildPipe(tx, h) {
        const cx = tx*TILE+TILE, topY = (LEVEL_H-2-h)*TILE+TILE/2;
        this.groundG.create(cx,topY,'pipe-top').setScale(2).refreshBody();
        for (let i=1;i<h;i++)
            this.groundG.create(cx,topY+i*TILE,'pipe-body').setScale(2).refreshBody();
    }

    stairs(sx, maxH, desc) {
        for (let c=0;c<maxH;c++)
            for (let r=0;r<=c;r++)
                this.tile('ground', desc?sx+(maxH-1-c):sx+c, LEVEL_H-3-r);
    }

    // ── spawners ──

    spawnCoins() {
        [[15,7],[16,7],[17,7],[33,7],[34,7],[41,5],[42,5],[43,5],
         [64,9],[65,9],[66,9],[81,3],[82,3],[83,3],[84,3],[85,3],
         [101,7],[102,7],[107,7],[108,7],[119,7],[169,7]
        ].forEach(([tx,ty])=>{
            const c = this.coinG.create(tx*TILE+TILE/2, ty*TILE+TILE/2, 'coin').setScale(2);
            c.body.setAllowGravity(false);
            this.tweens.add({ targets:c, y:c.y-6, duration:800, yoyo:true, repeat:-1,
                ease:'Sine.easeInOut', delay:Math.random()*500 });
        });
    }

    spawnGoombas() {
        [22,40,51,52.5,80,82,97,98.5,114,115.5,124,174,175.5].forEach(tx=>{
            const g = this.goombaG.create(tx*TILE, 12*TILE, 'goomba');
            g.setScale(2).setSize(14,14).setOffset(1,2).setBounce(0).setVelocityX(-50);
            g.setData('alive',true);
        });
    }

    // ── flag ──

    buildFlag() {
        const fx = 204*TILE, baseY = (LEVEL_H-3)*TILE;
        this.add.image(fx, baseY-80, 'pole').setScale(2).setDepth(1);
        this.flagImg = this.add.image(fx-16, baseY-150, 'flag').setScale(2).setDepth(2);
        this.flagZone = this.physics.add.staticSprite(fx, baseY-80, null)
            .setSize(8,160).setVisible(false); this.flagZone.refreshBody();
        this.add.image(214*TILE, (LEVEL_H-3)*TILE-64, 'castle').setScale(2).setDepth(1);
    }

    // ── update ──

    update() {
        if (this.isDead || this.levelComplete) return;

        // goomba AI
        this.goombaG.children.iterate(g=>{
            if (!g||!g.getData('alive')) return;
            if (g.body.blocked.left)  { g.setVelocityX(50);  g.setFlipX(true);  }
            if (g.body.blocked.right) { g.setVelocityX(-50); g.setFlipX(false); }
            if (g.y > LEVEL_H*TILE) g.destroy();
        });

        // pit death
        if (this.mario.y > LEVEL_H*TILE-16) { this.die(); return; }

        const onG = this.mario.body.blocked.down;
        const L = this.keys.left.isDown  || this.keys.a.isDown  || this.touchLeft;
        const R = this.keys.right.isDown || this.keys.d.isDown  || this.touchRight;
        const J = Phaser.Input.Keyboard.JustDown(this.keys.up) ||
                  Phaser.Input.Keyboard.JustDown(this.keys.w)  ||
                  Phaser.Input.Keyboard.JustDown(this.keys.space) ||
                  this.touchJumpTriggered;

        // consume touch jump trigger (one-shot per press)
        this.touchJumpTriggered = false;

        if (L)      { this.mario.setAccelerationX(-600); this.mario.setFlipX(true);  }
        else if (R) { this.mario.setAccelerationX(600);  this.mario.setFlipX(false); }
        else {
            this.mario.setAccelerationX(0);
            if (onG) {
                this.mario.setVelocityX(this.mario.body.velocity.x * 0.85);
                if (Math.abs(this.mario.body.velocity.x)<5) this.mario.setVelocityX(0);
            }
        }

        if (J && onG) this.mario.setVelocityY(-430);

        // variable jump (keyboard release cuts jump short, touch hold keeps full jump)
        const jumpHeld = this.keys.up.isDown || this.keys.w.isDown ||
                         this.keys.space.isDown || this.touchJump;
        if (!jumpHeld && this.mario.body.velocity.y < -200)
            this.mario.setVelocityY(this.mario.body.velocity.y * 0.6);

        // animation
        if (!onG) this.mario.setTexture('mario-jump');
        else if (Math.abs(this.mario.body.velocity.x)>10)
            this.mario.setTexture(Math.floor(this.time.now/100)%2?'mario-run1':'mario-run2');
        else this.mario.setTexture('mario-stand');
    }

    // ── interactions ──

    hitBrick(mario, brick) {
        if (mario.body.velocity.y < 0 && mario.body.touching.up) {
            this.tweens.add({ targets:brick, y:brick.y-8, duration:80, yoyo:true,
                onComplete:()=>{
                    for (let i=0;i<4;i++){
                        const p=this.add.image(brick.x,brick.y,'brick').setScale(1);
                        this.tweens.add({ targets:p,
                            x:brick.x+(i<2?-30:30)+Phaser.Math.Between(-10,10),
                            y:brick.y-80+Phaser.Math.Between(-20,20),
                            angle:Phaser.Math.Between(-360,360), alpha:0, duration:600,
                            ease:'Quad.easeOut', onComplete:()=>p.destroy() });
                    }
                    brick.destroy();
                    this.score+=50; this.refreshHUD();
                }
            });
        }
    }

    hitQuestion(mario, block) {
        if (mario.body.velocity.y < 0 && mario.body.touching.up && !block.getData('used')) {
            block.setData('used',true); block.setTexture('used-block');
            this.tweens.add({ targets:block, y:block.y-8, duration:80, yoyo:true });
            const c=this.add.image(block.x, block.y-TILE, 'coin').setScale(2);
            this.tweens.add({ targets:c, y:c.y-48, alpha:0, duration:500,
                ease:'Quad.easeOut', onComplete:()=>c.destroy() });
            this.score+=200; this.coins++; this.refreshHUD();
        }
    }

    collectCoin(mario, coin) {
        const popup=this.add.text(coin.x,coin.y,'100',
            {fontFamily:'monospace',fontSize:'14px',color:'#FFF'}).setDepth(100);
        this.tweens.add({targets:popup,y:popup.y-40,alpha:0,duration:800,
            onComplete:()=>popup.destroy()});
        coin.destroy();
        this.score+=100; this.coins++; this.refreshHUD();
    }

    touchGoomba(mario, goomba) {
        if (!goomba.getData('alive')) return;
        if (mario.body.velocity.y > 0 && mario.y < goomba.y-10) {
            // stomp
            goomba.setData('alive',false);
            goomba.setTexture('goomba-flat');
            goomba.setVelocityX(0);
            goomba.body.setAllowGravity(false);
            goomba.body.checkCollision.none = true;
            mario.setVelocityY(-250);
            this.score+=100; this.refreshHUD();
            const p=this.add.text(goomba.x,goomba.y-16,'100',
                {fontFamily:'monospace',fontSize:'14px',color:'#FFF'}).setDepth(100);
            this.tweens.add({targets:p,y:p.y-40,alpha:0,duration:800,onComplete:()=>p.destroy()});
            this.time.delayedCall(500,()=>goomba.destroy());
        } else {
            this.die();
        }
    }

    reachFlag() {
        if (this.levelComplete) return;
        this.levelComplete = true;
        const m = this.mario;
        m.setAccelerationX(0); m.setVelocityX(0); m.body.setAllowGravity(false);
        this.score += 5000; this.refreshHUD();
        this.tweens.add({ targets:this.flagImg, y:(LEVEL_H-3)*TILE-24, duration:1000 });
        this.tweens.add({ targets:m, y:(LEVEL_H-3)*TILE-16, duration:1000,
            onComplete:()=>{
                m.body.setAllowGravity(true); m.setFlipX(false);
                m.setVelocityX(120); m.setTexture('mario-run1');
                this.time.delayedCall(2500,()=>{
                    this.add.text(this.cameras.main.scrollX+160,150,
                        'COURSE CLEAR!\n\n  YOU WIN!',
                        {fontFamily:'monospace',fontSize:'32px',color:'#FFF',
                         stroke:'#000',strokeThickness:4}).setDepth(100);
                    this.time.delayedCall(3000,()=>this.scene.start('TitleScene'));
                });
            }
        });
    }

    die() {
        if (this.isDead) return;
        this.isDead = true;
        this.mario.setTexture('mario-dead');
        this.mario.body.setAllowGravity(false);
        this.mario.body.setVelocity(0,0);
        this.mario.body.checkCollision.none = true;
        this.tweens.add({ targets:this.mario, y:this.mario.y-50, duration:400,
            ease:'Quad.easeOut', onComplete:()=>{
                this.mario.body.setAllowGravity(true);
                this.mario.body.setVelocityY(200);
            }
        });
        this.time.delayedCall(2500,()=>this.scene.start('GameScene'));
    }
}

// ───────── Phaser Config ─────────

new Phaser.Game({
    type: Phaser.AUTO,
    width: 640,
    height: 480,
    parent: 'game-container',
    pixelArt: true,
    input: {
        activePointers: 3
    },
    physics: {
        default: 'arcade',
        arcade: { gravity: { y: 800 }, debug: false }
    },
    scene: [BootScene, TitleScene, GameScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
});
