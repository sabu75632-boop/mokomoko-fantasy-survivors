// もこもこファンタジー・サバイバー
// ゆめかわパステル草原 × 4人パーティ × 腕＆武器60fpsスイング × ハクスラドロップ演出

(() => {
  'use strict';

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  // UI要素
  const lvText = document.getElementById('lv-text');
  const hpBar = document.getElementById('hp-bar');
  const expBar = document.getElementById('exp-bar');
  const killText = document.getElementById('kill-text');
  const atkText = document.getElementById('atk-text');
  const timeText = document.getElementById('time-text');
  const autoBtn = document.getElementById('auto-btn');
  const bgmBtn = document.getElementById('bgm-btn');
  const bossBtn = document.getElementById('boss-btn');
  const bossBarWrap = document.getElementById('boss-bar-wrap');
  const bossNameEl = document.getElementById('boss-name');
  const bossHpFill = document.getElementById('boss-hp-fill');
  const lootLog = document.getElementById('loot-log');
  const weaponNameEl = document.getElementById('weapon-name');
  const gameoverOverlay = document.getElementById('gameover-overlay');
  const gameoverStats = document.getElementById('gameover-stats');
  const retryBtn = document.getElementById('retry-btn');
  const gameWrap = document.getElementById('game-wrap');
  const titleOverlay = document.getElementById('title-overlay');
  const startBtn = document.getElementById('start-btn');
  const toTitleBtn = document.getElementById('to-title-btn');
  const trackBtn = document.getElementById('track-btn');
  const volSliders = Array.from(document.querySelectorAll('.vol-slider'));
  const resLv = document.getElementById('res-lv');
  const resKills = document.getElementById('res-kills');
  const resTime = document.getElementById('res-time');
  const resBoss = document.getElementById('res-boss');
  const resRecord = document.getElementById('res-record');
  const levelupOverlay = document.getElementById('levelup-overlay');
  const lvupCards = document.getElementById('lvup-cards');
  const lvupCount = document.getElementById('lvup-count');
  const skillIconsEl = document.getElementById('skill-icons');
  const bossWarnEl = document.getElementById('boss-warning');
  const warnNameEl = document.getElementById('warn-name');
  const warnTitleEl = document.getElementById('warn-title');
  const warnFaceEl = document.getElementById('warn-face');
  const bannerEl = document.getElementById('big-banner');
  const bannerTitleEl = document.getElementById('banner-title');
  const bannerSubEl = document.getElementById('banner-sub');
  const chestOverlay = document.getElementById('chest-overlay');
  const chestReels = document.getElementById('chest-reels');
  const chestResult = document.getElementById('chest-result');
  const chestOk = document.getElementById('chest-ok');
  // 第4段階：ショップ・星くず
  const shopOverlay = document.getElementById('shop-overlay');
  const shopGrid = document.getElementById('shop-grid');
  const shopStarsEl = document.getElementById('shop-stars');
  const shopTalkEl = document.getElementById('shop-talk');
  const shopStatsEl = document.getElementById('shop-stats');
  const shopResetBtn = document.getElementById('shop-reset');
  const shopCloseBtn = document.getElementById('shop-close');
  const shopKeeperEl = document.querySelector('.shop-keeper');
  const titleSaveEl = document.getElementById('title-save');
  const resStarsGain = document.getElementById('res-stars-gain');
  const resStarsTotal = document.getElementById('res-stars-total');
  const resStarsBreak = document.getElementById('res-stars-break');
  const rerollBtn = document.getElementById('reroll-btn');
  const rerollLeft = document.getElementById('reroll-left');
  // 第5段階：コンボ・フィーバー・一時停止
  const comboBox = document.getElementById('combo-box');
  const comboNumEl = document.getElementById('combo-num');
  const comboTimeEl = document.getElementById('combo-time');
  const feverFillEl = document.getElementById('fever-fill');
  const feverLabelEl = document.getElementById('fever-label');
  const pauseOverlay = document.getElementById('pause-overlay');
  const pauseStatsEl = document.getElementById('pause-stats');
  const pauseResumeBtn = document.getElementById('pause-resume');
  const pauseQuitBtn = document.getElementById('pause-quit');
  const pauseBtn = document.getElementById('pause-btn');

  // 画面（シーン）管理：'title' = タイトル（裏でデモプレイ）/ 'play' = 冒険中 / 'over' = リザルト
  let scene = 'title';
  function setScene(next) {
    scene = next;
    gameWrap.dataset.scene = next;
  }

  // ワールド定数
  const WORLD_W = 2400;
  const WORLD_H = 2400;
  const CENTER_X = WORLD_W * 0.5;
  const CENTER_Y = WORLD_H * 0.5;

  // 画像アセット読み込み（フルLive2D風レイヤー：ツインテ・両腕・両足・翼・描き込み武器8種！）
  const ASSET_LIST = {
    hero_moko_body: 'assets/hero_moko_body.png',
    hero_moko_tail_l: 'assets/hero_moko_tail_l.png',
    hero_moko_tail_r: 'assets/hero_moko_tail_r.png',
    hero_moko_arm_l: 'assets/hero_moko_arm_l.png',
    hero_moko_arm_r: 'assets/hero_moko_arm_r.png',
    hero_moko_leg_l: 'assets/hero_moko_leg_l.png',
    hero_moko_leg_r: 'assets/hero_moko_leg_r.png',

    hero_nemu_body: 'assets/hero_nemu_body.png',
    hero_nemu_arm_l: 'assets/hero_nemu_arm_l.png',
    hero_nemu_arm_r: 'assets/hero_nemu_arm_r.png',
    hero_nemu_leg_l: 'assets/hero_nemu_leg_l.png',
    hero_nemu_leg_r: 'assets/hero_nemu_leg_r.png',

    hero_prince_body: 'assets/hero_prince_body.png',
    hero_prince_arm_l: 'assets/hero_prince_arm_l.png',
    hero_prince_arm_r: 'assets/hero_prince_arm_r.png',
    hero_prince_leg_l: 'assets/hero_prince_leg_l.png',
    hero_prince_leg_r: 'assets/hero_prince_leg_r.png',

    hero_mint_body: 'assets/hero_mint_body.png',
    hero_mint_arm_l: 'assets/hero_mint_arm_l.png',
    hero_mint_arm_r: 'assets/hero_mint_arm_r.png',
    hero_mint_leg_l: 'assets/hero_mint_leg_l.png',
    hero_mint_leg_r: 'assets/hero_mint_leg_r.png',

    weapon_sword: 'assets/weapon_sword.png',
    weapon_staff: 'assets/weapon_staff.png',
    weapon_lance: 'assets/weapon_lance.png',
    weapon_bow: 'assets/weapon_bow.png',
    weapon_shield: 'assets/weapon_shield.png',
    weapon_club: 'assets/weapon_club.png',
    weapon_axe: 'assets/weapon_axe.png',
    weapon_impstaff: 'assets/weapon_impstaff.png',

    mob_goblin_body: 'assets/mob_goblin_body.png',
    mob_goblin_arm: 'assets/mob_goblin_arm.png',
    mob_slime: 'assets/mob_slime.png',
    mob_catimp_body: 'assets/mob_catimp_body.png',
    mob_catimp_wing_l: 'assets/mob_catimp_wing_l.png',
    mob_catimp_wing_r: 'assets/mob_catimp_wing_r.png',
    mob_boss_body: 'assets/mob_boss_body.png',
    mob_boss_arm: 'assets/mob_boss_arm.png',

    prop_tree_oak: 'assets/prop_tree_oak.png',
    prop_tree_sakura: 'assets/prop_tree_sakura.png',
    prop_rocks: 'assets/prop_rocks.png',
    prop_bush: 'assets/prop_bush.png',

    // シューティング「starry_dream_shooter」から流用したエフェクト素材
    fx_sparkle: 'assets/fx/sparkle.png',
    fx_star: 'assets/fx/bullet_star.png',
    fx_prism: 'assets/fx/bullet_prism.png',
    fx_sakura: 'assets/fx/bullet_sakura.png',
    fx_butterfly: 'assets/fx/bullet_butterfly.png',
    fx_strawberry: 'assets/fx/bullet_strawberry.png',
    fx_catpaw: 'assets/fx/bullet_catpaw.png',
    fx_comet: 'assets/fx/bullet_comet.png',
    fx_gem: 'assets/fx/item_star.png',
    fx_heart: 'assets/fx/item_heart.png',

    // 第3段階：ゆめかわボス＆敵弾（シューティングから流用）
    boss_bear: 'assets/bosses/boss_bear.png',
    boss_fox: 'assets/bosses/boss_fox.png',
    boss_frog: 'assets/bosses/boss_frog.png',
    boss_ninetails: 'assets/bosses/boss_ninetails.png',
    boss_crystal_dragon: 'assets/bosses/boss_crystal_dragon.png',
    boss_phoenix: 'assets/bosses/boss_phoenix.png',
    boss_unicorn_knight: 'assets/bosses/boss_unicorn_knight.png',
    boss_dream_queen: 'assets/bosses/boss_dream_queen.png',
    boss_hamster: 'assets/bosses/boss_hamster.png',
    eb_pink: 'assets/fx/enemy_bullet_pink.png',
    eb_aqua: 'assets/fx/enemy_bullet_aqua.png',
    eb_gold: 'assets/fx/enemy_bullet_gold.png',
    eb_star: 'assets/fx/enemy_bullet_star.png',
  };

  // Canvas 描画用の丸フォント（style.css の @font-face で読み込む M PLUS Rounded 1c）
  const FONT_FAMILY = '"MokoRound", "Meiryo UI", "Yu Gothic UI", sans-serif';

  const images = {};
  let loadedCount = 0;
  const totalAssets = Object.keys(ASSET_LIST).length;

  for (const [key, src] of Object.entries(ASSET_LIST)) {
    const img = new Image();
    img.onload = () => { loadedCount++; };
    img.src = src;
    images[key] = img;
  }

  // もこもこちゃんの剣ティア（ドロップを拾うと手に持つ剣の見た目が豪華に進化！）
  const SWORD_TIERS = [
    { name: '★ 星くずの小剣', blade: '#e8f6ff', edge: '#88c8ff', guard: '#ffd866', gem: '#ff8ec8', len: 42, arcCol: 'rgba(255, 224, 130, 0.88)' },
    { name: '♥ いちごクリスタル剣', blade: '#ffe0f0', edge: '#ff6ba8', guard: '#ffe27a', gem: '#ff3b88', len: 48, arcCol: 'rgba(255, 132, 194, 0.90)' },
    { name: '☆ 月光リボンブレード', blade: '#e6e8ff', edge: '#9f7eff', guard: '#a6f4ff', gem: '#ffe77a', len: 54, arcCol: 'rgba(176, 148, 255, 0.92)' },
    { name: '★ 虹色プリンセス聖剣', blade: '#fff6d6', edge: '#ff8ce6', guard: '#ffe45c', gem: '#6cf6ff', len: 62, arcCol: 'rgba(255, 198, 248, 0.95)' },
  ];

  // ハクスラ風ドロップアイテム定義
  const LOOT_TABLE = [
    { name: '星くずのツインダガー', rarity: 'rare', beam: '#6fd8ff', plate: '#8ae8ff', atk: 5, spd: 4, tier: 0 },
    { name: 'いちご魔導ステッキ', rarity: 'rare', beam: '#ff8fd2', plate: '#ffb3e2', atk: 6, spd: 2, tier: 1 },
    { name: '月光のスターボウ', rarity: 'rare', beam: '#80f5c8', plate: '#a6ffe0', atk: 5, spd: 6, tier: 1 },
    { name: '夢かわプリズムローブ', rarity: 'epic', beam: '#c48bff', plate: '#dfb8ff', atk: 8, hp: 25, tier: 2 },
    { name: '星姫のクリスタル剣', rarity: 'epic', beam: '#ff7ec4', plate: '#ffb6e0', atk: 11, spd: 3, tier: 2 },
    { name: '虹色プリンセス聖剣', rarity: 'legend', beam: '#ffe26a', plate: '#fff29c', atk: 16, spd: 6, hp: 35, tier: 3 },
    { name: '天界エンジェルティアラ', rarity: 'legend', beam: '#ffe26a', plate: '#fff29c', atk: 14, hp: 50, tier: 3 },
  ];

  // ===== スキルビルド定義（レベルアップ時の3択カード） =====
  // active = 自動で発動する追加スキル（最大4つ）、passive = パーティ強化（最大4つ）
  // active を Lv.MAX にして、対応する passive を1つでも持っていると「進化」カードが出る！
  const MAX_ACTIVE = 4;
  const MAX_PASSIVE = 4;
  const SKILL_DEFS = {
    orbit: {
      type: 'active', name: '回転スターオーブ', icon: 'assets/fx/bullet_star.png', max: 5,
      evoWith: 'power', evoName: 'ギャラクシーオービット', evoIcon: 'assets/fx/bullet_prism.png',
      desc: ['星のオーブ2個がパーティのまわりを回ってふれた敵を攻撃', 'オーブ +1個', 'オーブのダメージ +35%', 'オーブ +1個', 'オーブ +1個・回転スピードUP'],
      evoDesc: 'プリズムオーブ8個が大きな軌道で高速回転！ダメージ大幅UP',
    },
    sakura: {
      type: 'active', name: '桜吹雪', icon: 'assets/fx/bullet_sakura.png', max: 5,
      evoWith: 'haste', evoName: '千本桜ストーム', evoIcon: 'assets/fx/bullet_sakura.png',
      desc: ['花びらを全方位にふわっと放つ（貫通1）', '花びら +2枚・間隔ちょっと短く', 'ダメージ +25%', '花びら +2枚', '花びら +2枚・間隔短く'],
      evoDesc: '16枚の花びらが絶え間なく吹き荒れる！3体まで貫通',
    },
    butterfly: {
      type: 'active', name: '追尾バタフライ', icon: 'assets/fx/bullet_butterfly.png', max: 5,
      evoWith: 'magnet', evoName: '夢幻バタフライ', evoIcon: 'assets/fx/bullet_butterfly.png',
      desc: ['敵を追いかける蝶々を放つ', '蝶々 +1匹', 'ダメージ +30%', '蝶々 +1匹', '蝶々 +1匹・間隔短く'],
      evoDesc: '6匹の蝶々が敵を貫きながら追いかけ続ける！',
    },
    strawberry: {
      type: 'active', name: 'いちごボム', icon: 'assets/fx/bullet_strawberry.png', max: 5,
      evoWith: 'heart', evoName: 'ジャンボいちごパフェ爆弾', evoIcon: 'assets/fx/bullet_strawberry.png',
      desc: ['敵の群れにいちごを投げて範囲爆発', '爆発範囲 +15%', 'いちご +1個', 'ダメージ +25%', 'いちご +1個・爆発範囲UP'],
      evoDesc: '巨大いちごが4個降りそそぎ、超広範囲を吹き飛ばす！',
    },
    catpaw: {
      type: 'active', name: '肉球ショックウェーブ', icon: 'assets/fx/bullet_catpaw.png', max: 5,
      evoWith: 'speed', evoName: 'にゃんこビッグバン', evoIcon: 'assets/fx/bullet_catpaw.png',
      desc: ['肉球の衝撃波が広がり、敵を大きく押し返す', '衝撃波の範囲 +15%', 'ダメージ +30%', '範囲 +15%・間隔短く', '範囲 +15%・ノックバックUP'],
      evoDesc: '二重の巨大衝撃波で画面中の敵をはじき飛ばす！',
    },
    comet: {
      type: 'active', name: '流れ星', icon: 'assets/fx/bullet_comet.png', max: 5,
      evoWith: 'lucky', evoName: '流星群メテオシャワー', evoIcon: 'assets/fx/bullet_comet.png',
      desc: ['空から流れ星が敵に落ちて小範囲ダメージ', '流れ星 +1個', 'ダメージ +20%', '流れ星 +1個', '流れ星 +1個・間隔短く'],
      evoDesc: '7つの流れ星が次々と降りそそぐ大流星群！',
    },
    power: {
      type: 'passive', name: 'ほしのちから', icon: 'assets/fx/item_power.png', max: 5,
      desc: ['パーティ全員の攻撃力 +12%'],
    },
    haste: {
      type: 'passive', name: 'リズムアップ', icon: 'assets/fx/bullet_note.png', max: 5,
      desc: ['攻撃・スキルの間隔 -7%'],
    },
    speed: {
      type: 'passive', name: 'てんしのはね', icon: 'assets/fx/bullet_angel.png', max: 5,
      desc: ['移動スピード +7%'],
    },
    magnet: {
      type: 'passive', name: 'しゃぼん吸引', icon: 'assets/fx/bullet_bubble.png', max: 5,
      desc: ['経験値ジェムを吸い寄せる範囲 +40%'],
    },
    heart: {
      type: 'passive', name: 'ハートのおまもり', icon: 'assets/fx/item_heart.png', max: 5,
      desc: ['最大HP +25・自然回復 +0.6/秒'],
    },
    lucky: {
      type: 'passive', name: 'よつばのクローバー', icon: 'assets/fx/bullet_clover.png', max: 5,
      desc: ['クリティカル率 +5%・装備ドロップ率UP'],
    },
  };
  // 取り尽くしたときの予備カード
  const FILLER_CARDS = [
    { id: 'snack', name: 'ほかほかおやつ', icon: 'assets/fx/item_heart.png', desc: 'HPを40%回復する' },
    { id: 'cookie', name: 'ちからのクッキー', icon: 'assets/fx/item_power.png', desc: '基礎攻撃力 +4' },
  ];

  // ===== 第3段階：ゆめかわボスラッシュ定義 =====
  // patterns：ring=全方位弾 / aimed=狙い撃ち扇弾 / spiral=回転弾幕 / slam=足元に予兆リング
  //           rain=周囲に予兆リングの雨 / dash=予兆ライン→突進 / summon=手下召喚
  // hp はこの値に「レベル×経過時間」の倍率がかかる
  const BOSS_DEFS = [
    { id: 'orc', legacy: true, name: 'シュガーオーク魔王', title: '大斧のあまとう番長', icon: 'assets/mob_boss.png', color: '#ff80c4' },
    { id: 'bear', name: 'マカロンくまの女王', title: 'あまあまパティシエ', img: 'boss_bear', icon: 'assets/bosses/boss_bear.png',
      h: 150, hp: 1300, spd: 46, bullet: 'eb_pink', color: '#ff8ec8', patterns: ['ring', 'aimed', 'summon'] },
    { id: 'fox', name: 'さくらぎつね', title: 'はなふぶきの舞姫', img: 'boss_fox', icon: 'assets/bosses/boss_fox.png',
      h: 150, hp: 1500, spd: 66, bullet: 'eb_pink', color: '#ffa6d8', patterns: ['aimed', 'dash', 'ring'] },
    { id: 'frog', name: 'あじさいケロ姫', title: 'あめふりの歌姫', img: 'boss_frog', icon: 'assets/bosses/boss_frog.png',
      h: 150, hp: 1700, spd: 42, bullet: 'eb_aqua', color: '#9fd8ff', patterns: ['rain', 'ring', 'aimed'] },
    { id: 'ninetails', name: '九尾のゆめ狐', title: 'まぼろしの九つ尾', img: 'boss_ninetails', icon: 'assets/bosses/boss_ninetails.png',
      h: 165, hp: 2000, spd: 56, bullet: 'eb_gold', color: '#ffd27a', patterns: ['spiral', 'dash', 'aimed'] },
    { id: 'dragon', name: 'クリスタルドラゴン', title: 'すいしょうの守護竜', img: 'boss_crystal_dragon', icon: 'assets/bosses/boss_crystal_dragon.png',
      h: 175, hp: 2400, spd: 50, bullet: 'eb_aqua', color: '#b8a6ff', patterns: ['spiral', 'slam', 'ring'] },
    { id: 'phoenix', name: 'ひだまりフェニックス', title: 'たいようの不死鳥', img: 'boss_phoenix', icon: 'assets/bosses/boss_phoenix.png',
      h: 175, hp: 2700, spd: 60, bullet: 'eb_gold', color: '#ffb36b', patterns: ['rain', 'spiral', 'dash'] },
    { id: 'knight', name: 'ユニコーン聖騎士', title: 'にじいろの誓い', img: 'boss_unicorn_knight', icon: 'assets/bosses/boss_unicorn_knight.png',
      h: 180, hp: 3000, spd: 62, bullet: 'eb_star', color: '#e9c2ff', patterns: ['dash', 'slam', 'aimed', 'ring'] },
    { id: 'queen', name: 'ゆめの女王さま', title: '夢の国のラスボス', img: 'boss_dream_queen', icon: 'assets/bosses/boss_dream_queen.png',
      h: 205, hp: 3800, spd: 44, bullet: 'eb_star', color: '#ffd1f0', patterns: ['spiral', 'rain', 'ring', 'summon', 'slam', 'aimed'], final: true },
  ];
  // ボス出現時刻（秒）。最後の女王さまを倒した後は、強化版ボスがランダムに出続けるエンドレス
  const BOSS_SCHEDULE = [30, 95, 160, 225, 290, 355, 420, 485, 555];
  const BOSS_ENDLESS_INTERVAL = 60;
  // レアモンスター（逃げ回る・倒すと宝箱）
  const RARE_FIRST = 70;
  const RARE_INTERVAL = 85;

  // ===== サウンド管理 =====
  // シューティングから流用した本物の WAV BGM・効果音を WebAudio で再生する。
  // BGM は AudioBufferSourceNode の loop で継ぎ目なくループし、曲の切替はクロスフェード。
  // 読み込めなかったとき（file:// で直接開いた等）は、従来のシンセ音・シンセBGMで代わりに鳴らす。
  const BGM_TRACKS = {
    title:  { file: 'assets/audio/bgm_musicbox.wav',   name: 'オルゴール' },
    field1: { file: 'assets/audio/bgm_cherry.wav',     name: 'チェリー' },
    field2: { file: 'assets/audio/bgm_strawberry.wav', name: 'ストロベリー' },
    field3: { file: 'assets/audio/bgm_rainbow.wav',    name: 'レインボー' },
    boss:   { file: 'assets/audio/bgm_galaxy.wav',     name: 'ギャラクシー' },
    result: { file: 'assets/audio/bgm_shop.wav',       name: 'おやすみ' },
  };
  const FIELD_TRACKS = ['field1', 'field2', 'field3'];
  const SFX_FILES = {
    hit: 'assets/audio/hit.wav',
    kill: 'assets/audio/enemy_die.wav',
    item: 'assets/audio/item.wav',
    powerup: 'assets/audio/powerup.wav',
    damage: 'assets/audio/damage.wav',
    warning: 'assets/audio/boss_warning.wav',
    clear: 'assets/audio/clear.wav',
    bomb: 'assets/audio/bomb.wav',
    shoot: 'assets/audio/shoot.wav',
  };
  const SETTINGS_KEY = 'mokomoko_settings_v1';

  class CuteAudio {
    constructor() {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = AC ? new AC() : null;
      this.buffers = {};
      this.failed = new Set();
      this.lastSfx = {};
      this.sfxMuted = false; // タイトル画面のデモプレイ中は効果音を鳴らさない
      this.bgmKey = null;    // 実際に鳴っている曲
      this.wantBgm = null;   // 鳴らしたい曲（読み込み待ちでも保持）
      this.bgmSrc = null;
      this.bgmTrackGain = null;
      // シンセBGM（フォールバック用）
      this.bgmTimer = 0;
      this.bgmStep = 0;

      // 保存済みの設定（音量・ミュート・好きな通常戦BGM）
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); } catch (e) { saved = {}; }
      this.volume = typeof saved.volume === 'number' ? saved.volume : 0.7;
      this.muted = !!saved.muted;
      this.fieldIndex = Number.isInteger(saved.fieldIndex) ? saved.fieldIndex % FIELD_TRACKS.length : 0;

      if (this.ctx) {
        this.master = this.ctx.createGain();
        this.master.connect(this.ctx.destination);
        this.bgmBus = this.ctx.createGain();
        this.bgmBus.gain.value = 0.55;
        this.bgmBus.connect(this.master);
        this.sfxBus = this.ctx.createGain();
        this.sfxBus.gain.value = 0.9;
        this.sfxBus.connect(this.master);
        this.applyVolume(true);
        this.loadAll();
      }

      // タブを隠したら音を止め、戻ったら再開
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx) return;
        if (document.hidden) this.ctx.suspend().catch(() => {});
        else if (this.unlocked) this.ctx.resume().catch(() => {});
      });
    }

    get enabled() { return !this.muted; }

    saveSettings() {
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({
          volume: this.volume, muted: this.muted, fieldIndex: this.fieldIndex,
        }));
      } catch (e) { /* 保存できない環境では無視 */ }
    }

    applyVolume(immediate = false) {
      if (!this.ctx) return;
      // 人の耳に自然に聞こえるよう二乗カーブで音量をかける
      const target = this.muted ? 0 : this.volume * this.volume;
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      if (immediate) this.master.gain.setValueAtTime(target, t);
      else {
        this.master.gain.setValueAtTime(this.master.gain.value, t);
        this.master.gain.linearRampToValueAtTime(target, t + 0.12);
      }
    }

    setVolume(v) {
      this.volume = Math.max(0, Math.min(1, v));
      this.applyVolume();
      this.saveSettings();
    }

    toggleMute() {
      this.muted = !this.muted;
      this.applyVolume();
      this.saveSettings();
      return this.muted;
    }

    decode(ab) {
      // 古い Safari 向けにコールバック版で包む
      return new Promise((resolve, reject) => this.ctx.decodeAudioData(ab, resolve, reject));
    }

    async loadOne(key, url) {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await this.decode(await res.arrayBuffer());
        this.buffers[key] = buf;
        // 読み込み待ちだった曲ならここで再生開始
        if (this.wantBgm === key && this.bgmKey !== key) this.playBgm(key);
      } catch (err) {
        this.failed.add(key);
        console.warn(`[サウンド] ${url} を読み込めませんでした（シンセ音で代用します）`, err);
      }
    }

    async loadAll() {
      // 効果音（小さい）→ タイトル曲 → 好きな通常戦曲 → ボス曲 → 残り の順で読み込む
      await Promise.all(Object.entries(SFX_FILES).map(([k, url]) => this.loadOne(k, url)));
      const order = ['title', this.fieldKey(), 'boss', ...FIELD_TRACKS, 'result'];
      const seen = new Set();
      for (const k of order) {
        if (seen.has(k)) continue;
        seen.add(k);
        await this.loadOne(k, BGM_TRACKS[k].file);
      }
    }

    unlock() {
      if (!this.ctx) return;
      this.unlocked = true;
      if (this.ctx.state === 'suspended' && !document.hidden) {
        this.ctx.resume().catch(() => {});
      }
    }

    fieldKey() { return FIELD_TRACKS[this.fieldIndex]; }

    nextField() {
      this.fieldIndex = (this.fieldIndex + 1) % FIELD_TRACKS.length;
      this.saveSettings();
      return this.fieldKey();
    }

    // BGM をクロスフェードで切り替える（同じ曲なら何もしない）
    playBgm(key, fade = 1.0) {
      this.wantBgm = key;
      if (!this.ctx) return;
      if (this.bgmKey === key && this.bgmSrc) return;
      const t = this.ctx.currentTime;
      if (this.bgmSrc) {
        const g = this.bgmTrackGain;
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(g.gain.value, t);
        g.gain.linearRampToValueAtTime(0, t + fade);
        try { this.bgmSrc.stop(t + fade + 0.05); } catch (e) { /* 停止済み */ }
        this.bgmSrc = null;
        this.bgmKey = null;
      }
      const buf = this.buffers[key];
      if (!buf) return; // まだ読み込み中なら loadOne 完了時に再生される
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(1, t + fade * 0.8);
      src.connect(g);
      g.connect(this.bgmBus);
      src.start(t);
      this.bgmSrc = src;
      this.bgmTrackGain = g;
      this.bgmKey = key;
    }

    // 読み込んだ WAV を鳴らす（無ければ false を返してシンセ音にフォールバック）
    playSample(key, vol = 0.8, rate = 1.0) {
      const buf = this.buffers[key];
      if (!buf) return false;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = rate;
      const g = this.ctx.createGain();
      g.gain.value = vol;
      src.connect(g);
      g.connect(this.sfxBus);
      src.start();
      return true;
    }

    tone(freq, dur, type = 'sine', vol = 0.08, slideTo = null) {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }
    // タイトル画面（デモ中は効果音オフ）でもボタン操作の音だけは鳴らす
    uiSfx(name) {
      const prev = this.sfxMuted;
      this.sfxMuted = false;
      this.sfx(name);
      this.sfxMuted = prev;
    }

    sfx(name) {
      if (this.muted || this.sfxMuted || !this.ctx || this.ctx.state !== 'running') return;
      const now = performance.now();
      // 同じ音の連打で耳が痛くならないよう間引く（撃破音は少し短めの間隔まで許可）
      const gap = name === 'kill' ? 45 : 65;
      if (this.lastSfx[name] && now - this.lastSfx[name] < gap) return;
      this.lastSfx[name] = now;
      const jitter = () => 0.92 + Math.random() * 0.16; // 毎回少しだけ音程を揺らして単調さを消す
      if (name === 'slash') {
        this.tone(540 + Math.random() * 120, 0.11, 'triangle', 0.06, 210);
      } else if (name === 'hit') {
        if (!this.playSample('hit', 0.45, jitter())) this.tone(320 + Math.random() * 90, 0.07, 'sine', 0.05, 160);
      } else if (name === 'kill') {
        if (!this.playSample('kill', 0.42, jitter())) this.tone(660, 0.1, 'sine', 0.05, 1100);
      } else if (name === 'magic') {
        this.tone(880, 0.16, 'sine', 0.05, 1320);
      } else if (name === 'arrow') {
        if (!this.playSample('shoot', 0.32, 1.05 + Math.random() * 0.15)) this.tone(720, 0.08, 'triangle', 0.04, 480);
      } else if (name === 'loot') {
        this.playSample('item', 0.8);
        [784, 988, 1175, 1568].forEach((f, i) => {
          setTimeout(() => this.tone(f, 0.18, 'sine', 0.045), i * 55);
        });
      } else if (name === 'levelup') {
        this.playSample('powerup', 0.85);
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          setTimeout(() => this.tone(f, 0.28, 'triangle', 0.06), i * 65);
        });
      } else if (name === 'select') {
        this.playSample('item', 0.7, 1.15);
        [1046.5, 1318.5, 1568].forEach((f, i) => setTimeout(() => this.tone(f, 0.2, 'sine', 0.05), i * 45));
      } else if (name === 'eshot') {
        // ボスの弾発射音（ぽわん）
        this.tone(760, 0.12, 'triangle', 0.035, 420);
      } else if (name === 'pop') {
        this.tone(300 + Math.random() * 60, 0.16, 'triangle', 0.06, 90);
      } else if (name === 'wave') {
        this.tone(520, 0.3, 'sine', 0.05, 180);
      } else if (name === 'damage') {
        if (!this.playSample('damage', 0.6)) this.tone(220, 0.14, 'square', 0.04, 110);
      } else if (name === 'warning') {
        if (!this.playSample('warning', 0.85)) this.tone(440, 0.4, 'square', 0.05, 330);
      } else if (name === 'bomb') {
        if (!this.playSample('bomb', 0.75)) this.tone(160, 0.5, 'sawtooth', 0.06, 60);
      } else if (name === 'clear') {
        if (!this.playSample('clear', 0.85)) {
          [784, 988, 1175, 1568, 1976].forEach((f, i) => setTimeout(() => this.tone(f, 0.3, 'triangle', 0.06), i * 80));
        }
      }
    }
    // 経験値ジェム取得音：連続で拾うほど音程が上がっていく「ポロロン♪」
    gem(combo) {
      if (this.muted || this.sfxMuted || !this.ctx || this.ctx.state !== 'running') return;
      const now = performance.now();
      if (this.lastSfx.gem && now - this.lastSfx.gem < 38) return;
      this.lastSfx.gem = now;
      const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
      const semi = scale[Math.min(scale.length - 1, combo)];
      this.tone(1046.5 * Math.pow(2, semi / 12), 0.09, 'sine', 0.035);
    }

    // カード選択中などに BGM を少し小さくする
    duck(on) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      this.bgmBus.gain.cancelScheduledValues(t);
      this.bgmBus.gain.setValueAtTime(this.bgmBus.gain.value, t);
      this.bgmBus.gain.linearRampToValueAtTime(on ? 0.25 : 0.55, t + 0.25);
    }

    // シンセ版の草原オルゴールBGM：WAV が読み込めなかった曲のときだけ代わりに鳴らす
    tickBgm(dt) {
      if (!this.wantBgm || !this.failed.has(this.wantBgm)) return;
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      this.bgmTimer -= dt;
      if (this.bgmTimer > 0) return;
      this.bgmTimer = 0.26;
      // 牧歌的でかわいいパステル草原オルゴール進行（F major）
      const melody = [
        698.46, 880.0, 1046.5, 880.0, 783.99, 698.46, 783.99, 880.0,
        932.33, 880.0, 783.99, 698.46, 659.25, 587.33, 659.25, 783.99,
      ];
      const bass = [174.61, 174.61, 220.0, 220.0, 233.08, 233.08, 196.0, 261.63];
      const f = melody[this.bgmStep % melody.length];
      this.tone(f, 0.24, 'sine', 0.028);
      if (this.bgmStep % 2 === 0) {
        const bf = bass[(this.bgmStep / 2) % bass.length];
        this.tone(bf, 0.42, 'triangle', 0.025);
      }
      this.bgmStep++;
    }
  }
  const audio = new CuteAudio();

  // オフスクリーン草原タイル生成（手描きRPG風の明るいパステル草地）
  let grassTile = null;
  function buildGrassTile() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#88bf68';
    g.fillRect(0, 0, 512, 512);

    // 柔らかな濃淡パッチ（シームレスになるようラップ描画）
    const patches = [
      { x: 90, y: 110, r: 95, col: 'rgba(155, 212, 114, 0.42)' },
      { x: 340, y: 80, r: 110, col: 'rgba(116, 176, 88, 0.35)' },
      { x: 240, y: 290, r: 120, col: 'rgba(164, 220, 122, 0.38)' },
      { x: 430, y: 390, r: 95, col: 'rgba(114, 172, 86, 0.34)' },
      { x: 75, y: 420, r: 85, col: 'rgba(158, 214, 124, 0.36)' },
    ];
    for (const p of patches) {
      for (const ox of [-512, 0, 512]) {
        for (const oy of [-512, 0, 512]) {
          const grad = g.createRadialGradient(p.x + ox, p.y + oy, 8, p.x + ox, p.y + oy, p.r);
          grad.addColorStop(0, p.col);
          grad.addColorStop(1, 'rgba(136, 191, 104, 0)');
          g.fillStyle = grad;
          g.beginPath();
          g.arc(p.x + ox, p.y + oy, p.r, 0, Math.PI * 2);
          g.fill();
        }
      }
    }

    // 草の房＆パステル小花を散りばめる
    let seed = 4219;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    for (let i = 0; i < 150; i++) {
      const x = rand() * 512;
      const y = rand() * 512;
      g.strokeStyle = rand() > 0.5 ? 'rgba(84, 138, 62, 0.55)' : 'rgba(182, 232, 132, 0.65)';
      g.lineWidth = 2;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x - 3, y - 7);
      g.moveTo(x, y);
      g.lineTo(x + 3, y - 6);
      g.stroke();
    }
    const flowerCols = ['#ffd2ea', '#fff4a3', '#d6f2ff', '#ffffff', '#e6c9ff'];
    for (let i = 0; i < 55; i++) {
      const x = rand() * 512;
      const y = rand() * 512;
      const col = flowerCols[Math.floor(rand() * flowerCols.length)];
      g.fillStyle = col;
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        g.beginPath();
        g.arc(x + Math.cos(a) * 2.5, y + Math.sin(a) * 2.5, 2.2, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = '#ffe169';
      g.beginPath();
      g.arc(x, y, 1.6, 0, Math.PI * 2);
      g.fill();
    }
    grassTile = c;
  }
  buildGrassTile();

  // ゲーム状態
  // viewW / viewH は「ワールド座標で見えている広さ」。スマホなど小さい画面では zoom < 1 にして広く見せる
  let screenW = window.innerWidth;
  let screenH = window.innerHeight;
  let zoom = 1;
  let viewW = screenW;
  let viewH = screenH;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    screenW = window.innerWidth;
    screenH = window.innerHeight;
    zoom = Math.max(0.62, Math.min(1, Math.min(screenW, screenH) / 560));
    viewW = screenW / zoom;
    viewH = screenH / zoom;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(screenW * dpr);
    canvas.height = Math.floor(screenH * dpr);
  }
  window.addEventListener('resize', resize);
  resize();

  const keys = {};
  let pointerActive = false;
  let pointerX = 0;
  let pointerY = 0;
  let autoMode = true;
  let autoPickCards = false; // 開発用シミュレーション時にカードを自動で選ぶ

  window.addEventListener('keydown', (e) => {
    audio.unlock();
    keys[e.code] = true;
    if (e.repeat) return;
    // ショップ表示中は Esc で閉じる（Enter/Space はボタン操作に任せる）
    if (shopOpen) {
      if (e.code === 'Escape') { e.preventDefault(); closeShop(); }
      return;
    }
    // 宝箱ルーレット表示中は Enter / Space で受け取る
    if (chestOpen) {
      if ((e.code === 'Enter' || e.code === 'Space') && !chestOk.disabled) { e.preventDefault(); closeChestUi(); }
      return;
    }
    // レベルアップカード表示中は 1〜3 キー（テンキーも可）で選択
    if (state && state.paused && cardChoices.length) {
      const m = /^(?:Digit|Numpad)([1-3])$/.exec(e.code);
      if (m) { e.preventDefault(); chooseCard(Number(m[1]) - 1); return; }
      if (e.code === 'KeyR') { e.preventDefault(); rerollCards(); return; }
    }
    if ((e.code === 'Escape' || e.code === 'KeyP') && (userPaused || canPause())) {
      e.preventDefault();
      togglePause();
      return;
    }
    if (userPaused) return;
    if (e.code === 'KeyM') {
      toggleMute();
    } else if (e.code === 'Enter' || e.code === 'Space') {
      // タイトルでは冒険開始、リザルトではもういちど
      if (scene === 'title' && !startBtn.disabled) { e.preventDefault(); startGame(); }
      else if (scene === 'over') { e.preventDefault(); startGame(); }
    }
  });
  // タイトル画面で最初に触れたとき（ブラウザの自動再生制限を解除）にタイトルBGMを流し始める
  window.addEventListener('pointerdown', () => { audio.unlock(); }, { capture: true });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });

  // タッチ操作用の仮想スティック（触った場所が中心になる）
  const joy = { active: false, id: -1, ox: 0, oy: 0, x: 0, y: 0 };
  const JOY_R = 56;
  canvas.addEventListener('pointerdown', (e) => {
    audio.unlock();
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      if (joy.active) return;
      joy.active = true;
      joy.id = e.pointerId;
      joy.ox = joy.x = e.clientX;
      joy.oy = joy.y = e.clientY;
      return;
    }
    pointerActive = true;
    pointerX = e.clientX;
    pointerY = e.clientY;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (joy.active && e.pointerId === joy.id) {
      joy.x = e.clientX;
      joy.y = e.clientY;
      // 指が大きく離れたら中心もついてくる（スティックが端に張り付かないように）
      const dx = joy.x - joy.ox;
      const dy = joy.y - joy.oy;
      const d = Math.hypot(dx, dy);
      if (d > JOY_R * 1.6) {
        joy.ox = joy.x - (dx / d) * JOY_R * 1.6;
        joy.oy = joy.y - (dy / d) * JOY_R * 1.6;
      }
      return;
    }
    if (!pointerActive) return;
    pointerX = e.clientX;
    pointerY = e.clientY;
  });
  const endPointer = (e) => {
    if (joy.active && e.pointerId === joy.id) { joy.active = false; return; }
    pointerActive = false;
  };
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);

  autoBtn.addEventListener('click', () => {
    audio.unlock();
    autoMode = !autoMode;
    autoBtn.textContent = autoMode ? '★ オート移動: ON' : '★ オート移動: OFF';
    autoBtn.classList.toggle('active', autoMode);
  });

  // --- サウンド操作UI（ミュート・曲切替・音量スライダー） ---
  function refreshSoundUi() {
    bgmBtn.textContent = audio.muted ? '♪ 音: OFF' : '♪ 音: ON';
    bgmBtn.classList.toggle('active', !audio.muted);
    trackBtn.textContent = `♫ ${BGM_TRACKS[audio.fieldKey()].name}`;
    for (const s of volSliders) s.value = String(Math.round(audio.volume * 100));
  }
  function toggleMute() {
    audio.unlock();
    audio.toggleMute();
    refreshSoundUi();
  }
  bgmBtn.addEventListener('click', toggleMute);
  trackBtn.addEventListener('click', () => {
    audio.unlock();
    const key = audio.nextField();
    // ボス戦中はボス曲を優先し、ボスを倒した後に選んだ曲へ戻る
    if (scene === 'play' && audio.wantBgm !== 'boss') audio.playBgm(key);
    refreshSoundUi();
  });
  for (const s of volSliders) {
    s.addEventListener('input', () => {
      audio.unlock();
      if (audio.muted) audio.toggleMute(); // 音量を触ったらミュート解除
      audio.setVolume(Number(s.value) / 100);
      refreshSoundUi();
    });
  }
  refreshSoundUi();

  bossBtn.addEventListener('click', () => {
    audio.unlock();
    spawnBoss();
  });

  retryBtn.addEventListener('click', () => {
    audio.unlock();
    startGame();
  });
  for (const b of document.querySelectorAll('.shop-open-btn')) b.addEventListener('click', () => { audio.unlock(); openShop(); });
  shopCloseBtn.addEventListener('click', closeShop);
  shopResetBtn.addEventListener('click', onResetClick);
  shopGrid.addEventListener('click', (e) => {
    const b = e.target.closest('.shop-buy');
    if (b && !b.disabled) buyUpgrade(b.dataset.id);
  });
  shopOverlay.addEventListener('pointerdown', (e) => { if (e.target === shopOverlay) closeShop(); });
  rerollBtn.addEventListener('click', rerollCards);
  pauseBtn.addEventListener('click', () => { audio.unlock(); openPause(); });
  pauseResumeBtn.addEventListener('click', closePause);
  pauseQuitBtn.addEventListener('click', () => {
    // 冒険をおえる：ここまでの結果で星くずをもらってリザルトへ
    closePause();
    if (state && !state.over) onGameOver();
  });
  // タブを離れたり、ウィンドウからフォーカスが外れたら自動で一時停止
  document.addEventListener('visibilitychange', () => { if (document.hidden) openPause(); });
  window.addEventListener('blur', () => openPause());
  chestOk.addEventListener('click', () => {
    if (!chestOk.disabled) closeChestUi();
  });
  toTitleBtn.addEventListener('click', () => {
    audio.unlock();
    goTitle();
  });
  startBtn.addEventListener('click', () => {
    audio.unlock();
    startGame();
  });

  // --- 画面遷移 ---
  function startGame() {
    resetGame(false);
    setScene('play');
    audio.sfxMuted = false;
    audio.playBgm(audio.fieldKey(), 0.8);
  }

  function goTitle() {
    resetGame(true);
    updateShopBadges();
    setScene('title');
    audio.sfxMuted = true;
    audio.playBgm('title', 0.8);
  }

  // =====================================================================
  //  第4段階：セーブデータ（星くず・永続強化・記録）
  // =====================================================================
  const SAVE_KEY = 'mokomoko_save_v1';
  const OLD_RECORD_KEY = 'mokomoko_record_v1'; // 第1〜3段階の記録（あれば引き継ぐ）

  // 星くずショップの永続強化。cost[i] は Lv i → i+1 の値段
  const UPGRADE_DEFS = [
    { id: 'atk', name: 'ほしのちから', icon: 'assets/fx/item_power.png', max: 5, cost: [40, 80, 140, 220, 320],
      fx: (lv) => `攻撃力 +${lv * 6}%` },
    { id: 'hp', name: 'もこもこハート', icon: 'assets/fx/bullet_heart.png', max: 5, cost: [30, 60, 110, 170, 250],
      fx: (lv) => `最大HP +${lv * 20}` },
    { id: 'regen', name: 'ほかほかキャンディ', icon: 'assets/fx/bullet_candy.png', max: 3, cost: [50, 110, 200],
      fx: (lv) => `自然回復 +${(lv * 0.5).toFixed(1)}/秒` },
    { id: 'speed', name: 'てんしのリボン', icon: 'assets/fx/bullet_ribbon.png', max: 3, cost: [40, 90, 160],
      fx: (lv) => `移動スピード +${lv * 5}%` },
    { id: 'magnet', name: 'しゃぼんの輪', icon: 'assets/fx/bullet_bubble.png', max: 3, cost: [30, 70, 130],
      fx: (lv) => `吸い寄せ +${lv * 20}%` },
    { id: 'exp', name: 'まなびの音符', icon: 'assets/fx/bullet_note.png', max: 5, cost: [50, 100, 160, 240, 340],
      fx: (lv) => `経験値 +${lv * 8}%` },
    { id: 'haste', name: 'ゆきのリズム', icon: 'assets/fx/bullet_snow.png', max: 3, cost: [60, 130, 230],
      fx: (lv) => `攻撃間隔 -${lv * 4}%` },
    { id: 'crit', name: 'よつばのおまもり', icon: 'assets/fx/bullet_clover.png', max: 3, cost: [50, 110, 200],
      fx: (lv) => `会心率 +${lv * 3}%` },
    { id: 'reroll', name: 'ひきなおしの星', icon: 'assets/fx/bullet_star.png', max: 3, cost: [80, 160, 280],
      fx: (lv) => `引き直し ${lv}回` },
    { id: 'revive', name: 'つきのいのり', icon: 'assets/fx/bullet_moon.png', max: 1, cost: [400],
      fx: (lv) => (lv ? '力尽きても1回だけ復活' : '復活なし') },
  ];

  function defaultSave() {
    return { v: 1, stars: 0, totalStars: 0, up: {}, runs: 0, clears: 0, best: { time: 0, kills: 0, level: 0 } };
  }

  function loadSave() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { s = null; }
    const d = defaultSave();
    if (!s || typeof s !== 'object') {
      s = d;
      // 以前の記録（生存時間・討伐数）があれば引き継ぐ
      try {
        const old = JSON.parse(localStorage.getItem(OLD_RECORD_KEY) || '{}');
        if (old.time) s.best.time = old.time;
        if (old.kills) s.best.kills = old.kills;
      } catch (e) { /* 古い記録が壊れていても無視 */ }
    }
    // 足りない項目を補う（将来の項目追加に備えて）
    s.up = s.up && typeof s.up === 'object' ? s.up : {};
    s.best = Object.assign(d.best, s.best || {});
    for (const k of ['stars', 'totalStars', 'runs', 'clears']) s[k] = Math.max(0, Math.floor(Number(s[k]) || 0));
    for (const u of UPGRADE_DEFS) s.up[u.id] = Math.max(0, Math.min(u.max, Math.floor(Number(s.up[u.id]) || 0)));
    return s;
  }

  let save = loadSave();
  function writeSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* 保存できない環境では無視 */ }
  }
  const upLv = (id) => save.up[id] || 0;

  // 冒険の結果からもらえる星くずを計算（内訳つき）
  function calcStardust() {
    const parts = [
      ['生存時間', Math.floor(state.time / 10)],
      ['討伐数', Math.floor(state.kills / 150)],
      ['ボス撃破', state.bossKills * 15],
      ['到達レベル', state.level * 2],
      ['ハムスター', state.bonusStars || 0],
      ['最大コンボ', Math.min(30, Math.floor((state.maxCombo || 0) / 100))],
    ];
    if (state.cleared) parts.push(['クリアボーナス', 120]);
    const total = parts.reduce((a, p) => a + p[1], 0);
    return { total, parts: parts.filter((p) => p[1] > 0) };
  }

  function formatTime(sec) {
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(Math.floor(sec % 60)).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  let starCountTimer = 0;
  function onGameOver() {
    state.over = true;
    setScene('over');
    audio.playBgm('result', 1.4);

    // --- 記録と星くずをセーブ ---
    const prev = { ...save.best };
    const newTime = state.time > prev.time;
    const newKills = state.kills > prev.kills;
    const dust = calcStardust();
    // 開発用の早送りシミュレーション中はセーブしない
    if (!autoPickCards) {
      save.best.time = Math.max(prev.time, state.time);
      save.best.kills = Math.max(prev.kills, state.kills);
      save.best.level = Math.max(prev.level || 0, state.level);
      save.stars += dust.total;
      save.totalStars += dust.total;
      save.runs += 1;
      if (state.cleared) save.clears += 1;
      writeSave();
    }

    resLv.textContent = `Lv.${state.level}`;
    resKills.textContent = `${state.kills}体`;
    resTime.textContent = formatTime(state.time);
    resBoss.textContent = `${state.bossKills}体`;
    resLv.parentElement.classList.remove('new');
    resKills.parentElement.classList.toggle('new', newKills && state.kills > 0);
    resTime.parentElement.classList.toggle('new', newTime && state.time > 1);
    resRecord.textContent = `ベスト記録　生存 ${formatTime(save.best.time)} ／ 討伐 ${save.best.kills}体`;
    // ラスボスを倒していればクリア表示（エンドレスで何体倒したかも）
    const h2 = gameoverOverlay.querySelector('h2');
    h2.textContent = state.cleared ? '★ ゆめの国をすくった！ ★' : '☆ おやすみタイム ☆';
    h2.classList.toggle('cleared', !!state.cleared);
    const endlessTxt = state.cleared ? `　／　エンドレス到達：＋${state.endless}` : '';
    gameoverStats.textContent = `最終装備：${SWORD_TIERS[state.swordTier].name}　／　最大コンボ ${state.maxCombo}${endlessTxt}`;

    // 星くず：内訳を出して、合計をカウントアップ表示
    resStarsBreak.innerHTML = dust.parts.map((p) => `<span>${p[0]} <b>+${p[1]}</b></span>`).join('');
    const from = save.stars - dust.total;
    const t0 = performance.now();
    cancelAnimationFrame(starCountTimer);
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / 1200);
      const e = 1 - Math.pow(1 - k, 3);
      resStarsGain.textContent = `+${Math.round(dust.total * e)}`;
      resStarsTotal.textContent = `${Math.round(from + dust.total * e)}`;
      if (k < 1) starCountTimer = requestAnimationFrame(step);
    };
    resStarsGain.textContent = '+0';
    resStarsTotal.textContent = `${from}`;
    starCountTimer = requestAnimationFrame(step);
    updateShopBadges();

    bossWarnEl.classList.remove('show');
    gameoverOverlay.style.display = 'flex';
  }


  // ゲームエンティティ
  let state = null;

  function createProps() {
    const props = [
      // 動画と同じく中央の象徴的な大樹！
      { type: 'prop_tree_oak', x: CENTER_X, y: CENTER_Y + 26, w: 235, h: 245, r: 30, canopy: true },
      // 周囲を彩る桜の木・クリスタル苔岩・星の実の茂み
      { type: 'prop_rocks', x: CENTER_X - 245, y: CENTER_Y - 150, w: 120, h: 96, r: 32 },
      { type: 'prop_rocks', x: CENTER_X + 275, y: CENTER_Y - 170, w: 112, h: 90, r: 28 },
      { type: 'prop_bush', x: CENTER_X - 310, y: CENTER_Y + 135, w: 86, h: 78, r: 22 },
      { type: 'prop_bush', x: CENTER_X + 255, y: CENTER_Y + 185, w: 88, h: 80, r: 22 },
      { type: 'prop_tree_sakura', x: CENTER_X - 420, y: CENTER_Y - 260, w: 210, h: 210, r: 26, canopy: true },
      { type: 'prop_tree_sakura', x: CENTER_X + 440, y: CENTER_Y + 240, w: 200, h: 200, r: 26, canopy: true },
      { type: 'prop_tree_oak', x: CENTER_X + 490, y: CENTER_Y - 310, w: 215, h: 220, r: 28, canopy: true },
      { type: 'prop_tree_oak', x: CENTER_X - 480, y: CENTER_Y + 340, w: 215, h: 220, r: 28, canopy: true },
    ];
    // さらに外周へ自然な草原プロップを追加
    let s = 9182;
    const rnd = () => { s = (s * 48271) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = 0; i < 28; i++) {
      const ang = rnd() * Math.PI * 2;
      const dist = 470 + rnd() * 640;
      const x = CENTER_X + Math.cos(ang) * dist;
      const y = CENTER_Y + Math.sin(ang) * dist;
      const roll = rnd();
      if (roll < 0.28) {
        props.push({ type: 'prop_tree_sakura', x, y, w: 195, h: 195, r: 24, canopy: true });
      } else if (roll < 0.50) {
        props.push({ type: 'prop_tree_oak', x, y, w: 215, h: 220, r: 26, canopy: true });
      } else if (roll < 0.78) {
        props.push({ type: 'prop_rocks', x, y, w: 108, h: 86, r: 28 });
      } else {
        props.push({ type: 'prop_bush', x, y, w: 82, h: 74, r: 20 });
      }
    }
    return props;
  }

  // 星くずショップで買った永続強化を、冒険の開始時に反映する
  function applyPermanentUpgrades() {
    state.atkMul += upLv('atk') * 0.06;
    state.maxHp += upLv('hp') * 20;
    state.hp = state.maxHp;
    state.regen += upLv('regen') * 0.5;
    state.speedMul += upLv('speed') * 0.05;
    state.magnetBase = 95 * (1 + upLv('magnet') * 0.2);
    state.magnet = state.magnetBase;
    state.expMul = 1 + upLv('exp') * 0.08;
    state.cdMul *= 1 - upLv('haste') * 0.04;
    state.critBonus += upLv('crit') * 0.03;
    state.rerolls = state.rerollMax = upLv('reroll');
    state.revives = upLv('revive');
  }

  // demo = true のときはタイトル画面の裏で流すデモプレイ（オート移動・ダメージを受けない）
  function resetGame(demo = false) {
    gameoverOverlay.style.display = 'none';
    closeLevelUpUi();
    closeChestUi();
    if (bossWarnEl) bossWarnEl.classList.remove('show');
    if (bannerEl) bannerEl.classList.remove('show');
    bossNameEl.dataset.name = '';
    lootLog.innerHTML = '';
    bossBarWrap.style.display = 'none';

    const party = [
      {
        id: 'moko', name: 'もこもこ', role: 'sword',
        bodyImg: 'hero_moko_body', armLImg: 'hero_moko_arm_l', armRImg: 'hero_moko_arm_r',
        legLImg: 'hero_moko_leg_l', legRImg: 'hero_moko_leg_r',
        tailLImg: 'hero_moko_tail_l', tailRImg: 'hero_moko_tail_r',
        weaponImg: 'weapon_sword', offhandImg: null,
        drawW: 72, drawH: 95,
        pxR: 99 / 166, pyR: 118 / 220, hxR: 121 / 166, hyR: 148 / 220,
        pxL: 66 / 166, pyL: 118 / 220, hxL: 44 / 166, hyL: 146 / 220, restAngleL: Math.atan2(28, -22),
        legLx: 68 / 166, legLy: 180 / 220, legRx: 96 / 166, legRy: 180 / 220,
        tailLx: 40 / 166, tailLy: 34 / 220, tailRx: 126 / 166, tailRy: 34 / 220,
        x: CENTER_X - 24, y: CENTER_Y - 68, ox: 0, oy: 0,
        facing: 1, faceLockTimer: 0, walkPhase: 0, isMoving: false, lungeX: 0, lungeY: 0,
        swingTimer: 0, swingDur: 0.34, swingAngle: 0, swingSide: 1,
        attackCd: 0.25,
      },
      {
        id: 'nemu', name: 'ねむねむ', role: 'mage',
        bodyImg: 'hero_nemu_body', armLImg: 'hero_nemu_arm_l', armRImg: 'hero_nemu_arm_r',
        legLImg: 'hero_nemu_leg_l', legRImg: 'hero_nemu_leg_r',
        tailLImg: null, tailRImg: null,
        weaponImg: 'weapon_staff', offhandImg: null,
        drawW: 60, drawH: 90,
        pxR: 87 / 147, pyR: 128 / 220, hxR: 106 / 147, hyR: 161 / 220,
        pxL: 54 / 147, pyL: 128 / 220, hxL: 34 / 147, hyL: 160 / 220, restAngleL: Math.atan2(32, -20),
        legLx: 59 / 147, legLy: 180 / 220, legRx: 85 / 147, legRy: 180 / 220,
        x: CENTER_X - 66, y: CENTER_Y - 88, ox: -44, oy: -24,
        facing: 1, faceLockTimer: 0, walkPhase: 1.4, isMoving: false, lungeX: 0, lungeY: 0,
        swingTimer: 0, swingDur: 0.42, swingAngle: 0, swingSide: 1,
        attackCd: 0.65, aoeCd: 1.5,
      },
      {
        id: 'prince', name: 'プリンス', role: 'lance',
        bodyImg: 'hero_prince_body', armLImg: 'hero_prince_arm_l', armRImg: 'hero_prince_arm_r',
        legLImg: 'hero_prince_leg_l', legRImg: 'hero_prince_leg_r',
        tailLImg: null, tailRImg: null,
        weaponImg: 'weapon_lance', offhandImg: 'weapon_shield',
        drawW: 48, drawH: 90,
        pxR: 78 / 118, pyR: 114 / 220, hxR: 90 / 118, hyR: 156 / 220,
        pxL: 31 / 118, pyL: 115 / 220, hxL: 16 / 118, hyL: 154 / 220, restAngleL: Math.atan2(39, -15),
        legLx: 44 / 118, legLy: 174 / 220, legRx: 72 / 118, legRy: 174 / 220,
        x: CENTER_X + 26, y: CENTER_Y - 56, ox: 46, oy: 10,
        facing: 1, faceLockTimer: 0, walkPhase: 2.7, isMoving: false, lungeX: 0, lungeY: 0,
        swingTimer: 0, swingDur: 0.30, swingAngle: 0, swingSide: 1,
        attackCd: 0.50,
      },
      {
        id: 'mint', name: 'ミントムーン', role: 'bow',
        bodyImg: 'hero_mint_body', armLImg: 'hero_mint_arm_l', armRImg: 'hero_mint_arm_r',
        legLImg: 'hero_mint_leg_l', legRImg: 'hero_mint_leg_r',
        tailLImg: null, tailRImg: null,
        weaponImg: 'weapon_bow', offhandImg: null,
        drawW: 49, drawH: 90,
        pxR: 76 / 120, pyR: 120 / 220, hxR: 93 / 120, hyR: 158 / 220,
        pxL: 35 / 120, pyL: 120 / 220, hxL: 12 / 120, hyL: 156 / 220, restAngleL: Math.atan2(36, -23),
        legLx: 44 / 120, legLy: 174 / 220, legRx: 72 / 120, legRy: 174 / 220,
        x: CENTER_X - 42, y: CENTER_Y - 22, ox: -28, oy: 36,
        facing: 1, faceLockTimer: 0, walkPhase: 4.1, isMoving: false, lungeX: 0, lungeY: 0,
        swingTimer: 0, swingDur: 0.32, swingAngle: 0, swingSide: 1,
        attackCd: 0.42,
      },
    ];

    state = {
      demo,
      time: 0,
      over: false,
      bossKills: 0,
      level: 1,
      exp: 0,
      expNext: 40,
      hp: 150,
      maxHp: 150,
      atk: 26,
      moveSpeed: 175,
      swordTier: 0,
      kills: 0,
      camX: CENTER_X,
      camY: CENTER_Y - 40,
      shake: 0,
      party,
      props: createProps(),
      enemies: [],
      projectiles: [],
      slashes: [],
      aoeRings: [],
      pillars: [],
      loots: [],
      popups: [],
      particles: [],
      petals: Array.from({ length: 26 }, () => ({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        vx: 16 + Math.random() * 20,
        vy: 14 + Math.random() * 18,
        rot: Math.random() * Math.PI * 2,
        sz: 4 + Math.random() * 4,
        col: Math.random() > 0.35 ? '#ffd0e8' : '#fff6b0',
      })),
      spawnCd: 0.25,
      // --- 第3段階：ボスラッシュ ---
      bossIndex: 0,                    // 次に出るボス（BOSS_DEFS の番号）
      nextBossAt: BOSS_SCHEDULE[0],    // 次のボス出現時刻
      nextRareAt: RARE_FIRST,          // 次のレアモンスター出現時刻
      enemyBullets: [],
      hazards: [],                     // 予兆リング・突進ライン
      chests: [],                      // 宝箱
      cleared: false,                  // 女王さま撃破済み
      endless: 0,                      // エンドレスで倒したボス数
      invuln: 0,

      // --- 第2段階：経験値ジェム＆スキルビルド ---
      gems: [],
      bombs: [],      // いちごボム（放物線で飛んでいる最中）
      comets: [],     // 流れ星（落下中）
      waves: [],      // 肉球ショックウェーブ
      blasts: [],     // 爆発エフェクト
      skills: {},     // { orbit: { lv, cd, evo } ... }
      passives: {},   // { power: lv ... }
      atkMul: 1,      // ほしのちから
      cdMul: 1,       // リズムアップ（攻撃間隔の倍率）
      speedMul: 1,    // てんしのはね
      critBonus: 0,   // よつばのクローバー
      lootBonus: 0,
      magnet: 95,     // ジェム吸い寄せ半径
      regen: 2.2,     // 自然回復/秒
      orbitAngle: 0,
      pendingLevelUps: 0,
      levelUpDelay: 0,
      paused: false,
      gemCombo: 0,
      gemComboTimer: 0,

      // --- 第4段階：永続強化まわり ---
      magnetBase: 95, // しゃぼん吸引の計算の元になる吸い寄せ半径
      expMul: 1,      // 経験値倍率
      rerolls: 0,     // のこりカード引き直し回数
      rerollMax: 0,
      revives: 0,     // のこり復活回数
      bonusStars: 0,  // ハムスターなどでもらった星くず

      // --- 第5段階：コンボ＆フィーバー ---
      combo: 0,
      comboTimer: 0,
      maxCombo: 0,
      fever: 0,       // フィーバーゲージ（0〜1）
      feverTime: 0,   // フィーバー残り秒
      feverCount: 0,
    };
    hitstop = 0;
    slowmo = 0;
    screenFlash = 0;
    userPaused = false;
    gameWrap.classList.remove('fever');
    pauseOverlay.classList.remove('show');
    comboBox.classList.remove('show', 'hot', 'fever-on');
    comboHudLast.combo = -1; comboHudLast.fever = -1; comboHudLast.feverOn = null; comboHudLast.show = null;
    if (!demo) applyPermanentUpgrades();

    // 開始直後から動画のようにゴブリン＆スライムの群れを周囲に配置して即バトル開始！
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const dist = 260 + Math.random() * 170;
      const kind = i % 4 === 0 ? 'slime' : (i % 6 === 0 ? 'catimp' : 'goblin');
      spawnEnemyAt(CENTER_X + Math.cos(ang) * dist, CENTER_Y - 40 + Math.sin(ang) * dist, kind);
    }

    // 初期ドロップを1つ近くに置いてハクスラ演出をすぐ体験できるように！
    spawnLoot(CENTER_X + 120, CENTER_Y + 35, LOOT_TABLE[0]);
    updateHud();
    renderSkillIcons();
  }

  function addLootToast(text, color) {
    const div = document.createElement('div');
    div.className = 'loot-toast';
    div.style.borderLeftColor = color;
    div.textContent = text;
    lootLog.prepend(div);
    while (lootLog.children.length > 4) {
      lootLog.lastChild.remove();
    }
    setTimeout(() => {
      div.style.transition = 'opacity 0.5s';
      div.style.opacity = '0';
      setTimeout(() => div.remove(), 550);
    }, 4500);
  }

  function spawnEnemyAt(x, y, kind) {
    // 敵の強さはレベルと経過時間の両方で上がる（ジェム制でレベルの上がり方がゆるやかになったため時間も加味）
    const tm = state.time;
    // ラスボス撃破後のエンドレスでは、エンドレスボスを倒すたびに雑魚もぐんぐん強くなる
    const endlessMul = 1 + (state.endless || 0) * 0.3 + (state.cleared ? 0.2 : 0);
    const lvScale = (1 + (state.level - 1) * 0.12) * (1 + tm / 70 + (tm / 240) * (tm / 240)) * endlessMul;
    const dmgScale = (1 + tm / 120) * endlessMul;
    // 後半ほど敵が速く・押し返されにくくなる（オート移動で放置しても安全、にならないように）
    const spdScale = Math.min(1.75, 1 + tm / 600);
    const kbMul = Math.max(0.35, 1 - tm / 900);
    const cfg = {
      goblin: { img: 'mob_goblin_body', hp: 58 * lvScale, spd: 68 + Math.random() * 16, w: 62, h: 78, exp: 12, dmg: 7, r: 22, isBoss: false },
      slime:  { img: 'mob_slime',       hp: 46 * lvScale, spd: 58 + Math.random() * 14, w: 54, h: 52, exp: 10, dmg: 6, r: 20, isBoss: false },
      catimp: { img: 'mob_catimp_body', hp: 64 * lvScale, spd: 76 + Math.random() * 14, w: 72, h: 70, exp: 16, dmg: 9, r: 22, isBoss: false },
      boss:   { img: 'mob_boss_body',   hp: 1150 * lvScale, spd: 54, w: 128, h: 138, exp: 120, dmg: 18, r: 46, isBoss: true },
      rare:   { img: 'boss_hamster',    hp: 260 * lvScale, spd: 150, w: 64, h: 64, exp: 40, dmg: 0, r: 24, isBoss: false },
    }[kind];
    state.enemies.push({
      kind,
      img: cfg.img,
      x: Math.max(80, Math.min(WORLD_W - 80, x)),
      y: Math.max(80, Math.min(WORLD_H - 80, y)),
      hp: cfg.hp,
      maxHp: cfg.hp,
      spd: cfg.spd * spdScale,
      kbMul,
      w: cfg.w,
      h: cfg.h,
      exp: cfg.exp,
      dmg: Math.round(cfg.dmg * dmgScale),
      r: cfg.r,
      isBoss: cfg.isBoss,
      facing: 1,
      walkPhase: Math.random() * Math.PI * 2,
      hitFlash: 0,
      kbX: 0,
      kbY: 0,
      swingTimer: 0,
      atkCd: 0.6 + Math.random() * 0.6,
    });
  }

  // 敵の強さ倍率（spawnEnemyAt と同じ式。ボスのHP計算にも使う）
  function enemyScale() {
    const tm = state.time;
    return {
      hp: (1 + (state.level - 1) * 0.12) * (1 + tm / 70 + (tm / 240) * (tm / 240)),
      bossHp: (1 + (state.level - 1) * 0.12) * (1 + tm / 70),
      dmg: 1 + tm / 120,
    };
  }

  // 次のボスを呼び出す（スケジュール or ボス召喚ボタン）
  function spawnBoss() {
    if (!state || state.over) return;
    const leader = state.party[0];
    const ang = Math.random() * Math.PI * 2;
    const dist = 360;
    const bx = leader.x + Math.cos(ang) * dist;
    const by = leader.y + Math.sin(ang) * dist;

    let def;
    let endlessLv = 0;
    if (state.bossIndex < BOSS_DEFS.length) {
      def = BOSS_DEFS[state.bossIndex];
      state.bossIndex++;
    } else {
      // エンドレス：女王さま以外からランダム、倒すたびにさらに強化
      const pool = BOSS_DEFS.filter((d) => !d.legacy && !d.final);
      def = pool[Math.floor(Math.random() * pool.length)];
      state.endless++;
      endlessLv = state.endless;
    }

    if (def.legacy) {
      spawnEnemyAt(bx, by, 'boss');
      const e = state.enemies[state.enemies.length - 1];
      e.bossName = def.name;
      e.bossDef = def;
    } else {
      const sc = enemyScale();
      // ボスは二乗項なしの倍率（後半のボス戦が長引きすぎないように）
      const hp = def.hp * sc.bossHp * (1 + endlessLv * 0.35);
      const img = images[def.img];
      const ratio = img && img.naturalWidth ? img.naturalWidth / img.naturalHeight : 1;
      state.enemies.push({
        kind: 'yboss', img: def.img, bossDef: def,
        bossName: endlessLv ? `${def.name}＋${endlessLv}` : def.name,
        x: Math.max(80, Math.min(WORLD_W - 80, bx)),
        y: Math.max(80, Math.min(WORLD_H - 80, by)),
        hp, maxHp: hp, spd: def.spd, kbMul: 0.2,
        w: def.h * ratio, h: def.h, exp: 160 + state.bossIndex * 30, dmg: Math.round(16 * sc.dmg), r: def.h * 0.3,
        isBoss: true, facing: 1, walkPhase: 0, hitFlash: 0, kbX: 0, kbY: 0, swingTimer: 0, atkCd: 1.2,
        // ボスAIの状態
        ai: { cd: 2.0, pIdx: 0, cast: null, castT: 0, dash: null, enraged: false, bulletDmg: Math.round(11 * sc.dmg) },
      });
    }
    state.shake = Math.max(state.shake, 8);
    showBossWarning(def, endlessLv);
    (state.bossLog || (state.bossLog = [])).push({ name: def.name, at: Math.round(state.time) });
  }

  // レアモンスター：きらきらハムスター（逃げ回る・倒すと宝箱）
  function spawnRare() {
    const leader = state.party[0];
    const ang = Math.random() * Math.PI * 2;
    const dist = Math.max(viewW, viewH) * 0.42;
    spawnEnemyAt(leader.x + Math.cos(ang) * dist, leader.y + Math.sin(ang) * dist, 'rare');
    const e = state.enemies[state.enemies.length - 1];
    e.life = 18; // 18秒で逃げてしまう
    e.kbMul = 0.5;
    if (!state.demo) addLootToast('★ きらきらハムスターが現れた！倒すと宝箱！', '#ffe46b');
  }

  function spawnLoot(x, y, item) {
    state.loots.push({
      x, y, item, age: 0,
    });
  }

  function spawnPopup(x, y, text, color, size = 18, isLevel = false) {
    state.popups.push({
      x, y, text, color, size, isLevel,
      vy: isLevel ? -42 : -65 - Math.random() * 22,
      vx: isLevel ? 0 : (Math.random() - 0.5) * 32,
      age: 0,
      life: isLevel ? 1.35 : 0.72,
    });
  }

  function spawnSparkles(x, y, color, count = 8, speed = 110) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = speed * (0.4 + Math.random() * 0.7);
      state.particles.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 25,
        color,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 8,
        sz: 3 + Math.random() * 4.5,
        age: 0,
        life: 0.35 + Math.random() * 0.3,
      });
    }
  }

  function triggerLevelUp() {
    state.level++;
    state.exp -= state.expNext;
    state.expNext = Math.floor(state.expNext * 1.26 + 22);
    // 基礎ステータスの自動上昇は控えめに（強くなる主役は3択スキルカード）
    state.maxHp += 8;
    state.hp = Math.min(state.maxHp, state.hp + 20);
    state.atk += 2;
    state.shake = Math.max(state.shake, 6);
    audio.sfx('levelup');
    // 光柱演出を少し見せてからスキル選択カードを開く
    state.pendingLevelUps++;
    if (state.levelUpDelay <= 0) state.levelUpDelay = 0.5;

    // 動画の象徴演出：パーティ4人全員へ黄金の LEVEL UP 光柱！
    for (const h of state.party) {
      state.pillars.push({
        x: h.x, y: h.y, age: 0, life: 1.05, color: '#fff39c', width: 42,
      });
      spawnPopup(h.x, h.y - 68, `LEVEL UP! Lv${state.level}`, '#fff27a', 17, true);
      spawnSparkles(h.x, h.y - 25, '#ffe878', 12, 130);
    }
    // 周囲の敵を軽く吹き飛ばして爽快感UP！
    const leader = state.party[0];
    for (const e of state.enemies) {
      const dx = e.x - leader.x;
      const dy = e.y - leader.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < 220) {
        e.kbX += (dx / d) * 280;
        e.kbY += (dy / d) * 280;
      }
    }
  }

  function damageEnemy(e, amount, critChance = 0.24, knockFromX = null, knockFromY = null, knockForce = 120) {
    if (e.dead) return;
    const isCrit = Math.random() < critChance + state.critBonus;
    // ほしのちから（atkMul）はここで一括で掛ける
    const feverAtk = state.feverTime > 0 ? 1.5 : 1;
    const dmg = Math.max(1, Math.round(amount * state.atkMul * feverAtk * (isCrit ? 1.75 : 1.0) * (0.9 + Math.random() * 0.22)));
    e.hp -= dmg;
    e.hitFlash = 0.14;
    if (knockFromX !== null) {
      const dx = e.x - knockFromX;
      const dy = e.y - knockFromY;
      const d = Math.hypot(dx, dy) || 1;
      const mult = e.isBoss ? 0.2 : (e.kbMul || 1);
      e.kbX += (dx / d) * knockForce * mult;
      e.kbY += (dy / d) * knockForce * mult;
    }
    spawnPopup(
      e.x + (Math.random() - 0.5) * 20,
      e.y - e.h * 0.65,
      isCrit ? `${dmg}!` : `${dmg}`,
      isCrit ? '#ffbe42' : '#fff7eb',
      isCrit ? 22 : 16,
      false
    );
    spawnSparkles(e.x, e.y - e.h * 0.35, isCrit ? '#ffe46b' : '#ffb8e4', isCrit ? 8 : 4, 95);
    audio.sfx('hit');

    if (e.hp <= 0) {
      e.dead = true;
      state.kills++;
      registerKill(e, isCrit);
      // 経験値は直接入らず、ジェムを落とす（拾って初めて経験値になる）
      if (e.isBoss || e.kind === 'rare') {
        const n = e.isBoss ? 14 : 6;
        for (let i = 0; i < n; i++) spawnGem(e.x, e.y - 10, Math.ceil(e.exp / n), true);
      } else {
        spawnGem(e.x, e.y - 6, e.exp, false);
      }
      // ごくまれに回復ハート
      if (!e.isBoss && Math.random() < 0.012) spawnGem(e.x + 10, e.y - 6, 0, false, 'heart');
      spawnSparkles(e.x, e.y - 20, '#ffd4f4', e.isBoss ? 28 : 10, e.isBoss ? 220 : 120);
      if (!e.isBoss) audio.sfx('kill');

      // ドロップ抽選（ボスは確定2個＋通常敵も気持ちよく光柱ドロップ！）
      if (e.isBoss) {
        state.shake = Math.max(state.shake, 11);
        state.bossKills++;
        audio.sfx('bomb');
        setTimeout(() => audio.sfx('clear'), 260);
        const epicPool = LOOT_TABLE.filter((it) => it.rarity !== 'rare');
        spawnLoot(e.x - 34, e.y, epicPool[Math.floor(Math.random() * epicPool.length)]);
        // ボスは宝箱を確定ドロップ（後半のボスほど中身が多い）
        const slots = state.bossKills >= 6 ? 3 : (state.bossKills >= 3 ? 2 : 1);
        spawnChest(e.x + 20, e.y + 6, slots);
        // 残っている敵弾はキラキラに変えて消す（撃破のごほうび感）
        for (const b of state.enemyBullets) spawnSparkles(b.x, b.y, '#fff2a8', 1, 60);
        state.enemyBullets = [];
        state.hazards = [];
        addLootToast(`★ ${e.bossName || 'ボス'}を撃破！！`, '#ffe878');
        if (state.bossLog && state.bossLog.length) state.bossLog[state.bossLog.length - 1].killed = Math.round(state.time);
        addHitstop(0.16);
        addSlowmo(1.0, 0.3);
        if (!state.demo) screenFlash = 0.75;
        bossWarnEl.classList.remove('show');
        if (e.bossDef && e.bossDef.final && !state.cleared) {
          state.cleared = true;
          showBanner('★ STAGE CLEAR ★', 'ゆめの女王さまを撃破！ここからはエンドレス！', '#ffe26a');
          for (const h of state.party) {
            state.pillars.push({ x: h.x, y: h.y, age: 0, life: 1.6, color: '#ffe26a', width: 60 });
          }
        }
        // 次のボスまでの時間を整える（倒すのが遅れても間隔をあける）
        if (state.bossIndex >= BOSS_DEFS.length) {
          state.nextBossAt = Math.max(state.nextBossAt, state.time + BOSS_ENDLESS_INTERVAL);
        } else {
          state.nextBossAt = Math.max(BOSS_SCHEDULE[state.bossIndex], state.time + 22);
        }
      } else if (e.kind === 'rare') {
        spawnChest(e.x, e.y, 1);
        audio.sfx('loot');
        state.bonusStars += 10;
        spawnPopup(e.x, e.y - e.h - 6, '星くず +10', '#ffe46b', 18, true);
        if (!state.demo) addLootToast('★ きらきらハムスターをつかまえた！宝箱＆星くず +10', '#ffe46b');
      } else if (Math.random() < 0.011 + state.lootBonus) {
        const roll = Math.random();
        const pool = roll < 0.14
          ? LOOT_TABLE.filter((it) => it.rarity === 'legend')
          : roll < 0.45
            ? LOOT_TABLE.filter((it) => it.rarity === 'epic')
            : LOOT_TABLE.filter((it) => it.rarity === 'rare');
        spawnLoot(e.x, e.y, pool[Math.floor(Math.random() * pool.length)]);
      }

      while (state.exp >= state.expNext) {
        triggerLevelUp();
      }
    }
  }

  function findNearestEnemy(x, y, maxDist = 420) {
    let best = null;
    let bestD = maxDist * maxDist;
    for (const e of state.enemies) {
      if (e.dead) continue;
      const dx = e.x - x;
      const dy = e.y - y;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestD) {
        bestD = d2;
        best = e;
      }
    }
    return best;
  }

  // =====================================================================
  //  第2段階：経験値ジェム
  // =====================================================================
  function spawnGem(x, y, val, burst = false, kind = 'exp') {
    const a = Math.random() * Math.PI * 2;
    const s = burst ? 120 + Math.random() * 160 : 30 + Math.random() * 40;
    state.gems.push({
      kind, x, y, val,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      age: 0,
      pulled: false,
      pullT: 0,
    });
    // ジェムが増えすぎたら古いものを近くのジェムにまとめて軽くする
    if (state.gems.length > 260) {
      const old = state.gems.shift();
      if (old.kind === 'exp' && state.gems.length) {
        const tgt = state.gems.find((g) => g.kind === 'exp');
        if (tgt) tgt.val += old.val;
      }
    }
  }

  function updateGems(dt, leader) {
    if (state.gemComboTimer > 0) {
      state.gemComboTimer -= dt;
      if (state.gemComboTimer <= 0) state.gemCombo = 0;
    }
    for (const g of state.gems) {
      g.age += dt;
      // ドロップ直後のふわっと散らばる動き
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      g.vx *= Math.pow(0.02, dt);
      g.vy *= Math.pow(0.02, dt);
      const dx = leader.x - g.x;
      const dy = (leader.y - 20) - g.y;
      const d = Math.hypot(dx, dy) || 1;
      // フィーバー中は画面中のジェムを全部吸い寄せる
      if (!g.pulled && g.age > 0.25 && (d < state.magnet || state.feverTime > 0)) g.pulled = true;
      if (g.pulled) {
        // 吸い寄せ：だんだん加速して吸い込まれる
        g.pullT += dt;
        const spd = Math.min(820, 160 + g.pullT * 1100);
        g.x += (dx / d) * spd * dt;
        g.y += (dy / d) * spd * dt;
      }
      if (d < 24 && g.age > 0.15) {
        g.picked = true;
        if (g.kind === 'heart') {
          const heal = Math.round(state.maxHp * 0.3);
          state.hp = Math.min(state.maxHp, state.hp + heal);
          spawnPopup(leader.x, leader.y - 60, `+${heal} HP`, '#ff8fbf', 16, true);
          audio.sfx('loot');
        } else {
          state.exp += g.val * state.expMul;
          state.gemCombo = Math.min(10, state.gemCombo + 1);
          state.gemComboTimer = 0.45;
          audio.gem(state.gemCombo);
        }
      }
    }
    state.gems = state.gems.filter((g) => !g.picked);
    while (state.exp >= state.expNext) triggerLevelUp();
  }

  // =====================================================================
  //  第2段階：スキル（自動発動の追加攻撃）
  // =====================================================================
  // スキルのレベル・進化状態から実際の性能を計算する
  function skillStats(id) {
    const s = state.skills[id];
    if (!s) return null;
    const lv = s.lv;
    const evo = !!s.evo;
    switch (id) {
      case 'orbit':
        return evo
          ? { count: 8, dmg: 1.05, radius: 104, speed: 3.8, size: 34 }
          : { count: [2, 3, 3, 4, 5][lv - 1], dmg: lv >= 3 ? 0.62 : 0.46, radius: 80, speed: lv >= 5 ? 3.2 : 2.6, size: 24 };
      case 'sakura':
        return evo
          ? { interval: 0.62, count: 16, dmg: 0.85, pierce: 3, speed: 330 }
          : { interval: [1.7, 1.55, 1.55, 1.45, 1.2][lv - 1], count: [6, 8, 8, 10, 12][lv - 1], dmg: lv >= 3 ? 0.62 : 0.5, pierce: 1, speed: 290 };
      case 'butterfly':
        return evo
          ? { interval: 0.85, count: 6, dmg: 1.3, pierce: 2 }
          : { interval: lv >= 5 ? 1.05 : 1.3, count: [1, 2, 2, 3, 4][lv - 1], dmg: lv >= 3 ? 1.0 : 0.78, pierce: 0 };
      case 'strawberry':
        return evo
          ? { interval: 2.0, count: 4, radius: 150, dmg: 2.6 }
          : { interval: 2.7, count: [1, 1, 2, 2, 3][lv - 1], radius: [70, 80, 80, 80, 96][lv - 1], dmg: lv >= 4 ? 1.9 : 1.5 };
      case 'catpaw':
        return evo
          ? { interval: 2.3, maxR: 330, dmg: 1.5, kb: 420, double: true }
          : { interval: lv >= 4 ? 2.9 : 3.3, maxR: [150, 172, 172, 196, 222][lv - 1], dmg: lv >= 3 ? 1.1 : 0.85, kb: lv >= 5 ? 360 : 270, double: false };
      case 'comet':
        return evo
          ? { interval: 1.2, count: 7, dmg: 2.1, radius: 74 }
          : { interval: lv >= 5 ? 1.6 : 2.0, count: [1, 2, 2, 3, 4][lv - 1], dmg: lv >= 3 ? 1.55 : 1.3, radius: 54 };
      default:
        return null;
    }
  }

  // 画面内の敵をランダムに選ぶ（流れ星・いちごボムの着弾先）
  function pickEnemiesOnScreen(leader, count, maxDist) {
    const list = state.enemies.filter((e) => !e.dead && Math.hypot(e.x - leader.x, e.y - leader.y) < maxDist);
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list.slice(0, count);
  }

  function updateSkills(dt, leader) {
    const atk = state.atk;

    // --- 回転スターオーブ（常時） ---
    const orb = skillStats('orbit');
    if (orb) {
      state.orbitAngle += orb.speed * dt;
      for (let i = 0; i < orb.count; i++) {
        const a = state.orbitAngle + (i / orb.count) * Math.PI * 2;
        const ox = leader.x + Math.cos(a) * orb.radius;
        const oy = leader.y - 22 + Math.sin(a) * orb.radius * 0.72;
        for (const e of state.enemies) {
          if (e.dead) continue;
          if (e.orbCd > 0) continue;
          if (Math.hypot(e.x - ox, (e.y - 22) - oy) < e.r + orb.size * 0.5) {
            e.orbCd = 0.42;
            damageEnemy(e, atk * orb.dmg, 0.22, leader.x, leader.y, 140);
          }
        }
      }
      for (const e of state.enemies) if (e.orbCd > 0) e.orbCd -= dt;
    }

    for (const [id, s] of Object.entries(state.skills)) {
      if (id === 'orbit') continue;
      const st = skillStats(id);
      s.cd -= dt;
      if (s.cd > 0) continue;

      if (id === 'sakura') {
        s.cd = st.interval * cdNow();
        const base = Math.random() * Math.PI * 2;
        for (let i = 0; i < st.count; i++) {
          const a = base + (i / st.count) * Math.PI * 2;
          state.projectiles.push({
            kind: 'img', img: 'fx_sakura', size: s.evo ? 26 : 22, spin: 7,
            x: leader.x, y: leader.y - 24, rot: a,
            vx: Math.cos(a) * st.speed, vy: Math.sin(a) * st.speed,
            dmg: atk * st.dmg, r: 11, life: 0.95, pierce: st.pierce, homing: false, drag: 0.6,
          });
        }
        audio.sfx('magic');
      } else if (id === 'butterfly') {
        if (!findNearestEnemy(leader.x, leader.y, 420)) { s.cd = 0.3; continue; }
        s.cd = st.interval * cdNow();
        for (let i = 0; i < st.count; i++) {
          const a = Math.random() * Math.PI * 2;
          state.projectiles.push({
            kind: 'img', img: 'fx_butterfly', size: s.evo ? 30 : 26, flutter: Math.random() * 6,
            x: leader.x + Math.cos(a) * 20, y: leader.y - 30 + Math.sin(a) * 12,
            vx: Math.cos(a) * 260, vy: Math.sin(a) * 260,
            dmg: atk * st.dmg, r: 12, life: 2.2, pierce: st.pierce, homing: true,
          });
        }
        audio.sfx('arrow');
      } else if (id === 'strawberry') {
        const targets = pickEnemiesOnScreen(leader, st.count, 360);
        if (!targets.length) { s.cd = 0.3; continue; }
        s.cd = st.interval * cdNow();
        for (const t of targets) {
          state.bombs.push({
            sx: leader.x, sy: leader.y - 30, tx: t.x, ty: t.y - 10,
            t: 0, dur: 0.62, radius: st.radius, dmg: atk * st.dmg, big: !!s.evo,
          });
        }
      } else if (id === 'catpaw') {
        if (!findNearestEnemy(leader.x, leader.y, st.maxR)) { s.cd = 0.3; continue; }
        s.cd = st.interval * cdNow();
        const mk = (delay) => ({ x: leader.x, y: leader.y, r: 10, maxR: st.maxR, age: -delay, life: 0.55, dmg: atk * st.dmg, kb: st.kb, hit: new Set() });
        state.waves.push(mk(0));
        if (st.double) state.waves.push(mk(0.28));
        audio.sfx('wave');
      } else if (id === 'comet') {
        const targets = pickEnemiesOnScreen(leader, st.count, Math.max(viewW, viewH) * 0.6);
        if (!targets.length) { s.cd = 0.3; continue; }
        s.cd = st.interval * cdNow();
        targets.forEach((t, i) => {
          state.comets.push({ tx: t.x, ty: t.y - 10, t: -i * 0.09, dur: 0.42, dmg: atk * st.dmg, radius: st.radius });
        });
      }
    }

    // --- いちごボム：放物線で飛んで着弾したら爆発 ---
    for (const b of state.bombs) {
      b.t += dt;
      if (b.t >= b.dur && !b.done) {
        b.done = true;
        explode(b.tx, b.ty, b.radius, b.dmg, '#ff7fae', 200);
        audio.sfx('pop');
      }
    }
    state.bombs = state.bombs.filter((b) => !b.done);

    // --- 流れ星：落下して着弾 ---
    for (const c of state.comets) {
      c.t += dt;
      if (c.t >= c.dur && !c.done) {
        c.done = true;
        explode(c.tx, c.ty, c.radius, c.dmg, '#ffe58a', 120);
        audio.sfx('hit');
      }
    }
    state.comets = state.comets.filter((c) => !c.done);

    // --- 肉球ショックウェーブ：広がるリングに触れた敵を押し返す ---
    for (const w of state.waves) {
      w.age += dt;
      if (w.age < 0) continue;
      const t = Math.min(1, w.age / w.life);
      w.r = 10 + (w.maxR - 10) * (1 - Math.pow(1 - t, 2));
      for (const e of state.enemies) {
        if (e.dead || w.hit.has(e)) continue;
        const d = Math.hypot(e.x - w.x, e.y - w.y);
        if (d < w.r + e.r * 0.5) {
          w.hit.add(e);
          damageEnemy(e, w.dmg, 0.2, w.x, w.y, w.kb);
        }
      }
    }
    state.waves = state.waves.filter((w) => w.age < w.life + 0.15);

    // 爆発エフェクトの寿命
    for (const bl of state.blasts) bl.age += dt;
    state.blasts = state.blasts.filter((bl) => bl.age < bl.life);
  }

  function explode(x, y, radius, dmg, color, kb) {
    for (const e of state.enemies) {
      if (e.dead) continue;
      if (Math.hypot(e.x - x, e.y - y) < radius + e.r) {
        damageEnemy(e, dmg, 0.22, x, y, kb);
      }
    }
    state.blasts.push({ x, y, radius, color, age: 0, life: 0.38 });
    spawnSparkles(x, y, color, 10, 170);
    state.shake = Math.max(state.shake, radius > 120 ? 6 : 3);
  }

  // =====================================================================
  //  第2段階：レベルアップ3択カード
  // =====================================================================
  let cardChoices = [];
  let cardReadyAt = 0;

  function cardInfo(c) {
    // カード1枚分の表示情報を作る
    if (c.kind === 'filler') {
      const f = FILLER_CARDS.find((x) => x.id === c.id);
      return { kindLabel: 'おたすけ', name: f.name, icon: f.icon, lvText: '', desc: f.desc, cls: 'filler' };
    }
    const def = SKILL_DEFS[c.id];
    if (c.kind === 'evo') {
      return { kindLabel: '★ 進化！', name: def.evoName, icon: def.evoIcon, lvText: `${def.name} ＋ ${SKILL_DEFS[def.evoWith].name}`, desc: def.evoDesc, cls: 'evo' };
    }
    const cur = def.type === 'active' ? (state.skills[c.id]?.lv || 0) : (state.passives[c.id] || 0);
    const next = cur + 1;
    const desc = def.desc[Math.min(def.desc.length - 1, cur)];
    let hint = '';
    if (def.type === 'active' && next === def.max && def.evoWith) {
      hint = `（MAX後に「${SKILL_DEFS[def.evoWith].name}」で進化）`;
    }
    return {
      kindLabel: def.type === 'active' ? 'スキル' : 'パッシブ',
      name: def.name,
      icon: def.icon,
      lvText: cur === 0 ? 'NEW!' : `Lv.${cur} → ${next === def.max ? 'MAX' : 'Lv.' + next}`,
      desc: desc + hint,
      cls: def.type,
    };
  }

  function rollCards() {
    const actives = Object.keys(state.skills);
    const passives = Object.keys(state.passives);
    const evo = [];
    const pool = [];
    for (const [id, def] of Object.entries(SKILL_DEFS)) {
      if (def.type === 'active') {
        const s = state.skills[id];
        if (s && s.lv >= def.max && !s.evo && state.passives[def.evoWith]) evo.push({ kind: 'evo', id });
        if (s ? s.lv < def.max : actives.length < MAX_ACTIVE) pool.push({ kind: 'skill', id, w: s ? 1.25 : 1 });
      } else {
        const lv = state.passives[id] || 0;
        if (lv ? lv < def.max : passives.length < MAX_PASSIVE) pool.push({ kind: 'skill', id, w: lv ? 1.0 : 0.85 });
      }
    }
    const picks = [];
    if (evo.length) picks.push(evo[Math.floor(Math.random() * evo.length)]); // 進化は必ず1枠出す
    // 重み付きで重複なしに選ぶ
    while (picks.length < 3 && pool.length) {
      const total = pool.reduce((a, p) => a + p.w, 0);
      let r = Math.random() * total;
      let idx = 0;
      for (; idx < pool.length - 1; idx++) { r -= pool[idx].w; if (r <= 0) break; }
      picks.push(pool.splice(idx, 1)[0]);
    }
    // 取り尽くしたら予備カードで埋める
    for (const f of FILLER_CARDS) {
      if (picks.length >= 3) break;
      picks.push({ kind: 'filler', id: f.id });
    }
    return picks.slice(0, 3);
  }

  function applyCard(c) {
    if (c.kind === 'filler') {
      if (c.id === 'snack') state.hp = Math.min(state.maxHp, state.hp + state.maxHp * 0.4);
      if (c.id === 'cookie') state.atk += 4;
    } else if (c.kind === 'evo') {
      state.skills[c.id].evo = true;
      state.skills[c.id].cd = 0;
      const leader = state.party[0];
      state.pillars.push({ x: leader.x, y: leader.y, age: 0, life: 1.3, color: '#ffd1f0', width: 70 });
      spawnSparkles(leader.x, leader.y - 30, '#ffe878', 26, 220);
      addLootToast(`★ 進化！ ${SKILL_DEFS[c.id].evoName}！`, '#ffe46b');
    } else {
      const def = SKILL_DEFS[c.id];
      if (def.type === 'active') {
        if (!state.skills[c.id]) state.skills[c.id] = { lv: 0, cd: 0.2, evo: false };
        state.skills[c.id].lv = Math.min(def.max, state.skills[c.id].lv + 1);
      } else {
        if ((state.passives[c.id] || 0) >= def.max) { renderSkillIcons(); return; } // 念のため上限を超えない
        state.passives[c.id] = (state.passives[c.id] || 0) + 1;
        if (c.id === 'power') state.atkMul += 0.12;
        if (c.id === 'haste') state.cdMul *= 0.93;
        if (c.id === 'speed') state.speedMul += 0.07;
        if (c.id === 'magnet') state.magnet = state.magnetBase * (1 + 0.4 * state.passives.magnet);
        if (c.id === 'heart') { state.maxHp += 25; state.hp += 25; state.regen += 0.6; }
        if (c.id === 'lucky') { state.critBonus += 0.05; state.lootBonus += 0.004; }
      }
    }
    renderSkillIcons();
  }

  function openLevelUpUi() {
    cardChoices = rollCards();
    state.paused = true;
    state.shake = 0;
    keysClear();
    pointerActive = false;
    audio.duck(true);
    lvupCards.innerHTML = '';
    lvupCount.textContent = state.pendingLevelUps > 1 ? `（あと${state.pendingLevelUps}回）` : '';
    renderCards();
    levelupOverlay.classList.add('show');
    // 連打の誤タップ防止：カードが出てから少しの間は選べない
    cardReadyAt = performance.now() + 380;
  }

  function renderCards() {
    lvupCards.innerHTML = '';
    cardChoices.forEach((c, i) => {
      const info = cardInfo(c);
      const btn = document.createElement('button');
      btn.className = `skill-card ${info.cls}`;
      btn.style.setProperty('--i', i);
      btn.innerHTML = `
        <span class="card-key">${i + 1}</span>
        <span class="card-kind">${info.kindLabel}</span>
        <span class="card-icon"><img src="${info.icon}" alt="" /></span>
        <span class="card-name">${info.name}</span>
        <span class="card-lv">${info.lvText}</span>
        <span class="card-desc">${info.desc}</span>`;
      btn.addEventListener('click', () => chooseCard(i));
      lvupCards.appendChild(btn);
    });
    // 引き直しボタン（ショップで買ったときだけ表示）
    rerollBtn.style.display = state.rerollMax > 0 ? '' : 'none';
    rerollBtn.disabled = state.rerolls <= 0;
    rerollLeft.textContent = `のこり${state.rerolls}`;
  }

  function chooseCard(i) {
    if (!state || !state.paused || !cardChoices[i]) return;
    if (performance.now() < cardReadyAt) return;
    applyCard(cardChoices[i]);
    audio.sfx('select');
    state.pendingLevelUps = Math.max(0, state.pendingLevelUps - 1);
    closeLevelUpUi();
    if (state.pendingLevelUps > 0) state.levelUpDelay = 0.12;
  }

  function closeLevelUpUi() {
    cardChoices = [];
    levelupOverlay.classList.remove('show');
    if (state) state.paused = false;
    audio.duck(false);
  }

  function keysClear() {
    for (const k of Object.keys(keys)) keys[k] = false;
  }

  // HUD のスキル一覧（アイコン＋レベル）を描き直す
  function renderSkillIcons() {
    if (!skillIconsEl || !state) return;
    const parts = [];
    for (const [id, s] of Object.entries(state.skills)) {
      const def = SKILL_DEFS[id];
      parts.push(`<span class="sk ${s.evo ? 'evo' : ''}" title="${s.evo ? def.evoName : def.name}"><img src="${s.evo ? def.evoIcon : def.icon}" alt="" /><i>${s.evo ? '★' : s.lv}</i></span>`);
    }
    for (const [id, lv] of Object.entries(state.passives)) {
      const def = SKILL_DEFS[id];
      parts.push(`<span class="sk passive" title="${def.name}"><img src="${def.icon}" alt="" /><i>${lv}</i></span>`);
    }
    if (state.revives > 0) parts.push('<span class="sk revive" title="つきのいのり（復活）"><img src="assets/fx/bullet_moon.png" alt="" /><i>♥</i></span>');
    skillIconsEl.innerHTML = parts.join('');
    skillIconsEl.style.display = parts.length ? 'flex' : 'none';
  }

  // =====================================================================
  //  第5段階：ヒットストップ・スロー・画面フラッシュ
  // =====================================================================
  let hitstop = 0;      // 残り秒：この間はゲーム内の時間がほぼ止まる（手ごたえ演出）
  let slowmo = 0;       // 残り秒：この間はゆっくり進む（ボス撃破など）
  let slowScale = 1;
  let screenFlash = 0;  // 画面全体を白く光らせる強さ
  let userPaused = false;
  let lastSmallStop = 0;

  function addHitstop(sec) {
    if (!state || state.demo || autoPickCards) return;
    hitstop = Math.max(hitstop, sec);
  }
  function addSlowmo(sec, scale) {
    if (!state || state.demo || autoPickCards) return;
    slowmo = Math.max(slowmo, sec);
    slowScale = scale;
  }

  // 攻撃間隔の倍率（リズムアップ等 × フィーバー中は 0.7 倍）
  function cdNow() {
    return state.cdMul * (state.feverTime > 0 ? 0.7 : 1);
  }

  // =====================================================================
  //  第5段階：コンボ＆フィーバータイム
  // =====================================================================
  const COMBO_TIME = 2.2;   // この秒数のあいだに次を倒せばコンボ継続
  function feverNeed() {
    return 150 + state.feverCount * 90; // フィーバーごとに必要な討伐数が増える
  }

  function registerKill(e, isCrit) {
    state.combo++;
    state.comboTimer = COMBO_TIME;
    if (state.combo > state.maxCombo) state.maxCombo = state.combo;
    // 会心で倒したときだけ、ほんの一瞬止める（連続しすぎないよう間引く）
    if (isCrit && !e.isBoss && performance.now() - lastSmallStop > 260) {
      lastSmallStop = performance.now();
      addHitstop(0.022);
    }
    if (e.kind === 'rare') addHitstop(0.1);
    // フィーバーゲージ：コンボが続いているほど貯まりやすい
    if (state.feverTime <= 0) {
      const comboBonus = 1 + Math.min(state.combo, 150) / 150;
      const gain = e.isBoss ? 0.35 : (e.kind === 'rare' ? 0.25 : comboBonus / feverNeed());
      state.fever = Math.min(1, state.fever + gain);
      if (state.fever >= 1) startFever();
    }
    // 節目のコンボでごほうび（少し回復）：100・200・300・500、そのあとは500ごと
    const c = state.combo;
    if (c === 100 || c === 200 || c === 300 || (c >= 500 && c % 500 === 0)) {
      const L = state.party[0];
      const heal = Math.round(state.maxHp * 0.04);
      state.hp = Math.min(state.maxHp, state.hp + heal);
      if (!state.demo) {
        spawnPopup(L.x, L.y - 92, `${state.combo} COMBO!`, '#ffe46b', 24, true);
        audio.sfx('powerup');
      }
    }
  }

  function startFever() {
    state.fever = 1;
    state.feverTime = 8;
    state.feverCount++;
    const L = state.party[0];
    gameWrap.classList.add('fever');
    if (state.demo) return;
    addHitstop(0.14);
    screenFlash = 0.45;
    state.blasts.push({ x: L.x, y: L.y, radius: 260, color: '#ffe46b', age: 0, life: 0.6 });
    spawnSparkles(L.x, L.y - 40, '#ffe46b', 30, 280);
    showBanner('★ FEVER TIME ★', '攻撃力アップ＆連射！ ジェムも全部すいよせる！', '#ffe46b');
    audio.sfx('powerup');
    audio.sfx('levelup');
  }

  function endFever() {
    state.feverTime = 0;
    state.fever = 0;
    gameWrap.classList.remove('fever');
  }

  // HUD（コンボ数・フィーバーゲージ）は変化したときだけ書き換える
  const comboHudLast = { combo: -1, fever: -1, feverOn: null, show: null };
  function updateComboHud() {
    if (!state || scene !== 'play') return;
    const show = state.combo >= 5 || state.fever > 0.02 || state.feverTime > 0;
    if (show !== comboHudLast.show) {
      comboHudLast.show = show;
      comboBox.classList.toggle('show', show);
    }
    if (state.combo !== comboHudLast.combo) {
      const up = state.combo > comboHudLast.combo;
      comboHudLast.combo = state.combo;
      comboNumEl.textContent = String(state.combo);
      if (up && state.combo >= 5) {
        comboNumEl.classList.remove('pop');
        void comboNumEl.offsetWidth;
        comboNumEl.classList.add('pop');
      }
      comboBox.classList.toggle('hot', state.combo >= 50);
    }
    const feverOn = state.feverTime > 0;
    const fv = feverOn ? state.feverTime / 8 : state.fever;
    const fr = Math.round(fv * 200) / 200;
    if (fr !== comboHudLast.fever || feverOn !== comboHudLast.feverOn) {
      comboHudLast.fever = fr;
      comboHudLast.feverOn = feverOn;
      feverFillEl.style.width = `${fr * 100}%`;
      comboBox.classList.toggle('fever-on', feverOn);
      feverLabelEl.textContent = feverOn ? 'FEVER!!' : 'FEVER';
    }
    // コンボの残り時間
    comboTimeEl.style.width = `${Math.max(0, state.comboTimer / COMBO_TIME) * 100}%`;
  }

  // =====================================================================
  //  第5段階：一時停止メニュー（Esc / P / Ⅱボタン、タブを離れたら自動）
  // =====================================================================
  function canPause() {
    return scene === 'play' && state && !state.over && !state.demo && !state.paused && !chestOpen;
  }
  function openPause() {
    if (userPaused || !canPause()) return;
    userPaused = true;
    keysClear();
    pointerActive = false;
    joy.active = false;
    pauseStatsEl.textContent = `Lv.${state.level}　${formatTime(state.time)}　討伐 ${state.kills}　最大コンボ ${state.maxCombo}`;
    pauseOverlay.classList.add('show');
    audio.duck(true);
    pauseResumeBtn.focus();
  }
  function closePause() {
    if (!userPaused) return;
    userPaused = false;
    pauseOverlay.classList.remove('show');
    audio.duck(false);
  }
  function togglePause() {
    if (userPaused) closePause();
    else openPause();
  }

  // =====================================================================
  //  第3段階：パーティへのダメージ（近接・弾・予兆リング共通）
  // =====================================================================
  function hurtParty(dmg) {
    if (state.invuln > 0 || state.demo || state.over) return false;
    const leader = state.party[0];
    state.hp = Math.max(0, state.hp - dmg);
    state.invuln = 0.42;
    state.shake = Math.max(state.shake, 5);
    spawnPopup(leader.x, leader.y - 52, `-${dmg}`, '#ff6b98', 17, false);
    audio.sfx('damage');
    addHitstop(0.07);
    if (state.hp <= 0 && !state.over) {
      if (state.revives > 0) revive();
      else onGameOver();
    }
    return true;
  }

  // =====================================================================
  //  第3段階：ゆめかわボスAI（弾幕・予兆リング・突進・召喚）
  // =====================================================================
  function fireEnemyBullet(e, ang, speed, size = 1) {
    state.enemyBullets.push({
      x: e.x + Math.cos(ang) * e.r * 0.6,
      y: e.y - e.h * 0.45 + Math.sin(ang) * e.r * 0.4,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed,
      r: 8 * size, sz: 22 * size,
      img: e.bossDef.bullet,
      dmg: e.ai.bulletDmg,
      life: 7,
      rot: 0,
    });
  }

  function startPattern(e, type, leader) {
    const ai = e.ai;
    const rage = ai.enraged;
    const aim = Math.atan2((leader.y - 20) - (e.y - e.h * 0.45), leader.x - e.x);
    if (type === 'ring' || type === 'aimed' || type === 'spiral') {
      ai.cast = { type, t: 0, step: 0, base: Math.random() * Math.PI * 2, aim };
      ai.cast.dur = type === 'spiral' ? 2.3 : (type === 'ring' ? (rage ? 1.0 : 0.6) : 0.7);
      e.swingTimer = 0.34;
    } else if (type === 'slam') {
      // 足元に大きな予兆リング（怒ると3つ）
      const spots = [[leader.x, leader.y]];
      if (rage) {
        const a = Math.random() * Math.PI * 2;
        spots.push([leader.x + Math.cos(a) * 130, leader.y + Math.sin(a) * 95]);
        spots.push([leader.x - Math.cos(a) * 130, leader.y - Math.sin(a) * 95]);
      }
      for (const [x, y] of spots) {
        state.hazards.push({ kind: 'circle', x, y, r: 92, t: 0, delay: 1.05, dmg: Math.round(ai.bulletDmg * 1.8), color: e.bossDef.color });
      }
      audio.sfx('wave');
    } else if (type === 'rain') {
      const n = rage ? 9 : 6;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = i === 0 ? 0 : 60 + Math.random() * 190;
        state.hazards.push({
          kind: 'circle', x: leader.x + Math.cos(a) * d, y: leader.y + Math.sin(a) * d * 0.8,
          r: 58, t: -i * 0.14, delay: 0.95, dmg: Math.round(ai.bulletDmg * 1.3), color: e.bossDef.color,
        });
      }
      audio.sfx('wave');
    } else if (type === 'dash') {
      const ang = Math.atan2(leader.y - e.y, leader.x - e.x);
      const spd = rage ? 760 : 620;
      const dur = 0.55;
      ai.dash = { ang, t: 0, wind: 0.8, dur, spd, hit: false };
      state.hazards.push({ kind: 'line', x: e.x, y: e.y, ang, len: spd * dur + e.r, w: e.r * 2 + 10, t: 0, delay: 0.8, color: e.bossDef.color });
    } else if (type === 'summon') {
      const n = rage ? 8 : 5;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        spawnEnemyAt(e.x + Math.cos(a) * 90, e.y + Math.sin(a) * 70, Math.random() < 0.5 ? 'goblin' : 'catimp');
        spawnSparkles(e.x + Math.cos(a) * 90, e.y + Math.sin(a) * 70 - 20, e.bossDef.color, 6, 120);
      }
      audio.sfx('magic');
    }
  }

  function runCast(e, c, dt, leader) {
    const rage = e.ai.enraged;
    if (c.type === 'ring') {
      // 0.3秒ごとに全方位リング（1発ごとに角度を半分ずらす）
      const waves = rage ? 3 : 2;
      while (c.step < waves && c.t >= c.step * 0.3) {
        const n = rage ? 20 : 14;
        for (let i = 0; i < n; i++) fireEnemyBullet(e, c.base + ((i + (c.step % 2) * 0.5) / n) * Math.PI * 2, 150);
        c.step++;
        audio.sfx('eshot');
      }
    } else if (c.type === 'aimed') {
      // 狙い撃ちの扇形弾を3連射（毎回いまの位置を狙い直す）
      while (c.step < 3 && c.t >= c.step * 0.26) {
        const aim = Math.atan2((leader.y - 20) - (e.y - e.h * 0.45), leader.x - e.x);
        const n = rage ? 7 : 5;
        for (let i = 0; i < n; i++) fireEnemyBullet(e, aim + (i - (n - 1) / 2) * 0.17, 215, 0.9);
        c.step++;
        audio.sfx('eshot');
      }
    } else if (c.type === 'spiral') {
      // 回転しながら連続発射するうずまき弾幕
      const interval = 0.075;
      const arms = rage ? 3 : 2;
      while (c.t >= c.step * interval) {
        const a = c.base + c.step * 0.31;
        for (let k = 0; k < arms; k++) fireEnemyBullet(e, a + (k / arms) * Math.PI * 2, 140, 0.85);
        c.step++;
        if (c.step % 4 === 0) audio.sfx('eshot');
      }
    }
  }

  function updateYBoss(e, dt, leader, dx, dy, dist) {
    const ai = e.ai;
    // HP半分で怒りモード（攻撃が激しくなる）
    if (!ai.enraged && e.hp < e.maxHp * 0.5) {
      ai.enraged = true;
      ai.cd = Math.min(ai.cd, 0.8);
      spawnPopup(e.x, e.y - e.h - 10, 'おこった！', '#ff6b8a', 22, true);
      addHitstop(0.12);
      state.shake = Math.max(state.shake, 6);
      audio.sfx('warning');
    }

    // 突進中（予兆の溜め → 一直線に突っ込む）
    if (ai.dash) {
      const d = ai.dash;
      d.t += dt;
      if (d.t >= d.wind && d.t < d.wind + d.dur) {
        e.x += Math.cos(d.ang) * d.spd * dt;
        e.y += Math.sin(d.ang) * d.spd * dt;
        if (Math.random() < dt * 30) spawnSparkles(e.x, e.y - e.h * 0.3, e.bossDef.color, 1, 50);
        if (!d.hit && dist < e.r + 26) {
          d.hit = true;
          hurtParty(Math.round(e.dmg * 1.4));
        }
      } else if (d.t >= d.wind + d.dur) {
        ai.dash = null;
        ai.cd = Math.max(ai.cd, 1.0);
      }
      e.x = Math.max(90, Math.min(WORLD_W - 90, e.x));
      e.y = Math.max(90, Math.min(WORLD_H - 90, e.y));
      return;
    }

    // 通常移動：射撃しやすい距離（約230px）を保ちつつ横へ回り込む
    const want = 230;
    const mv = dist > want + 40 ? 1 : (dist < want - 70 ? -0.6 : 0);
    const side = Math.sin(state.time * 0.6) * 0.55;
    const vx = (dx / dist) * mv - (dy / dist) * side;
    const vy = (dy / dist) * mv + (dx / dist) * side;
    const spd = e.spd * (ai.cast ? 0.35 : 1);
    e.x += (vx * spd + e.kbX) * dt;
    e.y += (vy * spd + e.kbY) * dt;
    e.kbX *= Math.pow(0.04, dt);
    e.kbY *= Math.pow(0.04, dt);
    e.x = Math.max(90, Math.min(WORLD_W - 90, e.x));
    e.y = Math.max(90, Math.min(WORLD_H - 90, e.y));

    // 弾幕の詠唱中
    if (ai.cast) {
      ai.cast.t += dt;
      runCast(e, ai.cast, dt, leader);
      if (ai.cast.t >= ai.cast.dur) ai.cast = null;
      return;
    }
    // 画面外から撃たれないよう、ボスが画面内に入ってから攻撃開始
    const onScreen = Math.abs(e.x - state.camX) < viewW * 0.5 - 30 && Math.abs(e.y - e.h * 0.4 - state.camY) < viewH * 0.5 - 20;
    if (!onScreen || dist > 560) return;
    ai.cd -= dt * (ai.enraged ? 1.4 : 1);
    if (ai.cd <= 0) {
      const pats = e.bossDef.patterns;
      startPattern(e, pats[ai.pIdx % pats.length], leader);
      ai.pIdx++;
      ai.cd = 2.5 + Math.random() * 0.9;
    }
  }

  function updateEnemyBullets(dt, leader) {
    const hx = leader.x;
    const hy = leader.y - 24;
    for (const b of state.enemyBullets) {
      b.life -= dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.rot += dt * 4;
      if (Math.abs(b.x - hx) > 1100 || Math.abs(b.y - hy) > 900) b.life = 0;
      if (b.life > 0 && Math.hypot(b.x - hx, b.y - hy) < b.r + 13) {
        // 当たったら消える（無敵時間中はすり抜け）
        if (hurtParty(b.dmg)) {
          b.life = 0;
          spawnSparkles(b.x, b.y, '#ffd0e8', 5, 90);
        }
      }
    }
    state.enemyBullets = state.enemyBullets.filter((b) => b.life > 0);
  }

  function updateHazards(dt, leader) {
    for (const hz of state.hazards) {
      hz.t += dt;
      if (hz.kind === 'circle' && hz.t >= hz.delay && !hz.done) {
        hz.done = true;
        const d = Math.hypot((leader.x - hz.x), (leader.y - hz.y) / 0.72);
        if (d < hz.r) hurtParty(hz.dmg);
        state.blasts.push({ x: hz.x, y: hz.y, radius: hz.r * 1.1, color: hz.color, age: 0, life: 0.4 });
        spawnSparkles(hz.x, hz.y, hz.color, 6, 140);
        audio.sfx('pop');
      } else if (hz.kind === 'line' && hz.t >= hz.delay + 0.55) {
        hz.done = true;
      }
    }
    state.hazards = state.hazards.filter((hz) => !hz.done);
  }

  // オート移動用：近くの敵弾・予兆リング・突進ラインから逃げるベクトル
  function autoAvoid(leader) {
    let ax = 0;
    let ay = 0;
    const hx = leader.x;
    const hy = leader.y - 24;
    for (const b of state.enemyBullets) {
      const rx = hx - b.x;
      const ry = hy - b.y;
      const d = Math.hypot(rx, ry);
      if (d > 140 || d < 0.01) continue;
      const sp = Math.hypot(b.vx, b.vy) || 1;
      // こちらへ向かってくる弾だけ避ける：弾の進行方向に対して垂直に逃げる
      if (rx * b.vx + ry * b.vy <= 0) continue;
      const cross = (b.vx * ry - b.vy * rx) / sp;
      const sgn = cross >= 0 ? 1 : -1;
      const w = (1 - d / 140) * 1.6;
      ax += (-b.vy / sp) * sgn * w;
      ay += (b.vx / sp) * sgn * w;
    }
    for (const hz of state.hazards) {
      if (hz.kind === 'circle') {
        if (hz.t < 0) continue;
        const rx = leader.x - hz.x;
        const ry = (leader.y - hz.y) / 0.72;
        const d = Math.hypot(rx, ry);
        if (d < hz.r + 34) {
          const w = 3.2;
          ax += (rx / (d || 1)) * w;
          ay += (ry / (d || 1)) * w;
        }
      } else if (hz.kind === 'line' && hz.t < hz.delay + 0.3) {
        const ux = Math.cos(hz.ang);
        const uy = Math.sin(hz.ang);
        const rx = leader.x - hz.x;
        const ry = leader.y - hz.y;
        const along = rx * ux + ry * uy;
        const perp = -rx * uy + ry * ux;
        if (along > -20 && along < hz.len + 20 && Math.abs(perp) < hz.w * 0.5 + 34) {
          const sgn = perp >= 0 ? 1 : -1;
          ax += -uy * sgn * 3.2;
          ay += ux * sgn * 3.2;
        }
      }
    }
    return { x: ax, y: ay };
  }

  // =====================================================================
  //  第3段階：宝箱＆スロット風ルーレット
  // =====================================================================
  function spawnChest(x, y, slots) {
    state.chests.push({ x, y, slots, age: 0 });
  }

  // 宝箱の中身を決めて即適用し、表示用の情報を返す（進化＞所持スキル強化＞新規 の優先度）
  function rollChestRewards(n) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const cs = rollCards();
      let pick = cs.find((c) => c.kind === 'evo');
      if (!pick) {
        const owned = cs.filter((c) => c.kind === 'skill' && (state.skills[c.id] || state.passives[c.id]));
        pick = owned.length ? owned[Math.floor(Math.random() * owned.length)] : cs[0];
      }
      const info = cardInfo(pick);
      applyCard(pick);
      out.push(info);
    }
    return out;
  }

  let chestOpen = false;
  let chestTimers = [];

  function openChest(c) {
    if (state.demo || autoPickCards) {
      rollChestRewards(c.slots);
      return;
    }
    const rewards = rollChestRewards(c.slots);
    chestOpen = true;
    state.paused = true;
    state.shake = 0;
    keysClear();
    pointerActive = false;
    audio.duck(true);
    audio.sfx('levelup');

    const ICON_H = 76;
    const allIcons = Object.values(SKILL_DEFS).map((d) => d.icon);
    chestReels.innerHTML = '';
    chestResult.innerHTML = '';
    chestOk.disabled = true;
    chestOk.textContent = 'ドキドキ…';
    const reelEls = rewards.map((rw, i) => {
      const reel = document.createElement('div');
      reel.className = `reel ${rw.cls}`;
      const strip = document.createElement('div');
      strip.className = 'reel-strip';
      const len = 16 + i * 6;
      let html = '';
      for (let k = 0; k < len; k++) html += `<div class="reel-cell"><img src="${allIcons[Math.floor(Math.random() * allIcons.length)]}" alt="" /></div>`;
      html += `<div class="reel-cell final"><img src="${rw.icon}" alt="" /></div>`;
      strip.innerHTML = html;
      reel.appendChild(strip);
      chestReels.appendChild(reel);
      return { reel, strip, len, rw };
    });
    chestOverlay.classList.add('show');

    // くるくる回る音
    let ticking = true;
    const tick = () => {
      if (!ticking) return;
      audio.tone(1400 + Math.random() * 300, 0.03, 'square', 0.02);
      chestTimers.push(setTimeout(tick, 70));
    };
    chestTimers.push(setTimeout(tick, 250));

    reelEls.forEach((r, i) => {
      const dur = 1.3 + i * 0.55;
      requestAnimationFrame(() => {
        r.strip.style.transition = `transform ${dur}s cubic-bezier(0.15, 0.85, 0.25, 1.02)`;
        r.strip.style.transform = `translateY(${-r.len * ICON_H}px)`;
      });
      chestTimers.push(setTimeout(() => {
        r.reel.classList.add('stopped');
        audio.playSample('item', 0.8, 1 + i * 0.12);
        const row = document.createElement('div');
        row.className = `chest-row ${r.rw.cls}`;
        row.innerHTML = `<img src="${r.rw.icon}" alt="" /><b>${r.rw.name}</b><span>${r.rw.lvText}</span>`;
        chestResult.appendChild(row);
        if (i === reelEls.length - 1) {
          ticking = false;
          audio.sfx('clear');
          chestOk.disabled = false;
          chestOk.textContent = '♥ うけとる';
          chestOk.focus();
        }
      }, dur * 1000 + 250));
    });
  }

  function closeChestUi() {
    for (const t of chestTimers) clearTimeout(t);
    chestTimers = [];
    if (!chestOpen) { chestOverlay.classList.remove('show'); return; }
    chestOpen = false;
    chestOverlay.classList.remove('show');
    if (state) state.paused = false;
    audio.duck(false);
    if (state && state.pendingLevelUps > 0) state.levelUpDelay = Math.max(state.levelUpDelay, 0.25);
  }

  // =====================================================================
  //  第4段階：星くずショップ（永続強化の購入・データリセット）
  // =====================================================================
  let shopOpen = false;
  let resetArmTimer = 0;
  const SHOP_TALKS = [
    'まいどあり～♪ もっと つよくなれるよ！',
    'きらきら～！ みんな よろこんでるよ♪',
    'えへへ、おまけに なでなでしてあげる！',
    'つぎの ぼうけんが たのしみだね♪',
    'その調子！ ゆめの女王さまも びっくりだよ！',
  ];

  function updateShopBadges() {
    for (const b of document.querySelectorAll('.shop-open-btn .star-chip b')) b.textContent = String(save.stars);
    // 買えるものがあれば「！」を光らせる
    const canBuy = UPGRADE_DEFS.some((u) => upLv(u.id) < u.max && save.stars >= u.cost[upLv(u.id)]);
    for (const b of document.querySelectorAll('.shop-open-btn')) b.classList.toggle('can-buy', canBuy);
    titleSaveEl.textContent = save.runs
      ? `冒険 ${save.runs}回 ／ クリア ${save.clears}回 ／ ベスト生存 ${formatTime(save.best.time)}`
      : 'はじめての冒険へ出かけよう！';
  }

  function renderShop() {
    shopStarsEl.textContent = String(save.stars);
    shopGrid.innerHTML = UPGRADE_DEFS.map((u) => {
      const lv = upLv(u.id);
      const maxed = lv >= u.max;
      const cost = maxed ? 0 : u.cost[lv];
      const can = !maxed && save.stars >= cost;
      const pips = Array.from({ length: u.max }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('');
      const now = lv ? u.fx(lv) : 'まだ持っていない';
      const next = maxed ? '' : ` → <em>${u.fx(lv + 1)}</em>`;
      return `<div class="shop-item${maxed ? ' maxed' : ''}${can ? ' can' : ''}" data-id="${u.id}">
        <img class="shop-icon" src="${u.icon}" alt="" />
        <div class="shop-info"><b>${u.name}</b><span class="pips">${pips}</span><small>${now}${next}</small></div>
        <button class="shop-buy" data-id="${u.id}" ${can ? '' : 'disabled'}>${maxed ? 'MAX' : `★${cost}`}</button>
      </div>`;
    }).join('');
    shopStatsEl.textContent = `冒険 ${save.runs}回 ／ クリア ${save.clears}回 ／ 集めた星くず ${save.totalStars}`;
  }

  function openShop() {
    if (chestOpen || (state && state.paused && cardChoices.length)) return;
    shopOpen = true;
    disarmReset();
    renderShop();
    shopOverlay.classList.add('show');
    audio.uiSfx('select');
    shopCloseBtn.focus();
  }

  function closeShop() {
    if (!shopOpen) return;
    shopOpen = false;
    shopOverlay.classList.remove('show');
    disarmReset();
    updateShopBadges();
    audio.uiSfx('pop');
  }

  function buyUpgrade(id) {
    const u = UPGRADE_DEFS.find((d) => d.id === id);
    if (!u) return;
    const lv = upLv(id);
    if (lv >= u.max || save.stars < u.cost[lv]) return;
    save.stars -= u.cost[lv];
    save.up[id] = lv + 1;
    writeSave();
    audio.uiSfx('levelup');
    shopTalkEl.textContent = save.up[id] >= u.max
      ? `${u.name}が さいだいレベルに なったよ！ すごーい！`
      : SHOP_TALKS[Math.floor(Math.random() * SHOP_TALKS.length)];
    renderShop();
    const el = shopGrid.querySelector(`.shop-item[data-id="${id}"]`);
    if (el) el.classList.add('bought');
    shopKeeperEl.classList.remove('hop');
    void shopKeeperEl.offsetWidth;
    shopKeeperEl.classList.add('hop');
  }

  // データリセットは誤操作防止のため「2回押し」で実行
  function disarmReset() {
    clearTimeout(resetArmTimer);
    shopResetBtn.classList.remove('armed');
    shopResetBtn.textContent = 'データをリセット';
  }
  function onResetClick() {
    if (!shopResetBtn.classList.contains('armed')) {
      shopResetBtn.classList.add('armed');
      shopResetBtn.textContent = 'ほんとうに消す？（もう一度押す）';
      clearTimeout(resetArmTimer);
      resetArmTimer = setTimeout(disarmReset, 3500);
      return;
    }
    save = defaultSave();
    writeSave();
    try { localStorage.removeItem(OLD_RECORD_KEY); } catch (e) { /* 無視 */ }
    disarmReset();
    shopTalkEl.textContent = 'データを まっさらにしたよ。また いちから がんばろうね！';
    renderShop();
    audio.uiSfx('bomb');
  }

  // --- レベルアップカードの引き直し（ショップの「ひきなおしの星」） ---
  function rerollCards() {
    if (!state || !cardChoices.length || state.rerolls <= 0 || performance.now() < cardReadyAt) return;
    state.rerolls--;
    cardChoices = rollCards();
    renderCards();
    cardReadyAt = performance.now() + 250;
    audio.sfx('select');
  }

  // --- 復活（ショップの「つきのいのり」） ---
  function revive() {
    state.revives--;
    const L = state.party[0];
    state.hp = Math.round(state.maxHp * 0.5);
    state.invuln = 2.6;
    state.enemyBullets = [];
    state.hazards = [];
    // まわりの敵をふっとばす
    for (const e of state.enemies) {
      const dx = e.x - L.x;
      const dy = e.y - L.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < 380) {
        const k = 950 * (e.kbMul || 1);
        e.kbX += (dx / d) * k;
        e.kbY += (dy / d) * k;
      }
    }
    state.blasts.push({ x: L.x, y: L.y, radius: 320, color: '#fff0a8', age: 0, life: 0.8 });
    spawnSparkles(L.x, L.y - 40, '#fff0a8', 40, 320);
    state.shake = Math.max(state.shake, 10);
    showBanner('♥ ふっかつ！ ♥', 'つきのいのりで もういちど立ち上がった！', '#fff0a8');
    audio.sfx('clear');
    renderSkillIcons();
  }

  // =====================================================================
  //  第3段階：ボス登場の WARNING 演出・大きなバナー
  // =====================================================================
  let warnTimer = 0;
  function showBossWarning(def, endlessLv) {
    if (state.demo) return;
    warnNameEl.textContent = `◆ ${def.name}${endlessLv ? '＋' + endlessLv : ''} ◆`;
    warnTitleEl.textContent = def.title || '';
    warnFaceEl.src = def.icon;
    bossWarnEl.classList.remove('show');
    void bossWarnEl.offsetWidth; // アニメーションを最初から再生し直す
    bossWarnEl.classList.add('show');
    audio.sfx('warning');
    setTimeout(() => audio.sfx('warning'), 420);
    clearTimeout(warnTimer);
    warnTimer = setTimeout(() => bossWarnEl.classList.remove('show'), 2800);
  }

  let bannerTimer = 0;
  function showBanner(title, sub, color) {
    if (state.demo) return;
    bannerTitleEl.textContent = title;
    bannerSubEl.textContent = sub;
    bannerEl.style.setProperty('--c', color);
    bannerEl.classList.remove('show');
    void bannerEl.offsetWidth;
    bannerEl.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => bannerEl.classList.remove('show'), 3600);
  }

  function update(dt) {
    if (!state || state.over) return;
    // レベルアップのカード選択中・一時停止中はゲームを止める
    if (state.paused || userPaused) return;
    // コンボの受付時間・フィーバー残り時間
    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) state.combo = 0;
    }
    if (state.feverTime > 0) {
      state.feverTime -= dt;
      if (state.feverTime <= 0) endFever();
    }
    if (state.pendingLevelUps > 0 && state.levelUpDelay > 0) {
      state.levelUpDelay -= dt;
      if (state.levelUpDelay <= 0) {
        if (state.demo || autoPickCards) {
          // デモプレイ（＆開発用シミュレーション）では自動でカードを選ぶ
          while (state.pendingLevelUps > 0) {
            const cs = rollCards();
            applyCard(cs[Math.floor(Math.random() * cs.length)]);
            state.pendingLevelUps--;
          }
        } else {
          openLevelUpUi();
          return;
        }
      }
    }
    state.time += dt;
    audio.tickBgm(dt);
    if (state.invuln > 0) state.invuln = Math.max(0, state.invuln - dt);
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 28);

    const leader = state.party[0];

    // --- 1. リーダー（もこもこちゃん）移動入力 or オート移動 ---
    let mx = 0;
    let my = 0;
    if (keys['KeyW'] || keys['ArrowUp']) my -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) my += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) mx += 1;

    // 仮想スティック（傾けた量でゆっくり〜全速まで）
    let analog = false;
    if (joy.active && mx === 0 && my === 0) {
      const jx = joy.x - joy.ox;
      const jy = joy.y - joy.oy;
      const jl = Math.hypot(jx, jy);
      if (jl > 8) {
        const k = Math.min(1, (jl - 8) / (JOY_R - 8)) * 0.75 + 0.25;
        mx = (jx / jl) * k;
        my = (jy / jl) * k;
        analog = true;
      }
    }
    if (pointerActive && mx === 0 && my === 0) {
      const worldPx = state.camX + (pointerX / zoom - viewW * 0.5);
      const worldPy = state.camY + (pointerY / zoom - viewH * 0.5);
      const dx = worldPx - leader.x;
      const dy = worldPy - leader.y;
      const d = Math.hypot(dx, dy);
      if (d > 14) {
        mx = dx / d;
        my = dy / d;
      }
    }

    // タイトルのデモプレイ中はキー入力を無視して常にオート移動
    if (state.demo) { mx = 0; my = 0; }
    const manualSteer = (mx !== 0 || my !== 0);
    if (!manualSteer && (autoMode || state.demo)) {
      // 近くのレアドロップを拾いに行きつつ、敵が多すぎる方向を避けて中央大樹の周りを優雅に周回バトル！
      let targetX = CENTER_X + Math.cos(state.time * 0.42) * 145;
      let targetY = CENTER_Y - 10 + Math.sin(state.time * 0.58) * 115;

      // 近くにドロップがあれば優先回収
      let bestLoot = null;
      let bestLD = 280 * 280;
      for (const l of state.loots) {
        const d2 = (l.x - leader.x) ** 2 + (l.y - leader.y) ** 2;
        if (d2 < bestLD) { bestLD = d2; bestLoot = l; }
      }
      // 宝箱は少し遠くても取りに行く
      for (const c of state.chests) {
        const d2 = (c.x - leader.x) ** 2 + (c.y - leader.y) ** 2;
        if (d2 < 460 * 460) { bestLoot = c; break; }
      }
      // レアモンスターがいれば追いかける
      if (!bestLoot) {
        const rare = state.enemies.find((e) => e.kind === 'rare' && !e.dead);
        if (rare && Math.hypot(rare.x - leader.x, rare.y - leader.y) < 520) bestLoot = rare;
      }
      if (bestLoot) {
        targetX = bestLoot.x;
        targetY = bestLoot.y;
      } else {
        const nearE = findNearestEnemy(leader.x, leader.y, 260);
        // 近くの経験値ジェム（まだ吸い寄せていないもの）
        let bestGem = null;
        let bestGD = 240 * 240;
        for (const g of state.gems) {
          if (g.pulled) continue;
          const d2 = (g.x - leader.x) ** 2 + (g.y - leader.y) ** 2;
          if (d2 < bestGD) { bestGD = d2; bestGem = g; }
        }
        const nearD = nearE ? Math.hypot(nearE.x - leader.x, nearE.y - leader.y) : Infinity;
        if (nearE && nearD < 78) {
          // 少し距離を取りつつ斬りやすい間合いを維持
          const dx = nearE.x - leader.x;
          const dy = nearE.y - leader.y;
          const d = nearD || 1;
          targetX = leader.x - (dx / d) * 120;
          targetY = leader.y - (dy / d) * 120;
        } else if (bestGem) {
          targetX = bestGem.x;
          targetY = bestGem.y;
        } else if (nearE && nearD > 140) {
          targetX = nearE.x;
          targetY = nearE.y;
        }
      }
      const dx = targetX - leader.x;
      const dy = targetY - leader.y;
      const d = Math.hypot(dx, dy);
      if (d > 16) {
        mx = dx / d;
        my = dy / d;
      }
      // ボスの弾・予兆リング・突進ラインはオートでも避ける
      const av = autoAvoid(leader);
      mx += av.x;
      my += av.y;
    }

    const mLen = Math.hypot(mx, my);
    leader.isMoving = mLen > 0.01;
    if (leader.isMoving) {
      if (!analog || mLen > 1) {
        mx /= mLen;
        my /= mLen;
      }
      const feverSpd = state.feverTime > 0 ? 1.15 : 1;
      leader.x += mx * state.moveSpeed * state.speedMul * feverSpd * dt;
      leader.y += my * state.moveSpeed * state.speedMul * feverSpd * dt;
      // 攻撃中（faceLockTimer > 0）は移動方向で体の向きを上書きしない！
      if (leader.faceLockTimer <= 0 && Math.abs(mx) > 0.15) {
        leader.facing = mx >= 0 ? 1 : -1;
      }
      // 顔の向きと逆方向へ下がりながら戦うときは後ろ歩き位相にしてムーンウォーク防止！
      const walkSign = (mx * leader.facing < -0.15) ? -0.82 : 1.0;
      leader.walkPhase += dt * 10.5 * walkSign;
    }

    // ワールド端＆木・岩との柔らかい押し出し衝突
    leader.x = Math.max(90, Math.min(WORLD_W - 90, leader.x));
    leader.y = Math.max(90, Math.min(WORLD_H - 90, leader.y));
    for (const p of state.props) {
      const dx = leader.x - p.x;
      const dy = leader.y - p.y;
      const d = Math.hypot(dx, dy) || 1;
      const minD = p.r + 18;
      if (d < minD) {
        leader.x = p.x + (dx / d) * minD;
        leader.y = p.y + (dy / d) * minD;
      }
    }

    // --- 2. 仲間3人のパーティ追従＆全員のオート攻撃（狙う敵に体の向きをロック！） ---
    for (let i = 0; i < state.party.length; i++) {
      const h = state.party[i];
      if (h.faceLockTimer > 0) h.faceLockTimer = Math.max(0, h.faceLockTimer - dt);
      h.lungeX *= Math.pow(0.0008, dt);
      h.lungeY *= Math.pow(0.0008, dt);

      if (i > 0) {
        const tx = leader.x + h.ox + Math.sin(state.time * 1.4 + i * 2.1) * 14;
        const ty = leader.y + h.oy + Math.cos(state.time * 1.3 + i * 1.7) * 12;
        const dx = tx - h.x;
        const dy = ty - h.y;
        const d = Math.hypot(dx, dy);
        h.isMoving = d > 6;
        if (h.isMoving) {
          const step = Math.min(d, (state.moveSpeed * state.speedMul * 1.08) * dt);
          h.x += (dx / d) * step;
          h.y += (dy / d) * step;
          if (h.faceLockTimer <= 0 && Math.abs(dx) > 4) {
            h.facing = dx >= 0 ? 1 : -1;
          }
          const walkSign = ((dx / d) * h.facing < -0.15) ? -0.82 : 1.0;
          h.walkPhase += dt * 10.0 * walkSign;
        }
      }

      // 戦闘射程内に敵がいるときは、攻撃の合間も自然と狙う敵の方へ体を向ける！
      if (h.faceLockTimer <= 0) {
        const watchRange = (h.role === 'sword' || h.role === 'lance') ? 220 : 340;
        const watchTarget = findNearestEnemy(h.x, h.y, watchRange);
        if (watchTarget && Math.abs(watchTarget.x - h.x) > 8) {
          h.facing = watchTarget.x >= h.x ? 1 : -1;
        }
      }

      if (h.swingTimer > 0) {
        h.swingTimer = Math.max(0, h.swingTimer - dt);
      }
      h.attackCd -= dt;

      if (h.role === 'sword' && h.attackCd <= 0) {
        // もこもこちゃん：敵の方へ体をしっかり向けて星姫ソード広範囲スラッシュ！
        const target = findNearestEnemy(h.x, h.y, 175);
        if (target) {
          const ang = Math.atan2(target.y - h.y, target.x - h.x);
          if (Math.abs(target.x - h.x) > 2) h.facing = target.x >= h.x ? 1 : -1;
          h.faceLockTimer = 0.62;
          h.lungeX = Math.cos(ang) * 9;
          h.lungeY = Math.sin(ang) * 6;
          h.swingAngle = ang;
          h.swingSide *= -1;
          h.swingTimer = h.swingDur;
          h.attackCd = Math.max(0.28, 0.50 - state.level * 0.015) * cdNow();
          const sw = SWORD_TIERS[state.swordTier];
          const range = 115 + state.swordTier * 14;

          state.slashes.push({
            x: h.x, y: h.y - 24, angle: ang, radius: range * 0.78,
            color: sw.arcCol, age: 0, life: 0.24, side: h.swingSide,
          });
          audio.sfx('slash');

          for (const e of state.enemies) {
            if (e.dead) continue;
            const edx = e.x - h.x;
            const edy = e.y - h.y;
            const dist = Math.hypot(edx, edy);
            if (dist <= range + e.r) {
              let diff = Math.atan2(edy, edx) - ang;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              if (Math.abs(diff) <= 1.25 || dist < 56) {
                damageEnemy(e, state.atk * (1.2 + state.swordTier * 0.22), 0.30, h.x, h.y, 165);
              }
            }
          }
        }
      } else if (h.role === 'mage') {
        // ねむねむちゃん：ホーミング星弾＋動画名物の青い範囲魔法リング！
        h.aoeCd -= dt;
        if (h.aoeCd <= 0) {
          const near = findNearestEnemy(h.x, h.y, 240);
          if (near) {
            h.aoeCd = Math.max(2.2, 3.6 - state.level * 0.08) * cdNow();
            if (Math.abs(near.x - h.x) > 2) h.facing = near.x >= h.x ? 1 : -1;
            h.faceLockTimer = 0.65;
            h.swingTimer = h.swingDur;
            h.swingAngle = Math.atan2(near.y - h.y, near.x - h.x);
            const ringR = 135 + Math.min(45, state.level * 5);
            state.aoeRings.push({
              x: leader.x, y: leader.y, radius: ringR, age: 0, life: 1.45, tickCd: 0.05,
            });
            audio.sfx('magic');
          }
        }
        if (h.attackCd <= 0) {
          const target = findNearestEnemy(h.x, h.y, 380);
          if (target) {
            const ang = Math.atan2(target.y - h.y, target.x - h.x);
            if (Math.abs(target.x - h.x) > 2) h.facing = target.x >= h.x ? 1 : -1;
            h.faceLockTimer = 0.62;
            h.swingAngle = ang;
            h.swingTimer = h.swingDur;
            h.attackCd = Math.max(0.45, 0.82 - state.level * 0.02) * cdNow();
            state.projectiles.push({
              kind: 'star_orb', x: h.x, y: h.y - 26,
              vx: Math.cos(ang) * 380, vy: Math.sin(ang) * 380,
              dmg: state.atk * 0.95, col: '#9ce6ff', r: 9, life: 1.4, pierce: 0, homing: true,
            });
            audio.sfx('magic');
          }
        }
      } else if (h.role === 'lance' && h.attackCd <= 0) {
        // ほしよみプリンス：敵へ体を向けてスターランス突き＋貫通衝撃波！
        const target = findNearestEnemy(h.x, h.y, 200);
        if (target) {
          const ang = Math.atan2(target.y - h.y, target.x - h.x);
          if (Math.abs(target.x - h.x) > 2) h.facing = target.x >= h.x ? 1 : -1;
          h.faceLockTimer = 0.60;
          h.lungeX = Math.cos(ang) * 8;
          h.lungeY = Math.sin(ang) * 5;
          h.swingAngle = ang;
          h.swingTimer = h.swingDur;
          h.attackCd = Math.max(0.42, 0.76 - state.level * 0.018) * cdNow();
          state.projectiles.push({
            kind: 'lance_wave', x: h.x + Math.cos(ang) * 26, y: h.y - 22 + Math.sin(ang) * 26,
            vx: Math.cos(ang) * 460, vy: Math.sin(ang) * 460,
            dmg: state.atk * 1.1, col: '#84c8ff', r: 14, life: 0.45, pierce: 2, homing: false,
          });
          audio.sfx('slash');
        }
      } else if (h.role === 'bow' && h.attackCd <= 0) {
        // ミントムーン：狙う敵へ体を向けて月光マルチアロー！
        const target = findNearestEnemy(h.x, h.y, 440);
        if (target) {
          const ang = Math.atan2(target.y - h.y, target.x - h.x);
          if (Math.abs(target.x - h.x) > 2) h.facing = target.x >= h.x ? 1 : -1;
          h.faceLockTimer = 0.60;
          h.swingAngle = ang;
          h.swingTimer = h.swingDur;
          h.attackCd = Math.max(0.36, 0.68 - state.level * 0.02) * cdNow();
          const arrows = state.level >= 4 ? 3 : 2;
          for (let a = 0; a < arrows; a++) {
            const spread = (a - (arrows - 1) * 0.5) * 0.14;
            const fa = ang + spread;
            state.projectiles.push({
              kind: 'arrow', x: h.x, y: h.y - 24,
              vx: Math.cos(fa) * 520, vy: Math.sin(fa) * 520,
              dmg: state.atk * 0.78, col: '#90ffd6', r: 7, life: 1.1, pierce: 1, homing: false,
            });
          }
          audio.sfx('arrow');
        }
      }
    }

    // --- 2.5 追加スキル（3択カードで獲得したもの）の自動発動 ---
    updateSkills(dt, leader);

    // --- 3. 敵のスポーン＆AI（腕を振りながら群れで襲来！） ---
    state.spawnCd -= dt;
    if (state.spawnCd <= 0 && state.enemies.length < Math.min(90, 48 + Math.floor(state.time / 15))) {
      state.spawnCd = Math.max(0.38, 0.92 - state.time * 0.004);
      // 時間とともに一度に湧く数が増えていく（ヴァンサバらしい物量）
      const count = 2 + (state.level >= 3 ? 1 : 0) + Math.floor(state.time / 50);
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.max(viewW, viewH) * 0.56 + 60 + Math.random() * 80;
        const r = Math.random();
        const kind = r < 0.55 ? 'goblin' : (r < 0.82 ? 'slime' : 'catimp');
        spawnEnemyAt(leader.x + Math.cos(ang) * dist, leader.y + Math.sin(ang) * dist, kind);
      }
    }
    // ボスはスケジュール通りに登場（前のボスが生きている間は待つ）
    const bossAlive = state.enemies.some((e) => e.isBoss && !e.dead);
    if (!bossAlive && state.time >= state.nextBossAt) {
      spawnBoss();
      state.nextBossAt = state.bossIndex < BOSS_SCHEDULE.length
        ? BOSS_SCHEDULE[state.bossIndex]
        : state.time + BOSS_ENDLESS_INTERVAL;
    }
    // レアモンスター
    if (state.time >= state.nextRareAt) {
      state.nextRareAt = state.time + RARE_INTERVAL + Math.random() * 20;
      spawnRare();
    }

    let activeBoss = null;
    for (const e of state.enemies) {
      if (e.dead) continue;
      if (e.isBoss) activeBoss = e;
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
      if (e.swingTimer > 0) e.swingTimer = Math.max(0, e.swingTimer - dt);

      const dx = leader.x - e.x;
      const dy = leader.y - e.y;
      const dist = Math.hypot(dx, dy) || 1;
      e.facing = dx >= 0 ? 1 : -1;
      e.walkPhase += dt * (e.kind === 'slime' ? 8.5 : 10.0);

      if (e.kind === 'yboss') {
        // ゆめかわボス：弾幕・予兆リング・突進などの専用AI
        updateYBoss(e, dt, leader, dx, dy, dist);
      } else if (e.kind === 'rare') {
        // レアモンスター：パーティから逃げ回り、時間切れで消える
        e.life -= dt;
        const away = dist < 420 ? -1 : 0.25;
        const wob = Math.sin(state.time * 2.3 + e.walkPhase) * 0.6;
        const ax = (dx / dist) * away - (dy / dist) * wob;
        const ay = (dy / dist) * away + (dx / dist) * wob;
        const al = Math.hypot(ax, ay) || 1;
        e.x += ((ax / al) * e.spd + e.kbX) * dt;
        e.y += ((ay / al) * e.spd + e.kbY) * dt;
        e.x = Math.max(100, Math.min(WORLD_W - 100, e.x));
        e.y = Math.max(100, Math.min(WORLD_H - 100, e.y));
        e.kbX *= Math.pow(0.04, dt);
        e.kbY *= Math.pow(0.04, dt);
        if (Math.random() < dt * 10) spawnSparkles(e.x, e.y - 30, '#ffe46b', 1, 40);
        if (e.life <= 0) {
          e.dead = true;
          spawnSparkles(e.x, e.y - 20, '#ffffff', 14, 160);
          if (!state.demo) addLootToast('…きらきらハムスターは逃げてしまった', '#c8b8ff');
        }
        continue; // 攻撃はしてこない
      } else {
        // 移動＋ノックバック減衰
        e.x += ((dx / dist) * e.spd + e.kbX) * dt;
        e.y += ((dy / dist) * e.spd + e.kbY) * dt;
        e.kbX *= Math.pow(0.04, dt);
        e.kbY *= Math.pow(0.04, dt);
      }

      // 近接攻撃（こんぼう／大斧スイング！・ボスの体当たり）
      e.atkCd -= dt;
      if (dist < e.r + 30 && e.atkCd <= 0) {
        e.swingTimer = 0.34;
        e.atkCd = 1.05;
        hurtParty(e.dmg);
      }
    }

    // --- 3.5 ボスの弾・予兆リング ---
    updateEnemyBullets(dt, leader);
    updateHazards(dt, leader);

    // 敵同士の柔らかい押し合い（団子になりすぎないよう美しく整列）
    for (let i = 0; i < state.enemies.length; i++) {
      const a = state.enemies[i];
      if (a.dead) continue;
      for (let j = i + 1; j < state.enemies.length; j++) {
        const b = state.enemies[j];
        if (b.dead) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d2 = dx * dx + dy * dy;
        const minD = (a.r + b.r) * 0.78;
        if (d2 > 0.01 && d2 < minD * minD) {
          const d = Math.sqrt(d2);
          const push = (minD - d) * 0.35;
          const nx = dx / d;
          const ny = dy / d;
          a.x -= nx * push; a.y -= ny * push;
          b.x += nx * push; b.y += ny * push;
        }
      }
    }
    state.enemies = state.enemies.filter((e) => !e.dead);

    // ボスがいる間はボス戦BGM、いなくなったら選んでいる通常戦BGMへクロスフェード
    if (scene === 'play' && !state.over) {
      const wantKey = activeBoss ? 'boss' : audio.fieldKey();
      if (audio.wantBgm !== wantKey) audio.playBgm(wantKey, activeBoss ? 0.6 : 1.6);
    }

    // ボスHPバー更新
    if (activeBoss) {
      bossBarWrap.style.display = 'block';
      const nm = activeBoss.bossName || 'シュガーオーク魔王';
      if (bossNameEl.dataset.name !== nm) {
        bossNameEl.dataset.name = nm;
        const icon = activeBoss.bossDef ? activeBoss.bossDef.icon : 'assets/mob_boss.png';
        bossNameEl.innerHTML = `<img class="boss-face" src="${icon}" alt="" /><span class="boss-label"></span>`;
      }
      const pct = Math.max(0, Math.ceil((activeBoss.hp / activeBoss.maxHp) * 100));
      bossNameEl.querySelector('.boss-label').textContent = `${nm}　${pct}%${activeBoss.ai && activeBoss.ai.enraged ? '　怒り！' : ''}`;
      bossBarWrap.classList.toggle('enraged', !!(activeBoss.ai && activeBoss.ai.enraged));
      bossHpFill.style.width = `${Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100)}%`;
    } else {
      bossBarWrap.style.display = 'none';
    }

    // --- 4. 飛び道具更新 ---
    for (const p of state.projectiles) {
      p.life -= dt;
      if (p.homing) {
        const t = findNearestEnemy(p.x, p.y, 320);
        if (t) {
          const spd = Math.hypot(p.vx, p.vy) || 360;
          const tx = t.x - p.x;
          const ty = t.y - 20 - p.y;
          const td = Math.hypot(tx, ty) || 1;
          p.vx += ((tx / td) * spd - p.vx) * Math.min(1, dt * 6.0);
          p.vy += ((ty / td) * spd - p.vy) * Math.min(1, dt * 6.0);
        }
      }
      // 桜の花びらは減速しながら舞い、蝶々はひらひら蛇行する
      if (p.drag) {
        const k = Math.pow(p.drag, dt);
        p.vx *= k;
        p.vy *= k;
      }
      if (p.spin) p.rot += p.spin * dt;
      if (p.flutter !== undefined) {
        p.flutter += dt * 9;
        const sp = Math.hypot(p.vx, p.vy) || 1;
        const wob = Math.sin(p.flutter) * 90;
        p.x += (-p.vy / sp) * wob * dt;
        p.y += (p.vx / sp) * wob * dt;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (!p.hits) p.hits = new Set();

      for (const e of state.enemies) {
        if (e.dead || p.hits.has(e)) continue;
        const d = Math.hypot(e.x - p.x, (e.y - 22) - p.y);
        if (d < e.r + p.r) {
          p.hits.add(e);
          damageEnemy(e, p.dmg, 0.22, p.x, p.y, 90);
          if (p.pierce > 0) {
            p.pierce--;
          } else {
            p.life = 0;
            break;
          }
        }
      }
    }
    state.projectiles = state.projectiles.filter((p) => p.life > 0);

    // --- 5. 青い範囲魔法リング（動画0:04の象徴エフェクト！） ---
    for (const r of state.aoeRings) {
      r.age += dt;
      r.x += (leader.x - r.x) * Math.min(1, dt * 6);
      r.y += (leader.y - r.y) * Math.min(1, dt * 6);
      r.tickCd -= dt;
      if (r.tickCd <= 0) {
        r.tickCd = 0.28;
        for (const e of state.enemies) {
          if (e.dead) continue;
          const d = Math.hypot(e.x - r.x, e.y - r.y);
          if (d <= r.radius + e.r) {
            damageEnemy(e, state.atk * 0.65, 0.18, r.x, r.y, 85);
          }
        }
      }
    }
    state.aoeRings = state.aoeRings.filter((r) => r.age < r.life);

    // --- 6. 斬撃アーク・光柱・ポップアップ・パーティクル ---
    state.slashes.forEach((s) => { s.age += dt; });
    state.slashes = state.slashes.filter((s) => s.age < s.life);

    state.pillars.forEach((p) => { p.age += dt; });
    state.pillars = state.pillars.filter((p) => p.age < p.life);

    for (const pop of state.popups) {
      pop.age += dt;
      pop.x += pop.vx * dt;
      pop.y += pop.vy * dt;
      if (!pop.isLevel) pop.vy += 120 * dt;
    }
    state.popups = state.popups.filter((p) => p.age < p.life);

    for (const pt of state.particles) {
      pt.age += dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 140 * dt;
      pt.rot += pt.spin * dt;
    }
    state.particles = state.particles.filter((p) => p.age < p.life);

    // 舞い散る桜の花びら＆光の粒
    for (const pe of state.petals) {
      pe.x += pe.vx * dt;
      pe.y += pe.vy * dt;
      pe.rot += dt * 1.8;
      if (pe.x > viewW + 30) pe.x = -20;
      if (pe.y > viewH + 30) pe.y = -20;
    }

    // --- 6.5 経験値ジェムの吸い寄せ＆回収 ---
    updateGems(dt, leader);

    // --- 7. ハクスラ装備ドロップ回収 ---
    for (const l of state.loots) {
      l.age += dt;
      const dx = leader.x - l.x;
      const dy = leader.y - l.y;
      const d = Math.hypot(dx, dy);
      if (d < 130 && l.age > 0.35) {
        l.x += (dx / (d || 1)) * 280 * dt;
        l.y += (dy / (d || 1)) * 280 * dt;
      }
      if (d < 36 && l.age > 0.35) {
        l.picked = true;
        const it = l.item;
        // 同じ装備を2回目以降に拾ったときは能力値は増えず、HP回復のみ（無限に強くなりすぎるのを防ぐ）
        if (!state.ownedLoot) state.ownedLoot = new Set();
        const isNew = !state.ownedLoot.has(it.name);
        state.ownedLoot.add(it.name);
        if (isNew) {
          if (it.atk) state.atk += it.atk;
          if (it.spd) state.moveSpeed = Math.max(state.moveSpeed, Math.min(245, state.moveSpeed + it.spd));
          if (it.hp) { state.maxHp += it.hp; state.hp = Math.min(state.maxHp, state.hp + it.hp); }
        } else {
          state.hp = Math.min(state.maxHp, state.hp + state.maxHp * 0.15);
        }
        if (it.tier > state.swordTier) {
          state.swordTier = it.tier;
          addLootToast(`★ 剣が進化！ ${SWORD_TIERS[state.swordTier].name}！`, '#ffe46b');
        }
        addLootToast(isNew ? `◆ ${it.name} を入手！(ATK+${it.atk || 0})` : `◇ ${it.name}（2つめ）→ HP回復`, it.beam);
        spawnPopup(leader.x, leader.y - 62, `GET! ${it.name}`, it.plate, 14, true);
        spawnSparkles(leader.x, leader.y - 24, it.beam, 14, 150);
        audio.sfx('loot');
      }
    }
    state.loots = state.loots.filter((l) => !l.picked && l.age < 40);

    // --- 7.5 宝箱：近づくと少し吸い寄せられ、触れると開く ---
    for (const c of state.chests) {
      c.age += dt;
      const dx = leader.x - c.x;
      const dy = leader.y - c.y;
      const d = Math.hypot(dx, dy);
      // 出現直後（撃破演出の間）は拾えないようにする
      if (d < 90 && c.age > 1.6) {
        c.x += (dx / (d || 1)) * 160 * dt;
        c.y += (dy / (d || 1)) * 160 * dt;
      }
      if (d < 34 && c.age > 1.6 && !state.paused && !c.opened) {
        c.opened = true;
        openChest(c);
        break; // 1フレームに1個まで
      }
    }
    state.chests = state.chests.filter((c) => !c.opened);
    if (state.paused) return; // 宝箱を開けた瞬間に一時停止

    // 自然リジェネ（パーティの癒やし）
    state.hp = Math.min(state.maxHp, state.hp + state.regen * dt);

    // カメラ滑らか追従
    state.camX += (leader.x - state.camX) * Math.min(1, dt * 6.5);
    state.camY += (leader.y - state.camY) * Math.min(1, dt * 6.5);

    updateHud();
  }

  function updateHud() {
    if (!state) return;
    lvText.textContent = `Lv.${state.level}`;
    hpBar.style.width = `${Math.max(0, (state.hp / state.maxHp) * 100)}%`;
    expBar.style.width = `${Math.min(100, (state.exp / state.expNext) * 100)}%`;
    killText.textContent = `討伐: ${state.kills}`;
    atkText.textContent = `ATK: ${Math.round(state.atk * state.atkMul)}`;
    const mm = String(Math.floor(state.time / 60)).padStart(2, '0');
    const ss = String(Math.floor(state.time % 60)).padStart(2, '0');
    timeText.textContent = `${mm}:${ss}`;
    weaponNameEl.textContent = `${SWORD_TIERS[state.swordTier].name} (Tier ${state.swordTier + 1})`;
  }

  // 共通ヘルパー：指定ピボット(px, py: 0..1正規化座標)でパーツレイヤーを回転描画
  function drawPartRotated(img, drawW, drawH, px, py, rotRad, extraOffsetY = 0) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const pivotLocalX = px * drawW - drawW * 0.5;
    const pivotLocalY = py * drawH - drawH + 6 + extraOffsetY;
    ctx.save();
    ctx.translate(pivotLocalX, pivotLocalY);
    ctx.rotate(rotRad);
    ctx.drawImage(img, -px * drawW, -py * drawH, drawW, drawH);
    ctx.restore();
  }

  // --- 描画関数：フルLive2D風マルチレイヤー（ツインテ・両足・左腕＋盾・本体・右腕＋武器！） ---
  function drawHeroFullRig(h, drawW, drawH) {
    const bodyImg = images[h.bodyImg];
    const armLImg = images[h.armLImg];
    const armRImg = images[h.armRImg];
    const legLImg = images[h.legLImg];
    const legRImg = images[h.legRImg];
    const wImg = images[h.weaponImg];
    const offImg = h.offhandImg ? images[h.offhandImg] : null;

    const p = h.swingTimer > 0 ? (1 - h.swingTimer / h.swingDur) : -1;
    const moveAmp = h.isMoving ? 1.0 : 0.12;
    const stride = Math.sin(h.walkPhase) * moveAmp;
    const swingKick = p >= 0 ? Math.sin(p * Math.PI) : 0;

    // 1. 後ろ髪（もこもこちゃんの左右ツインテール：歩行＆攻撃の勢いでふわっふわに揺れる！）
    if (h.tailLImg && h.tailRImg) {
      const swayL = Math.sin(h.walkPhase - 0.7) * 0.14 * moveAmp + Math.sin(state.time * 2.6) * 0.05 + swingKick * 0.18;
      const swayR = -Math.sin(h.walkPhase - 0.9) * 0.14 * moveAmp - Math.sin(state.time * 2.4 + 0.8) * 0.05 - swingKick * 0.22;
      drawPartRotated(images[h.tailLImg], drawW, drawH, h.tailLx, h.tailLy, swayL);
      drawPartRotated(images[h.tailRImg], drawW, drawH, h.tailRx, h.tailRy, swayR);
    }

    // 2. 両足レイヤー（前へ運ぶ足を持ち上げ、後ろへ蹴る足を接地させる自然な歩行サイクル！）
    //    ※元絵は左向き(-Xが前方)。Canvas回転で +rot は足先を -X(前方)へ、-rot は +X(後方)へ動かす。
    //    θが -π/2 → +π/2 の間は sin(θ) が増加（前進スイング期）なので cos(θ) > 0 で足を持ち上げる！
    const legRotL = stride * 0.30;
    const legRotR = -stride * 0.30;
    const liftL = h.isMoving ? Math.max(0, Math.cos(h.walkPhase)) * 4.5 : 0;
    const liftR = h.isMoving ? Math.max(0, -Math.cos(h.walkPhase)) * 4.5 : 0;
    drawPartRotated(legLImg, drawW, drawH, h.legLx, h.legLy, legRotL, -liftL);
    drawPartRotated(legRImg, drawW, drawH, h.legRx, h.legRy, legRotR, -liftR);

    // 3. 後ろ側の腕レイヤー（armR：左足が前に出るとき右腕が前に出る自然な逆振り＋マカロン盾！）
    const armBackRot = stride * 0.26 - swingKick * 0.42;
    const pivotRX = h.pxR * drawW - drawW * 0.5;
    const pivotRY = h.pyR * drawH - drawH + 6;
    ctx.save();
    ctx.translate(pivotRX, pivotRY);
    ctx.rotate(armBackRot);
    if (armRImg && armRImg.complete && armRImg.naturalWidth > 0) {
      ctx.drawImage(armRImg, -h.pxR * drawW, -h.pyR * drawH, drawW, drawH);
    }
    if (offImg && offImg.complete && offImg.naturalWidth > 0) {
      const hdxR = (h.hxR - h.pxR) * drawW;
      const hdyR = (h.hyR - h.pyR) * drawH;
      const ssz = 24;
      ctx.drawImage(offImg, hdxR - ssz * 0.45, hdyR - ssz * 0.5, ssz, ssz);
    }
    ctx.restore();

    // 4. 本体レイヤー（頭＆胴体・ふんわり呼吸アニメ付き）
    if (bodyImg && bodyImg.complete && bodyImg.naturalWidth > 0) {
      const breath = 1.0 + Math.sin(state.time * 3.8 + h.walkPhase * 0.2) * 0.015;
      ctx.save();
      ctx.scale(1 / breath, breath);
      ctx.drawImage(bodyImg, -drawW * 0.5, -drawH + 6, drawW, drawH);
      ctx.restore();
    }

    // 5. 前側の武器腕レイヤー（armL：元絵が左向きなので、左向き時はそのまま・右向き反転時は右側前面に来る！）
    const pivotLX = h.pxL * drawW - drawW * 0.5;
    const pivotLY = h.pyL * drawH - drawH + 6;
    const handDx = (h.hxL - h.pxL) * drawW;
    const handDy = (h.hyL - h.pyL) * drawH;
    const visualFlipX = -h.facing; // 元絵が左向きのため、右向き(facing=+1)で-1反転、左向き(facing=-1)で+1無反転

    let worldAng = h.facing === 1 ? (Math.PI - h.restAngleL) : h.restAngleL;
    let thrustOffset = 0;

    if (p >= 0) {
      if (h.role === 'sword') {
        const dir = h.swingSide;
        let offset;
        if (p < 0.22) {
          offset = -1.55 * dir * (p / 0.22);
        } else if (p < 0.72) {
          const t = (p - 0.22) / 0.50;
          const ease = 1 - Math.pow(1 - t, 3);
          offset = (-1.55 + 3.05 * ease) * dir;
        } else {
          const t = (p - 0.72) / 0.28;
          offset = (1.50 - 0.65 * t) * dir;
        }
        worldAng = h.swingAngle + offset;
      } else if (h.role === 'lance') {
        worldAng = h.swingAngle;
        thrustOffset = Math.sin(p * Math.PI) * 14;
      } else if (h.role === 'mage') {
        worldAng = h.swingAngle + Math.sin(p * Math.PI * 2) * 0.65;
      } else if (h.role === 'bow') {
        worldAng = h.swingAngle;
      }
    } else {
      // 左足が前に出るとき左腕は後ろへ振る自然な歩行スイング
      const idleSwing = -stride * 0.22;
      const baseLocal = h.restAngleL + idleSwing;
      worldAng = visualFlipX === 1 ? baseLocal : (Math.PI - baseLocal);
    }

    const localTarget = visualFlipX === 1 ? worldAng : (Math.PI - worldAng);
    const deltaRot = localTarget - h.restAngleL;

    ctx.save();
    ctx.translate(pivotLX, pivotLY);
    ctx.rotate(deltaRot);
    if (thrustOffset !== 0) {
      ctx.translate(Math.cos(h.restAngleL) * thrustOffset, Math.sin(h.restAngleL) * thrustOffset);
    }

    if (wImg && wImg.complete && wImg.naturalWidth > 0) {
      ctx.save();
      ctx.translate(handDx, handDy);
      if (h.role === 'sword') {
        const tierScale = 1.0 + state.swordTier * 0.14;
        const ww = 30 * tierScale;
        const wh = 58 * tierScale;
        ctx.rotate(h.restAngleL + Math.PI * 0.5);
        if (state.swordTier >= 1) {
          const sw = SWORD_TIERS[state.swordTier];
          ctx.shadowColor = sw.edge;
          ctx.shadowBlur = 6 + state.swordTier * 4;
        }
        ctx.drawImage(wImg, -ww * 0.5, -wh * 0.80, ww, wh);
      } else if (h.role === 'mage') {
        const ww = 34;
        const wh = 62;
        ctx.rotate(h.restAngleL + Math.PI * 0.5);
        ctx.shadowColor = '#ffe588';
        ctx.shadowBlur = 7;
        ctx.drawImage(wImg, -ww * 0.5, -wh * 0.72, ww, wh);
      } else if (h.role === 'lance') {
        const ww = 30;
        const wh = 66;
        ctx.rotate(h.restAngleL + Math.PI * 0.5);
        ctx.shadowColor = '#84d0ff';
        ctx.shadowBlur = 6;
        ctx.drawImage(wImg, -ww * 0.5, -wh * 0.74, ww, wh);
      } else if (h.role === 'bow') {
        const ww = 28;
        const wh = 54;
        ctx.rotate(h.restAngleL);
        ctx.shadowColor = '#8cffd8';
        ctx.shadowBlur = 5;
        ctx.drawImage(wImg, -ww * 0.25, -wh * 0.5, ww, wh);
      }
      ctx.restore();
    }

    if (armLImg && armLImg.complete && armLImg.naturalWidth > 0) {
      ctx.drawImage(armLImg, -h.pxL * drawW, -h.pyL * drawH, drawW, drawH);
    }

    ctx.restore();
  }

  // --- 描画関数：敵モンスターのフル可動レイヤー＆描き込み武器（棍棒・魔王大斧・猫翼＆魔導杖！） ---
  function drawEnemyFullRig(e) {
    const bodyImg = images[e.img];
    const p = e.swingTimer > 0 ? (1 - e.swingTimer / 0.34) : -1;

    if (e.kind === 'catimp') {
      // こあくま猫：分離した本物のコウモリ翼がパタパタ羽ばたく！＋描き込み魔導杖！
      const flap = Math.sin(e.walkPhase * 1.9) * 0.36;
      drawPartRotated(images['mob_catimp_wing_l'], e.w, e.h, 56 / 200, 90 / 195, flap);
      drawPartRotated(images['mob_catimp_wing_r'], e.w, e.h, 148 / 200, 88 / 195, -flap);
      if (bodyImg && bodyImg.complete && bodyImg.naturalWidth > 0) {
        ctx.drawImage(bodyImg, -e.w * 0.5, -e.h + 6, e.w, e.h);
      }
      const stImg = images['weapon_impstaff'];
      if (stImg && stImg.complete && stImg.naturalWidth > 0) {
        const sx = (162 / 200) * e.w - e.w * 0.5;
        const sy = (114 / 195) * e.h - e.h + 6;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(0.28 + Math.sin(e.walkPhase) * 0.18 + (p >= 0 ? Math.sin(p * Math.PI) * 0.8 : 0));
        ctx.drawImage(stImg, -15, -38, 30, 48);
        ctx.restore();
      }
      return;
    }

    if (bodyImg && bodyImg.complete && bodyImg.naturalWidth > 0) {
      ctx.drawImage(bodyImg, -e.w * 0.5, -e.h + 6, e.w, e.h);
    }

    if (e.kind === 'goblin') {
      // ゴブリン：分離した本物の緑腕＋描き込みキャンディトゲ棍棒！
      const armImg = images['mob_goblin_arm'];
      const clubImg = images['weapon_club'];
      const px = 48 / 157, py = 97 / 200;
      const hx = 16 / 157, hy = 128 / 200;
      const pivotX = px * e.w - e.w * 0.5;
      const pivotY = py * e.h - e.h + 6;
      const swingRot = p >= 0 ? (-1.05 * Math.sin(p * Math.PI) + 0.55) : (Math.sin(e.walkPhase) * 0.25 + 0.28);

      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(swingRot);
      if (clubImg && clubImg.complete && clubImg.naturalWidth > 0) {
        ctx.save();
        ctx.translate((hx - px) * e.w, (hy - py) * e.h);
        ctx.rotate(-0.65);
        ctx.drawImage(clubImg, -12, -38, 24, 46);
        ctx.restore();
      }
      if (armImg && armImg.complete && armImg.naturalWidth > 0) {
        ctx.drawImage(armImg, -px * e.w, -py * e.h, e.w, e.h);
      }
      ctx.restore();
    } else if (e.isBoss) {
      // シュガーオーク魔王：分離した本物の鎧腕＋巨大な描き込みダブルバトルアックス！
      const armImg = images['mob_boss_arm'];
      const axeImg = images['weapon_axe'];
      const px = 64 / 260, py = 118 / 280;
      const hx = 24 / 260, hy = 114 / 280;
      const pivotX = px * e.w - e.w * 0.5;
      const pivotY = py * e.h - e.h + 6;
      const swingRot = p >= 0 ? (-1.35 * Math.sin(p * Math.PI) + 0.45) : (Math.sin(e.walkPhase) * 0.22);

      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(swingRot);
      if (axeImg && axeImg.complete && axeImg.naturalWidth > 0) {
        ctx.save();
        ctx.translate((hx - px) * e.w, (hy - py) * e.h);
        ctx.rotate(-0.32);
        ctx.shadowColor = '#ff8de0';
        ctx.shadowBlur = 10;
        ctx.drawImage(axeImg, -36, -86, 72, 108);
        ctx.restore();
      }
      if (armImg && armImg.complete && armImg.naturalWidth > 0) {
        ctx.drawImage(armImg, -px * e.w, -py * e.h, e.w, e.h);
      }
      ctx.restore();
    }
  }

  // ===== 第2段階：スキル・ジェムの描画 =====
  function imgReady(key) {
    const img = images[key];
    return img && img.complete && img.naturalWidth > 0 ? img : null;
  }

  function drawGems() {
    const gemImg = imgReady('fx_gem');
    const heartImg = imgReady('fx_heart');
    for (const g of state.gems) {
      const img = g.kind === 'heart' ? heartImg : gemImg;
      const sz = g.kind === 'heart' ? 24 : (g.val >= 30 ? 24 : g.val >= 14 ? 19 : 16);
      const bob = g.pulled ? 0 : Math.sin(g.age * 5 + g.x * 0.05) * 2.5;
      // 足元の小さな影
      if (!g.pulled) {
        ctx.fillStyle = 'rgba(32, 58, 30, 0.25)';
        ctx.beginPath();
        ctx.ellipse(g.x, g.y + 6, sz * 0.32, sz * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      if (img) {
        const tw = 1 + Math.sin(g.age * 9 + g.y) * 0.06;
        ctx.drawImage(img, g.x - sz * 0.5 * tw, g.y - sz * 0.5 * tw + bob - 4, sz * tw, sz * tw);
      } else {
        ctx.fillStyle = '#ffe56b';
        drawStarPath(ctx, g.x, g.y + bob - 4, 5, sz * 0.45, sz * 0.2);
        ctx.fill();
      }
    }
  }

  function drawWaves() {
    const paw = imgReady('fx_catpaw');
    for (const w of state.waves) {
      if (w.age < 0) continue;
      const t = Math.min(1, w.age / w.life);
      const alpha = 1 - t;
      ctx.save();
      ctx.translate(w.x, w.y);
      ctx.scale(1, 0.72);
      ctx.strokeStyle = `rgba(255, 150, 200, ${0.85 * alpha})`;
      ctx.lineWidth = 10 * (1 - t * 0.5);
      ctx.beginPath();
      ctx.arc(0, 0, w.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.9 * alpha})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, w.r - 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      // リングに沿って肉球スタンプが並ぶ
      if (paw) {
        ctx.save();
        ctx.globalAlpha = alpha;
        const n = 8;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + w.age * 1.5;
          const px = w.x + Math.cos(a) * w.r;
          const py = w.y + Math.sin(a) * w.r * 0.72;
          ctx.drawImage(paw, px - 11, py - 11, 22, 22);
        }
        ctx.restore();
      }
    }
  }

  function drawOrbs(leader) {
    const orb = skillStats('orbit');
    if (!orb) return;
    const evo = state.skills.orbit.evo;
    const img = imgReady(evo ? 'fx_prism' : 'fx_star');
    for (let i = 0; i < orb.count; i++) {
      const a = state.orbitAngle + (i / orb.count) * Math.PI * 2;
      const ox = leader.x + Math.cos(a) * orb.radius;
      const oy = leader.y - 22 + Math.sin(a) * orb.radius * 0.72;
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(state.orbitAngle * 2 + i);
      const sz = orb.size * (1 + Math.sin(state.time * 8 + i) * 0.06);
      if (img) ctx.drawImage(img, -sz * 0.5, -sz * 0.5, sz, sz);
      ctx.restore();
    }
  }

  function drawBombs() {
    const img = imgReady('fx_strawberry');
    for (const b of state.bombs) {
      const t = Math.min(1, b.t / b.dur);
      const x = b.sx + (b.tx - b.sx) * t;
      const yGround = b.sy + (b.ty - b.sy) * t;
      const h = Math.sin(t * Math.PI) * 120; // 放物線の高さ
      // 着弾予告：ピンクの点線リングがだんだん広がる
      const rr = b.radius * (0.35 + t * 0.65);
      ctx.save();
      ctx.fillStyle = `rgba(255, 140, 190, ${0.08 + t * 0.12})`;
      ctx.strokeStyle = `rgba(255, 120, 180, ${0.45 + t * 0.4})`;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.ellipse(b.tx, b.ty + 8, rr, rr * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      if (img) {
        const sz = b.big ? 44 : 30;
        ctx.save();
        ctx.translate(x, yGround - h);
        ctx.rotate(t * Math.PI * 3);
        ctx.drawImage(img, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.restore();
      }
    }
  }

  function drawComets() {
    const img = imgReady('fx_comet');
    for (const c of state.comets) {
      if (c.t < 0) continue;
      const t = Math.min(1, c.t / c.dur);
      const sx = c.tx + 170;
      const sy = c.ty - 430;
      const x = sx + (c.tx - sx) * t;
      const y = sy + (c.ty - sy) * t;
      // 光の尾
      const g = ctx.createLinearGradient(x, y, x + 90, y - 230);
      g.addColorStop(0, 'rgba(255, 245, 180, 0.9)');
      g.addColorStop(1, 'rgba(255, 200, 240, 0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 90, y - 230);
      ctx.stroke();
      // 落下地点の予告マーク
      ctx.strokeStyle = `rgba(255, 230, 120, ${0.3 + t * 0.5})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(c.tx, c.ty + 8, c.radius * t, c.radius * 0.72 * t, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (img) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.atan2(c.ty - sy, c.tx - sx) - Math.PI * 0.5 + Math.PI);
        ctx.drawImage(img, -20, -20, 40, 40);
        ctx.restore();
      }
    }
  }

  function drawBlasts() {
    for (const bl of state.blasts) {
      const t = bl.age / bl.life;
      const r = bl.radius * (0.5 + t * 0.6);
      ctx.save();
      ctx.translate(bl.x, bl.y);
      ctx.scale(1, 0.72);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, `rgba(255, 255, 255, ${0.85 * (1 - t)})`);
      g.addColorStop(0.5, hexToRgba(bl.color, 0.55 * (1 - t)));
      g.addColorStop(1, hexToRgba(bl.color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function hexToRgba(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${Math.max(0, a)})`;
  }

  // ===== 第3段階：ボス・弾・予兆・宝箱の描画 =====
  function drawImageMonster(e) {
    const img = imgReady(e.img);
    const isBoss = e.kind === 'yboss';
    const ai = e.ai;
    const t = state.time;
    // ふわふわ浮遊（ボスはゆったり、ハムスターはちょこまか）
    const float = isBoss ? Math.sin(t * 2.2 + e.x * 0.01) * 6 + 8 : Math.abs(Math.sin(e.walkPhase * 1.2)) * 10;
    let sx = 1 + Math.sin(t * (isBoss ? 2.2 : 9)) * 0.03;
    let sy = 1 - Math.sin(t * (isBoss ? 2.2 : 9)) * 0.03;
    let shakeX = 0;
    // 突進の溜め中はぷるぷる震えて、ぐっと縮む
    if (ai && ai.dash && ai.dash.t < ai.dash.wind) {
      shakeX = (Math.random() - 0.5) * 5;
      sx *= 1.08;
      sy *= 0.92;
    }
    // 弾幕を撃つ瞬間にぽよんと伸びる
    if (e.swingTimer > 0) {
      const k = Math.sin((1 - e.swingTimer / 0.34) * Math.PI) * 0.08;
      sx *= 1 - k;
      sy *= 1 + k;
    }

    // 足元の影と魔法陣風オーラ
    ctx.fillStyle = 'rgba(32, 58, 30, 0.32)';
    ctx.beginPath();
    ctx.ellipse(e.x, e.y + 2, e.w * 0.3, e.w * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();
    if (isBoss) {
      const col = ai.enraged ? '#ff5d8a' : e.bossDef.color;
      ctx.save();
      ctx.translate(e.x, e.y + 2);
      ctx.scale(1, 0.36);
      ctx.rotate(t * 0.8);
      ctx.strokeStyle = hexToRgba(col, 0.75);
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, e.w * 0.48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    ctx.save();
    ctx.translate(e.x + shakeX, e.y - float);
    ctx.scale(sx, sy);
    if (isBoss) {
      ctx.shadowColor = ai.enraged ? 'rgba(255, 70, 120, 0.95)' : hexToRgba(e.bossDef.color, 0.9);
      ctx.shadowBlur = ai.enraged ? 18 + Math.sin(t * 10) * 6 : 12;
    } else {
      ctx.shadowColor = 'rgba(255, 230, 100, 0.95)';
      ctx.shadowBlur = 14;
    }
    // ボスは常に攻撃を受け続けるうえパステル絵なので、光らせずに「ぷにっ」と潰れる反応にする
    if (e.hitFlash > 0) {
      if (isBoss) ctx.scale(1 + e.hitFlash * 0.5, 1 - e.hitFlash * 0.5);
      else ctx.filter = 'brightness(1.8) saturate(0.6)';
    }
    if (img) ctx.drawImage(img, -e.w * 0.5, -e.h + 6, e.w, e.h);
    ctx.restore();

    // レアモンスターは残り時間ゲージ
    if (!isBoss && e.life !== undefined) {
      const bw = 40;
      ctx.fillStyle = 'rgba(26, 12, 38, 0.75)';
      ctx.fillRect(e.x - bw * 0.5, e.y - e.h - 12, bw, 5);
      ctx.fillStyle = '#ffe46b';
      ctx.fillRect(e.x - bw * 0.5 + 1, e.y - e.h - 11, (bw - 2) * Math.max(0, e.life / 18), 3);
    }
  }

  function drawHazards() {
    for (const hz of state.hazards) {
      if (hz.t < 0) continue;
      if (hz.kind === 'circle') {
        const p = Math.min(1, hz.t / hz.delay);
        ctx.save();
        ctx.translate(hz.x, hz.y);
        ctx.scale(1, 0.72);
        // 外枠（最初から最終サイズ）＋中身がだんだん満ちていく予兆
        ctx.fillStyle = hexToRgba(hz.color, 0.12);
        ctx.strokeStyle = hexToRgba('#ff4f8b', 0.55 + Math.sin(hz.t * 18) * 0.25);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, hz.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = hexToRgba('#ff6f9f', 0.18 + p * 0.22);
        ctx.beginPath();
        ctx.arc(0, 0, hz.r * p, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (hz.kind === 'line') {
        const p = Math.min(1, hz.t / hz.delay);
        ctx.save();
        ctx.translate(hz.x, hz.y);
        ctx.rotate(hz.ang);
        ctx.fillStyle = `rgba(255, 90, 140, ${0.10 + p * 0.18})`;
        ctx.fillRect(0, -hz.w * 0.5, hz.len, hz.w);
        ctx.fillStyle = `rgba(255, 90, 140, ${0.25 + p * 0.25})`;
        ctx.fillRect(0, -hz.w * 0.5, hz.len * p, hz.w);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 + Math.sin(hz.t * 18) * 0.3})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 8]);
        ctx.strokeRect(0, -hz.w * 0.5, hz.len, hz.w);
        ctx.setLineDash([]);
        // 進行方向の矢印
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        for (let k = 1; k <= 3; k++) {
          const ax = (hz.len * k) / 4;
          ctx.beginPath();
          ctx.moveTo(ax + 12, 0);
          ctx.lineTo(ax - 4, -10);
          ctx.lineTo(ax - 4, 10);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  function drawEnemyBullets() {
    for (const b of state.enemyBullets) {
      const img = imgReady(b.img);
      ctx.save();
      ctx.translate(b.x, b.y);
      if (b.img === 'eb_star') ctx.rotate(b.rot);
      const a = Math.min(1, b.life / 0.3);
      ctx.globalAlpha = a;
      if (img) {
        ctx.drawImage(img, -b.sz * 0.5, -b.sz * 0.5, b.sz, b.sz);
      } else {
        ctx.fillStyle = '#ff6fa8';
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // 宝箱（画像素材が無いので Canvas でパステル宝箱を描く）
  function drawChest(c) {
    const bob = Math.sin(c.age * 3) * 2;
    const x = c.x;
    const y = c.y;
    // 金色の光柱
    const beamH = 120;
    const bg = ctx.createLinearGradient(x, y, x, y - beamH);
    bg.addColorStop(0, 'rgba(255, 228, 110, 0.75)');
    bg.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.save();
    ctx.globalAlpha = 0.65 + Math.sin(c.age * 6) * 0.15;
    ctx.fillStyle = bg;
    ctx.fillRect(x - 10, y - beamH, 20, beamH);
    ctx.restore();

    ctx.fillStyle = 'rgba(32, 58, 30, 0.32)';
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 24, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(x, y - 4 + bob);
    // 箱の本体
    const body = ctx.createLinearGradient(0, -24, 0, 0);
    body.addColorStop(0, '#ffb3dc');
    body.addColorStop(1, '#e2639f');
    ctx.fillStyle = body;
    ctx.strokeStyle = '#7d2f62';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-22, -24, 44, 24, 5);
    ctx.fill();
    ctx.stroke();
    // ふた（かまぼこ型）
    const lid = ctx.createLinearGradient(0, -42, 0, -24);
    lid.addColorStop(0, '#ffd6ee');
    lid.addColorStop(1, '#f07ab6');
    ctx.fillStyle = lid;
    ctx.beginPath();
    ctx.moveTo(-23, -24);
    ctx.lineTo(-23, -32);
    ctx.quadraticCurveTo(0, -48, 23, -32);
    ctx.lineTo(23, -24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // 金の帯
    ctx.fillStyle = '#ffd65c';
    ctx.strokeStyle = '#b8862a';
    ctx.lineWidth = 1.2;
    for (const bx of [-15, 11]) {
      ctx.beginPath();
      ctx.rect(bx, -40 + (bx < 0 ? 3 : 3), 4, 40 - 3);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillRect(-23, -26, 46, 4);
    // 錠前の宝石
    ctx.fillStyle = '#ffe26a';
    ctx.beginPath();
    ctx.roundRect(-6, -30, 12, 13, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6cf6ff';
    drawStarPath(ctx, 0, -23.5, 4, 4.5, 2);
    ctx.fill();
    ctx.restore();

    // キラキラ
    if (!state.paused && Math.random() < 0.08) spawnSparkles(x + (Math.random() - 0.5) * 40, y - 30, '#fff2a8', 1, 30);
  }

  // 色ごとに sparkle.png を着色したキャッシュを作る（毎フレーム着色すると重いため）
  const sparkleCache = new Map();
  function getTintedSparkle(color) {
    const cached = sparkleCache.get(color);
    if (cached) return cached;
    const img = images.fx_sparkle;
    if (!img || !img.complete || img.naturalWidth === 0) return null;
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 48;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0, 48, 48);
    // 白い芯を少し残しつつ、輪郭側をパーティクル色に染める
    g.globalCompositeOperation = 'source-atop';
    g.globalAlpha = 0.62;
    g.fillStyle = color;
    g.fillRect(0, 0, 48, 48);
    sparkleCache.set(color, c);
    return c;
  }

  function drawStarPath(g, cx, cy, spikes, outerR, innerR) {
    let rot = -Math.PI / 2;
    const step = Math.PI / spikes;
    g.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const x = cx + Math.cos(rot) * r;
      const y = cy + Math.sin(rot) * r;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
      rot += step;
    }
    g.closePath();
  }

  function render() {
    if (!state) return;
    ctx.save();
    ctx.scale(dpr * zoom, dpr * zoom);

    const shakeX = state.shake > 0 ? (Math.random() - 0.5) * state.shake * 2 : 0;
    const shakeY = state.shake > 0 ? (Math.random() - 0.5) * state.shake * 2 : 0;
    const camLeft = state.camX - viewW * 0.5 + shakeX;
    const camTop = state.camY - viewH * 0.5 + shakeY;

    // 1. 草原シームレス背景タイル描画
    const startX = Math.floor(camLeft / 512) * 512;
    const startY = Math.floor(camTop / 512) * 512;
    ctx.save();
    ctx.translate(-camLeft, -camTop);

    for (let tx = startX; tx < camLeft + viewW + 512; tx += 512) {
      for (let ty = startY; ty < camTop + viewH + 512; ty += 512) {
        ctx.drawImage(grassTile, tx, ty);
      }
    }

    // 2. 中央の大樹を囲む温かなクリーム色の小道（動画と同じ草原の道！）
    ctx.save();
    ctx.strokeStyle = 'rgba(224, 206, 152, 0.72)';
    ctx.lineWidth = 74;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(CENTER_X - 780, CENTER_Y + 280);
    ctx.quadraticCurveTo(CENTER_X - 240, CENTER_Y + 90, CENTER_X, CENTER_Y + 90);
    ctx.quadraticCurveTo(CENTER_X + 260, CENTER_Y + 90, CENTER_X + 780, CENTER_Y - 120);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(CENTER_X - 80, CENTER_Y - 720);
    ctx.quadraticCurveTo(CENTER_X + 20, CENTER_Y - 220, CENTER_X, CENTER_Y + 90);
    ctx.quadraticCurveTo(CENTER_X - 40, CENTER_Y + 340, CENTER_X + 120, CENTER_Y + 760);
    ctx.stroke();

    // 大樹の足元の丸い広場
    const plazaGrad = ctx.createRadialGradient(CENTER_X, CENTER_Y + 72, 20, CENTER_X, CENTER_Y + 72, 165);
    plazaGrad.addColorStop(0, 'rgba(232, 214, 162, 0.85)');
    plazaGrad.addColorStop(1, 'rgba(232, 214, 162, 0)');
    ctx.fillStyle = plazaGrad;
    ctx.beginPath();
    ctx.arc(CENTER_X, CENTER_Y + 72, 165, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. 青い半透明の範囲魔法リング（地面レイヤー）
    for (const r of state.aoeRings) {
      const alpha = Math.sin(Math.min(1, r.age / r.life) * Math.PI);
      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.scale(1, 0.72); // 見下ろしRPG遠近楕円！
      const g = ctx.createRadialGradient(0, 0, r.radius * 0.15, 0, 0, r.radius);
      g.addColorStop(0, `rgba(110, 224, 255, ${0.12 * alpha})`);
      g.addColorStop(0.75, `rgba(74, 184, 255, ${0.32 * alpha})`);
      g.addColorStop(1, `rgba(185, 245, 255, ${0.72 * alpha})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(r.age * 2.4);
      ctx.strokeStyle = `rgba(210, 248, 255, ${0.85 * alpha})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, r.radius * 0.86, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 3.5 地面レイヤー：肉球ショックウェーブ・爆発の焦げ跡風リング・経験値ジェム
    drawWaves();
    drawHazards();
    drawGems();

    // 4. Yソート描画（木・岩・茂み・4人パーティ・敵・ドロップが奥行き通りに重なる！）
    const drawables = [];
    for (const p of state.props) {
      if (p.x + p.w < camLeft - 80 || p.x - p.w > camLeft + viewW + 80 || p.y + 80 < camTop - 80 || p.y - p.h > camTop + viewH + 80) continue;
      drawables.push({ y: p.y, kind: 'prop', obj: p });
    }
    for (const e of state.enemies) {
      drawables.push({ y: e.y, kind: 'enemy', obj: e });
    }
    for (const h of state.party) {
      drawables.push({ y: h.y, kind: 'hero', obj: h });
    }
    for (const l of state.loots) {
      drawables.push({ y: l.y, kind: 'loot', obj: l });
    }
    for (const c of state.chests) {
      drawables.push({ y: c.y, kind: 'chest', obj: c });
    }
    drawables.sort((a, b) => a.y - b.y);

    const leader = state.party[0];

    for (const d of drawables) {
      if (d.kind === 'prop') {
        const p = d.obj;
        const img = images[p.type];
        // 足元影
        ctx.fillStyle = 'rgba(38, 72, 34, 0.28)';
        ctx.beginPath();
        ctx.ellipse(p.x, p.y - 4, p.w * 0.36, p.w * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();

        if (img && img.complete && img.naturalWidth > 0) {
          // リーダーが木の後ろに隠れたら半透明にして視認性キープ！
          const behind = p.canopy && leader.y < p.y && Math.abs(leader.x - p.x) < p.w * 0.42 && (p.y - leader.y) < p.h * 0.78;
          ctx.save();
          if (behind) ctx.globalAlpha = 0.62;
          ctx.drawImage(img, p.x - p.w * 0.5, p.y - p.h + 18, p.w, p.h);
          ctx.restore();
        }
      } else if (d.kind === 'chest') {
        drawChest(d.obj);
      } else if (d.kind === 'enemy') {
        const e = d.obj;
        if (e.kind === 'yboss' || e.kind === 'rare') {
          // 1枚絵のゆめかわボス・レアモンスター（ふわふわ浮遊＋伸び縮みで動かす）
          drawImageMonster(e);
          continue;
        }
        const hop = Math.abs(Math.sin(e.walkPhase)) * (e.kind === 'slime' ? 9 : (e.kind === 'catimp' ? 7 : 4.5));
        const tilt = Math.sin(e.walkPhase) * 0.07;
        const sqX = e.kind === 'slime' ? 1 + Math.sin(e.walkPhase * 2) * 0.09 : 1;
        const sqY = e.kind === 'slime' ? 1 - Math.sin(e.walkPhase * 2) * 0.09 : 1;
        // ゴブリン・ボスは元画像が左向き（武器腕が画面左）なので進行方向に合わせて反転
        const flipX = (e.kind === 'goblin' || e.isBoss) ? -e.facing : e.facing;

        ctx.fillStyle = 'rgba(32, 58, 30, 0.34)';
        ctx.beginPath();
        ctx.ellipse(e.x, e.y + 2, e.w * 0.34, e.w * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(e.x, e.y - hop);
        ctx.rotate(tilt);
        ctx.scale(flipX * sqX, sqY);
        if (e.hitFlash > 0) {
          ctx.filter = 'brightness(2.2) saturate(0.4)';
        }
        drawEnemyFullRig(e);
        ctx.restore();

        // ダメージを受けた敵の小HPバー
        if (e.hp < e.maxHp && !e.isBoss) {
          const bw = 34;
          ctx.fillStyle = 'rgba(26, 12, 38, 0.75)';
          ctx.fillRect(e.x - bw * 0.5, e.y - e.h - 4, bw, 5);
          ctx.fillStyle = '#ff72a8';
          ctx.fillRect(e.x - bw * 0.5 + 1, e.y - e.h - 3, (bw - 2) * Math.max(0, e.hp / e.maxHp), 3);
        }
      } else if (d.kind === 'hero') {
        const h = d.obj;
        // 歩行バウンス：片足で支えて通過する瞬間(cos=±1)が一番高く、両足を開いて着地する瞬間(sin=±1)が低い自然な上下動！
        const hop = h.isMoving ? Math.abs(Math.cos(h.walkPhase)) * 3.8 : Math.sin(state.time * 3.0) * 1.1;
        const swingLean = h.swingTimer > 0 ? Math.sin((1 - h.swingTimer / h.swingDur) * Math.PI) * 0.14 * h.facing : 0;
        const tilt = (h.isMoving ? Math.sin(h.walkPhase) * 0.032 : 0) + swingLean;
        const w = h.drawW;
        const ht = h.drawH;

        // 足元の影＆もこもこリーダー用のふんわり星オーラリング
        if (h.id === 'moko') {
          ctx.strokeStyle = 'rgba(255, 240, 140, 0.72)';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(h.x, h.y + 3, 25, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(32, 58, 30, 0.34)';
        ctx.beginPath();
        ctx.ellipse(h.x, h.y + 2, 20, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(h.x + h.lungeX, h.y + h.lungeY - hop);
        ctx.rotate(tilt);
        // 元イラスト4人は左向き3/4視点なので、右向き(facing=+1)のとき左右反転(-1)して正しく進行・攻撃方向を向かせる！
        ctx.scale(-h.facing, 1);
        drawHeroFullRig(h, w, ht);
        ctx.restore();
      } else if (d.kind === 'loot') {
        const l = d.obj;
        const it = l.item;
        const bob = Math.sin(l.age * 4.5) * 3.5;

        // 動画そのままの縦に伸びるドロップ光柱！
        const beamH = it.rarity === 'legend' ? 135 : (it.rarity === 'epic' ? 105 : 78);
        const bg = ctx.createLinearGradient(l.x, l.y, l.x, l.y - beamH);
        bg.addColorStop(0, it.beam);
        bg.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.save();
        ctx.globalAlpha = 0.62 + Math.sin(l.age * 6) * 0.14;
        ctx.fillStyle = bg;
        ctx.fillRect(l.x - 6, l.y - beamH, 12, beamH);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(l.x - 1.5, l.y - beamH * 0.9, 3, beamH * 0.9);
        ctx.restore();

        // 光る宝石アイコン
        ctx.fillStyle = it.beam;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        drawStarPath(ctx, l.x, l.y - 10 + bob, 4, 10, 4.5);
        ctx.fill();
        ctx.stroke();

        // ハクスラ風アイテム名プレート（動画と同じ黒枠＋レア色文字！）
        ctx.save();
        ctx.font = `bold 11px ${FONT_FAMILY}`;
        const tw = ctx.measureText(it.name).width;
        const px = l.x - tw * 0.5 - 7;
        const py = l.y - 36 + bob;
        ctx.fillStyle = 'rgba(20, 14, 34, 0.84)';
        ctx.strokeStyle = it.beam;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(px, py, tw + 14, 20, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = it.plate;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.name, l.x, py + 10);
        ctx.restore();
      }
    }

    // 4.5 追加スキルの空中エフェクト（オーブ・いちごボム・流れ星・爆発）
    drawOrbs(leader);
    drawBombs();
    drawComets();
    drawBlasts();

    // 5. もこもこちゃんの剣スラッシュ光の弧（多重グロー軌跡！）
    for (const s of state.slashes) {
      const t = s.age / s.life;
      const alpha = 1 - t;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      const span = 1.25;
      const startA = -span * s.side;
      const endA = (-span + span * 2.1 * Math.min(1, t * 2.2)) * s.side;
      const a0 = Math.min(startA, endA);
      const a1 = Math.max(startA, endA);

      ctx.strokeStyle = s.color;
      ctx.globalAlpha = alpha * 0.9;
      ctx.lineWidth = 20 * (1 - t * 0.5);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, s.radius, a0, a1);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 7 * (1 - t * 0.4);
      ctx.beginPath();
      ctx.arc(0, 0, s.radius + 3, a0, a1);
      ctx.stroke();
      ctx.restore();
    }

    // 6. 飛び道具描画（魔法星弾・槍衝撃波・月光アロー）
    for (const p of state.projectiles) {
      if (p.kind === 'img') {
        // シューティング素材の弾画像（桜の花びら・蝶々）
        const img = images[p.img];
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.save();
          ctx.translate(p.x, p.y);
          if (p.spin) ctx.rotate(p.rot);
          else ctx.rotate(Math.sin((p.flutter || 0) * 0.5) * 0.25);
          const fade = Math.min(1, p.life / 0.2);
          ctx.globalAlpha = fade;
          const sz = p.size * (p.flutter !== undefined ? 1 + Math.sin(p.flutter * 2) * 0.08 : 1);
          ctx.drawImage(img, -sz * 0.5, -sz * 0.5, sz, sz);
          ctx.restore();
        }
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.atan2(p.vy, p.vx));
      if (p.kind === 'arrow') {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(10, 0);
        ctx.stroke();
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.lineTo(4, -5);
        ctx.lineTo(4, 5);
        ctx.closePath();
        ctx.fill();
      } else if (p.kind === 'lance_wave') {
        ctx.strokeStyle = p.col;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, 16, -0.9, 0.9);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(2, 0, 16, -0.7, 0.7);
        ctx.stroke();
      } else {
        ctx.fillStyle = p.col;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        drawStarPath(ctx, 0, 0, 5, 11, 5);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6.5 ボスの弾（いちばん見やすいよう味方エフェクトより手前に描く）
    drawEnemyBullets();

    // 7. LEVEL UP! の黄金光柱（動画0:01の豪華演出！）
    for (const pil of state.pillars) {
      const t = pil.age / pil.life;
      const alpha = t < 0.2 ? t / 0.2 : (1 - (t - 0.2) / 0.8);
      const w = pil.width * (1 + t * 0.45);
      const g = ctx.createLinearGradient(pil.x, pil.y, pil.x, pil.y - 360);
      g.addColorStop(0, `rgba(255, 245, 150, ${0.88 * alpha})`);
      g.addColorStop(0.6, `rgba(255, 250, 200, ${0.55 * alpha})`);
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(pil.x - w * 0.5, pil.y - 360, w, 370);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.85 * alpha})`;
      ctx.fillRect(pil.x - w * 0.16, pil.y - 340, w * 0.32, 350);
    }

    // 8. キラキラパーティクル（シューティングの sparkle.png を色付けして回転・縮小させながら描画）
    for (const pt of state.particles) {
      const a = 1 - pt.age / pt.life;
      const spr = getTintedSparkle(pt.color);
      ctx.save();
      ctx.globalAlpha = a;
      if (spr) {
        const s = pt.sz * 3.4 * (0.55 + 0.45 * a);
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.drawImage(spr, -s * 0.5, -s * 0.5, s, s);
      } else {
        ctx.fillStyle = pt.color;
        drawStarPath(ctx, pt.x, pt.y, 4, pt.sz, pt.sz * 0.4);
        ctx.fill();
      }
      ctx.restore();
    }

    // 9. ポップアップ数値（ダメージ数字＆LEVEL UP文字）
    for (const pop of state.popups) {
      const a = 1 - Math.pow(pop.age / pop.life, 2);
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.font = `bold ${pop.size}px ${FONT_FAMILY}`;
      ctx.lineJoin = 'round'; // 丸フォントに合わせて縁取りの角も丸く
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = pop.isLevel ? 5 : 4;
      ctx.strokeStyle = 'rgba(34, 14, 46, 0.92)';
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }

    ctx.restore(); // ワールド座標終了

    // 10. 画面全体へふんわり舞う桜の花びら＆光の粒
    for (const pe of state.petals) {
      ctx.save();
      ctx.translate(pe.x, pe.y);
      ctx.rotate(pe.rot);
      ctx.fillStyle = pe.col;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.ellipse(0, 0, pe.sz, pe.sz * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();

    // 11. 画面フラッシュ（ボス撃破・フィーバー開始など）と仮想スティック（画面座標で描く）
    ctx.save();
    ctx.scale(dpr, dpr);
    if (screenFlash > 0) {
      ctx.fillStyle = `rgba(255, 250, 240, ${Math.min(0.85, screenFlash)})`;
      ctx.fillRect(0, 0, screenW, screenH);
    }
    if (joy.active && scene === 'play') drawJoystick();
    ctx.restore();
  }

  function drawJoystick() {
    const dx = joy.x - joy.ox;
    const dy = joy.y - joy.oy;
    const d = Math.hypot(dx, dy);
    const k = d > JOY_R ? JOY_R / d : 1;
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = 'rgba(60, 30, 90, 0.28)';
    ctx.strokeStyle = 'rgba(255, 220, 245, 0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(joy.ox, joy.oy, JOY_R, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const g = ctx.createRadialGradient(joy.ox + dx * k - 6, joy.oy + dy * k - 6, 2, joy.ox + dx * k, joy.oy + dy * k, 26);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(1, '#ff9fd0');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(joy.ox + dx * k, joy.oy + dy * k, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // メインループ
  let lastTs = performance.now();
  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    // ヒットストップ中は時間をほぼ止め、スロー中はゆっくり進める（演出用・実時間で減る）
    let simDt = dt;
    if (hitstop > 0) {
      hitstop = Math.max(0, hitstop - dt);
      simDt = dt * 0.04;
    } else if (slowmo > 0) {
      slowmo = Math.max(0, slowmo - dt);
      simDt = dt * slowScale;
    }
    if (screenFlash > 0) screenFlash = Math.max(0, screenFlash - dt * 2.4);
    update(simDt);
    updateComboHud();
    render();
    requestAnimationFrame(loop);
  }

  // 開発用：URL に ?debug=1 を付けたときだけコンソールから状態を触れるようにする
  if (new URLSearchParams(location.search).has('debug')) {
    window.mokoDebug = {
      get state() { return state; },
      get scene() { return scene; },
      audio,
      gameOver: () => { if (state && !state.over && scene === 'play') { state.hp = 0; onGameOver(); } },
      // バランス確認用：オート操作＋カード自動選択で指定秒数を早送りし、結果を返す
      simulate: (seconds = 180, step = 1 / 30) => {
        const prevSfx = audio.sfxMuted;
        audio.sfxMuted = true;
        autoPickCards = true;
        const log = [];
        let t = 0;
        while (t < seconds && !state.over) {
          update(step);
          t += step;
          if (Math.floor(t) % 30 === 0 && Math.floor(t - step) % 30 !== 0) {
            log.push(`${Math.floor(state.time)}秒: Lv${state.level} HP${Math.round(state.hp)}/${state.maxHp} 討伐${state.kills} 敵${state.enemies.length}`);
          }
        }
        autoPickCards = false;
        audio.sfxMuted = prevSfx;
        return {
          time: Math.round(state.time), over: state.over, level: state.level, kills: state.kills,
          skills: JSON.stringify(state.skills), passives: JSON.stringify(state.passives), log,
          bosses: (state.bossLog || []).map((b) => `${b.name}:${b.at}→${b.killed !== undefined ? b.killed + '(' + (b.killed - b.at) + '秒)' : '未撃破'}`).join(' / '),
        };
      },
      boss: () => spawnBoss(),
      get save() { return save; },
      // 永続強化を一時的に全部 lv にする（メモリ上だけ・セーブには書かない）
      upgrades: (lv = 99) => { for (const u of UPGRADE_DEFS) save.up[u.id] = Math.min(u.max, lv); return save.up; },
      reloadSave: () => { save = loadSave(); updateShopBadges(); return save; },
      addStars: (n = 500) => { save.stars += n; writeSave(); updateShopBadges(); return save.stars; },
      lastStardust: () => calcStardust(),
      hurt: (d = 9999) => { state.invuln = 0; return hurtParty(d); },
      rare: () => spawnRare(),
      chest: (n = 3) => { const L = state.party[0]; spawnChest(L.x + 60, L.y + 10, n); },
      start: () => startGame(),
      openCards: () => { state.pendingLevelUps++; state.levelUpDelay = 0.01; },
      give: (id, lv = 1) => { for (let i = 0; i < lv; i++) applyCard({ kind: 'skill', id }); },
      evolve: (id) => applyCard({ kind: 'evo', id }),
    };
  }

  // 起動：タイトル画面（裏でデモプレイ）から始める
  goTitle();
  requestAnimationFrame(loop);

  // 丸フォントと画像の読み込みを待ってからスタートボタンを押せるようにする（最長5秒で諦めて開始可能に）
  const fontReady = (document.fonts && document.fonts.load)
    ? document.fonts.load(`bold 16px ${FONT_FAMILY}`).catch(() => {})
    : Promise.resolve();
  const imagesReady = new Promise((resolve) => {
    const check = () => (loadedCount >= totalAssets ? resolve() : setTimeout(check, 100));
    check();
  });
  const timeout = new Promise((resolve) => setTimeout(resolve, 5000));
  Promise.race([Promise.all([fontReady, imagesReady]), timeout]).then(() => {
    startBtn.disabled = false;
    startBtn.textContent = '♥ ぼうけんにでかける';
  });
})();
