/* =========================================================================
   NOOB LIFE — Complete 2D Comedy Endless Runner Engine (Vanilla JS + Canvas)
   Zero external engines • 100% original procedural cartoon art & Web Audio
   ========================================================================= */
(() => {
  'use strict';

  /* -----------------------------------------------------------------------
     1. CONSTANTS & COMEDY DATA
     ----------------------------------------------------------------------- */
  const SAVE_KEY = 'noob_life_save_v1';
  const INK = '#1d2330';
  const MAX_DPR = 2;
  const BASE_SPEED = 295;        // logical px/s
  const MAX_SPEED = 665;
  const GRAVITY = 2150;
  const JUMP_VEL = -715;
  const DOUBLE_JUMP_VEL = -635;
  const SPRING_JUMP_VEL = -880;
  const FAST_DROP_VEL = 1080;
  const SLIDE_DURATION = 0.56;
  const COYOTE_TIME = 0.115;
  const JUMP_BUFFER = 0.13;
  const PLAYER_BASE_W = 42;
  const PLAYER_STAND_H = 74;
  const PLAYER_SLIDE_H = 38;
  const PIXELS_PER_METER = 38;

  const MENU_QUIPS = [
    'Run. Slip. Panic. Repeat!',
    'Warning: Contains angry cows.',
    'Zero skill required (clearly).',
    'Sponsored by Wet Concrete.',
    'Mom is charging the slipper...',
    'Touch grass? I ate it.',
    'Certified Banana Enthusiast.',
    'Physics called. It quit.',
    '100% organic ragdoll fails.',
    'Press Play to ruin your dignity!'
  ];

  const PAUSE_QUIPS = [
    'Catch your breath, legend.',
    'The cow is patiently waiting.',
    'Hydrate before you faceplant!',
    'No shame in tactical blinking.',
    'Your ankles thank you.'
  ];

  const CLOSE_CALL_WORDS = [
    'SHEESH!', 'WHOA!', 'LUCKY!', 'NOPE!', 'AYO!', 'TOO CLOSE!', 'NINJA?!', 'MY HEART!'
  ];

  const RANDOM_THOUGHTS = [
    'Did I lock the fridge?',
    'Who left a cow here?!',
    'I forgot leg day...',
    'Why is everything flying?',
    'My shoe feels weird.',
    'Lag! Definitely lag!',
    'Free cardio tho!',
    'Is that a pizza?',
    '10/10 posture.',
    'Pro gamer move incoming!'
  ];

  const HAZARD_FAILS = {
    banana: {
      badge: '🍌 SLIPPED!',
      titles: [
        'POTASSIUM: 1, YOU: 0',
        'HELICOPTER MODE ACTIVATED',
        'SMOOTH CRIMINAL (NOT)',
        'CARTOON PHYSICS STRIKE AGAIN'
      ],
      subs: [
        'You stepped on the single yellow pixel on the entire road.',
        'Your feet tried to enter orbit without the rest of you.',
        'Doctor said eat bananas, not wrestle them.'
      ],
      bubbles: ['WHOAAA!', 'My spine!', 'Not again!!', 'Curse you fruit!'],
      word: 'WHOOPS!',
      short: 'a shiny banana peel'
    },
    dog: {
      badge: '🐕 CHOMPED!',
      titles: [
        'NOT A GOOD BOY',
        'BARKED OUT OF EXISTENCE',
        'CHONK SENDS HIS REGARDS',
        'OUTRAN BY A SAUSAGE'
      ],
      subs: [
        'He just wanted your lunch... and your dignity.',
        'Should have brought treats instead of vibes.',
        'Aggressive tail wagging detected.'
      ],
      bubbles: ['BAD DOG!', 'MY SHORTS!', 'He’s fast!!', 'Send backup!'],
      word: 'CHOMP!',
      short: 'an angry dog'
    },
    cow: {
      badge: '🐄 MOO-VED!',
      titles: [
        'UTTERLY DESTROYED',
        'YOU GOT BEEF WITH DAIRY',
        'MOO-VE, GET OUT THE WAY',
        'MILKED FOR COMEDY'
      ],
      subs: [
        'The cow didn’t even blink. Absolute unit.',
        'You ran straight into a furry refrigerator.',
        'She was literally just vibing.'
      ],
      bubbles: ['MOO?!', 'So fluffy...', 'A literal wall!', 'Calcium overload!'],
      word: 'BOING!',
      short: 'a confused cow'
    },
    car: {
      badge: '🚗 HONKED!',
      titles: [
        'FREE FAST TRAVEL',
        'LOOK BOTH WAYS, NOOB',
        'UNSCHEDULED CAR WASH',
        'BEEP BEEP, SEAT’S TAKEN'
      ],
      subs: [
        'Your pedestrian license has been permanently revoked.',
        'Traffic wins. Traffic always wins.',
        'Good news: you flew really far!'
      ],
      bubbles: ['I’m okay!', 'Use the brake!', 'My shoes!!', 'Insurance pls!'],
      word: 'HONK!',
      short: 'speeding traffic'
    },
    scooter: {
      badge: '🛵 DELIVERED!',
      titles: [
        'SAME-DAY FACEPLANT',
        'ORDER #404: YOUR ANKLES',
        'PIZZA SURVIVED. YOU DIDN’T.',
        'EXPRESS YEET DELIVERY'
      ],
      subs: [
        'Tip your driver? He just tipped you.',
        'Cold pizza, hot asphalt.'
      ],
      bubbles: ['My order!!', 'Watch out!', '5 stars btw'],
      word: 'BUMP!',
      short: 'a delivery scooter'
    },
    cones: {
      badge: '🚧 CONED!',
      titles: [
        'UNDER CONSTRUCTION',
        'DEFEATED BY PLASTIC',
        'TRIANGLE OF SHAME',
        'SAFETY FIRST (NOT)'
      ],
      subs: [
        'They literally glow bright orange and you still hugged them.',
        'Even the construction crew is confused.'
      ],
      bubbles: ['So orange!', 'Who put this?', 'Stubbed toe!'],
      word: 'BONK!',
      short: 'a pile of traffic cones'
    },
    pigeon: {
      badge: '🐦 PECKED!',
      titles: [
        'AIRSPACE VIOLATION',
        'OUTSMARTED BY A BIRD',
        'PIGEON MAFIA SAYS HI',
        'SWIPE DOWN NEXT TIME'
      ],
      subs: [
        'Duck! Wait no, the OTHER duck!',
        'That pigeon definitely bragged to its friends.'
      ],
      bubbles: ['COO?!', 'Shoo! Shoo!', 'My hair!!'],
      word: 'FLAP!',
      short: 'an angry pigeon'
    },
    slipper: {
      badge: '🩴 CHANCLA!',
      titles: [
        'EMOTIONAL DAMAGE: MAX',
        'HEAT-SEEKING SLIPPER',
        'MOM’S AIM IS UNDEFEATED',
        '100% ACCURACY, 0% MERCY'
      ],
      subs: [
        'Even superheroes fear the flying slipper.',
        'Scientists confirm it curves around corners.'
      ],
      bubbles: ['NOT THE SHOE!', 'I’ll behave!!', 'It curved!!'],
      word: 'SMACK!',
      short: 'a flying slipper'
    },
    pan: {
      badge: '🍳 FRIED!',
      titles: [
        'SCRAMBLED BRAIN CELL',
        'CAST-IRON VIBES',
        'YOU GOT PANCAKED',
        'DINNER IS RUINED'
      ],
      subs: [
        'That sound will echo in your dreams.',
        'Golden brown and extra crispy.'
      ],
      bubbles: ['TANG!!', 'I see eggs...', 'So loud!'],
      word: 'CLANG!',
      short: 'a rogue frying pan'
    },
    laundry: {
      badge: '🩲 TANGLED!',
      titles: [
        'CLOTHESLINED BY UNDIES',
        'POLKA-DOT DEFEAT',
        'FRESHLY HUMILIATED',
        'TRY SLIDING, CHAMPION'
      ],
      subs: [
        'At least they smell like lavender.',
        'Caught red-handed in grandma’s backyard.'
      ],
      bubbles: ['Fresh scent!', 'Not the line!', 'Ew polka dots!'],
      word: 'SWOOSH!',
      short: 'a low laundry line'
    },
    rake: {
      badge: '🧹 WHACKED!',
      titles: [
        'CLASSIC IQ TEST: FAILED',
        'FOREHEAD MAGNET',
        'CARTOON HALL OF FAME',
        'FREE NOSE ADJUSTMENT'
      ],
      subs: [
        'Nobody saw it coming. Except literally everybody.',
        'Legend says your forehead still echoes.'
      ],
      bubbles: ['*WHACK!*', 'Why wood?!', 'Stars... pretty...'],
      word: 'WHACK!',
      short: 'a sneaky garden rake'
    },
    glue: {
      badge: '🫠 STUCK!',
      titles: [
        'PERMANENTLY PARKED',
        'ONE WITH THE SIDEWALK',
        'WET CONCRETE LEGEND',
        'BECAME A STATUE'
      ],
      subs: [
        'You will be remembered as modern street art.',
        'Jump! Just literally push the button!'
      ],
      bubbles: ['My feet!!', 'Send chisel!', 'Welp.'],
      word: 'SPLAT!',
      short: 'wet concrete'
    },
    speedrun: {
      badge: '⏱ WORLD RECORD!',
      titles: [
        'SPEEDRUN TO THE FLOOR',
        'DID YOU EVEN BLINK?',
        'FASTEST OOF ALIVE',
        'ZERO SECONDS OF SKILL'
      ],
      subs: [
        'Bro tripped on the loading screen practically.',
        'New world record for eating dirt!'
      ],
      bubbles: ['I slipped!', 'Warmup run!', 'Doesn’t count!'],
      word: 'OOF!',
      short: 'literally the first obstacle'
    }
  };

  const VERDICTS = [
    { min: 0, label: 'Professional Faceplanter' },
    { min: 150, label: 'Banana Peel Collector' },
    { min: 400, label: 'Sidewalk Survivor' },
    { min: 800, label: 'Chaos Enthusiast' },
    { min: 1400, label: 'Dodge Apprentice' },
    { min: 2200, label: 'Certified Comedy Hero' },
    { min: 3500, label: 'Unstoppable Goober' },
    { min: 5500, label: 'GIGA NOOB LEGEND' }
  ];

  const CHARACTERS = [
    {
      id: 'noob', name: 'Noob Kid', emoji: '😄', cost: 0,
      desc: 'Yellow tee, zero strategy, pure chaos.',
      skin: '#ffe0bd', shirt: '#ffd23f', shorts: '#2e86de', hair: '#5c3a21', shoe: '#ff5a5f',
      swatch: '#ffd23f', pitch: 1.0
    },
    {
      id: 'gamer', name: 'Sleepy Gamer', emoji: '🎧', cost: 150,
      desc: 'Powered by 2% battery and instant noodles.',
      skin: '#f6d5b8', shirt: '#49d6a0', shorts: '#333c4d', hair: '#252b38', shoe: '#39b8ff',
      swatch: '#49d6a0', pitch: 0.92
    },
    {
      id: 'chef', name: 'Chef Disaster', emoji: '👨‍🍳', cost: 300,
      desc: 'Burned cereal. Somehow still promoted.',
      skin: '#e0ab82', shirt: '#ffffff', shorts: '#2e3440', hair: '#4a2b14', shoe: '#1d2330',
      swatch: '#ffffff', pitch: 1.06
    },
    {
      id: 'knight', name: 'Box Knight', emoji: '📦', cost: 500,
      desc: 'Armor taped together with pure optimism.',
      skin: '#ffe0bd', shirt: '#c9935a', shorts: '#7d8a9c', hair: '#5c3a21', shoe: '#a86f3c',
      swatch: '#c9935a', pitch: 0.85
    },
    {
      id: 'disco', name: 'Disco Potato', emoji: '🕺', cost: 800,
      desc: 'Funky hair, louder pants, big energy.',
      skin: '#d99b66', shirt: '#ff6f61', shorts: '#ffd23f', hair: '#3b2416', shoe: '#ffffff',
      swatch: '#ff6f61', pitch: 1.12
    },
    {
      id: 'alien', name: 'Alien Intern', emoji: '👽', cost: 1200,
      desc: 'Here to study cows. Got distracted.',
      skin: '#7be866', shirt: '#39b8ff', shorts: '#1f3654', hair: '#2bb84d', shoe: '#ff5a5f',
      swatch: '#7be866', pitch: 1.24
    },
    {
      id: 'gold', name: 'Golden Noob', emoji: '👑', cost: 2500,
      desc: 'Solid gold ego. Squeaks when running.',
      skin: '#ffe169', shirt: '#ffb703', shorts: '#fb8500', hair: '#fff3b0', shoe: '#ffffff',
      swatch: '#ffb703', pitch: 1.18
    }
  ];

  const HATS = [
    { id: 'none', name: 'No Hat', emoji: '🚫', cost: 0, desc: 'Let that hair breathe.', swatch: '#f3eedd' },
    { id: 'propeller', name: 'Propeller Cap', emoji: '🧢', cost: 120, desc: 'Spins faster when you panic!', swatch: '#39b8ff' },
    { id: 'party', name: 'Party Cone', emoji: '🎉', cost: 200, desc: 'Always your birthday somewhere.', swatch: '#ff5a5f' },
    { id: 'duck', name: 'Duck Hat', emoji: '🦆', cost: 350, desc: 'Quack aerodynamics (free on Day 7).', swatch: '#ffd23f' },
    { id: 'viking', name: 'Viking Horns', emoji: '⚔️', cost: 480, desc: 'Charge bravely into cows.', swatch: '#b9c4d1' },
    { id: 'crown', name: 'Crooked Crown', emoji: '👑', cost: 900, desc: 'Heavy lies the goofy head.', swatch: '#ffbe0b' }
  ];

  const TRAILS = [
    { id: 'none', name: 'Clean Air', emoji: '💨', cost: 0, desc: 'Eco-friendly running.', swatch: '#f3eedd' },
    { id: 'dust', name: 'Cartoon Dust', emoji: '☁️', cost: 100, desc: 'Extra dramatic takeoff puffs.', swatch: '#dfe6ee' },
    { id: 'stars', name: 'Gold Stars', emoji: '⭐', cost: 260, desc: 'Sparkle while dodging traffic.', swatch: '#ffd23f' },
    { id: 'confetti', name: 'Confetti Blast', emoji: '🎊', cost: 420, desc: 'Every step is a mini fiesta.', swatch: '#ff5a5f' },
    { id: 'rainbow', name: 'Rainbow Boost', emoji: '🌈', cost: 750, desc: 'Pure fabulous zoom energy.', swatch: '#38d989' }
  ];

  const ACHIEVEMENTS = [
    { id: 'first_oof', name: 'First Oof', emoji: '🤕', reward: 25, desc: 'Fail for the first time. Iconic.' },
    { id: 'speed_fail', name: 'Speedrun Failure', emoji: '⏱️', reward: 50, desc: 'Eat dirt in under 3 seconds.' },
    { id: 'banana_fan', name: 'Banana Magnet', emoji: '🍌', reward: 60, desc: 'Slip on 3 banana peels total.' },
    { id: 'dodge_lord', name: 'Close Call Hero', emoji: '😎', reward: 75, desc: 'Pull off 5 close calls in one run.' },
    { id: 'dist_250', name: 'Cardio Beginner', emoji: '🏃', reward: 60, desc: 'Reach 250m in one run.' },
    { id: 'dist_600', name: 'Sweaty Legend', emoji: '🔥', reward: 120, desc: 'Reach 600m in one run.' },
    { id: 'dist_1000', name: '1000m Club', emoji: '🏆', reward: 250, desc: 'Survive 1,000 meters of chaos!' },
    { id: 'rich_noob', name: 'Rich Noob', emoji: '💰', reward: 100, desc: 'Hoard 500 coins at once.' },
    { id: 'fashion', name: 'Fashion Disaster', emoji: '🧢', reward: 80, desc: 'Own 2+ characters or hats.' },
    { id: 'duck_lover', name: 'Duck Whisperer', emoji: '🦆', reward: 90, desc: 'Catch a rubber duck during Duck Rain.' },
    { id: 'ufo_witness', name: 'UFO Witness', emoji: '🛸', reward: 150, desc: 'Spot a rare secret event!' },
    { id: 'replay_fan', name: 'Cinema Critic', emoji: '🎬', reward: 40, desc: 'Watch your own fail in Replay.' },
    { id: 'logo_egg', name: 'Curious Clicker', emoji: '🐣', reward: 100, desc: 'Secret: Tap the logo 7 times!' },
    { id: 'konami_egg', name: 'Hackerman', emoji: '🕶️', reward: 100, desc: 'Secret: Code or 5x coin tap!' },
    { id: 'button_egg', name: 'Rebellious Soul', emoji: '🚨', reward: 60, desc: 'Secret: Press DO NOT PRESS.' }
  ];

  const DAILY_REWARD_TABLE = [
    { day: 1, coins: 40, label: '40 Coins', emoji: '🪙' },
    { day: 2, coins: 65, label: '65 Coins', emoji: '🪙' },
    { day: 3, coins: 90, label: '90 Coins', emoji: '💰' },
    { day: 4, coins: 120, label: '120 Coins', emoji: '💰' },
    { day: 5, coins: 160, label: '160 Coins', emoji: '🎉' },
    { day: 6, coins: 220, label: '220 Coins', emoji: '🔥' },
    { day: 7, coins: 300, label: 'Duck Hat + 300', emoji: '🦆', hat: 'duck' }
  ];

  const QUEST_POOL = [
    { id: 'coins', type: 'coinsRun', target: 40, reward: 65, emoji: '🪙', label: 'Collect 40 coins in runs' },
    { id: 'dist', type: 'distTotal', target: 600, reward: 80, emoji: '📏', label: 'Run 600m total today' },
    { id: 'dodges', type: 'closeCalls', target: 6, reward: 85, emoji: '😮', label: 'Hit 6 close calls today' },
    { id: 'jumps', type: 'jumps', target: 25, reward: 60, emoji: '🦘', label: 'Jump 25 times today' },
    { id: 'slides', type: 'slides', target: 12, reward: 70, emoji: '🛝', label: 'Slide 12 times today' },
    { id: 'powerups', type: 'powerups', target: 3, reward: 90, emoji: '⚡', label: 'Grab 3 power-ups today' },
    { id: 'runs', type: 'runs', target: 4, reward: 60, emoji: '🔁', label: 'Play 4 hilarious runs today' }
  ];

  const BIOMES = [
    {
      name: 'SUNNY SUBURBS',
      skyTop: '#31b3ff', skyBot: '#c7f1ff', sun: '#ffe36e', sunGlow: '#fff4ad',
      hillFar: '#7dd87d', hillNear: '#4fc966', grass: '#3cb953', road: '#4d5669',
      curb: '#ece6d6', stripe: '#ffd23f', starAlpha: 0
    },
    {
      name: 'SUNSET BLVD',
      skyTop: '#ff7b54', skyBot: '#ffd580', sun: '#fff1a8', sunGlow: '#ffb74d',
      hillFar: '#d97a66', hillNear: '#a85a5e', grass: '#6d9b4f', road: '#434152',
      curb: '#f4dcc3', stripe: '#ffbe0b', starAlpha: 0.15
    },
    {
      name: 'TROPICAL BREEZE',
      skyTop: '#16c7b7', skyBot: '#d3fff6', sun: '#fff08a', sunGlow: '#ffffff',
      hillFar: '#3db3a4', hillNear: '#329674', grass: '#52cf68', road: '#475569',
      curb: '#f6f2df', stripe: '#ffffff', starAlpha: 0
    },
    {
      name: 'MIDNIGHT CHAOS',
      skyTop: '#12263f', skyBot: '#244e6b', sun: '#fff6cc', sunGlow: '#9ee4ff',
      hillFar: '#1f445c', hillNear: '#1c5a4f', grass: '#277252', road: '#2d3748',
      curb: '#cbd5e1', stripe: '#ffd23f', starAlpha: 0.95
    }
  ];

  const BILLBOARD_TEXTS = [
    'FREE WI-FI (NO)', 'TOUCH GRASS', 'PIZZA 99% AIR', 'DUCK ZONE',
    'NO RUNNING (LOL)', 'MOO MOTORS', 'BANANA CORP', 'LAG: 999ms',
    'BUY SOCKS', 'BIG YIKES'
  ];

  const DEFAULT_BOTS = [
    { name: 'Grandma_99 (BOT)', score: 3420, dist: 810, char: 'chef', cause: 'a flying slipper', date: 'NPC', bot: true },
    { name: 'CowWhisperer (BOT)', score: 2150, dist: 520, char: 'alien', cause: 'a confused cow', date: 'NPC', bot: true },
    { name: 'ToastMaster (BOT)', score: 1480, dist: 365, char: 'disco', cause: 'a shiny banana peel', date: 'NPC', bot: true },
    { name: 'LagSurvivor (BOT)', score: 890, dist: 225, char: 'gamer', cause: 'speeding traffic', date: 'NPC', bot: true },
    { name: 'BonkJunior (BOT)', score: 410, dist: 105, char: 'noob', cause: 'a sneaky garden rake', date: 'NPC', bot: true }
  ];

  /* -----------------------------------------------------------------------
     2. SAVE MANAGER
     ----------------------------------------------------------------------- */
  function todayKey() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function generateDailyQuests(dateStr) {
    const seed = hashString('noob-quests-' + dateStr);
    const pool = QUEST_POOL.slice();
    const chosen = [];
    for (let i = 0; i < 3; i++) {
      const idx = (seed + i * 7) % pool.length;
      const base = pool.splice(idx, 1)[0];
      chosen.push({ ...base, progress: 0, claimed: false });
    }
    return chosen;
  }

  function defaultSave() {
    const today = todayKey();
    return {
      coins: 50,
      bestScore: 0,
      bestDist: 0,
      totalDist: 0,
      totalRuns: 0,
      totalFails: 0,
      bananaSlips: 0,
      selectedChar: 'noob',
      ownedChars: ['noob'],
      selectedHat: 'none',
      ownedHats: ['none'],
      selectedTrail: 'dust',
      ownedTrails: ['none', 'dust'],
      playerName: 'NoobHero',
      settings: {
        sfx: true,
        music: true,
        volume: 0.8,
        touchBtns: 'auto', // 'auto' | 'on' | 'off'
        haptics: true,
        lowFx: false,
        bigHead: false
      },
      daily: {
        lastClaimDate: '',
        streakDay: 0
      },
      quests: {
        date: today,
        items: generateDailyQuests(today)
      },
      achievements: [],
      secrets: {
        logoEgg: false,
        konami: false,
        buttonEgg: false,
        ufoSeen: false
      },
      leaderboard: DEFAULT_BOTS.slice(),
      onlineApi: ''
    };
  }

  function loadSave() {
    const def = defaultSave();
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      const merged = {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        daily: { ...def.daily, ...(parsed.daily || {}) },
        secrets: { ...def.secrets, ...(parsed.secrets || {}) }
      };
      if (!Array.isArray(merged.ownedChars) || !merged.ownedChars.includes('noob')) merged.ownedChars = ['noob'];
      if (!Array.isArray(merged.ownedHats) || !merged.ownedHats.includes('none')) merged.ownedHats = ['none'];
      if (!Array.isArray(merged.ownedTrails) || !merged.ownedTrails.includes('none')) merged.ownedTrails = ['none'];
      if (!Array.isArray(merged.achievements)) merged.achievements = [];
      if (!Array.isArray(merged.leaderboard) || merged.leaderboard.length === 0) merged.leaderboard = DEFAULT_BOTS.slice();
      const today = todayKey();
      if (!merged.quests || merged.quests.date !== today || !Array.isArray(merged.quests.items)) {
        merged.quests = { date: today, items: generateDailyQuests(today) };
      }
      return merged;
    } catch (_) {
      return def;
    }
  }

  let save = loadSave();

  function persistSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch (_) { /* ignore storage quota */ }
  }

  /* -----------------------------------------------------------------------
     3. WEB AUDIO PROCEDURAL COMEDY SOUND ENGINE
     ----------------------------------------------------------------------- */
  const AudioEngine = (() => {
    let ctx = null;
    let masterGain = null;
    let musicGain = null;
    let sfxGain = null;
    let musicTimer = null;
    let beat = 0;
    let unlocked = false;
    let isMusicPlaying = false;
    let tempoMode = 'normal'; // 'normal' | 'disco' | 'turbo'

    const MELODY_NORMAL = [523, 659, 587, 784, 659, 523, 440, 587, 523, 659, 784, 880, 784, 659, 587, 494];
    const BASS_NORMAL =   [131, 0,   196, 0,   147, 0,   196, 0,   131, 0,   165, 0,   175, 0,   196, 0];
    const MELODY_DISCO =  [587, 740, 880, 740, 659, 880, 988, 880, 740, 880, 1175, 988, 880, 740, 659, 587];

    function ensure() {
      if (ctx) {
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        return true;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      masterGain = ctx.createGain();
      musicGain = ctx.createGain();
      sfxGain = ctx.createGain();
      musicGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
      syncVolumes();
      unlocked = true;
      return true;
    }

    function syncVolumes() {
      if (!masterGain) return;
      masterGain.gain.setTargetAtTime(save.settings.volume, ctx.currentTime, 0.02);
      musicGain.gain.setTargetAtTime(save.settings.music ? 0.2 : 0, ctx.currentTime, 0.03);
      sfxGain.gain.setTargetAtTime(save.settings.sfx ? 0.65 : 0, ctx.currentTime, 0.02);
    }

    function tone(freq, dur, type = 'triangle', vol = 0.25, slideTo = null, delay = 0) {
      if (!save.settings.sfx || !ensure()) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    function noiseBurst(dur = 0.12, vol = 0.18, filterFreq = 900, delay = 0) {
      if (!save.settings.sfx || !ensure()) return;
      const t = ctx.currentTime + delay;
      const size = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, size, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(filterFreq, t);
      const g = ctx.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      src.connect(filt);
      filt.connect(g);
      g.connect(sfxGain);
      src.start(t);
    }

    function playSfx(name, extra = 0) {
      if (!save.settings.sfx) return;
      const p = currentChar().pitch || 1;
      switch (name) {
        case 'click':
          tone(520, 0.06, 'sine', 0.22, 760);
          break;
        case 'jump':
          tone(210 * p, 0.15, 'triangle', 0.34, 560 * p);
          break;
        case 'doubleJump':
          tone(340 * p, 0.11, 'sine', 0.28, 790 * p);
          tone(180, 0.07, 'square', 0.1, 110, 0.02);
          break;
        case 'slide':
          noiseBurst(0.14, 0.14, 1500);
          tone(310, 0.13, 'sine', 0.14, 140);
          break;
        case 'slam':
          tone(150, 0.16, 'triangle', 0.35, 52);
          noiseBurst(0.1, 0.16, 400);
          break;
        case 'coin': {
          const pent = [523, 587, 659, 784, 880, 1046, 1175];
          const f = pent[extra % pent.length];
          tone(f, 0.09, 'sine', 0.22, f * 1.03);
          tone(f * 1.5, 0.11, 'triangle', 0.16, f * 1.55, 0.045);
          break;
        }
        case 'duck':
          tone(680, 0.08, 'sawtooth', 0.16, 980);
          tone(860, 0.08, 'square', 0.12, 540, 0.055);
          break;
        case 'powerup':
          tone(392, 0.1, 'triangle', 0.28, 523, 0);
          tone(523, 0.1, 'triangle', 0.28, 659, 0.07);
          tone(784, 0.22, 'sine', 0.32, 1046, 0.14);
          break;
        case 'shieldBreak':
          tone(620, 0.14, 'triangle', 0.32, 180);
          tone(280, 0.18, 'sine', 0.3, 660, 0.06);
          noiseBurst(0.14, 0.22, 2400);
          break;
        case 'boing': // whoopee cushion PRRRT!
          tone(140, 0.12, 'sawtooth', 0.28, 95);
          tone(110, 0.18, 'sawtooth', 0.26, 78, 0.09);
          tone(210, 0.22, 'triangle', 0.3, 620, 0.16);
          break;
        case 'fart':
          tone(130, 0.26, 'sawtooth', 0.28, 58);
          noiseBurst(0.24, 0.18, 280);
          break;
        case 'slip':
          tone(420, 0.16, 'sine', 0.3, 1280);
          tone(1280, 0.2, 'sine', 0.26, 260, 0.14);
          break;
        case 'bark':
          tone(260, 0.07, 'sawtooth', 0.25, 160);
          tone(290, 0.08, 'sawtooth', 0.24, 130, 0.1);
          noiseBurst(0.06, 0.14, 700, 0.02);
          break;
        case 'moo':
          tone(165, 0.38, 'sawtooth', 0.2, 128);
          tone(168, 0.36, 'triangle', 0.24, 124, 0.02);
          break;
        case 'honk':
          tone(420, 0.11, 'square', 0.14, 415);
          tone(530, 0.11, 'square', 0.12, 525);
          tone(420, 0.12, 'square', 0.14, 415, 0.15);
          tone(530, 0.12, 'square', 0.12, 525, 0.15);
          break;
        case 'bonk':
          tone(340, 0.1, 'triangle', 0.38, 110);
          noiseBurst(0.11, 0.26, 900);
          break;
        case 'rake':
          tone(920, 0.14, 'square', 0.22, 220);
          tone(680, 0.22, 'triangle', 0.28, 310, 0.05);
          break;
        case 'closeCall':
          tone(587, 0.07, 'sine', 0.18, 880);
          break;
        case 'ufo':
          tone(540, 0.24, 'sine', 0.22, 920);
          tone(920, 0.24, 'sine', 0.22, 540, 0.22);
          tone(540, 0.24, 'sine', 0.22, 1080, 0.44);
          break;
        case 'trombone': // classic sad wah-wah-wah-wahhh
          tone(293, 0.22, 'sawtooth', 0.18, 286, 0.08);
          tone(277, 0.22, 'sawtooth', 0.18, 270, 0.33);
          tone(261, 0.22, 'sawtooth', 0.18, 255, 0.58);
          tone(246, 0.62, 'sawtooth', 0.2, 215, 0.83);
          break;
        case 'fanfare':
          [523, 659, 784, 1046].forEach((n, i) => tone(n, 0.18, 'triangle', 0.24, n * 1.01, i * 0.09));
          break;
        case 'reward':
          [659, 784, 988, 1318].forEach((n, i) => tone(n, 0.16, 'sine', 0.22, n * 1.02, i * 0.075));
          break;
      }
    }

    function playMusicStep() {
      if (!isMusicPlaying || !save.settings.music || !ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const melody = tempoMode === 'disco' ? MELODY_DISCO : MELODY_NORMAL;
      const idx = beat % 16;
      const mFreq = melody[idx];
      const bFreq = BASS_NORMAL[idx];

      if (mFreq && (tempoMode !== 'normal' || idx % 2 === 0 || idx === 3 || idx === 11)) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = tempoMode === 'disco' ? 'square' : 'triangle';
        osc.frequency.setValueAtTime(tempoMode === 'turbo' ? mFreq * 1.12 : mFreq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(tempoMode === 'disco' ? 0.16 : 0.2, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        osc.connect(g);
        g.connect(musicGain);
        osc.start(t);
        osc.stop(t + 0.18);
      }
      if (bFreq) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(tempoMode === 'disco' ? bFreq * 1.12 : bFreq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.32, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        osc.connect(g);
        g.connect(musicGain);
        osc.start(t);
        osc.stop(t + 0.2);
      }
      if (idx % 2 === 1) {
        // playful soft hi-hat click
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(tempoMode === 'disco' ? 1800 : 1200, t);
        osc.frequency.exponentialRampToValueAtTime(420, t + 0.03);
        g.gain.setValueAtTime(0.045, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
        osc.connect(g);
        g.connect(musicGain);
        osc.start(t);
        osc.stop(t + 0.04);
      }
      beat++;
      const stepMs = tempoMode === 'turbo' ? 155 : tempoMode === 'disco' ? 175 : 210;
      musicTimer = setTimeout(playMusicStep, stepMs);
    }

    function startMusic(mode = 'normal') {
      tempoMode = mode;
      if (!save.settings.music || !unlocked) return;
      ensure();
      syncVolumes();
      if (isMusicPlaying) return;
      isMusicPlaying = true;
      clearTimeout(musicTimer);
      playMusicStep();
    }

    function stopMusic() {
      isMusicPlaying = false;
      clearTimeout(musicTimer);
      musicTimer = null;
    }

    function setTempoMode(mode) {
      tempoMode = mode;
    }

    return { ensure, syncVolumes, playSfx, startMusic, stopMusic, setTempoMode };
  })();

  /* -----------------------------------------------------------------------
     4. DOM REFERENCES
     ----------------------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);
  const canvas = $('gameCanvas');
  const ctx = canvas.getContext('2d');

  const dom = {
    hud: $('hud'),
    hudScore: $('hudScore'),
    hudDistance: $('hudDistance'),
    hudBestTag: $('hudBestTag'),
    hudCombo: $('hudCombo'),
    hudCoins: $('hudCoins'),
    eventBanner: $('eventBanner'),
    eventBannerText: $('eventBannerText'),
    powerupBar: $('powerupBar'),
    powerupIcon: $('powerupIcon'),
    powerupFill: $('powerupFill'),
    powerupLabel: $('powerupLabel'),
    touchControls: $('touchControls'),
    btnTouchSlide: $('btnTouchSlide'),
    btnTouchJump: $('btnTouchJump'),
    replayOverlay: $('replayOverlay'),
    replaySpeedLabel: $('replaySpeedLabel'),
    toastStack: $('toastStack'),

    menuScreen: $('menuScreen'),
    menuCoins: $('menuCoins'),
    menuBest: $('menuBest'),
    menuSpeech: $('menuSpeech'),
    badgeChars: $('badgeChars'),
    badgeRewards: $('badgeRewards'),
    muteIconOn: $('muteIconOn'),
    muteIconOff: $('muteIconOff'),

    pauseModal: $('pauseModal'),
    pauseQuip: $('pauseQuip'),
    gameOverModal: $('gameOverModal'),
    goNewBestStamp: $('goNewBestStamp'),
    goCauseBadge: $('goCauseBadge'),
    goTitle: $('goTitle'),
    goSubtitle: $('goSubtitle'),
    goScore: $('goScore'),
    goDistance: $('goDistance'),
    goBest: $('goBest'),
    goCoins: $('goCoins'),
    goMiniCallout: $('goMiniCallout'),

    charsModal: $('charsModal'),
    shopCoins: $('shopCoins'),
    shopGrid: $('shopGrid'),
    previewCanvas: $('previewCanvas'),
    previewName: $('previewName'),
    previewDesc: $('previewDesc'),
    previewActionBtn: $('previewActionBtn'),

    questsModal: $('questsModal'),
    questCoins: $('questCoins'),
    questContent: $('questContent'),

    boardModal: $('boardModal'),
    boardStatusText: $('boardStatusText'),
    boardContent: $('boardContent'),
    playerNameInput: $('playerNameInput'),

    settingsModal: $('settingsModal'),
    toggleSfx: $('toggleSfx'),
    toggleMusic: $('toggleMusic'),
    volumeSlider: $('volumeSlider'),
    volumeValueLabel: $('volumeValueLabel'),
    toggleTouchBtns: $('toggleTouchBtns'),
    toggleHaptics: $('toggleHaptics'),
    toggleLowFx: $('toggleLowFx'),
    bigHeadSettingRow: $('bigHeadSettingRow'),
    toggleBigHead: $('toggleBigHead'),
    statRuns: $('statRuns'),
    statDist: $('statDist'),
    statBananas: $('statBananas'),
    statSecrets: $('statSecrets'),

    shareModal: $('shareModal'),
    shareCardCanvas: $('shareCardCanvas'),
    shareCaptionPreview: $('shareCaptionPreview')
  };

  /* -----------------------------------------------------------------------
     5. HELPER UTILITIES
     ----------------------------------------------------------------------- */
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function currentChar() {
    return CHARACTERS.find(c => c.id === save.selectedChar) || CHARACTERS[0];
  }
  function currentHat() {
    return HATS.find(h => h.id === save.selectedHat) || HATS[0];
  }
  function currentTrail() {
    return TRAILS.find(t => t.id === save.selectedTrail) || TRAILS[0];
  }

  function vibrate(pattern) {
    if (!save.settings.haptics || !navigator.vibrate) return;
    try { navigator.vibrate(pattern); } catch (_) { /* ignore */ }
  }

  function showToast(text) {
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = text;
    dom.toastStack.appendChild(el);
    while (dom.toastStack.children.length > 3) {
      dom.toastStack.removeChild(dom.toastStack.firstChild);
    }
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3150);
  }

  function roundedRectPath(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function hexToRgb(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
  }

  function lerpColor(c1, c2, t) {
    const a = hexToRgb(c1), b = hexToRgb(c2);
    return `rgb(${Math.round(lerp(a[0], b[0], t))},${Math.round(lerp(a[1], b[1], t))},${Math.round(lerp(a[2], b[2], t))})`;
  }

  function isTouchDevice() {
    return window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  }

  function shouldShowTouchPads() {
    if (save.settings.touchBtns === 'on') return true;
    if (save.settings.touchBtns === 'off') return false;
    return isTouchDevice() || window.innerWidth <= 768;
  }

  /* -----------------------------------------------------------------------
     6. PROGRESSION: ACHIEVEMENTS, QUESTS, DAILY REWARDS
     ----------------------------------------------------------------------- */
  function unlockAchievement(id) {
    if (save.achievements.includes(id)) return false;
    const ach = ACHIEVEMENTS.find(a => a.id === id);
    if (!ach) return false;
    save.achievements.push(id);
    save.coins += ach.reward;
    persistSave();
    showToast(`${ach.emoji} Badge: ${ach.name}! +${ach.reward}$`);
    AudioEngine.playSfx('reward');
    refreshMenuIndicators();
    return true;
  }

  function bumpQuest(type, amount = 1) {
    let changed = false;
    for (const q of save.quests.items) {
      if (q.type === type && !q.claimed && q.progress < q.target) {
        q.progress = Math.min(q.target, q.progress + amount);
        if (q.progress >= q.target) {
          showToast(`🎯 Quest Ready: ${q.label}!`);
        }
        changed = true;
      }
    }
    if (changed) {
      persistSave();
      refreshMenuIndicators();
    }
  }

  function canClaimDaily() {
    return save.daily.lastClaimDate !== todayKey();
  }

  function hasClaimableQuest() {
    return save.quests.items.some(q => !q.claimed && q.progress >= q.target);
  }

  function canAffordNewItem() {
    return CHARACTERS.some(c => !save.ownedChars.includes(c.id) && save.coins >= c.cost) ||
           HATS.some(h => !save.ownedHats.includes(h.id) && save.coins >= h.cost);
  }

  function refreshMenuIndicators() {
    dom.menuCoins.textContent = save.coins;
    dom.menuBest.textContent = save.bestScore;
    dom.hudBestTag.textContent = `BEST ${save.bestScore}`;
    dom.shopCoins.textContent = save.coins;
    dom.questCoins.textContent = save.coins;

    dom.badgeRewards.classList.toggle('hidden', !(canClaimDaily() || hasClaimableQuest()));
    dom.badgeChars.classList.toggle('hidden', !canAffordNewItem());

    const muted = !save.settings.sfx && !save.settings.music;
    dom.muteIconOn.classList.toggle('hidden', muted);
    dom.muteIconOff.classList.toggle('hidden', !muted);

    dom.bigHeadSettingRow.classList.toggle('hidden', !save.secrets.konami);
  }

  /* -----------------------------------------------------------------------
     7. VIEWPORT & VIRTUAL WORLD SCALING
     ----------------------------------------------------------------------- */
  let cssW = 800, cssH = 600, dpr = 1;
  let worldScale = 1;
  let viewW = 800, viewH = 600;
  let groundY = 440;
  let playerX = 150;

  function resizeCanvas() {
    cssW = Math.max(320, window.innerWidth);
    cssH = Math.max(360, window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);

    // Keeps ~560px horizontal look-ahead on phones & rich landscape framing on desktop
    worldScale = clamp(Math.min(cssH / 540, cssW / 560), 0.56, 1.5);
    viewW = cssW / worldScale;
    viewH = cssH / worldScale;
    groundY = cssH > cssW * 1.15 ? viewH * 0.72 : viewH * 0.79;
    playerX = Math.max(108, Math.min(200, viewW * 0.22));
    if (player && player.onGround) {
      player.y = groundY;
    }
  }

  /* -----------------------------------------------------------------------
     8. GAME STATE
     ----------------------------------------------------------------------- */
  const STATE = {
    mode: 'menu', // 'menu' | 'playing' | 'paused' | 'dying' | 'gameover' | 'replay'
    time: 0,
    runTime: 0,
    scrollX: 0,
    speed: BASE_SPEED,
    distance: 0,
    score: 0,
    bonusScore: 0,
    runCoins: 0,
    combo: 1,
    comboTimer: 0,
    closeCallsRun: 0,
    nextSpawnIn: 1.2,
    nextCoinIn: 1.8,
    nextPowerupIn: 8.5,
    nextEventIn: 15,
    nextRareCheck: 22,
    biomeIndex: 0,
    biomeBlend: 0,
    hitStop: 0,
    shake: 0,
    deathTimer: 0,
    failCause: 'banana',
    failMeta: null,
    isNewBest: false,
    menuQuipTimer: 4.5,
    menuIdleTimer: 0,
    menuFlipTimer: 0,
    logoTapCount: 0,
    coinTapCount: 0,
    activeEvent: null,   // { type, label, timer, duration }
    grannyX: -120,
    ufo: null,           // { x, y, phase, timer, cowY }
    goldenToilet: null,  // { x, y, timer }
    dinoCameo: null,     // { x, frame }
    lastSpeechTimer: 0,
    discoAngle: 0,
    hudCache: { score: -1, dist: -1, coins: -1, combo: -1 }
  };

  const player = {
    x: 150, y: 400, vy: 0,
    onGround: true,
    jumpsUsed: 0,
    coyoteTimer: 0,
    jumpBuffer: 0,
    sliding: false,
    slideTimer: 0,
    slideHeld: false,
    squashX: 1, squashY: 1,
    runCycle: 0,
    blinkTimer: 2.2,
    blinking: false,
    expr: 'smile',     // smile | open | panic | cool | dizzy | smug
    exprTimer: 0,
    bubbleText: '',
    bubbleTimer: 0,
    invulnFlash: 0,
    glueTimer: 0,
    shield: false,
    magnetTimer: 0,
    turboTimer: 0,
    springTimer: 0,
    slowmoTimer: 0,
    trailTimer: 0,
    glasses: false,
    coffee: false
  };

  let obstacles = [];
  let coins = [];
  let powerups = [];
  let particles = [];
  let popups = [];
  let rainDucks = [];
  let cheesePuffs = [];
  let clouds = [];
  let buildings = [];
  let billboards = [];
  let ragdollParts = [];
  let stars = [];
  let speedLines = [];

  // Instant Replay Buffer (stores ~6.5 seconds of snapshots + aftermath)
  let replayBuffer = [];
  let replayTick = 0;
  let replayCursor = 0;
  let replaySpeed = 0.5;
  let replayImpactIndex = 0;
  let replayPauseFlash = 0;

  // Last run snapshot for Share Card
  let lastRunSummary = {
    score: 0, dist: 0, coins: 0, cause: 'banana', title: 'OOF!',
    subtitle: '', verdict: 'Banana Peel Collector', isNewBest: false
  };

  function seedBackground() {
    clouds = [];
    for (let i = 0; i < 10; i++) {
      clouds.push({
        x: Math.random() * 1400,
        yRatio: 0.11 + (i % 5) * 0.11 + Math.random() * 0.04,
        s: 0.65 + Math.random() * 0.78,
        speed: 12 + Math.random() * 20
      });
    }
    buildings = [];
    let bx = 0;
    const houseColors = ['#ffdfd3', '#fff3b0', '#c8f7dc', '#d4ebff', '#ffd1dc', '#f5e6cc'];
    const roofColors = ['#ff6b6b', '#4ea8de', '#ff9f43', '#49b675', '#e76f51'];
    for (let i = 0; i < 14; i++) {
      const w = 78 + Math.random() * 75;
      const h = 65 + Math.random() * 95;
      buildings.push({
        x: bx, w, h,
        color: pick(houseColors),
        roof: pick(roofColors),
        windows: Math.random() > 0.3,
        chimney: Math.random() > 0.55
      });
      bx += w + 28 + Math.random() * 65;
    }
    billboards = [];
    for (let i = 0; i < 4; i++) {
      billboards.push({
        x: 320 + i * 560,
        text: pick(BILLBOARD_TEXTS),
        bg: pick(['#ffd23f', '#ffffff', '#ff5a5f', '#39b8ff'])
      });
    }
    stars = [];
    for (let i = 0; i < 45; i++) {
      stars.push({
        x: Math.random() * 1400,
        y: Math.random() * 280,
        r: 1.5 + Math.random() * 2.2,
        tw: Math.random() * Math.PI * 2
      });
    }
    speedLines = [];
    for (let i = 0; i < 14; i++) {
      speedLines.push({
        x: Math.random() * 1200,
        y: Math.random() * 600,
        len: 40 + Math.random() * 75,
        speed: 900 + Math.random() * 500
      });
    }
  }

  /* -----------------------------------------------------------------------
     9. PARTICLES, POPUPS, SPEECH BUBBLES
     ----------------------------------------------------------------------- */
  function spawnBurst(x, y, color, count = 10, spread = 240, shape = 'circle') {
    const max = save.settings.lowFx ? Math.ceil(count * 0.45) : count;
    for (let i = 0; i < max; i++) {
      if (particles.length > 150) particles.shift();
      const ang = Math.random() * Math.PI * 2;
      const spd = spread * (0.35 + Math.random() * 0.85);
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 90,
        r: 4 + Math.random() * 6,
        color: Array.isArray(color) ? pick(color) : color,
        life: 0.38 + Math.random() * 0.38,
        maxLife: 0.72,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 10,
        shape,
        grav: 620
      });
    }
  }

  function spawnTrailParticle() {
    if (save.settings.lowFx) return;
    const t = currentTrail().id;
    if (t === 'none' && player.turboTimer <= 0 && player.springTimer <= 0) return;
    let color = '#fffdf5';
    let shape = 'circle';
    if (player.turboTimer > 0) {
      color = pick(['#ff5a5f', '#ff922b', '#ffd23f', '#38d989', '#39b8ff']);
      shape = 'circle';
    } else if (player.springTimer > 0) {
      color = pick(['#ffd23f', '#fff6ad']);
      shape = 'star';
    } else if (t === 'dust') {
      color = '#f0ead8';
    } else if (t === 'stars') {
      color = pick(['#ffd23f', '#ffe97d']);
      shape = 'star';
    } else if (t === 'confetti') {
      color = pick(['#ff5a5f', '#ffd23f', '#38d989', '#39b8ff']);
      shape = 'rect';
    } else if (t === 'rainbow') {
      color = pick(['#ff5a5f', '#ff922b', '#ffd23f', '#38d989', '#39b8ff']);
      shape = 'circle';
    }
    if (particles.length > 150) particles.shift();
    particles.push({
      x: player.x - 16,
      y: player.y - (player.sliding ? 12 : 16 + Math.random() * 14),
      vx: -STATE.speed * 0.35 - Math.random() * 50,
      vy: -25 - Math.random() * 55,
      r: player.turboTimer > 0 ? 7 + Math.random() * 8 : 5 + Math.random() * 5,
      color,
      life: player.turboTimer > 0 ? 0.35 : 0.42,
      maxLife: 0.45,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 9,
      shape,
      grav: t === 'confetti' ? 260 : -40
    });
  }

  function addPopup(x, y, text, color = '#ffd23f', scale = 1, dur = 0.85) {
    if (popups.length > 16) popups.shift();
    popups.push({ x, y, text, color, scale, life: dur, maxLife: dur, vy: -82 });
  }

  function sayBubble(text, dur = 1.9) {
    player.bubbleText = text;
    player.bubbleTimer = dur;
  }

  /* -----------------------------------------------------------------------
     10. INPUT & ACTIONS
     ----------------------------------------------------------------------- */
  function triggerJumpPress() {
    AudioEngine.ensure();
    if (STATE.mode === 'menu') return;
    if (STATE.mode === 'gameover') {
      return;
    }
    if (STATE.mode !== 'playing') return;
    player.jumpBuffer = JUMP_BUFFER;
    tryConsumeJump();
  }

  function tryConsumeJump() {
    if (player.jumpBuffer <= 0) return;
    if (player.onGround || player.coyoteTimer > 0) {
      player.sliding = false;
      player.slideTimer = 0;
      const vel = player.springTimer > 0 ? SPRING_JUMP_VEL : JUMP_VEL;
      player.vy = vel;
      player.onGround = false;
      player.coyoteTimer = 0;
      player.jumpsUsed = 1;
      player.jumpBuffer = 0;
      player.glueTimer = 0;
      player.squashX = 0.74;
      player.squashY = 1.32;
      player.expr = player.springTimer > 0 ? 'cool' : 'open';
      player.exprTimer = 0.45;
      AudioEngine.playSfx(player.springTimer > 0 ? 'boing' : 'jump');
      spawnBurst(player.x, groundY - 4, '#f5efdc', 6, 120);
      bumpQuest('jumps', 1);
      vibrate(12);
    } else if (player.jumpsUsed < 2) {
      player.sliding = false;
      player.vy = player.springTimer > 0 ? DOUBLE_JUMP_VEL * 1.15 : DOUBLE_JUMP_VEL;
      player.jumpsUsed = 2;
      player.jumpBuffer = 0;
      player.squashX = 0.78;
      player.squashY = 1.26;
      player.expr = 'panic';
      player.exprTimer = 0.35;
      AudioEngine.playSfx('doubleJump');
      spawnBurst(player.x, player.y - 6, '#ffffff', 7, 130);
      bumpQuest('jumps', 1);
      vibrate(10);
    }
  }

  function triggerSlideStart() {
    AudioEngine.ensure();
    if (STATE.mode !== 'playing') return;
    player.slideHeld = true;
    if (!player.onGround) {
      // Fast booty-slam!
      player.vy = Math.max(player.vy, FAST_DROP_VEL);
      player.sliding = true;
      player.slideTimer = SLIDE_DURATION;
      player.squashX = 1.24;
      player.squashY = 0.78;
      AudioEngine.playSfx('slam');
    } else if (!player.sliding) {
      player.sliding = true;
      player.slideTimer = SLIDE_DURATION;
      player.squashX = 1.38;
      player.squashY = 0.62;
      AudioEngine.playSfx('slide');
      spawnBurst(player.x - 10, groundY - 4, '#efe9d4', 5, 110);
      bumpQuest('slides', 1);
    }
  }

  function triggerSlideEnd() {
    player.slideHeld = false;
  }

  // Touch & pointer swipe controls on canvas
  let swipeStartY = null;
  let swipeStartX = null;
  let swipeActed = false;

  canvas.addEventListener('pointerdown', (e) => {
    AudioEngine.ensure();
    if (STATE.mode !== 'playing') return;
    swipeStartY = e.clientY;
    swipeStartX = e.clientX;
    swipeActed = false;
  });

  canvas.addEventListener('pointermove', (e) => {
    if (STATE.mode !== 'playing' || swipeStartY === null || swipeActed) return;
    const dy = e.clientY - swipeStartY;
    if (dy > 32) {
      swipeActed = true;
      triggerSlideStart();
    } else if (dy < -28) {
      swipeActed = true;
      triggerJumpPress();
    }
  });

  canvas.addEventListener('pointerup', () => {
    if (STATE.mode === 'playing' && swipeStartY !== null && !swipeActed) {
      triggerJumpPress();
    }
    triggerSlideEnd();
    swipeStartY = null;
    swipeStartX = null;
    swipeActed = false;
  });

  canvas.addEventListener('pointercancel', () => {
    triggerSlideEnd();
    swipeStartY = null;
    swipeActed = false;
  });

  // Dedicated thumb buttons
  function bindTouchPad(btn, onDown, onUp) {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.add('pressed');
      onDown();
    });
    const release = (e) => {
      if (e) e.stopPropagation();
      btn.classList.remove('pressed');
      if (onUp) onUp();
    };
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('pointerleave', release);
  }
  bindTouchPad(dom.btnTouchJump, triggerJumpPress);
  bindTouchPad(dom.btnTouchSlide, triggerSlideStart, triggerSlideEnd);

  // Keyboard controls + Konami Code Easter egg
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIdx = 0;

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === KONAMI[konamiIdx]) {
      konamiIdx++;
      if (konamiIdx === KONAMI.length) {
        konamiIdx = 0;
        triggerKonamiSecret();
      }
    } else {
      konamiIdx = k === KONAMI[0] ? 1 : 0;
    }

    if (['Space', 'ArrowUp', 'ArrowDown', ' '].includes(e.key) || e.code === 'Space') {
      e.preventDefault();
    }

    if (e.key === 'm' || e.key === 'M') {
      toggleQuickMute();
      return;
    }
    if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && (STATE.mode === 'playing' || STATE.mode === 'paused')) {
      if (STATE.mode === 'playing') pauseGame();
      else resumeGame();
      return;
    }
    if (e.key === 'Escape') {
      closeAllModals();
      return;
    }
    if ((e.key === 'r' || e.key === 'R') && (STATE.mode === 'gameover' || STATE.mode === 'paused')) {
      startGame();
      return;
    }

    if (STATE.mode === 'playing') {
      if ((e.code === 'Space' || e.key === 'ArrowUp' || k === 'w') && !e.repeat) {
        triggerJumpPress();
      } else if (e.key === 'ArrowDown' || k === 's') {
        triggerSlideStart();
      }
    } else if (STATE.mode === 'gameover' && e.code === 'Space' && !e.repeat) {
      startGame();
    }
  });

  window.addEventListener('keyup', (e) => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (e.key === 'ArrowDown' || k === 's') {
      triggerSlideEnd();
    }
  });

  window.addEventListener('visibilitychange', () => {
    if (document.hidden && STATE.mode === 'playing') {
      pauseGame();
    }
  });

  /* -----------------------------------------------------------------------
     11. SPAWNERS (MATHEMATICALLY FAIR & PROGRESSIVE)
     ----------------------------------------------------------------------- */
  function getPlayerHitbox() {
    const h = player.sliding ? PLAYER_SLIDE_H : PLAYER_STAND_H;
    const w = player.sliding ? 50 : PLAYER_BASE_W;
    // Forgiving inner hitbox so near-misses feel thrilling
    return {
      x: player.x - w * 0.36,
      y: player.y - h + 8,
      w: w * 0.72,
      h: h - 11
    };
  }

  function spawnObstacle() {
    const dist = STATE.distance;
    const tier = dist < 120 ? 0 : dist < 320 ? 1 : dist < 650 ? 2 : 3;
    const pool = ['banana', 'cones', 'rake'];
    if (tier >= 0) pool.push('dog', 'pigeon');
    if (tier >= 1) pool.push('cow', 'laundry', 'scooter', 'glue');
    if (tier >= 2) pool.push('slipper', 'car', 'pan');
    if (tier >= 3) pool.push('car', 'slipper', 'dog', 'cow');

    // Chance for friendly chaos bounce pad!
    if (Math.random() < 0.14 && dist > 30) {
      obstacles.push({
        type: 'whoopee',
        x: viewW + 90,
        y: groundY,
        w: 62, h: 24,
        passed: false,
        used: false,
        bob: Math.random() * 6,
        vx: 0, vy: 0, rot: 0, yeeted: false
      });
      // Arc of bonus coins overhead!
      for (let i = 0; i < 6; i++) {
        const ang = (i / 5) * Math.PI;
        coins.push({
          x: viewW + 170 + i * 54,
          y: groundY - 120 - Math.sin(ang) * 140,
          r: 13,
          collected: false,
          bob: i * 0.6,
          val: 1
        });
      }
      STATE.nextSpawnIn = clamp(1.3 - tier * 0.08, 0.9, 1.4);
      return;
    }

    const type = pick(pool);
    const baseX = viewW + 110;
    const ob = {
      type,
      x: baseX,
      y: groundY,
      w: 50,
      h: 48,
      passed: false,
      closeCalled: false,
      bob: Math.random() * 6.28,
      vx: 0,
      vy: 0,
      rot: 0,
      vr: 0,
      yeeted: false,
      honked: false,
      extraSpeed: 0
    };

    switch (type) {
      case 'banana':
        ob.w = 48; ob.h = 26;
        break;
      case 'cones':
        ob.count = tier >= 2 && Math.random() > 0.45 ? 3 : Math.random() > 0.5 ? 2 : 1;
        ob.w = ob.count * 26 + 8; ob.h = 42;
        break;
      case 'rake':
        ob.w = 54; ob.h = 30;
        break;
      case 'glue':
        ob.w = 76; ob.h = 18;
        break;
      case 'dog':
        ob.w = 62; ob.h = 48;
        ob.extraSpeed = 75 + tier * 20;
        break;
      case 'cow':
        ob.w = 92; ob.h = 74;
        break;
      case 'scooter':
        ob.w = 80; ob.h = 62;
        ob.extraSpeed = 120 + tier * 28;
        break;
      case 'car':
        ob.w = 114; ob.h = 68;
        ob.extraSpeed = 190 + tier * 35;
        ob.color = pick(['#ff5a5f', '#39b8ff', '#ffd23f', '#ff922b']);
        break;
      case 'pigeon':
        ob.w = 52; ob.h = 34;
        ob.y = groundY - 56; // Slide under or jump over!
        ob.extraSpeed = 90 + tier * 22;
        break;
      case 'slipper':
        ob.w = 62; ob.h = 28;
        ob.y = groundY - 54;
        ob.extraSpeed = 240 + tier * 35;
        break;
      case 'pan':
        ob.w = 64; ob.h = 30;
        ob.y = groundY - 62;
        ob.extraSpeed = 180 + tier * 26;
        break;
      case 'laundry':
        ob.w = 92; ob.h = 44;
        ob.y = groundY - 46; // Classic slide hazard
        break;
    }

    obstacles.push(ob);

    // Sound telegraph for oncoming traffic / flying threats
    if (ob.type === 'car' || ob.type === 'scooter') {
      ob.telegraph = 0.8;
    } else if (ob.type === 'slipper' || ob.type === 'pan') {
      ob.telegraph = 0.65;
    }

    // Fair gap formula scaled to speed & obstacle width
    const minGapPx = clamp(255 + STATE.speed * 0.48 + (ob.extraSpeed * 0.35), 340, 620);
    const maxGapPx = minGapPx + clamp(210 - tier * 26, 95, 220);
    const gapPx = minGapPx + Math.random() * (maxGapPx - minGapPx);
    STATE.nextSpawnIn = gapPx / STATE.speed;
  }

  function spawnCoinPattern() {
    const pattern = pick(['line', 'arc', 'highLine', 'zig']);
    const startX = viewW + 90;
    const count = 4 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count; i++) {
      let cx = startX + i * 44;
      let cy = groundY - 46;
      if (pattern === 'arc') {
        const t = i / Math.max(1, count - 1);
        cy = groundY - 46 - Math.sin(t * Math.PI) * 115;
      } else if (pattern === 'highLine') {
        cy = groundY - 128;
      } else if (pattern === 'zig') {
        cy = i % 2 === 0 ? groundY - 42 : groundY - 98;
      }
      coins.push({
        x: cx, y: cy, r: 13,
        collected: false, bob: i * 0.5, val: 1
      });
    }
    STATE.nextCoinIn = 2.6 + Math.random() * 2.2;
  }

  function spawnPowerup() {
    const types = ['shield', 'magnet', 'turbo', 'spring', 'slowmo'];
    const type = pick(types);
    powerups.push({
      type,
      x: viewW + 100,
      y: groundY - (Math.random() > 0.45 ? 115 : 58),
      r: 22,
      bob: Math.random() * 6,
      collected: false
    });
    STATE.nextPowerupIn = 11 + Math.random() * 7;
  }

  function triggerRandomEvent(forceRare = false) {
    if (STATE.activeEvent) return;
    if (forceRare || (STATE.distance > 140 && Math.random() < 0.24)) {
      const rareType = pick(['ufo', 'toilet', 'dino']);
      if (rareType === 'ufo') {
        STATE.ufo = { x: viewW + 120, y: 112, timer: 11, cowY: groundY - 10, phase: 'in' };
        STATE.activeEvent = { type: 'ufo', label: '🛸 RARE: UFO ABDUCTION!', timer: 10, duration: 10 };
        AudioEngine.playSfx('ufo');
        sayBubble('WAIT IS THAT A UFO?!', 2.4);
        if (!save.secrets.ufoSeen) {
          save.secrets.ufoSeen = true;
          persistSave();
          unlockAchievement('ufo_witness');
        }
      } else if (rareType === 'toilet') {
        STATE.goldenToilet = { x: viewW + 160, y: groundY - 185, timer: 7.5 };
        STATE.activeEvent = { type: 'toilet', label: '🚽 RARE: GOLDEN TOILET!', timer: 7, duration: 7 };
        AudioEngine.playSfx('fanfare');
        sayBubble('FLYING TOILET?!', 2.2);
        unlockAchievement('ufo_witness');
      } else {
        STATE.dinoCameo = { x: viewW + 140, phase: 0 };
        STATE.activeEvent = { type: 'dino', label: '🦖 PARTY DINO CAMEO!', timer: 8, duration: 8 };
        AudioEngine.playSfx('reward');
        sayBubble('He has a party hat!', 2.2);
        unlockAchievement('ufo_witness');
      }
      return;
    }

    const ev = pick(['duckRain', 'disco', 'cheeseWind', 'granny']);
    if (ev === 'duckRain') {
      STATE.activeEvent = { type: 'duckRain', label: '🦆 RUBBER DUCK RAIN!', timer: 10, duration: 10 };
      AudioEngine.playSfx('duck');
      sayBubble('Quack storm incoming!', 2.0);
    } else if (ev === 'disco') {
      STATE.activeEvent = { type: 'disco', label: '🪩 DISCO FEVER (2× COINS)!', timer: 10, duration: 10 };
      AudioEngine.setTempoMode('disco');
      AudioEngine.playSfx('fanfare');
      player.glasses = true;
      sayBubble('Disco time baby!', 2.0);
    } else if (ev === 'cheeseWind') {
      STATE.activeEvent = { type: 'cheeseWind', label: '🧀 CHEESE BREEZE!', timer: 8.5, duration: 8.5 };
      AudioEngine.playSfx('boing');
      sayBubble('Smells like cheddar!', 2.0);
      for (let i = 0; i < 16; i++) {
        cheesePuffs.push({ x: viewW + Math.random() * 500, y: 60 + Math.random() * (groundY - 100), s: 12 + Math.random() * 14, rot: Math.random() * 6 });
      }
    } else {
      STATE.activeEvent = { type: 'granny', label: '👵 GRANNY IS CHASING YOU!', timer: 9, duration: 9 };
      STATE.grannyX = -110;
      AudioEngine.playSfx('honk');
      sayBubble('I ATE MY VEGGIES!!', 2.4);
    }
  }

  /* -----------------------------------------------------------------------
     12. GAME LIFECYCLE (MENU / PLAY / PAUSE / DIE / REPLAY)
     ----------------------------------------------------------------------- */
  function resetRunObjects() {
    obstacles = [];
    coins = [];
    powerups = [];
    particles = [];
    popups = [];
    rainDucks = [];
    cheesePuffs = [];
    ragdollParts = [];
    replayBuffer = [];
    replayTick = 0;
    STATE.activeEvent = null;
    STATE.ufo = null;
    STATE.goldenToilet = null;
    STATE.dinoCameo = null;
    STATE.grannyX = -140;
  }

  function startGame() {
    AudioEngine.ensure();
    AudioEngine.playSfx('click');
    closeAllModals();
    resetRunObjects();

    STATE.mode = 'playing';
    STATE.runTime = 0;
    STATE.speed = BASE_SPEED;
    STATE.distance = 0;
    STATE.score = 0;
    STATE.bonusScore = 0;
    STATE.runCoins = 0;
    STATE.combo = 1;
    STATE.comboTimer = 0;
    STATE.closeCallsRun = 0;
    STATE.nextSpawnIn = 1.05;
    STATE.nextCoinIn = 1.4;
    STATE.nextPowerupIn = 6.5;
    STATE.nextEventIn = 14;
    STATE.nextRareCheck = 20;
    STATE.biomeIndex = 0;
    STATE.biomeBlend = 0;
    STATE.hitStop = 0;
    STATE.shake = 0;
    STATE.isNewBest = false;
    STATE.lastSpeechTimer = 6.5;
    STATE.hudCache = { score: -1, dist: -1, coins: -1, combo: -1 };

    player.x = playerX;
    player.y = groundY;
    player.vy = 0;
    player.onGround = true;
    player.jumpsUsed = 0;
    player.coyoteTimer = 0;
    player.jumpBuffer = 0;
    player.sliding = false;
    player.slideTimer = 0;
    player.slideHeld = false;
    player.squashX = 1;
    player.squashY = 1;
    player.expr = 'smile';
    player.exprTimer = 0;
    player.glueTimer = 0;
    player.shield = false;
    player.magnetTimer = 0;
    player.turboTimer = 0;
    player.springTimer = 0;
    player.slowmoTimer = 0;
    player.glasses = false;
    player.coffee = false;
    sayBubble(pick(['Let’s go!!', 'Don’t eat dirt!', 'Time to panic!']), 1.6);

    dom.menuScreen.classList.add('hidden');
    dom.replayOverlay.classList.add('hidden');
    dom.hud.classList.remove('hidden');
    dom.touchControls.classList.toggle('hidden', !shouldShowTouchPads());
    dom.eventBanner.classList.add('hidden');
    dom.powerupBar.classList.add('hidden');
    dom.hudCombo.classList.add('hidden');

    save.totalRuns++;
    persistSave();
    bumpQuest('runs', 1);

    AudioEngine.startMusic('normal');
    updateHud(true);
  }

  function pauseGame() {
    if (STATE.mode !== 'playing') return;
    STATE.mode = 'paused';
    AudioEngine.stopMusic();
    AudioEngine.playSfx('click');
    dom.pauseQuip.textContent = pick(PAUSE_QUIPS);
    dom.pauseModal.classList.remove('hidden');
    dom.touchControls.classList.add('hidden');
  }

  function resumeGame() {
    if (STATE.mode !== 'paused') return;
    closeAllModals();
    STATE.mode = 'playing';
    AudioEngine.playSfx('click');
    AudioEngine.startMusic(STATE.activeEvent && STATE.activeEvent.type === 'disco' ? 'disco' : player.turboTimer > 0 ? 'turbo' : 'normal');
    dom.touchControls.classList.toggle('hidden', !shouldShowTouchPads());
  }

  function goToMenu() {
    closeAllModals();
    AudioEngine.stopMusic();
    AudioEngine.playSfx('click');
    resetRunObjects();
    STATE.mode = 'menu';
    STATE.speed = 195;
    player.y = groundY;
    player.vy = 0;
    player.onGround = true;
    player.sliding = false;
    player.expr = 'smile';
    player.glasses = false;
    player.coffee = false;
    STATE.menuIdleTimer = 0;

    dom.hud.classList.add('hidden');
    dom.touchControls.classList.add('hidden');
    dom.replayOverlay.classList.add('hidden');
    dom.menuScreen.classList.remove('hidden');
    refreshMenuIndicators();
  }

  function buildRagdoll(cause) {
    const ch = currentChar();
    const cx = player.x;
    const cy = player.y - 36;
    const power = cause === 'car' ? 1.55 : cause === 'cow' ? 1.25 : cause === 'banana' ? 1.15 : 1.0;
    const baseVx = cause === 'banana' ? -150 : cause === 'car' ? 280 : -80;
    const pieces = [
      { kind: 'head', x: cx, y: cy - 22, vx: baseVx + (Math.random() - 0.5) * 180, vy: -420 * power, rot: 0, vr: (cause === 'banana' ? -15 : 9) * (Math.random() > 0.5 ? 1 : -1), r: save.settings.bigHead ? 28 : 17, color: ch.skin },
      { kind: 'torso', x: cx, y: cy, vx: baseVx * 0.7 + (Math.random() - 0.5) * 140, vy: -320 * power, rot: 0, vr: -7, w: 26, h: 28, color: ch.shirt },
      { kind: 'arm', x: cx - 12, y: cy - 6, vx: -220 * power, vy: -360, rot: 0, vr: 14, color: ch.skin },
      { kind: 'arm', x: cx + 12, y: cy - 6, vx: 210 * power, vy: -390, rot: 0, vr: -13, color: ch.skin },
      { kind: 'leg', x: cx - 8, y: cy + 16, vx: -150 * power, vy: -290, rot: 0, vr: -10, color: ch.shorts },
      { kind: 'leg', x: cx + 8, y: cy + 16, vx: 180 * power, vy: -340, rot: 0, vr: 11, color: ch.shorts },
      { kind: 'shoe', x: cx + 12, y: groundY - 8, vx: 310 * power, vy: -490, rot: 0, vr: 18, color: ch.shoe }
    ];
    ragdollParts = pieces;
  }

  function triggerGameOver(ob) {
    const cause = STATE.runTime < 3.0 ? 'speedrun' : ob.type;
    const rawCause = ob.type;
    STATE.mode = 'dying';
    STATE.deathTimer = 1.35;
    STATE.hitStop = 0.085;
    STATE.shake = 18;
    STATE.failCause = rawCause;
    AudioEngine.stopMusic();

    if (rawCause === 'banana') {
      AudioEngine.playSfx('slip');
      save.bananaSlips++;
      if (save.bananaSlips >= 3) unlockAchievement('banana_fan');
    } else if (rawCause === 'rake') {
      AudioEngine.playSfx('rake');
    } else if (rawCause === 'dog') {
      AudioEngine.playSfx('bark');
    } else if (rawCause === 'cow') {
      AudioEngine.playSfx('moo');
    } else if (rawCause === 'car' || rawCause === 'scooter') {
      AudioEngine.playSfx('honk');
    } else {
      AudioEngine.playSfx('bonk');
    }
    setTimeout(() => AudioEngine.playSfx('trombone'), 160);
    vibrate([45, 35, 90]);

    const meta = HAZARD_FAILS[cause] || HAZARD_FAILS.banana;
    STATE.failMeta = {
      badge: meta.badge,
      title: pick(meta.titles),
      subtitle: pick(meta.subs),
      bubble: pick(meta.bubbles),
      word: meta.word,
      short: (HAZARD_FAILS[rawCause] || meta).short
    };

    player.expr = 'dizzy';
    sayBubble(STATE.failMeta.bubble, 1.8);
    addPopup(player.x, player.y - 78, STATE.failMeta.word, '#ff5a5f', 1.45, 1.15);
    spawnBurst(player.x, player.y - 36, ['#ffd23f', '#ff5a5f', '#ffffff'], 22, 340, 'star');
    buildRagdoll(rawCause);

    // Record impact frame index for instant replay freeze-flash
    replayImpactIndex = Math.max(0, replayBuffer.length - 1);

    // Save stats & awards
    const finalScore = Math.floor(STATE.score);
    const finalDist = Math.floor(STATE.distance);
    save.coins += STATE.runCoins;
    save.totalFails++;
    save.totalDist += finalDist;
    bumpQuest('distTotal', finalDist);

    STATE.isNewBest = finalScore > save.bestScore && finalScore > 0;
    if (finalScore > save.bestScore) save.bestScore = finalScore;
    if (finalDist > save.bestDist) save.bestDist = finalDist;

    // Achievements
    unlockAchievement('first_oof');
    if (STATE.runTime < 3.0) unlockAchievement('speed_fail');
    if (finalDist >= 250) unlockAchievement('dist_250');
    if (finalDist >= 600) unlockAchievement('dist_600');
    if (finalDist >= 1000) unlockAchievement('dist_1000');
    if (STATE.closeCallsRun >= 5) unlockAchievement('dodge_lord');
    if (save.coins >= 500) unlockAchievement('rich_noob');

    // Local Leaderboard entry
    const entry = {
      name: save.playerName || 'NoobHero',
      score: finalScore,
      dist: finalDist,
      char: save.selectedChar,
      cause: STATE.failMeta.short,
      date: todayKey(),
      bot: false,
      me: true
    };
    save.leaderboard.forEach(r => { delete r.me; });
    save.leaderboard.push(entry);
    save.leaderboard.sort((a, b) => b.score - a.score);
    save.leaderboard = save.leaderboard.slice(0, 10);
    persistSave();

    // Optional online API background submission (non-blocking)
    if (save.onlineApi && finalScore > 0) {
      submitOnlineScore(entry).catch(() => {});
    }

    const verdict = VERDICTS.reduce((best, v) => (finalScore >= v.min ? v.label : best), VERDICTS[0].label);
    lastRunSummary = {
      score: finalScore,
      dist: finalDist,
      coins: STATE.runCoins,
      cause: STATE.failMeta.short,
      badge: STATE.failMeta.badge,
      title: STATE.failMeta.title,
      subtitle: STATE.failMeta.subtitle,
      verdict,
      isNewBest: STATE.isNewBest
    };

    dom.touchControls.classList.add('hidden');
  }

  function showGameOverModal() {
    STATE.mode = 'gameover';
    dom.hud.classList.add('hidden');
    dom.goCauseBadge.textContent = lastRunSummary.badge;
    dom.goTitle.textContent = lastRunSummary.title;
    dom.goSubtitle.textContent = lastRunSummary.subtitle;
    dom.goScore.textContent = lastRunSummary.score.toLocaleString();
    dom.goDistance.textContent = `${lastRunSummary.dist}m`;
    dom.goBest.textContent = save.bestScore.toLocaleString();
    dom.goCoins.textContent = `+${lastRunSummary.coins}`;
    dom.goNewBestStamp.classList.toggle('hidden', !lastRunSummary.isNewBest);

    if (lastRunSummary.isNewBest) {
      dom.goMiniCallout.textContent = `🏆 Verdict: ${lastRunSummary.verdict}! New personal record!`;
      dom.goMiniCallout.classList.remove('hidden');
      AudioEngine.playSfx('fanfare');
    } else {
      dom.goMiniCallout.textContent = `💀 Killed by ${lastRunSummary.cause} • Verdict: ${lastRunSummary.verdict}`;
      dom.goMiniCallout.classList.remove('hidden');
    }
    dom.gameOverModal.classList.remove('hidden');
    refreshMenuIndicators();
  }

  /* -----------------------------------------------------------------------
     13. INSTANT REPLAY (SLOW-MO COMIC PLAYBACK)
     ----------------------------------------------------------------------- */
  function captureReplaySnapshot() {
    const snap = {
      scrollX: STATE.scrollX,
      biomeIndex: STATE.biomeIndex,
      px: player.x,
      py: player.y,
      sliding: player.sliding,
      squashX: player.squashX,
      squashY: player.squashY,
      runCycle: player.runCycle,
      expr: player.expr,
      bubble: player.bubbleTimer > 0 ? player.bubbleText : '',
      shield: player.shield,
      turbo: player.turboTimer > 0,
      glasses: player.glasses,
      mode: STATE.mode,
      obstacles: obstacles.slice(0, 10).map(o => ({
        type: o.type, x: o.x, y: o.y, w: o.w, h: o.h, bob: o.bob,
        rot: o.rot, count: o.count || 1, color: o.color || '#ff5a5f', yeeted: o.yeeted
      })),
      ragdoll: STATE.mode === 'dying' ? ragdollParts.map(p => ({ ...p })) : null,
      word: STATE.mode === 'dying' && STATE.failMeta ? STATE.failMeta.word : ''
    };
    replayBuffer.push(snap);
    if (replayBuffer.length > 220) {
      replayBuffer.shift();
      if (replayImpactIndex > 0) replayImpactIndex--;
    }
  }

  function startReplay() {
    if (replayBuffer.length < 10) {
      showToast('Play a second longer to record a replay!');
      return;
    }
    AudioEngine.playSfx('click');
    unlockAchievement('replay_fan');
    dom.gameOverModal.classList.add('hidden');
    dom.replayOverlay.classList.remove('hidden');
    STATE.mode = 'replay';
    replayCursor = 0;
    replayPauseFlash = 0;
    dom.replaySpeedLabel.textContent = replaySpeed < 1 ? '0.5× SLOW-MO' : '1× NORMAL';
  }

  function closeReplay() {
    AudioEngine.playSfx('click');
    dom.replayOverlay.classList.add('hidden');
    STATE.mode = 'gameover';
    dom.gameOverModal.classList.remove('hidden');
  }

  /* -----------------------------------------------------------------------
     14. UPDATE LOOP (60FPS FIXED/CLAMPED DT)
     ----------------------------------------------------------------------- */
  function updateHud(force = false) {
    const s = Math.floor(STATE.score);
    const d = Math.floor(STATE.distance);
    const c = STATE.runCoins;
    const cm = STATE.combo;
    if (force || s !== STATE.hudCache.score) {
      dom.hudScore.textContent = s.toLocaleString();
      STATE.hudCache.score = s;
    }
    if (force || d !== STATE.hudCache.dist) {
      dom.hudDistance.textContent = `${d}m`;
      STATE.hudCache.dist = d;
    }
    if (force || c !== STATE.hudCache.coins) {
      dom.hudCoins.textContent = c;
      STATE.hudCache.coins = c;
    }
    if (force || cm !== STATE.hudCache.combo) {
      dom.hudCombo.textContent = `×${cm}`;
      dom.hudCombo.classList.toggle('hidden', cm <= 1);
      STATE.hudCache.combo = cm;
    }

    // Active powerup bar priority
    if (player.turboTimer > 0) {
      dom.powerupBar.classList.remove('hidden');
      dom.powerupIcon.textContent = '🌮';
      dom.powerupLabel.textContent = 'TURBO';
      dom.powerupFill.style.width = `${clamp((player.turboTimer / 4.5) * 100, 0, 100)}%`;
      dom.powerupFill.style.background = '#ff922b';
    } else if (player.slowmoTimer > 0) {
      dom.powerupBar.classList.remove('hidden');
      dom.powerupIcon.textContent = '🐌';
      dom.powerupLabel.textContent = '999ms';
      dom.powerupFill.style.width = `${clamp((player.slowmoTimer / 4.5) * 100, 0, 100)}%`;
      dom.powerupFill.style.background = '#39b8ff';
    } else if (player.springTimer > 0) {
      dom.powerupBar.classList.remove('hidden');
      dom.powerupIcon.textContent = '🦘';
      dom.powerupLabel.textContent = 'BOING';
      dom.powerupFill.style.width = `${clamp((player.springTimer / 7) * 100, 0, 100)}%`;
      dom.powerupFill.style.background = '#ffd23f';
    } else if (player.magnetTimer > 0) {
      dom.powerupBar.classList.remove('hidden');
      dom.powerupIcon.textContent = '🧲';
      dom.powerupLabel.textContent = 'MAGNET';
      dom.powerupFill.style.width = `${clamp((player.magnetTimer / 8) * 100, 0, 100)}%`;
      dom.powerupFill.style.background = '#ff5a5f';
    } else if (player.shield) {
      dom.powerupBar.classList.remove('hidden');
      dom.powerupIcon.textContent = '🛡️';
      dom.powerupLabel.textContent = 'ARMOR';
      dom.powerupFill.style.width = '100%';
      dom.powerupFill.style.background = '#38d989';
    } else {
      dom.powerupBar.classList.add('hidden');
    }

    if (STATE.activeEvent) {
      dom.eventBanner.classList.remove('hidden');
      dom.eventBannerText.textContent = STATE.activeEvent.label;
    } else {
      dom.eventBanner.classList.add('hidden');
    }
  }

  function updateBackground(dt, scrollSpd) {
    STATE.scrollX += scrollSpd * dt;
    for (const c of clouds) {
      c.x -= (c.speed + scrollSpd * 0.04) * dt;
      if (c.x < -160) {
        c.x = viewW + 140;
        c.yRatio = 0.11 + Math.random() * 0.49;
      }
    }
    let maxRight = 0;
    for (const b of buildings) maxRight = Math.max(maxRight, b.x + b.w);
    for (const b of buildings) {
      b.x -= scrollSpd * 0.24 * dt;
      if (b.x + b.w < -40) {
        b.x = Math.max(viewW + 40, maxRight + 30 + Math.random() * 55);
        maxRight = b.x + b.w;
      }
    }
    for (const bb of billboards) {
      bb.x -= scrollSpd * 0.48 * dt;
      if (bb.x < -190) {
        bb.x = viewW + 260 + Math.random() * 480;
        bb.text = pick(BILLBOARD_TEXTS);
      }
    }
    for (const sl of speedLines) {
      sl.x -= sl.speed * dt;
      if (sl.x + sl.len < 0) {
        sl.x = viewW + Math.random() * 220;
        sl.y = Math.random() * groundY;
      }
    }
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.grav * dt;
      p.rot += p.vr * dt;
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.life -= dt;
      if (pop.life <= 0) { popups.splice(i, 1); continue; }
      pop.y += pop.vy * dt;
      pop.vy *= 0.94;
    }
  }

  function updateMenu(dt) {
    updateBackground(dt, 185);
    player.x = playerX + (viewW < 650 ? 25 : 65);
    player.runCycle += dt * 11;
    player.y = groundY;
    player.squashX = lerp(player.squashX, 1, dt * 10);
    player.squashY = lerp(player.squashY, 1, dt * 10);

    // Blink
    player.blinkTimer -= dt;
    if (player.blinkTimer <= 0) {
      player.blinking = !player.blinking;
      player.blinkTimer = player.blinking ? 0.13 : 2.1 + Math.random() * 2.5;
    }

    // Rotate witty tagline
    STATE.menuQuipTimer -= dt;
    if (STATE.menuQuipTimer <= 0) {
      STATE.menuQuipTimer = 4.6;
      dom.menuSpeech.textContent = pick(MENU_QUIPS);
    }

    // Hidden Easter egg: idle 20s on menu!
    STATE.menuIdleTimer += dt;
    if (STATE.menuIdleTimer > 19 && !player.coffee) {
      player.coffee = true;
      sayBubble('Bro are we running or vibing?', 4.5);
    }
    if (STATE.menuFlipTimer > 0) STATE.menuFlipTimer -= dt;
    if (player.bubbleTimer > 0) player.bubbleTimer -= dt;

    player.trailTimer -= dt;
    if (player.trailTimer <= 0 && !save.settings.lowFx) {
      player.trailTimer = 0.09;
      spawnTrailParticle();
    }
    updateParticles(dt);
  }

  function updatePlaying(dt) {
    // Hit stop pause
    if (STATE.hitStop > 0) {
      STATE.hitStop -= dt;
      return;
    }
    if (STATE.shake > 0) STATE.shake = Math.max(0, STATE.shake - dt * 52);

    // Slow-mo ("999ms PING") scales world time smoothly
    const timeScale = player.slowmoTimer > 0 ? 0.56 : 1.0;
    const wdt = dt * timeScale;

    STATE.runTime += dt;
    // Progressive difficulty ramp
    const targetSpeed = Math.min(MAX_SPEED, BASE_SPEED + STATE.distance * 0.42);
    const windBoost = STATE.activeEvent && STATE.activeEvent.type === 'cheeseWind' ? 42 : 0;
    const glueFactor = player.glueTimer > 0 ? 0.52 : 1.0;
    const turboBoost = player.turboTimer > 0 ? 290 : 0;
    STATE.speed = lerp(STATE.speed, (targetSpeed + windBoost + turboBoost) * glueFactor, dt * 3.2);

    const distDelta = (STATE.speed * wdt) / PIXELS_PER_METER;
    STATE.distance += distDelta;
    STATE.score += distDelta * (player.turboTimer > 0 ? 8 : 5) * Math.min(4, STATE.combo);

    // Biome progression every 220m
    const desiredBiome = Math.floor(STATE.distance / 220) % BIOMES.length;
    if (desiredBiome !== STATE.biomeIndex) {
      STATE.biomeIndex = desiredBiome;
      addPopup(viewW * 0.5, 130, BIOMES[desiredBiome].name, '#ffd23f', 1.15, 1.4);
    }

    updateBackground(wdt, STATE.speed);

    // Combo decay
    if (STATE.comboTimer > 0) {
      STATE.comboTimer -= dt;
      if (STATE.comboTimer <= 0) STATE.combo = 1;
    }

    // Powerup timers
    if (player.magnetTimer > 0) player.magnetTimer = Math.max(0, player.magnetTimer - dt);
    if (player.springTimer > 0) player.springTimer = Math.max(0, player.springTimer - dt);
    if (player.slowmoTimer > 0) player.slowmoTimer = Math.max(0, player.slowmoTimer - dt);
    if (player.glueTimer > 0) player.glueTimer = Math.max(0, player.glueTimer - dt);
    if (player.turboTimer > 0) {
      player.turboTimer = Math.max(0, player.turboTimer - dt);
      if (player.turboTimer === 0) {
        AudioEngine.setTempoMode(STATE.activeEvent && STATE.activeEvent.type === 'disco' ? 'disco' : 'normal');
      }
    }

    // Random events
    if (STATE.activeEvent) {
      STATE.activeEvent.timer -= dt;
      if (STATE.activeEvent.type === 'duckRain' && Math.random() < dt * 3.1) {
        rainDucks.push({
          x: 120 + Math.random() * (viewW - 100),
          y: -35,
          vx: -STATE.speed * 0.25,
          vy: 150 + Math.random() * 90,
          rot: (Math.random() - 0.5) * 0.8,
          vr: (Math.random() - 0.5) * 3.5,
          collected: false
        });
      }
      if (STATE.activeEvent.type === 'cheeseWind') {
        for (const cp of cheesePuffs) {
          cp.x -= (STATE.speed * 0.95) * wdt;
          cp.rot += dt * 4;
          if (cp.x < -30) { cp.x = viewW + 40; cp.y = 60 + Math.random() * (groundY - 90); }
        }
      }
      if (STATE.activeEvent.type === 'disco') {
        STATE.discoAngle += dt * 2.4;
      }
      if (STATE.activeEvent.type === 'granny') {
        STATE.grannyX = lerp(STATE.grannyX, Math.max(28, player.x - 86), dt * 2.2);
      }
      if (STATE.activeEvent.timer <= 0) {
        const old = STATE.activeEvent.type;
        STATE.activeEvent = null;
        if (old === 'disco') {
          player.glasses = false;
          AudioEngine.setTempoMode(player.turboTimer > 0 ? 'turbo' : 'normal');
        }
      }
    } else {
      STATE.nextEventIn -= dt;
      if (STATE.nextEventIn <= 0) {
        triggerRandomEvent(false);
        STATE.nextEventIn = 18 + Math.random() * 11;
      }
      STATE.grannyX = lerp(STATE.grannyX, -150, dt * 1.5);
    }

    // Rare prop animations
    if (STATE.ufo) {
      STATE.ufo.timer -= dt;
      const targetX = viewW * 0.62;
      if (STATE.ufo.timer > 2.2) STATE.ufo.x = lerp(STATE.ufo.x, targetX, dt * 1.6);
      else STATE.ufo.x += 260 * dt;
      STATE.ufo.cowY = groundY - 12 - Math.max(0, (10 - STATE.ufo.timer) * 28);
      if (Math.random() < dt * 2.4 && STATE.ufo.timer > 2.5) {
        coins.push({ x: STATE.ufo.x + (Math.random() - 0.5) * 40, y: STATE.ufo.y + 30, r: 14, collected: false, bob: 0, val: 2 });
      }
      if (STATE.ufo.timer <= 0) STATE.ufo = null;
    }
    if (STATE.goldenToilet) {
      STATE.goldenToilet.x -= 130 * dt;
      STATE.goldenToilet.y = groundY - 175 + Math.sin(STATE.time * 6) * 28;
      STATE.goldenToilet.timer -= dt;
      if (Math.random() < dt * 7) {
        coins.push({ x: STATE.goldenToilet.x + 25, y: STATE.goldenToilet.y + 20, r: 13, collected: false, bob: 0, val: 2 });
      }
      if (STATE.goldenToilet.timer <= 0 || STATE.goldenToilet.x < -120) STATE.goldenToilet = null;
    }
    if (STATE.dinoCameo) {
      STATE.dinoCameo.x -= 95 * dt;
      STATE.dinoCameo.phase += dt * 10;
      if (STATE.dinoCameo.x < -140) STATE.dinoCameo = null;
    }

    // Random funny speech bubble thoughts
    STATE.lastSpeechTimer -= dt;
    if (STATE.lastSpeechTimer <= 0 && player.bubbleTimer <= 0) {
      STATE.lastSpeechTimer = 9 + Math.random() * 8;
      if (Math.random() < 0.72) sayBubble(pick(RANDOM_THOUGHTS), 1.85);
    }

    // Player physics
    player.x = playerX;
    if (player.jumpBuffer > 0) player.jumpBuffer -= dt;
    if (player.onGround) {
      player.coyoteTimer = COYOTE_TIME;
    } else if (player.coyoteTimer > 0) {
      player.coyoteTimer -= dt;
    }
    tryConsumeJump();

    if (player.sliding) {
      player.slideTimer -= dt;
      if (player.slideTimer <= 0 && !player.slideHeld) {
        player.sliding = false;
        player.squashX = 0.85;
        player.squashY = 1.18;
      }
    }

    if (!player.onGround) {
      player.vy += GRAVITY * wdt;
      player.y += player.vy * wdt;
      if (player.y >= groundY) {
        player.y = groundY;
        const wasFast = player.vy > 750;
        player.vy = 0;
        player.onGround = true;
        player.jumpsUsed = 0;
        player.squashX = wasFast ? 1.42 : 1.24;
        player.squashY = wasFast ? 0.62 : 0.78;
        if (wasFast) STATE.shake = Math.max(STATE.shake, 7);
        spawnBurst(player.x, groundY - 2, '#f0ead8', wasFast ? 9 : 4, wasFast ? 190 : 100);
      }
    }

    player.squashX = lerp(player.squashX, player.sliding ? 1.28 : 1, dt * 13);
    player.squashY = lerp(player.squashY, player.sliding ? 0.68 : 1, dt * 13);
    player.runCycle += wdt * (10 + (STATE.speed / BASE_SPEED) * 7);

    player.blinkTimer -= dt;
    if (player.blinkTimer <= 0) {
      player.blinking = !player.blinking;
      player.blinkTimer = player.blinking ? 0.12 : 2 + Math.random() * 2.5;
    }
    if (player.exprTimer > 0) {
      player.exprTimer -= dt;
      if (player.exprTimer <= 0) {
        player.expr = player.glasses || player.turboTimer > 0 ? 'cool' : 'smile';
      }
    }
    if (player.bubbleTimer > 0) player.bubbleTimer -= dt;

    player.trailTimer -= dt;
    if (player.trailTimer <= 0) {
      player.trailTimer = player.turboTimer > 0 ? 0.025 : 0.065;
      spawnTrailParticle();
    }

    // Spawners
    STATE.nextSpawnIn -= wdt;
    if (STATE.nextSpawnIn <= 0) spawnObstacle();

    STATE.nextCoinIn -= wdt;
    if (STATE.nextCoinIn <= 0) spawnCoinPattern();

    STATE.nextPowerupIn -= dt;
    if (STATE.nextPowerupIn <= 0) spawnPowerup();

    // Update Obstacles & Collisions
    const pb = getPlayerHitbox();
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const o = obstacles[i];
      o.bob += dt * 7;

      if (o.yeeted) {
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        o.vy += 980 * dt;
        o.rot += o.vr * dt;
        if (o.y > groundY + 180 || o.x > viewW + 250 || o.x < -250) obstacles.splice(i, 1);
        continue;
      }

      o.x -= (STATE.speed + o.extraSpeed) * wdt;
      if (o.telegraph && o.x < viewW + 60) {
        if (!o.honked && (o.type === 'car' || o.type === 'scooter')) {
          AudioEngine.playSfx('honk');
          o.honked = true;
        }
        o.telegraph = 0;
      }

      // Close call check
      if (!o.passed && o.x + o.w * 0.5 < player.x - 10) {
        o.passed = true;
        if (o.type !== 'whoopee') {
          const dy = Math.abs((o.y - o.h * 0.5) - (pb.y + pb.h * 0.5));
          if (dy < 82 && !o.closeCalled) {
            o.closeCalled = true;
            STATE.combo = Math.min(4, STATE.combo + 1);
            STATE.comboTimer = 4.2;
            STATE.bonusScore += 15 * STATE.combo;
            STATE.score += 15 * STATE.combo;
            STATE.closeCallsRun++;
            addPopup(player.x + 12, player.y - 84, `${pick(CLOSE_CALL_WORDS)} +${15 * STATE.combo}`, '#38d989', 1.05, 0.8);
            AudioEngine.playSfx('closeCall');
            bumpQuest('closeCalls', 1);
          }
        }
      }

      // Collision box (inset for fairness)
      const ox = o.x - o.w * 0.39;
      const oy = o.y - o.h + 5;
      const ow = o.w * 0.78;
      const oh = Math.max(12, o.h - 8);
      const hit = pb.x < ox + ow && pb.x + pb.w > ox && pb.y < oy + oh && pb.y + pb.h > oy;

      if (hit) {
        if (o.type === 'whoopee') {
          if (!o.used) {
            o.used = true;
            player.vy = SPRING_JUMP_VEL * 1.05;
            player.onGround = false;
            player.jumpsUsed = 1;
            player.squashX = 0.7;
            player.squashY = 1.38;
            player.expr = 'cool';
            player.exprTimer = 0.9;
            AudioEngine.playSfx('boing');
            addPopup(o.x, o.y - 50, 'PRRRT!!', '#ff70a6', 1.25, 0.95);
            spawnBurst(o.x, o.y - 8, ['#ff70a6', '#ffd23f', '#ffffff'], 12, 220);
            sayBubble('EXCUSE ME?!', 1.5);
          }
        } else if (o.type === 'glue') {
          if (player.turboTimer > 0) {
            yeetObstacle(o);
          } else if (player.glueTimer <= 0) {
            player.glueTimer = 1.35;
            sayBubble('EW STICKY!!', 1.2);
            addPopup(o.x, o.y - 36, 'STUCK!', '#ff922b', 1.0, 0.8);
            AudioEngine.playSfx('bonk');
            vibrate(25);
          }
        } else if (player.turboTimer > 0) {
          yeetObstacle(o);
          STATE.score += 35;
          addPopup(o.x, o.y - 52, 'YEET! +35', '#ffd23f', 1.15, 0.85);
          STATE.shake = Math.max(STATE.shake, 6);
          AudioEngine.playSfx('bonk');
        } else if (player.shield) {
          player.shield = false;
          yeetObstacle(o);
          STATE.shake = 12;
          STATE.hitStop = 0.05;
          AudioEngine.playSfx('shieldBreak');
          addPopup(player.x, player.y - 76, 'DENIED!', '#38d989', 1.3, 1.0);
          spawnBurst(player.x, player.y - 34, ['#39b8ff', '#ffffff', '#38d989'], 18, 290);
          vibrate(40);
          sayBubble('Plot armor saved me!', 1.5);
        } else {
          triggerGameOver(o);
          return;
        }
      }

      if (o.x < -160) obstacles.splice(i, 1);
    }

    // Update Coins (with Magnet & 2x event bonus)
    const coinMult = (STATE.activeEvent && STATE.activeEvent.type === 'disco' ? 2 : 1) * (player.springTimer > 0 ? 2 : 1);
    for (let i = coins.length - 1; i >= 0; i--) {
      const c = coins[i];
      c.bob += dt * 6;
      if (player.magnetTimer > 0) {
        const dx = player.x - c.x;
        const dy = (player.y - 38) - c.y;
        const d = Math.hypot(dx, dy);
        if (d < 290 && d > 1) {
          const pull = 620 * dt;
          c.x += (dx / d) * pull;
          c.y += (dy / d) * pull;
        } else {
          c.x -= STATE.speed * wdt;
        }
      } else {
        c.x -= STATE.speed * wdt;
      }

      const d = Math.hypot(c.x - player.x, c.y - (player.y - (player.sliding ? 22 : 38)));
      if (d < c.r + (player.sliding ? 28 : 31)) {
        const gain = c.val * coinMult;
        STATE.runCoins += gain;
        STATE.score += 10 * gain;
        AudioEngine.playSfx('coin', STATE.runCoins);
        spawnBurst(c.x, c.y, '#ffd23f', 4, 110, 'star');
        bumpQuest('coinsRun', gain);
        coins.splice(i, 1);
        continue;
      }
      if (c.x < -50) coins.splice(i, 1);
    }

    // Update Rain Ducks (Bonus collectible!)
    for (let i = rainDucks.length - 1; i >= 0; i--) {
      const dk = rainDucks[i];
      dk.x += dk.vx * wdt;
      dk.y += dk.vy * wdt;
      dk.rot += dk.vr * wdt;
      if (dk.y > groundY - 14) { dk.y = groundY - 14; dk.vy = -80; }
      const d = Math.hypot(dk.x - player.x, dk.y - (player.y - 38));
      if (d < 44) {
        STATE.runCoins += 5 * coinMult;
        STATE.score += 50;
        AudioEngine.playSfx('duck');
        addPopup(dk.x, dk.y - 24, `QUACK! +${5 * coinMult}$`, '#ffd23f', 1.1, 0.9);
        spawnBurst(dk.x, dk.y, ['#ffd23f', '#ffffff'], 8, 170);
        unlockAchievement('duck_lover');
        rainDucks.splice(i, 1);
        continue;
      }
      if (dk.x < -60) rainDucks.splice(i, 1);
    }

    // Update Powerups
    for (let i = powerups.length - 1; i >= 0; i--) {
      const pw = powerups[i];
      pw.bob += dt * 5;
      pw.x -= STATE.speed * wdt;
      const d = Math.hypot(pw.x - player.x, pw.y - (player.y - 38));
      if (d < pw.r + 32) {
        applyPowerup(pw.type);
        powerups.splice(i, 1);
        continue;
      }
      if (pw.x < -60) powerups.splice(i, 1);
    }

    updateParticles(dt);
    updateHud();

    // Record snapshot every 2 frames for instant replay
    replayTick++;
    if (replayTick % 2 === 0) captureReplaySnapshot();
  }

  function yeetObstacle(ob) {
    ob.yeeted = true;
    ob.vx = 360 + Math.random() * 240;
    ob.vy = -520 - Math.random() * 180;
    ob.vr = (Math.random() > 0.5 ? 1 : -1) * 14;
    spawnBurst(ob.x, ob.y - 25, ['#ffd23f', '#ff5a5f', '#ffffff'], 10, 240, 'star');
  }

  function applyPowerup(type) {
    AudioEngine.playSfx('powerup');
    bumpQuest('powerups', 1);
    spawnBurst(player.x, player.y - 38, ['#ffd23f', '#38d989', '#ffffff'], 14, 240, 'star');
    if (type === 'shield') {
      player.shield = true;
      sayBubble('Plot armor active!', 1.5);
      addPopup(player.x, player.y - 84, 'SHIELD!', '#38d989', 1.2);
    } else if (type === 'magnet') {
      player.magnetTimer = 8;
      sayBubble('Give me the coins!', 1.5);
      addPopup(player.x, player.y - 84, 'MAGNET!', '#ff5a5f', 1.2);
    } else if (type === 'turbo') {
      player.turboTimer = 4.5;
      player.expr = 'cool';
      player.exprTimer = 4.5;
      AudioEngine.setTempoMode('turbo');
      sayBubble('SPICY TACO BOOST!!', 1.8);
      addPopup(player.x, player.y - 84, 'TURBO!!', '#ff922b', 1.3);
    } else if (type === 'spring') {
      player.springTimer = 7;
      sayBubble('Boing mode!', 1.5);
      addPopup(player.x, player.y - 84, 'SPRING 2×!', '#ffd23f', 1.2);
    } else if (type === 'slowmo') {
      player.slowmoTimer = 4.5;
      sayBubble('999ms PING!!', 1.5);
      addPopup(player.x, player.y - 84, 'SLOW-MO!', '#39b8ff', 1.2);
    }
    vibrate(25);
  }

  function updateDying(dt) {
    if (STATE.hitStop > 0) {
      STATE.hitStop -= dt;
      return;
    }
    STATE.deathTimer -= dt;
    if (STATE.shake > 0) STATE.shake = Math.max(0, STATE.shake - dt * 32);

    for (const p of ragdollParts) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 1280 * dt;
      p.rot += p.vr * dt;
      const floor = groundY - (p.r || 10);
      if (p.y > floor) {
        p.y = floor;
        p.vy = -p.vy * 0.48;
        p.vx *= 0.72;
        p.vr *= 0.75;
      }
    }
    updateParticles(dt);

    replayTick++;
    if (replayTick % 2 === 0) captureReplaySnapshot();

    if (STATE.deathTimer <= 0) {
      showGameOverModal();
    }
  }

  function updateReplay(dt) {
    if (replayPauseFlash > 0) {
      replayPauseFlash -= dt;
      return;
    }
    const prevIdx = Math.floor(replayCursor);
    replayCursor += dt * 30 * replaySpeed;
    const curIdx = Math.floor(replayCursor);
    if (prevIdx < replayImpactIndex && curIdx >= replayImpactIndex) {
      replayPauseFlash = 0.52;
      AudioEngine.playSfx('bonk');
    }
    if (replayCursor >= replayBuffer.length - 1) {
      replayCursor = 0;
    }
  }

  /* -----------------------------------------------------------------------
     15. PROCEDURAL CARTOON RENDERING
     ----------------------------------------------------------------------- */
  function drawSkyAndScenery(c, scrollX, biomeIdx) {
    const b = BIOMES[biomeIdx % BIOMES.length];
    const grad = c.createLinearGradient(0, 0, 0, groundY);
    grad.addColorStop(0, b.skyTop);
    grad.addColorStop(1, b.skyBot);
    c.fillStyle = grad;
    c.fillRect(0, 0, viewW, viewH);

    // Disco lights overlay!
    if (STATE.activeEvent && STATE.activeEvent.type === 'disco' && STATE.mode === 'playing') {
      c.save();
      const colors = ['rgba(255,90,95,0.22)', 'rgba(255,210,63,0.22)', 'rgba(56,217,137,0.22)', 'rgba(57,184,255,0.22)'];
      for (let i = 0; i < 4; i++) {
        const ang = STATE.discoAngle + i * (Math.PI / 2);
        c.fillStyle = colors[i];
        c.beginPath();
        c.moveTo(viewW * 0.5, 0);
        c.lineTo(viewW * 0.5 + Math.sin(ang) * 420 - 80, groundY);
        c.lineTo(viewW * 0.5 + Math.sin(ang) * 420 + 80, groundY);
        c.closePath();
        c.fill();
      }
      // Hanging disco ball
      c.strokeStyle = INK;
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(viewW * 0.5, 0); c.lineTo(viewW * 0.5, 58); c.stroke();
      c.fillStyle = '#e2e8f0';
      c.beginPath(); c.arc(viewW * 0.5, 76, 22, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(viewW * 0.5 - 7, 70, 5, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    // Night stars
    if (b.starAlpha > 0 || STATE.ufo) {
      const sa = STATE.ufo ? 0.9 : b.starAlpha;
      c.save();
      for (const st of stars) {
        const alpha = sa * (0.55 + Math.sin(STATE.time * 3 + st.tw) * 0.45);
        c.fillStyle = `rgba(255,252,220,${alpha.toFixed(2)})`;
        c.beginPath();
        c.arc(((st.x - scrollX * 0.02) % viewW + viewW) % viewW, st.y, st.r, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();
    }

    // Sun / Moon with goofy smiley face!
    const sunX = viewW - 110;
    const sunY = Math.max(76, groundY * 0.22);
    c.save();
    c.fillStyle = b.sunGlow;
    c.globalAlpha = 0.35;
    c.beginPath(); c.arc(sunX, sunY, 58, 0, Math.PI * 2); c.fill();
    c.globalAlpha = 1;
    c.fillStyle = b.sun;
    c.strokeStyle = INK;
    c.lineWidth = 3;
    c.beginPath(); c.arc(sunX, sunY, 36, 0, Math.PI * 2); c.fill(); c.stroke();
    // Little chill face on the sun
    c.fillStyle = INK;
    c.beginPath(); c.arc(sunX - 10, sunY - 4, 3, 0, Math.PI * 2); c.arc(sunX + 10, sunY - 4, 3, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(sunX, sunY + 3, 9, 0.2, Math.PI - 0.2); c.stroke();
    c.restore();

    // Puffy cel-shaded clouds distributed across full sky height
    for (const cl of clouds) {
      c.save();
      c.translate(cl.x, cl.yRatio * groundY);
      c.scale(cl.s, cl.s);
      c.fillStyle = '#ffffff';
      c.strokeStyle = 'rgba(29,35,48,0.62)';
      c.lineWidth = 2.4;
      c.beginPath();
      c.arc(0, 0, 22, Math.PI * 0.5, Math.PI * 1.5);
      c.arc(22, -12, 24, Math.PI, Math.PI * 1.9);
      c.arc(48, 0, 20, Math.PI * 1.5, Math.PI * 0.5);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
    }

    // Whimsical drifting hot air balloon (fills upper-mid sky nicely on mobile portrait)
    const balX = ((viewW + 180) - ((STATE.time * 14 + scrollX * 0.03) % (viewW + 300)));
    const balY = groundY * 0.42 + Math.sin(STATE.time * 1.1) * 14;
    c.save();
    c.translate(balX, balY);
    c.strokeStyle = 'rgba(29,35,48,0.75)';
    c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(-7, 16); c.lineTo(-5, 29); c.moveTo(7, 16); c.lineTo(5, 29); c.stroke();
    c.fillStyle = '#c9935a';
    c.fillRect(-7, 29, 14, 10); c.strokeRect(-7, 29, 14, 10);
    c.fillStyle = '#ff5a5f';
    c.beginPath(); c.arc(0, -4, 24, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#ffd23f';
    c.beginPath(); c.ellipse(0, -4, 11, 24, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.restore();

    // UFO Abduction rare prop
    if (STATE.ufo) {
      const u = STATE.ufo;
      c.save();
      // Tractor beam
      const bg = c.createLinearGradient(u.x, u.y + 12, u.x, groundY);
      bg.addColorStop(0, 'rgba(110, 255, 195, 0.55)');
      bg.addColorStop(1, 'rgba(110, 255, 195, 0.08)');
      c.fillStyle = bg;
      c.beginPath();
      c.moveTo(u.x - 18, u.y + 16);
      c.lineTo(u.x + 18, u.y + 16);
      c.lineTo(u.x + 68, groundY);
      c.lineTo(u.x - 68, groundY);
      c.closePath();
      c.fill();
      // Tiny cow being abducted inside beam!
      if (u.cowY > u.y + 30) {
        drawMiniCow(c, u.x, u.cowY, 0.52);
      }
      // Saucer dome & lights
      c.translate(u.x, u.y);
      c.fillStyle = '#7ef9ff';
      c.strokeStyle = INK;
      c.lineWidth = 3;
      c.beginPath(); c.arc(0, -4, 24, Math.PI, 0); c.fill(); c.stroke();
      c.fillStyle = '#cbd5e1';
      c.beginPath(); c.ellipse(0, 6, 48, 16, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      for (let i = -2; i <= 2; i++) {
        c.fillStyle = (Math.floor(STATE.time * 8) + i) % 2 === 0 ? '#ffd23f' : '#ff5a5f';
        c.beginPath(); c.arc(i * 16, 8, 4.2, 0, Math.PI * 2); c.fill();
      }
      c.restore();
    }

    // Distant rolling hills
    c.save();
    c.fillStyle = b.hillFar;
    c.strokeStyle = INK;
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(-10, groundY);
    for (let x = -10; x <= viewW + 40; x += 40) {
      const h = 76 + Math.sin((x + scrollX * 0.09) * 0.0065) * 34 + Math.cos((x + scrollX * 0.09) * 0.015) * 14;
      c.lineTo(x, groundY - h);
    }
    c.lineTo(viewW + 40, groundY);
    c.closePath();
    c.fill();
    c.stroke();

    // Party Dino horizon cameo!
    if (STATE.dinoCameo) {
      const d = STATE.dinoCameo;
      c.save();
      c.translate(d.x, groundY - 58 + Math.abs(Math.sin(d.phase)) * -12);
      c.fillStyle = '#43d17a';
      c.strokeStyle = INK;
      c.lineWidth = 2.6;
      // blocky goofy dino body
      c.fillRect(-18, -22, 30, 26); c.strokeRect(-18, -22, 30, 26);
      c.fillRect(-2, -46, 28, 26); c.strokeRect(-2, -46, 28, 26);
      c.fillRect(-34, -12, 18, 12); c.strokeRect(-34, -12, 18, 12);
      c.fillStyle = INK; c.fillRect(14, -40, 4, 4);
      // Party hat!
      c.fillStyle = '#ff5a5f';
      c.beginPath(); c.moveTo(4, -46); c.lineTo(12, -68); c.lineTo(20, -46); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffd23f';
      c.beginPath(); c.arc(12, -68, 4, 0, Math.PI * 2); c.fill(); c.stroke();
      c.restore();
    }

    // Nearer hill strip
    c.fillStyle = b.hillNear;
    c.beginPath();
    c.moveTo(-10, groundY);
    for (let x = -10; x <= viewW + 40; x += 34) {
      const h = 38 + Math.sin((x + scrollX * 0.16) * 0.011 + 2) * 18;
      c.lineTo(x, groundY - h);
    }
    c.lineTo(viewW + 40, groundY);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();

    // Cartoon neighborhood houses
    for (const bd of buildings) {
      const by = groundY - 22 - bd.h;
      c.save();
      c.strokeStyle = INK;
      c.lineWidth = 2.5;
      if (bd.chimney) {
        c.fillStyle = '#d47c6a';
        c.fillRect(bd.x + bd.w * 0.72, by - 22, 16, 24);
        c.strokeRect(bd.x + bd.w * 0.72, by - 22, 16, 24);
      }
      c.fillStyle = bd.color;
      c.fillRect(bd.x, by, bd.w, bd.h + 14);
      c.strokeRect(bd.x, by, bd.w, bd.h + 14);
      // Roof
      c.fillStyle = bd.roof;
      c.beginPath();
      c.moveTo(bd.x - 8, by + 2);
      c.lineTo(bd.x + bd.w * 0.5, by - 26);
      c.lineTo(bd.x + bd.w + 8, by + 2);
      c.closePath();
      c.fill();
      c.stroke();
      if (bd.windows) {
        c.fillStyle = b.starAlpha > 0.5 ? '#ffe36e' : '#a7e2ff';
        const cols = Math.max(1, Math.floor((bd.w - 22) / 30));
        for (let wx = 0; wx < cols; wx++) {
          c.fillRect(bd.x + 14 + wx * 28, by + 18, 16, 18);
          c.strokeRect(bd.x + 14 + wx * 28, by + 18, 16, 18);
        }
      }
      c.restore();
    }

    // Silly Meme Billboards
    for (const bb of billboards) {
      c.save();
      const bx = bb.x, by = groundY - 128;
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      c.fillStyle = '#735a42';
      c.fillRect(bx + 20, by + 44, 9, 76); c.strokeRect(bx + 20, by + 44, 9, 76);
      c.fillRect(bx + 104, by + 44, 9, 76); c.strokeRect(bx + 104, by + 44, 9, 76);
      roundedRectPath(c, bx, by, 134, 48, 8);
      c.fillStyle = bb.bg;
      c.fill(); c.stroke();
      c.fillStyle = INK;
      c.font = '900 13px "Fredoka", "Trebuchet MS", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(bb.text, bx + 67, by + 24);
      c.restore();
    }

    // Golden Toilet rare prop
    if (STATE.goldenToilet) {
      const gt = STATE.goldenToilet;
      c.save();
      c.translate(gt.x, gt.y);
      c.strokeStyle = INK;
      c.lineWidth = 3;
      // Rocket flame behind!
      c.fillStyle = '#ff922b';
      c.beginPath(); c.moveTo(22, 6); c.lineTo(54 + Math.random() * 14, 12); c.lineTo(22, 22); c.closePath(); c.fill();
      c.fillStyle = '#ffd23f';
      roundedRectPath(c, -26, -10, 48, 28, 12); c.fill(); c.stroke();
      roundedRectPath(c, 4, -36, 20, 36, 5); c.fill(); c.stroke();
      c.fillStyle = '#fff9d6';
      c.beginPath(); c.ellipse(-6, -10, 18, 6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.restore();
    }

    // Grass trim, sidewalk curb, road, dashes
    c.fillStyle = b.grass;
    c.fillRect(0, groundY - 22, viewW, 22);
    c.strokeStyle = INK;
    c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, groundY - 22); c.lineTo(viewW, groundY - 22); c.stroke();

    c.fillStyle = b.curb;
    c.fillRect(0, groundY - 8, viewW, 12);
    c.beginPath(); c.moveTo(0, groundY - 8); c.lineTo(viewW, groundY - 8); c.stroke();

    c.fillStyle = b.road;
    c.fillRect(0, groundY + 4, viewW, viewH - groundY);
    c.beginPath(); c.moveTo(0, groundY + 4); c.lineTo(viewW, groundY + 4); c.stroke();

    // Moving asphalt dashes
    const dashStep = 76;
    const off = -(scrollX % dashStep);
    c.fillStyle = b.stripe;
    for (let x = off - dashStep; x < viewW + dashStep; x += dashStep) {
      roundedRectPath(c, x, groundY + 26, 40, 8, 4);
      c.fill();
    }
    // Lower sidewalk stripe depth
    c.fillStyle = 'rgba(0,0,0,0.16)';
    c.fillRect(0, groundY + 56, viewW, viewH - groundY);
  }

  function drawMiniCow(c, x, y, sc = 1) {
    c.save();
    c.translate(x, y);
    c.scale(sc, sc);
    c.strokeStyle = INK;
    c.lineWidth = 3.5;
    c.fillStyle = '#ffffff';
    roundedRectPath(c, -40, -56, 78, 46, 18); c.fill(); c.stroke();
    // spots
    c.fillStyle = INK;
    c.beginPath(); c.ellipse(-16, -38, 12, 9, 0.3, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(14, -26, 10, 8, -0.4, 0, Math.PI * 2); c.fill();
    // pink udder
    c.fillStyle = '#ffadc6';
    c.beginPath(); c.ellipse(8, -10, 12, 7, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // legs
    c.fillStyle = '#ffffff';
    for (const lx of [-28, -10, 14, 26]) {
      c.fillRect(lx, -14, 9, 14); c.strokeRect(lx, -14, 9, 14);
    }
    // head
    c.fillStyle = '#ffffff';
    roundedRectPath(c, -56, -70, 34, 30, 10); c.fill(); c.stroke();
    c.fillStyle = '#ffb3c6';
    roundedRectPath(c, -58, -50, 26, 14, 7); c.fill(); c.stroke();
    // googly eyes
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(-46, -60, 6, 0, Math.PI * 2); c.arc(-32, -60, 5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = INK;
    c.beginPath(); c.arc(-47, -59, 2.5, 0, Math.PI * 2); c.arc(-31, -61, 2.3, 0, Math.PI * 2); c.fill();
    // tiny horns
    c.fillStyle = '#ffd23f';
    c.beginPath(); c.moveTo(-48, -70); c.lineTo(-54, -81); c.lineTo(-42, -70); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-32, -70); c.lineTo(-27, -81); c.lineTo(-25, -70); c.fill(); c.stroke();
    c.restore();
  }

  function drawObstacle(c, o) {
    c.save();
    c.translate(o.x, o.y);
    if (o.yeeted) {
      c.translate(0, -o.h * 0.5);
      c.rotate(o.rot);
      c.translate(0, o.h * 0.5);
    }
    c.strokeStyle = INK;
    c.lineWidth = 3;

    // Ground shadow for ground hazards
    if (!o.yeeted && ['banana', 'cones', 'dog', 'cow', 'car', 'scooter', 'rake', 'whoopee'].includes(o.type)) {
      c.fillStyle = 'rgba(29,35,48,0.22)';
      c.beginPath();
      c.ellipse(0, 3, o.w * 0.45, 7, 0, 0, Math.PI * 2);
      c.fill();
    }

    switch (o.type) {
      case 'banana':
        c.fillStyle = '#ffe033';
        c.beginPath();
        c.moveTo(-24, -2);
        c.quadraticCurveTo(-8, -26, 2, -26);
        c.quadraticCurveTo(14, -26, 24, -2);
        c.quadraticCurveTo(10, -10, 2, -14);
        c.quadraticCurveTo(-8, -10, -24, -2);
        c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#fff9c4';
        c.beginPath();
        c.moveTo(-10, -4); c.quadraticCurveTo(0, -16, 12, -3); c.lineTo(0, -1); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#6b4226';
        c.fillRect(-3, -30, 6, 6); c.strokeRect(-3, -30, 6, 6);
        // playful glint
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(10, -20, 3, 0, Math.PI * 2); c.fill();
        break;

      case 'cones': {
        const cnt = o.count || 1;
        const startX = -((cnt - 1) * 26) / 2;
        for (let i = 0; i < cnt; i++) {
          const cx = startX + i * 26;
          c.fillStyle = '#ff7b00';
          c.fillRect(cx - 14, -6, 28, 7); c.strokeRect(cx - 14, -6, 28, 7);
          c.beginPath();
          c.moveTo(cx - 11, -6); c.lineTo(cx - 3, -40); c.lineTo(cx + 3, -40); c.lineTo(cx + 11, -6);
          c.closePath(); c.fill(); c.stroke();
          c.fillStyle = '#ffffff';
          c.beginPath();
          c.moveTo(cx - 7, -18); c.lineTo(cx - 5, -26); c.lineTo(cx + 5, -26); c.lineTo(cx + 7, -18);
          c.closePath(); c.fill(); c.stroke();
        }
        break;
      }

      case 'rake':
        // wooden handle pointing up at scary angle
        c.save();
        c.rotate(-0.32);
        c.fillStyle = '#d49a57';
        roundedRectPath(c, -28, -14, 58, 8, 4); c.fill(); c.stroke();
        c.restore();
        // iron tines
        c.fillStyle = '#7c8798';
        roundedRectPath(c, -22, -14, 10, 16, 3); c.fill(); c.stroke();
        c.fillStyle = '#ffd23f';
        c.beginPath(); c.arc(18, -28, 4, 0, Math.PI * 2); c.fill();
        break;

      case 'glue':
        c.fillStyle = '#9aa5b4';
        c.beginPath();
        c.ellipse(0, -2, 38, 10, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#cbd5e1';
        c.beginPath();
        c.ellipse(-10, -4, 14, 4, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = INK;
        c.font = '900 10px "Fredoka", sans-serif';
        c.textAlign = 'center';
        c.fillText('WET!', 0, -16);
        break;

      case 'whoopee': {
        const squish = o.used ? 0.5 : 1 + Math.sin(o.bob) * 0.08;
        c.scale(1, squish);
        c.fillStyle = '#ff70a6';
        c.beginPath();
        c.ellipse(0, -10, 29, 13, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#ff99c2';
        c.beginPath();
        c.ellipse(-5, -14, 16, 5, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffd23f';
        c.font = '900 11px "Fredoka", sans-serif';
        c.textAlign = 'center';
        c.fillText('▲', 0, -28);
        break;
      }

      case 'dog': {
        const hop = Math.abs(Math.sin(o.bob * 1.4)) * -8;
        c.translate(0, hop);
        // body
        c.fillStyle = '#e08b43';
        roundedRectPath(c, -22, -36, 48, 28, 12); c.fill(); c.stroke();
        // wagging tail
        c.beginPath(); c.moveTo(24, -30); c.lineTo(36, -42 + Math.sin(o.bob * 4) * 6); c.stroke();
        // legs
        c.fillStyle = '#cc7633';
        c.fillRect(-16, -12, 9, 14); c.strokeRect(-16, -12, 9, 14);
        c.fillRect(10, -12, 9, 14); c.strokeRect(10, -12, 9, 14);
        // red bandana
        c.fillStyle = '#ff5a5f';
        c.beginPath(); c.moveTo(-22, -26); c.lineTo(-4, -22); c.lineTo(-14, -8); c.closePath(); c.fill(); c.stroke();
        // angry head
        c.fillStyle = '#e08b43';
        c.beginPath(); c.arc(-20, -34, 18, 0, Math.PI * 2); c.fill(); c.stroke();
        // ears
        c.fillStyle = '#9c5221';
        c.beginPath(); c.ellipse(-8, -46, 6, 11, 0.35, 0, Math.PI * 2); c.fill(); c.stroke();
        // angry brow & eye
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(-26, -37, 5, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = INK;
        c.beginPath(); c.arc(-28, -37, 2.3, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.moveTo(-34, -44); c.lineTo(-20, -40); c.stroke();
        // snout & bark teeth
        c.fillStyle = '#ffd5b5';
        roundedRectPath(c, -40, -33, 18, 12, 5); c.fill(); c.stroke();
        c.fillStyle = '#ff5a5f';
        c.beginPath(); c.ellipse(-34, -22, 4, 5, 0, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'cow':
        drawMiniCow(c, 0, 0, 1);
        break;

      case 'scooter': {
        // wheels
        c.fillStyle = '#2d3748';
        c.beginPath(); c.arc(-24, -12, 12, 0, Math.PI * 2); c.arc(24, -12, 12, 0, Math.PI * 2); c.fill(); c.stroke();
        // body
        c.fillStyle = '#38d989';
        roundedRectPath(c, -30, -30, 58, 18, 8); c.fill(); c.stroke();
        // delivery box!
        c.fillStyle = '#ffd23f';
        roundedRectPath(c, 4, -60, 32, 30, 6); c.fill(); c.stroke();
        c.fillStyle = '#ff5a5f';
        c.font = '900 10px "Fredoka", sans-serif';
        c.textAlign = 'center';
        c.fillText('PIZZA', 20, -42);
        // handlebar & driver helmet
        c.beginPath(); c.moveTo(-22, -26); c.lineTo(-26, -54); c.stroke();
        c.fillStyle = '#ff5a5f';
        c.beginPath(); c.arc(-10, -54, 12, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#a7e2ff';
        c.fillRect(-21, -58, 10, 7); c.strokeRect(-21, -58, 10, 7);
        break;
      }

      case 'car': {
        const bounce = Math.sin(o.bob * 2.2) * 2;
        c.translate(0, bounce);
        c.fillStyle = o.color || '#ff5a5f';
        roundedRectPath(c, -56, -42, 112, 32, 11); c.fill(); c.stroke();
        roundedRectPath(c, -28, -68, 62, 30, 12); c.fill(); c.stroke();
        // windows
        c.fillStyle = '#b9eeff';
        roundedRectPath(c, -21, -62, 24, 18, 5); c.fill(); c.stroke();
        roundedRectPath(c, 7, -62, 21, 18, 5); c.fill(); c.stroke();
        // glowing headlight cone
        c.fillStyle = '#fff59d';
        c.beginPath(); c.arc(-53, -28, 7, 0, Math.PI * 2); c.fill(); c.stroke();
        // spinning wheels
        c.fillStyle = '#1d2330';
        for (const wx of [-32, 32]) {
          c.beginPath(); c.arc(wx, -11, 13, 0, Math.PI * 2); c.fill(); c.stroke();
          c.fillStyle = '#e2e8f0';
          c.beginPath(); c.arc(wx, -11, 5.5, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#1d2330';
        }
        break;
      }

      case 'pigeon': {
        const flap = Math.sin(o.bob * 2.8) * 14;
        c.translate(0, Math.sin(o.bob) * 5 - 16);
        c.fillStyle = '#9aa8ba';
        c.beginPath(); c.ellipse(0, 0, 22, 14, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        // wing
        c.fillStyle = '#6c7a8d';
        c.beginPath(); c.moveTo(-2, -2); c.lineTo(14, -18 + flap); c.lineTo(18, 2); c.closePath(); c.fill(); c.stroke();
        // head & angry eye
        c.fillStyle = '#53b888';
        c.beginPath(); c.arc(-18, -8, 10, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#ff922b';
        c.beginPath(); c.moveTo(-26, -8); c.lineTo(-36, -5); c.lineTo(-26, -2); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#ffd23f';
        c.beginPath(); c.arc(-21, -10, 3.6, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = INK;
        c.beginPath(); c.arc(-22, -10, 1.8, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'slipper': {
        // Spinning aerodynamic La Chancla!
        c.save();
        c.translate(0, -14);
        c.rotate(-STATE.time * 15);
        c.fillStyle = '#ff5a5f';
        c.beginPath(); c.ellipse(0, 0, 28, 12, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#ffffff';
        roundedRectPath(c, -8, -11, 18, 22, 8); c.fill(); c.stroke();
        c.restore();
        // speed streaks
        c.strokeStyle = 'rgba(255,90,95,0.8)';
        c.lineWidth = 3;
        c.beginPath(); c.moveTo(28, -18); c.lineTo(54, -18); c.moveTo(24, -8); c.lineTo(48, -8); c.stroke();
        break;
      }

      case 'pan': {
        c.save();
        c.translate(0, -14);
        c.rotate(Math.sin(STATE.time * 12) * 0.45);
        c.fillStyle = '#2d3748';
        roundedRectPath(c, 8, -5, 32, 10, 4); c.fill(); c.stroke();
        c.beginPath(); c.ellipse(-10, 0, 24, 15, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#4a5568';
        c.beginPath(); c.ellipse(-10, -2, 17, 9, 0, 0, Math.PI * 2); c.fill();
        c.restore();
        break;
      }

      case 'laundry': {
        // side poles extending up from ground
        c.fillStyle = '#8b5e3c';
        c.fillRect(-44, -22, 6, 68); c.strokeRect(-44, -22, 6, 68);
        c.fillRect(38, -22, 6, 68); c.strokeRect(38, -22, 6, 68);
        // rope
        c.beginPath(); c.moveTo(-42, -16); c.quadraticCurveTo(0, -6, 40, -16); c.stroke();
        // giant polka-dot undies!
        const sway = Math.sin(o.bob) * 4;
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.moveTo(-22, -14); c.lineTo(22, -14); c.lineTo(18 + sway, 14); c.lineTo(4 + sway, 14);
        c.lineTo(0 + sway, 3); c.lineTo(-4 + sway, 14); c.lineTo(-18 + sway, 14);
        c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#ff5a5f';
        c.beginPath(); c.arc(-9, -4, 4, 0, Math.PI * 2); c.arc(9, -2, 3.8, 0, Math.PI * 2); c.arc(0 + sway * 0.5, 4, 3, 0, Math.PI * 2); c.fill();
        break;
      }
    }

    c.restore();
  }

  function drawCharacter(c, x, y, ch, hat, opts = {}) {
    const {
      sliding = false,
      runCycle = 0,
      squashX = 1,
      squashY = 1,
      expr = 'smile',
      blinking = false,
      bigHead = false,
      glasses = false,
      coffee = false,
      shield = false,
      turbo = false,
      flip = false,
      onGround = true,
      scale = 1
    } = opts;

    c.save();
    c.translate(x, y);
    c.scale(scale * squashX, scale * squashY);
    if (flip) {
      c.translate(0, -38);
      c.rotate(Math.PI);
      c.translate(0, 38);
    }

    c.strokeStyle = INK;
    c.lineWidth = 3.2;
    c.lineCap = 'round';
    c.lineJoin = 'round';

    const swing = onGround && !sliding ? Math.sin(runCycle) : 0.7;
    const bounce = onGround && !sliding ? Math.abs(Math.cos(runCycle)) * -5 : 0;

    if (sliding) {
      c.translate(0, -14);
      // funny horizontal tummy-slide / dab slide pose
      c.fillStyle = ch.shorts;
      roundedRectPath(c, -30, -4, 28, 13, 6); c.fill(); c.stroke();
      c.fillStyle = ch.shoe;
      roundedRectPath(c, -36, -6, 13, 14, 5); c.fill(); c.stroke();
      // torso
      c.fillStyle = ch.shirt;
      roundedRectPath(c, -8, -14, 28, 22, 9); c.fill(); c.stroke();
      // flailing arms
      c.strokeStyle = ch.skin;
      c.lineWidth = 7;
      c.beginPath(); c.moveTo(4, -8); c.lineTo(-14, -22); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2.5;
      // head
      drawHead(c, 22, -16, ch, hat, expr, blinking, bigHead, glasses, false, 0);
      c.restore();
      return;
    }

    c.translate(0, bounce);

    // Back leg
    c.save();
    c.translate(-3, -24);
    c.rotate(-swing * 0.78);
    c.fillStyle = ch.shorts;
    roundedRectPath(c, -6, 0, 12, 18, 5); c.fill(); c.stroke();
    c.fillStyle = ch.shoe;
    roundedRectPath(c, -6, 14, 17, 10, 5); c.fill(); c.stroke();
    c.restore();

    // Back arm
    c.save();
    c.translate(-2, -46);
    c.rotate(swing * 0.85);
    c.fillStyle = ch.skin;
    roundedRectPath(c, -5, 0, 10, 19, 5); c.fill(); c.stroke();
    c.restore();

    // Cape for Disco Potato / Golden Noob
    if (ch.id === 'disco' || ch.id === 'gold') {
      c.fillStyle = ch.id === 'gold' ? '#ff5a5f' : '#39b8ff';
      c.beginPath();
      c.moveTo(-10, -48);
      c.quadraticCurveTo(-30, -32 + Math.sin(STATE.time * 12) * 8, -36, -16);
      c.lineTo(-8, -22);
      c.closePath(); c.fill(); c.stroke();
    }

    // Torso
    c.fillStyle = ch.shirt;
    roundedRectPath(c, -14, -50, 28, 30, 10); c.fill(); c.stroke();

    // Character torso details
    if (ch.id === 'chef') {
      c.fillStyle = '#ff9f43';
      c.beginPath(); c.ellipse(2, -32, 6, 4, 0.3, 0, Math.PI * 2); c.fill(); // soup stain!
    } else if (ch.id === 'alien') {
      c.fillStyle = '#ff5a5f';
      c.beginPath(); c.moveTo(0, -48); c.lineTo(5, -34); c.lineTo(0, -29); c.lineTo(-5, -34); c.closePath(); c.fill(); c.stroke();
    } else if (ch.id === 'knight') {
      c.fillStyle = '#ffe0b2';
      c.fillRect(-10, -40, 20, 6); c.strokeRect(-10, -40, 20, 6); // duct tape!
    }

    // Front leg
    c.save();
    c.translate(3, -24);
    c.rotate(swing * 0.78);
    c.fillStyle = ch.shorts;
    roundedRectPath(c, -6, 0, 12, 18, 5); c.fill(); c.stroke();
    c.fillStyle = ch.shoe;
    roundedRectPath(c, -6, 14, 17, 10, 5); c.fill(); c.stroke();
    c.restore();

    // Front arm
    c.save();
    c.translate(4, -46);
    c.rotate(coffee ? -0.9 : -swing * 0.85);
    c.fillStyle = ch.skin;
    roundedRectPath(c, -5, 0, 10, 19, 5); c.fill(); c.stroke();
    if (coffee) {
      c.fillStyle = '#ffffff';
      c.fillRect(-3, 14, 12, 13); c.strokeRect(-3, 14, 12, 13);
    }
    c.restore();

    // Head!
    drawHead(c, 2, -66, ch, hat, expr, blinking, bigHead, glasses, turbo, runCycle);

    // Plot Armor Bubble Shield
    if (shield) {
      c.save();
      c.fillStyle = 'rgba(57, 184, 255, 0.22)';
      c.strokeStyle = '#39b8ff';
      c.lineWidth = 3.5;
      c.beginPath(); c.arc(2, -40, 48 + Math.sin(STATE.time * 8) * 2, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.65)';
      c.beginPath(); c.ellipse(-18, -62, 10, 5, -0.6, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    // Magnet floating overhead!
    if (player.magnetTimer > 0 && STATE.mode === 'playing') {
      c.save();
      c.translate(2, -110 + Math.sin(STATE.time * 8) * 5);
      c.strokeStyle = '#ff5a5f'; c.lineWidth = 7;
      c.beginPath(); c.arc(0, 0, 11, Math.PI, 0); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2.5;
      c.fillStyle = '#cbd5e1';
      c.fillRect(-14, 0, 6, 7); c.fillRect(8, 0, 6, 7);
      c.restore();
    }

    c.restore();
  }

  function drawHead(c, hx, hy, ch, hat, expr, blinking, bigHead, glasses, turbo, runCycle) {
    c.save();
    c.translate(hx, hy);
    const hs = bigHead ? 1.55 : 1.0;
    c.scale(hs, hs);
    c.rotate(Math.sin(runCycle * 0.5) * 0.06);

    c.strokeStyle = INK;
    c.lineWidth = 3;

    // Alien antennae
    if (ch.id === 'alien') {
      c.beginPath();
      c.moveTo(-8, -16); c.lineTo(-14, -30);
      c.moveTo(8, -16); c.lineTo(14, -30);
      c.stroke();
      c.fillStyle = '#ffd23f';
      c.beginPath(); c.arc(-14, -31, 4, 0, Math.PI * 2); c.arc(14, -31, 4, 0, Math.PI * 2); c.fill(); c.stroke();
    }

    // Cardboard knight helmet
    if (ch.id === 'knight') {
      c.fillStyle = '#d4a373';
      roundedRectPath(c, -21, -22, 42, 40, 4); c.fill(); c.stroke();
      c.fillStyle = INK;
      c.fillRect(-10, -8, 26, 12);
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(-2, -2, 3, 0, Math.PI * 2); c.arc(10, -2, 3, 0, Math.PI * 2); c.fill();
      drawHat(c, hat);
      c.restore();
      return;
    }

    // Head circle
    c.fillStyle = ch.skin;
    c.beginPath(); c.arc(0, 0, 19, 0, Math.PI * 2); c.fill(); c.stroke();

    // Hair tuft (when no full hat covering)
    c.fillStyle = ch.hair;
    c.beginPath();
    c.arc(0, -5, 19, Math.PI * 1.05, Math.PI * 1.95);
    c.lineTo(12, -10);
    c.lineTo(2, -18);
    c.lineTo(-10, -9);
    c.closePath(); c.fill(); c.stroke();

    // Headphones for Sleepy Gamer
    if (ch.id === 'gamer') {
      c.strokeStyle = '#ff5a5f'; c.lineWidth = 4.5;
      c.beginPath(); c.arc(0, -2, 20, Math.PI, 0); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2.5;
      c.fillStyle = '#ff5a5f';
      roundedRectPath(c, -23, -6, 8, 16, 4); c.fill(); c.stroke();
      roundedRectPath(c, 15, -6, 8, 16, 4); c.fill(); c.stroke();
    }

    // Chef toque
    if (ch.id === 'chef') {
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(-8, -24, 10, 0, Math.PI * 2);
      c.arc(4, -27, 12, 0, Math.PI * 2);
      c.arc(14, -22, 8, 0, Math.PI * 2);
      c.fill(); c.stroke();
    }

    // Eyes!
    if (glasses || turbo || ch.id === 'disco' || ch.id === 'gold') {
      c.fillStyle = '#1d2330';
      roundedRectPath(c, -6, -7, 12, 9, 2); c.fill();
      roundedRectPath(c, 8, -7, 12, 9, 2); c.fill();
      c.fillStyle = '#ffffff';
      c.fillRect(-3, -5, 3, 2); c.fillRect(11, -5, 3, 2);
      c.beginPath(); c.moveTo(6, -3); c.lineTo(8, -3); c.stroke();
    } else if (expr === 'dizzy') {
      c.strokeStyle = INK; c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(-2, -6); c.lineTo(5, 1); c.moveTo(5, -6); c.lineTo(-2, 1);
      c.moveTo(10, -6); c.lineTo(17, 1); c.moveTo(17, -6); c.lineTo(10, 1);
      c.stroke();
    } else if (blinking) {
      c.beginPath();
      c.moveTo(-2, -2); c.lineTo(5, -2);
      c.moveTo(9, -2); c.lineTo(16, -2);
      c.stroke();
    } else {
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(-1, -3, 4.5, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.arc(11.5, -3, expr === 'panic' ? 5.6 : 4.2, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = INK;
      c.beginPath(); c.arc(0.5, -3, 2.2, 0, Math.PI * 2); c.arc(13, -3, 2.2, 0, Math.PI * 2); c.fill();
    }

    // Cheek blush
    c.fillStyle = 'rgba(255, 90, 95, 0.35)';
    c.beginPath(); c.ellipse(-3, 5, 4, 2.5, 0, 0, Math.PI * 2); c.fill();

    // Mouth expressions
    c.strokeStyle = INK; c.lineWidth = 2.6;
    if (expr === 'open' || expr === 'panic') {
      c.fillStyle = '#ff5a5f';
      c.beginPath(); c.ellipse(8, 8, expr === 'panic' ? 6 : 4.5, expr === 'panic' ? 7 : 5.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (expr === 'dizzy') {
      c.beginPath(); c.moveTo(2, 9); c.quadraticCurveTo(6, 5, 10, 9); c.quadraticCurveTo(14, 13, 17, 8); c.stroke();
    } else {
      c.beginPath(); c.arc(7, 5, 6.5, 0.15, Math.PI - 0.3); c.stroke();
    }

    // Equipped hat!
    if (hat && hat.id !== 'none') drawHat(c, hat);
    c.restore();
  }

  function drawHat(c, hat) {
    c.save();
    c.strokeStyle = INK;
    c.lineWidth = 2.6;
    if (hat.id === 'propeller') {
      c.fillStyle = '#39b8ff';
      c.beginPath(); c.arc(0, -14, 17, Math.PI, 0); c.fill(); c.stroke();
      c.fillStyle = '#ff5a5f';
      c.fillRect(-17, -15, 34, 5); c.strokeRect(-17, -15, 34, 5);
      // spinning blades
      const w = 8 + Math.abs(Math.sin(STATE.time * 24)) * 18;
      c.fillStyle = '#ffd23f';
      c.beginPath(); c.ellipse(0, -34, w, 4, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillRect(-2, -34, 4, 5);
    } else if (hat.id === 'party') {
      c.fillStyle = '#ff5a5f';
      c.beginPath(); c.moveTo(-12, -14); c.lineTo(2, -40); c.lineTo(14, -14); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffd23f';
      c.beginPath(); c.arc(2, -40, 5, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (hat.id === 'duck') {
      c.fillStyle = '#ffd23f';
      c.beginPath(); c.ellipse(0, -21, 14, 9, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.arc(8, -29, 7, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#ff922b';
      c.beginPath(); c.moveTo(14, -30); c.lineTo(22, -28); c.lineTo(14, -26); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = INK; c.beginPath(); c.arc(10, -31, 1.8, 0, Math.PI * 2); c.fill();
    } else if (hat.id === 'viking') {
      c.fillStyle = '#94a3b8';
      c.beginPath(); c.arc(0, -14, 17, Math.PI, 0); c.fill(); c.stroke();
      c.fillStyle = '#fffdf5';
      c.beginPath(); c.moveTo(-14, -19); c.quadraticCurveTo(-28, -28, -20, -40); c.quadraticCurveTo(-14, -29, -8, -24); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(14, -19); c.quadraticCurveTo(28, -28, 20, -40); c.quadraticCurveTo(14, -29, 8, -24); c.fill(); c.stroke();
    } else if (hat.id === 'crown') {
      c.rotate(0.14);
      c.fillStyle = '#ffd23f';
      c.beginPath();
      c.moveTo(-13, -15); c.lineTo(-14, -33); c.lineTo(-5, -24); c.lineTo(0, -36); c.lineTo(6, -24); c.lineTo(14, -33); c.lineTo(13, -15);
      c.closePath(); c.fill(); c.stroke();
    }
    c.restore();
  }

  function drawRagdoll(c, parts) {
    for (const p of parts) {
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.rot);
      c.strokeStyle = INK;
      c.lineWidth = 3;
      if (p.kind === 'head') {
        c.fillStyle = p.color;
        c.beginPath(); c.arc(0, 0, p.r, 0, Math.PI * 2); c.fill(); c.stroke();
        // dizzy X eyes
        c.beginPath();
        c.moveTo(-8, -6); c.lineTo(-2, 0); c.moveTo(-2, -6); c.lineTo(-8, 0);
        c.moveTo(3, -6); c.lineTo(9, 0); c.moveTo(9, -6); c.lineTo(3, 0);
        c.stroke();
        c.beginPath(); c.arc(0, 8, 5, Math.PI, 0); c.stroke();
        // orbiting stars!
        for (let s = 0; s < 3; s++) {
          const ang = STATE.time * 7 + s * 2.1;
          c.fillStyle = '#ffd23f';
          c.beginPath(); c.arc(Math.cos(ang) * (p.r + 12), -p.r - 6 + Math.sin(ang) * 5, 4.5, 0, Math.PI * 2); c.fill(); c.stroke();
        }
      } else if (p.kind === 'torso') {
        c.fillStyle = p.color;
        roundedRectPath(c, -13, -14, 26, 28, 8); c.fill(); c.stroke();
      } else if (p.kind === 'shoe') {
        c.fillStyle = p.color;
        roundedRectPath(c, -10, -6, 20, 11, 5); c.fill(); c.stroke();
      } else {
        c.fillStyle = p.color;
        roundedRectPath(c, -5, -10, 10, 20, 5); c.fill(); c.stroke();
      }
      c.restore();
    }
  }

  function drawGranny(c) {
    if (STATE.grannyX < -100) return;
    c.save();
    c.translate(STATE.grannyX, groundY + Math.abs(Math.sin(STATE.time * 16)) * -6);
    c.strokeStyle = INK; c.lineWidth = 3;
    // pink dress
    c.fillStyle = '#ff99c2';
    c.beginPath(); c.moveTo(-14, -46); c.lineTo(14, -46); c.lineTo(22, -6); c.lineTo(-22, -6); c.closePath(); c.fill(); c.stroke();
    // head & bun
    c.fillStyle = '#ffe0bd';
    c.beginPath(); c.arc(2, -58, 15, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#cbd5e1';
    c.beginPath(); c.arc(-10, -70, 8, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.arc(2, -62, 14, Math.PI, 0); c.fill(); c.stroke();
    // waving broom!
    c.save(); c.translate(10, -38); c.rotate(-0.4 + Math.sin(STATE.time * 22) * 0.35);
    c.fillStyle = '#b07d4b'; c.fillRect(0, -3, 38, 6); c.strokeRect(0, -3, 38, 6);
    c.fillStyle = '#ffd23f'; c.fillRect(34, -12, 14, 24); c.strokeRect(34, -12, 14, 24);
    c.restore();
    c.restore();
  }

  function drawSpeechBubble(c, x, y, text) {
    c.save();
    c.font = '800 13px "Fredoka", "Trebuchet MS", sans-serif';
    const w = Math.max(82, c.measureText(text).width + 24);
    const h = 30;
    const bx = clamp(x - w * 0.4, 8, viewW - w - 8);
    const by = Math.max(76, y - h);
    c.fillStyle = '#fffdf5';
    c.strokeStyle = INK;
    c.lineWidth = 2.8;
    roundedRectPath(c, bx, by, w, h, 14);
    c.fill(); c.stroke();
    c.fillStyle = '#fffdf5';
    c.beginPath();
    c.moveTo(clamp(x - 6, bx + 12, bx + w - 20), by + h - 2);
    c.lineTo(clamp(x, bx + 16, bx + w - 16), by + h + 8);
    c.lineTo(clamp(x + 8, bx + 22, bx + w - 10), by + h - 2);
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = INK;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, bx + w * 0.5, by + h * 0.5 + 0.5);
    c.restore();
  }

  function drawCoin(c, cn) {
    c.save();
    c.translate(cn.x, cn.y + Math.sin(cn.bob) * 4);
    const sx = 0.72 + Math.abs(Math.sin(cn.bob * 0.7)) * 0.28;
    c.scale(sx, 1);
    c.fillStyle = cn.val > 1 ? '#38d989' : '#ffd23f';
    c.strokeStyle = INK;
    c.lineWidth = 2.8;
    c.beginPath(); c.arc(0, 0, cn.r, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = cn.val > 1 ? '#d8ffeb' : '#fff5a8';
    c.beginPath(); c.arc(-3, -3, cn.r * 0.45, 0, Math.PI * 2); c.fill();
    c.fillStyle = INK;
    c.font = '900 12px "Fredoka", sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(cn.val > 1 ? '2' : '$', 0, 1);
    c.restore();
  }

  function drawPowerup(c, pw) {
    const colors = { shield: '#38d989', magnet: '#ff5a5f', turbo: '#ff922b', spring: '#ffd23f', slowmo: '#39b8ff' };
    const icons = { shield: '🛡️', magnet: '🧲', turbo: '🌮', spring: '🦘', slowmo: '🐌' };
    c.save();
    c.translate(pw.x, pw.y + Math.sin(pw.bob) * 7);
    c.fillStyle = '#ffffff';
    c.strokeStyle = colors[pw.type] || '#ffd23f';
    c.lineWidth = 5;
    c.beginPath(); c.arc(0, 0, pw.r + 4, 0, Math.PI * 2); c.stroke();
    c.fillStyle = colors[pw.type] || '#ffd23f';
    c.strokeStyle = INK;
    c.lineWidth = 3;
    c.beginPath(); c.arc(0, 0, pw.r, 0, Math.PI * 2); c.fill(); c.stroke();
    c.font = '20px sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(icons[pw.type] || '⭐', 0, 1);
    c.restore();
  }

  function drawTelegraphs(c) {
    for (const o of obstacles) {
      if (o.x > viewW + 10 && o.x < viewW + 240 && ['car', 'scooter', 'slipper', 'pan'].includes(o.type)) {
        const ey = clamp(o.y - o.h * 0.5, 90, groundY - 26);
        c.save();
        c.translate(viewW - 36, ey);
        const pulse = 1 + Math.sin(STATE.time * 18) * 0.14;
        c.scale(pulse, pulse);
        c.fillStyle = '#ff5a5f';
        c.strokeStyle = INK;
        c.lineWidth = 3;
        c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#ffffff';
        c.font = '900 20px "Fredoka", sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('!', 0, 1);
        c.restore();
      }
    }
  }

  function drawParticlesAndPopups(c) {
    for (const p of particles) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      c.save();
      c.globalAlpha = a;
      c.translate(p.x, p.y);
      c.rotate(p.rot);
      c.fillStyle = p.color;
      c.strokeStyle = INK;
      c.lineWidth = 1.6;
      if (p.shape === 'rect') {
        c.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2);
      } else if (p.shape === 'star') {
        c.beginPath();
        for (let k = 0; k < 5; k++) {
          const ang = (k * Math.PI * 2) / 5 - Math.PI / 2;
          const r1 = p.r * 1.35, r2 = p.r * 0.55;
          c.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
          c.lineTo(Math.cos(ang + Math.PI / 5) * r2, Math.sin(ang + Math.PI / 5) * r2);
        }
        c.closePath(); c.fill(); c.stroke();
      } else {
        c.beginPath(); c.arc(0, 0, p.r, 0, Math.PI * 2); c.fill();
      }
      c.restore();
    }

    for (const pop of popups) {
      const a = clamp(pop.life / (pop.maxLife * 0.55), 0, 1);
      c.save();
      c.globalAlpha = a;
      c.translate(pop.x, pop.y);
      c.scale(pop.scale, pop.scale);
      c.font = '900 22px "Fredoka", "Trebuchet MS", sans-serif';
      c.textAlign = 'center';
      c.lineWidth = 5;
      c.strokeStyle = INK;
      c.strokeText(pop.text, 0, 0);
      c.fillStyle = pop.color;
      c.fillText(pop.text, 0, 0);
      c.restore();
    }
  }

  function renderMain() {
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.scale(worldScale, worldScale);

    if (STATE.shake > 0) {
      ctx.translate((Math.random() - 0.5) * STATE.shake, (Math.random() - 0.5) * STATE.shake);
    }

    if (STATE.mode === 'replay' && replayBuffer.length > 0) {
      const snap = replayBuffer[clamp(Math.floor(replayCursor), 0, replayBuffer.length - 1)];
      drawSkyAndScenery(ctx, snap.scrollX, snap.biomeIndex);
      for (const o of snap.obstacles) drawObstacle(ctx, o);
      if (snap.ragdoll) {
        drawRagdoll(ctx, snap.ragdoll);
      } else {
        drawCharacter(ctx, snap.px, snap.py, currentChar(), currentHat(), {
          sliding: snap.sliding, runCycle: snap.runCycle, squashX: snap.squashX,
          squashY: snap.squashY, expr: snap.expr, bigHead: save.settings.bigHead,
          glasses: snap.glasses, shield: snap.shield, turbo: snap.turbo, onGround: snap.py >= groundY - 2
        });
      }
      if (snap.bubble) drawSpeechBubble(ctx, snap.px, snap.py - 88, snap.bubble);
      if (replayPauseFlash > 0 && snap.word) {
        ctx.save();
        ctx.translate(snap.px, snap.py - 90);
        ctx.rotate(-0.12);
        ctx.font = '900 44px "Fredoka", sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 8; ctx.strokeStyle = INK;
        ctx.strokeText(snap.word, 0, 0);
        ctx.fillStyle = '#ffd23f'; ctx.fillText(snap.word, 0, 0);
        ctx.restore();
      }
      // Subtle warm vintage tint for replay vibe
      ctx.fillStyle = 'rgba(255, 224, 150, 0.12)';
      ctx.fillRect(0, 0, viewW, viewH);
      ctx.restore();
      return;
    }

    drawSkyAndScenery(ctx, STATE.scrollX, STATE.biomeIndex);

    // High-speed action lines
    if (STATE.mode === 'playing' && (STATE.speed > 440 || player.turboTimer > 0)) {
      ctx.save();
      ctx.strokeStyle = player.turboTimer > 0 ? 'rgba(255,210,63,0.45)' : 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 3;
      for (const sl of speedLines) {
        ctx.beginPath(); ctx.moveTo(sl.x, sl.y); ctx.lineTo(sl.x + sl.len, sl.y); ctx.stroke();
      }
      ctx.restore();
    }

    // Cheese puffs during Cheese Breeze
    if (STATE.activeEvent && STATE.activeEvent.type === 'cheeseWind') {
      for (const cp of cheesePuffs) {
        ctx.save();
        ctx.translate(cp.x, cp.y); ctx.rotate(cp.rot);
        ctx.fillStyle = '#ffaa2b'; ctx.strokeStyle = INK; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, cp.s, cp.s * 0.55, 0, 0, Math.PI * 2); cFillStroke(ctx);
        ctx.restore();
      }
    }

    for (const cn of coins) drawCoin(ctx, cn);
    for (const pw of powerups) drawPowerup(ctx, pw);
    for (const dk of rainDucks) {
      ctx.save();
      ctx.translate(dk.x, dk.y); ctx.rotate(dk.rot);
      ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(0, 2, 16, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(10, -8, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff922b';
      ctx.beginPath(); ctx.moveTo(17, -9); ctx.lineTo(25, -7); cLineTo(ctx, 17, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(12, -10, 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    for (const o of obstacles) drawObstacle(ctx, o);
    drawGranny(ctx);

    if (STATE.mode === 'dying' || STATE.mode === 'gameover') {
      drawRagdoll(ctx, ragdollParts);
      if (STATE.mode === 'dying' && player.bubbleTimer > 0) {
        const head = ragdollParts[0];
        if (head) drawSpeechBubble(ctx, head.x, head.y - 36, player.bubbleText);
      }
    } else {
      // Ground shadow under player
      const heightRatio = clamp(1 - (groundY - player.y) / 240, 0.25, 1);
      ctx.fillStyle = 'rgba(29,35,48,0.22)';
      ctx.beginPath();
      ctx.ellipse(player.x, groundY + 3, (player.sliding ? 30 : 22) * heightRatio, 7 * heightRatio, 0, 0, Math.PI * 2);
      ctx.fill();

      drawCharacter(ctx, player.x, player.y, currentChar(), currentHat(), {
        sliding: player.sliding,
        runCycle: player.runCycle,
        squashX: player.squashX,
        squashY: player.squashY,
        expr: player.expr,
        blinking: player.blinking,
        bigHead: save.settings.bigHead,
        glasses: player.glasses,
        coffee: player.coffee,
        shield: player.shield,
        turbo: player.turboTimer > 0,
        flip: STATE.menuFlipTimer > 0,
        onGround: player.onGround
      });

      if (player.bubbleTimer > 0 && player.bubbleText) {
        drawSpeechBubble(ctx, player.x, player.y - (player.sliding ? 58 : 104), player.bubbleText);
      }
    }

    drawParticlesAndPopups(ctx);
    if (STATE.mode === 'playing') drawTelegraphs(ctx);

    // Subtle slow-mo tint
    if (player.slowmoTimer > 0 && STATE.mode === 'playing') {
      ctx.fillStyle = 'rgba(57, 184, 255, 0.14)';
      ctx.fillRect(0, 0, viewW, viewH);
    }

    ctx.restore();
  }

  function cFillStroke(c) { c.fill(); c.stroke(); }
  function cLineTo(c, x, y) { c.lineTo(x, y); }

  /* -----------------------------------------------------------------------
     16. UI MODALS: HERO LOCKER, REWARDS, LEADERBOARD, SETTINGS, SHARE CARD
     ----------------------------------------------------------------------- */
  let currentShopTab = 'chars';
  let previewSelection = { tab: 'chars', id: save.selectedChar };
  let currentQuestTab = 'daily';
  let currentBoardTab = 'local';

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.add('hidden'));
  }

  function drawPreviewCanvas() {
    const pc = dom.previewCanvas;
    const pctx = pc.getContext('2d');
    pctx.clearRect(0, 0, pc.width, pc.height);
    // sunny backdrop
    pctx.fillStyle = '#c8f0ff';
    pctx.fillRect(0, 0, pc.width, pc.height);
    pctx.fillStyle = '#49c966';
    pctx.fillRect(0, 96, pc.width, 24);
    pctx.strokeStyle = INK; pctx.lineWidth = 2.5;
    pctx.beginPath(); pctx.moveTo(0, 96); pctx.lineTo(pc.width, 96); pctx.stroke();

    const ch = previewSelection.tab === 'chars'
      ? (CHARACTERS.find(x => x.id === previewSelection.id) || currentChar())
      : currentChar();
    const hat = previewSelection.tab === 'hats'
      ? (HATS.find(x => x.id === previewSelection.id) || currentHat())
      : currentHat();
    drawCharacter(pctx, 80, 98, ch, hat, {
      runCycle: STATE.time * 9,
      bigHead: save.settings.bigHead,
      scale: 0.94,
      onGround: true
    });
  }

  function openShop(tab = 'chars') {
    AudioEngine.playSfx('click');
    currentShopTab = tab;
    if (tab === 'chars') previewSelection = { tab, id: save.selectedChar };
    if (tab === 'hats') previewSelection = { tab, id: save.selectedHat };
    if (tab === 'trails') previewSelection = { tab, id: save.selectedTrail };
    document.querySelectorAll('[data-shop-tab]').forEach(b => b.classList.toggle('active', b.dataset.shopTab === tab));
    renderShop();
    dom.charsModal.classList.remove('hidden');
  }

  function renderShop() {
    dom.shopCoins.textContent = save.coins;
    let items, owned, selected;
    if (currentShopTab === 'chars') {
      items = CHARACTERS; owned = save.ownedChars; selected = save.selectedChar;
    } else if (currentShopTab === 'hats') {
      items = HATS; owned = save.ownedHats; selected = save.selectedHat;
    } else {
      items = TRAILS; owned = save.ownedTrails; selected = save.selectedTrail;
    }

    const activeItem = items.find(i => i.id === previewSelection.id) || items[0];
    const isOwned = owned.includes(activeItem.id);
    const isEquipped = selected === activeItem.id;

    dom.previewName.textContent = activeItem.name;
    dom.previewDesc.textContent = activeItem.desc;
    const act = dom.previewActionBtn;
    if (isEquipped) {
      act.textContent = '✓ EQUIPPED';
      act.className = 'comic-btn btn-cream btn-sm';
    } else if (isOwned) {
      act.textContent = 'EQUIP';
      act.className = 'comic-btn btn-mint btn-sm';
    } else {
      act.textContent = `BUY • ${activeItem.cost}$`;
      act.className = save.coins >= activeItem.cost ? 'comic-btn btn-yellow btn-sm' : 'comic-btn btn-cream btn-sm';
    }

    dom.shopGrid.innerHTML = '';
    for (const item of items) {
      const own = owned.includes(item.id);
      const eq = selected === item.id;
      const sel = previewSelection.id === item.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `shop-item${sel ? ' selected' : ''}${eq ? ' equipped' : ''}`;
      btn.innerHTML = `
        <div class="shop-swatch" style="background:${item.swatch}">${item.emoji}</div>
        <span class="shop-item-name">${item.name}</span>
        <span class="shop-item-tag ${own ? 'owned' : (save.coins >= item.cost ? 'cost' : 'locked')}">
          ${eq ? 'EQUIPPED' : own ? 'OWNED' : `${item.cost}$`}
        </span>
      `;
      btn.addEventListener('click', () => {
        AudioEngine.playSfx('click');
        previewSelection = { tab: currentShopTab, id: item.id };
        renderShop();
      });
      dom.shopGrid.appendChild(btn);
    }
    drawPreviewCanvas();
  }

  dom.previewActionBtn.addEventListener('click', () => {
    let items, owned, key;
    if (currentShopTab === 'chars') { items = CHARACTERS; owned = save.ownedChars; key = 'selectedChar'; }
    else if (currentShopTab === 'hats') { items = HATS; owned = save.ownedHats; key = 'selectedHat'; }
    else { items = TRAILS; owned = save.ownedTrails; key = 'selectedTrail'; }

    const item = items.find(i => i.id === previewSelection.id);
    if (!item) return;
    if (owned.includes(item.id)) {
      save[key] = item.id;
      AudioEngine.playSfx('click');
      showToast(`${item.emoji} Equipped ${item.name}!`);
    } else if (save.coins >= item.cost) {
      save.coins -= item.cost;
      owned.push(item.id);
      save[key] = item.id;
      AudioEngine.playSfx('reward');
      showToast(`🎉 Unlocked ${item.name}!`);
      if (save.ownedChars.length + save.ownedHats.length >= 4) unlockAchievement('fashion');
    } else {
      AudioEngine.playSfx('bonk');
      showToast(`Need ${item.cost - save.coins} more coins! Run more!`);
      return;
    }
    persistSave();
    refreshMenuIndicators();
    renderShop();
  });

  function openQuests(tab = 'daily') {
    AudioEngine.playSfx('click');
    currentQuestTab = tab;
    document.querySelectorAll('[data-quest-tab]').forEach(b => b.classList.toggle('active', b.dataset.questTab === tab));
    renderQuests();
    dom.questsModal.classList.remove('hidden');
  }

  function renderQuests() {
    dom.questCoins.textContent = save.coins;
    dom.questContent.innerHTML = '';

    if (currentQuestTab === 'daily') {
      const claimable = canClaimDaily();
      const currentStreak = save.daily.streakDay;
      const nextDay = (currentStreak % 7) + 1;

      const grid = document.createElement('div');
      grid.className = 'daily-grid';
      for (const d of DAILY_REWARD_TABLE) {
        const claimed = !claimable ? d.day <= currentStreak : d.day < nextDay;
        const isToday = claimable && d.day === nextDay;
        const card = document.createElement('div');
        card.className = `daily-day${claimed ? ' claimed' : ''}${isToday ? ' today' : ''}`;
        card.innerHTML = `<small>DAY ${d.day}</small><span style="font-size:1.5rem">${claimed ? '✅' : d.emoji}</span><strong>${d.label}</strong>`;
        grid.appendChild(card);
      }
      dom.questContent.appendChild(grid);

      const claimBtn = document.createElement('button');
      claimBtn.type = 'button';
      claimBtn.className = `comic-btn ${claimable ? 'btn-mint' : 'btn-cream'} btn-lg-full`;
      claimBtn.textContent = claimable ? `🎁 CLAIM DAY ${nextDay} GIFT!` : '✓ COME BACK TOMORROW!';
      claimBtn.disabled = !claimable;
      claimBtn.addEventListener('click', () => {
        if (!canClaimDaily()) return;
        const r = DAILY_REWARD_TABLE[nextDay - 1];
        save.coins += r.coins;
        if (r.hat && !save.ownedHats.includes(r.hat)) {
          save.ownedHats.push(r.hat);
          showToast(`🦆 BONUS: Duck Hat + ${r.coins}$!`);
        } else {
          showToast(`🎁 Daily Gift: +${r.coins}$!`);
        }
        save.daily.lastClaimDate = todayKey();
        save.daily.streakDay = nextDay;
        persistSave();
        AudioEngine.playSfx('fanfare');
        refreshMenuIndicators();
        renderQuests();
      });
      dom.questContent.appendChild(claimBtn);
    } else if (currentQuestTab === 'challenges') {
      for (const q of save.quests.items) {
        const ready = q.progress >= q.target && !q.claimed;
        const card = document.createElement('div');
        card.className = `list-card${q.claimed || ready ? ' done' : ''}`;
        const pct = Math.min(100, (q.progress / q.target) * 100);
        card.innerHTML = `
          <div class="card-emoji">${q.emoji}</div>
          <div class="card-body">
            <strong>${q.label}</strong>
            <small>${q.progress}/${q.target} • Reward: ${q.reward}$</small>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        `;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `comic-btn btn-sm ${ready ? 'btn-yellow' : 'btn-cream'}`;
        b.textContent = q.claimed ? '✓' : ready ? 'CLAIM' : `${q.reward}$`;
        b.disabled = !ready;
        b.addEventListener('click', () => {
          if (!ready) return;
          q.claimed = true;
          save.coins += q.reward;
          persistSave();
          AudioEngine.playSfx('reward');
          showToast(`🎯 Quest Complete! +${q.reward}$`);
          refreshMenuIndicators();
          renderQuests();
        });
        card.appendChild(b);
        dom.questContent.appendChild(card);
      }
    } else {
      for (const a of ACHIEVEMENTS) {
        const done = save.achievements.includes(a.id);
        const card = document.createElement('div');
        card.className = `list-card${done ? ' done' : ' locked'}`;
        card.innerHTML = `
          <div class="card-emoji">${done ? a.emoji : '🔒'}</div>
          <div class="card-body">
            <strong>${a.name}</strong>
            <small>${a.desc}</small>
          </div>
          <span class="shop-item-tag ${done ? 'owned' : 'cost'}">${done ? 'DONE' : `+${a.reward}$`}</span>
        `;
        dom.questContent.appendChild(card);
      }
    }
  }

  /* Optional Online Leaderboard REST Helper */
  async function submitOnlineScore(entry) {
    if (!save.onlineApi) return;
    await fetch(save.onlineApi, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: entry.name, score: entry.score, dist: entry.dist,
        char: entry.char, cause: entry.cause, date: entry.date
      })
    });
  }

  function openBoard(tab = 'local') {
    AudioEngine.playSfx('click');
    currentBoardTab = tab;
    dom.playerNameInput.value = save.playerName || 'NoobHero';
    document.querySelectorAll('[data-board-tab]').forEach(b => b.classList.toggle('active', b.dataset.boardTab === tab));
    renderBoard();
    dom.boardModal.classList.remove('hidden');
  }

  function renderBoard() {
    dom.boardContent.innerHTML = '';
    dom.boardStatusText.textContent = save.onlineApi
      ? 'Local + custom online endpoint configured'
      : 'Local arcade leaderboard (Offline Ready)';

    if (currentBoardTab === 'local') {
      save.leaderboard.slice(0, 10).forEach((row, i) => {
        const el = document.createElement('div');
        const rankCls = i === 0 ? 'top1' : i === 1 ? 'top2' : i === 2 ? 'top3' : '';
        el.className = `board-row ${rankCls}${row.me ? ' me' : ''}`;
        const ch = CHARACTERS.find(c => c.id === row.char) || CHARACTERS[0];
        el.innerHTML = `
          <div class="board-rank">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</div>
          <div class="board-meta">
            <strong>${ch.emoji} ${escapeHtml(row.name)}</strong>
            <small>K.O. by ${escapeHtml(row.cause || 'gravity')} • ${escapeHtml(row.date || '')}</small>
          </div>
          <div class="board-score">
            ${Number(row.score).toLocaleString()}
            <small>${row.dist || 0}m</small>
          </div>
        `;
        dom.boardContent.appendChild(el);
      });
    } else {
      const panel = document.createElement('div');
      panel.className = 'online-panel';
      panel.innerHTML = `
        <strong>Optional Global Leaderboard API</strong>
        <p>NOOB LIFE runs 100% offline by default. Want shared global scores? Paste any CORS-enabled REST endpoint URL (e.g. Firebase Function, Supabase Edge Function, or custom JSON server).</p>
        <div class="code-note">GET → [{name, score, dist, char, cause}]<br>POST → {name, score, dist, char, cause, date}</div>
        <div class="name-input-group">
          <input id="onlineApiInput" class="comic-input" type="url" placeholder="https://your-api.example/scores" value="${escapeHtml(save.onlineApi || '')}" />
          <button id="btnSaveApi" class="comic-btn btn-sky btn-sm" type="button">Save</button>
        </div>
        <div style="display:flex; gap:8px;">
          <button id="btnSyncOnline" class="comic-btn btn-mint btn-sm" type="button">⟳ Fetch Top Scores</button>
          <button id="btnClearApi" class="comic-btn btn-cream btn-sm" type="button">Clear</button>
        </div>
        <div id="onlineResultBox"></div>
      `;
      dom.boardContent.appendChild(panel);
      panel.querySelector('#btnSaveApi').addEventListener('click', () => {
        save.onlineApi = panel.querySelector('#onlineApiInput').value.trim();
        persistSave();
        AudioEngine.playSfx('click');
        showToast(save.onlineApi ? 'Online API endpoint saved!' : 'Switched to Offline Local Mode.');
        renderBoard();
      });
      panel.querySelector('#btnClearApi').addEventListener('click', () => {
        save.onlineApi = '';
        persistSave();
        renderBoard();
      });
      panel.querySelector('#btnSyncOnline').addEventListener('click', async () => {
        const box = panel.querySelector('#onlineResultBox');
        if (!save.onlineApi) {
          box.innerHTML = '<small style="font-weight:800;color:#d1383d">Add an API URL first — local board works offline anytime!</small>';
          return;
        }
        box.innerHTML = '<small>Syncing...</small>';
        try {
          const res = await fetch(save.onlineApi);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          if (!Array.isArray(data)) throw new Error('Expected JSON array');
          box.innerHTML = '';
          data.slice(0, 8).sort((a, b) => (b.score || 0) - (a.score || 0)).forEach((r, idx) => {
            const d = document.createElement('div');
            d.className = 'board-row';
            d.style.marginTop = '6px';
            d.innerHTML = `<div class="board-rank">${idx + 1}</div><div class="board-meta"><strong>${escapeHtml(r.name || 'Noob')}</strong><small>${escapeHtml(r.cause || 'unknown')}</small></div><div class="board-score">${Number(r.score || 0).toLocaleString()}</div>`;
            box.appendChild(d);
          });
        } catch (err) {
          box.innerHTML = `<small style="font-weight:800;color:#d1383d">Offline or unreachable (${escapeHtml(err.message)}).</small>`;
        }
      });
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function openSettings() {
    AudioEngine.playSfx('click');
    syncSettingsUI();
    dom.settingsModal.classList.remove('hidden');
  }

  function syncSettingsUI() {
    const setTog = (btn, on, labelOn = 'ON', labelOff = 'OFF') => {
      btn.classList.toggle('on', on);
      btn.textContent = on ? labelOn : labelOff;
      btn.setAttribute('aria-pressed', String(on));
    };
    setTog(dom.toggleSfx, save.settings.sfx);
    setTog(dom.toggleMusic, save.settings.music);
    setTog(dom.toggleHaptics, save.settings.haptics);
    setTog(dom.toggleLowFx, save.settings.lowFx);
    setTog(dom.toggleBigHead, save.settings.bigHead);

    dom.toggleTouchBtns.classList.toggle('on', save.settings.touchBtns !== 'off');
    dom.toggleTouchBtns.textContent = save.settings.touchBtns.toUpperCase();

    const v = Math.round(save.settings.volume * 100);
    dom.volumeSlider.value = v;
    dom.volumeValueLabel.textContent = `${v}%`;

    dom.statRuns.textContent = save.totalRuns;
    dom.statDist.textContent = `${Math.floor(save.totalDist)}m`;
    dom.statBananas.textContent = save.bananaSlips;
    const found = Object.values(save.secrets).filter(Boolean).length;
    dom.statSecrets.textContent = `${found}/4`;
    dom.bigHeadSettingRow.classList.toggle('hidden', !save.secrets.konami);
  }

  function toggleQuickMute() {
    const anyOn = save.settings.sfx || save.settings.music;
    save.settings.sfx = !anyOn;
    save.settings.music = !anyOn;
    AudioEngine.syncVolumes();
    if (!anyOn && STATE.mode === 'playing') AudioEngine.startMusic();
    if (anyOn) AudioEngine.stopMusic();
    persistSave();
    refreshMenuIndicators();
    showToast(anyOn ? '🔇 Sound Muted' : '🔊 Sound On!');
  }

  /* Shareable Score Card Generator */
  function buildShareCaption() {
    const r = lastRunSummary;
    return `I FAILED AT ${r.dist}m (${r.score} pts) in NOOB LIFE because of ${r.cause} 💀 Verdict: ${r.verdict}. Can you beat my terrible record?`;
  }

  function drawShareCard() {
    const sc = dom.shareCardCanvas;
    const c = sc.getContext('2d');
    const W = sc.width, H = sc.height;
    const r = lastRunSummary;

    // Bright sunburst background
    c.fillStyle = '#39b8ff';
    c.fillRect(0, 0, W, H);
    c.save();
    c.translate(W / 2, H * 0.42);
    for (let i = 0; i < 16; i++) {
      c.rotate((Math.PI * 2) / 16);
      c.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(255,210,63,0.14)';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, -560); c.lineTo(90, -560); c.closePath(); c.fill();
    }
    c.restore();

    // Poster frame
    c.strokeStyle = INK; c.lineWidth = 10;
    roundedRectPath(c, 22, 22, W - 44, H - 44, 34);
    c.stroke();

    // Logo
    c.save();
    c.translate(W / 2, 108);
    c.rotate(-0.04);
    c.font = '900 72px "Fredoka", "Trebuchet MS", sans-serif';
    c.textAlign = 'center';
    c.lineWidth = 14; c.strokeStyle = INK;
    c.strokeText('NOOB LIFE', 0, 0);
    c.fillStyle = '#ffd23f'; c.fillText('NOOB LIFE', 0, 0);
    c.restore();

    // Red Stamp Banner
    c.save();
    c.translate(W / 2, 178);
    c.rotate(0.02);
    c.fillStyle = '#ff5a5f'; c.strokeStyle = INK; c.lineWidth = 6;
    roundedRectPath(c, -255, -28, 510, 56, 16); c.fill(); c.stroke();
    c.fillStyle = '#ffffff';
    c.font = '900 28px "Fredoka", sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`I FAILED AT ${r.dist}m!`, 0, 1);
    c.restore();

    // Hero cartoon dizzy portrait in circle!
    c.fillStyle = '#fffdf5'; c.strokeStyle = INK; c.lineWidth = 7;
    c.beginPath(); c.arc(W / 2, 345, 118, 0, Math.PI * 2); c.fill(); c.stroke();
    drawCharacter(c, W / 2, 430, currentChar(), currentHat(), {
      expr: 'dizzy', bigHead: save.settings.bigHead, scale: 1.85, onGround: true
    });
    // Orbit stars
    c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 4;
    for (const [sx, sy] of [[W / 2 - 125, 270], [W / 2 + 128, 290], [W / 2 - 108, 420]]) {
      c.beginPath(); c.arc(sx, sy, 12, 0, Math.PI * 2); c.fill(); c.stroke();
    }

    // Main Stats Card
    c.fillStyle = '#fffdf5'; c.strokeStyle = INK; c.lineWidth = 6;
    roundedRectPath(c, 58, 495, W - 116, 226, 24); c.fill(); c.stroke();

    c.fillStyle = INK;
    c.font = '900 24px "Fredoka", sans-serif';
    c.textAlign = 'center';
    c.fillText(`K.O. BY ${r.cause.toUpperCase()}`, W / 2, 540, W - 156);

    c.font = '900 66px "Fredoka", sans-serif';
    c.fillStyle = '#1ea866';
    c.fillText(`${r.score.toLocaleString()} PTS`, W / 2, 612, W - 156);

    c.font = '800 24px "Fredoka", sans-serif';
    c.fillStyle = '#414b63';
    c.fillText(`Best: ${save.bestScore.toLocaleString()}  •  Coins: +${r.coins}  •  ${save.playerName}`, W / 2, 668, W - 156);

    // Verdict pill (auto-sized text fit!)
    const pillX = 58, pillW = W - 116;
    const verdictText = `VERDICT: ${r.verdict.toUpperCase()}`;
    c.fillStyle = '#ffd23f'; c.strokeStyle = INK; c.lineWidth = 5;
    roundedRectPath(c, pillX, 748, pillW, 56, 28); c.fill(); c.stroke();
    c.fillStyle = INK;
    let vf = 23;
    c.font = `900 ${vf}px "Fredoka", sans-serif`;
    while (vf > 14 && c.measureText(verdictText).width > pillW - 44) {
      vf--;
      c.font = `900 ${vf}px "Fredoka", sans-serif`;
    }
    c.textBaseline = 'middle';
    c.fillText(verdictText, W / 2, 777, pillW - 36);
  }

  function openShareModal() {
    AudioEngine.playSfx('click');
    drawShareCard();
    dom.shareCaptionPreview.textContent = buildShareCaption();
    dom.shareModal.classList.remove('hidden');
  }

  async function shareScoreNative() {
    const caption = buildShareCaption();
    try {
      const blob = await new Promise(res => dom.shareCardCanvas.toBlob(res, 'image/png'));
      const file = blob ? new File([blob], 'noob-life-fail.png', { type: 'image/png' }) : null;
      if (navigator.share && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ title: 'NOOB LIFE Fail Card', text: caption, files: [file] });
        showToast('📤 Shared your epic fail!');
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: 'NOOB LIFE', text: caption });
        showToast('📤 Shared!');
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    copyCaption();
  }

  function downloadShareCard() {
    dom.shareCardCanvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `noob-life-${lastRunSummary.dist}m.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('⬇ Score card saved!');
      AudioEngine.playSfx('reward');
    }, 'image/png');
  }

  async function copyCaption() {
    const text = buildShareCaption();
    try {
      await navigator.clipboard.writeText(text);
      showToast('📋 Funny caption copied!');
    } catch (_) {
      showToast('Copy this text manually from the box!');
    }
    AudioEngine.playSfx('click');
  }

  /* -----------------------------------------------------------------------
     17. EASTER EGGS
     ----------------------------------------------------------------------- */
  function triggerKonamiSecret() {
    if (!save.secrets.konami) {
      save.secrets.konami = true;
      save.settings.bigHead = true;
      persistSave();
      unlockAchievement('konami_egg');
    } else {
      save.settings.bigHead = !save.settings.bigHead;
      persistSave();
    }
    AudioEngine.playSfx('fanfare');
    spawnBurst(viewW * 0.5, viewH * 0.4, ['#ffd23f', '#ff5a5f', '#38d989', '#39b8ff'], 30, 380, 'star');
    showToast(`🤯 BIG HEAD MODE: ${save.settings.bigHead ? 'ON!' : 'OFF!'}`);
    refreshMenuIndicators();
  }

  /* -----------------------------------------------------------------------
     18. BUTTON WIRING
     ----------------------------------------------------------------------- */
  $('btnPlay').addEventListener('click', startGame);
  $('btnRetry').addEventListener('click', startGame);
  $('btnPause').addEventListener('click', pauseGame);
  $('btnResume').addEventListener('click', resumeGame);
  $('btnPauseRestart').addEventListener('click', startGame);
  $('btnPauseMenu').addEventListener('click', goToMenu);
  $('btnPauseSettings').addEventListener('click', () => { openSettings(); });
  $('btnGoMenu').addEventListener('click', goToMenu);
  $('btnGoChars').addEventListener('click', () => openShop('chars'));
  $('btnOpenChars').addEventListener('click', () => openShop('chars'));
  $('btnOpenQuests').addEventListener('click', () => openQuests(canClaimDaily() ? 'daily' : 'challenges'));
  $('btnOpenBoard').addEventListener('click', () => openBoard('local'));
  $('btnOpenSettings').addEventListener('click', openSettings);
  $('btnQuickMute').addEventListener('click', toggleQuickMute);

  // Replay & Share
  $('btnWatchReplay').addEventListener('click', startReplay);
  $('btnReplayClose').addEventListener('click', closeReplay);
  $('btnReplayRestart').addEventListener('click', () => { replayCursor = 0; replayPauseFlash = 0; AudioEngine.playSfx('click'); });
  $('btnReplaySlow').addEventListener('click', () => {
    replaySpeed = replaySpeed < 1 ? 1 : 0.5;
    dom.replaySpeedLabel.textContent = replaySpeed < 1 ? '0.5× SLOW-MO' : '1× NORMAL';
    AudioEngine.playSfx('click');
  });
  $('btnShareScore').addEventListener('click', openShareModal);
  $('btnNativeShare').addEventListener('click', shareScoreNative);
  $('btnDownloadCard').addEventListener('click', downloadShareCard);
  $('btnCopyCaption').addEventListener('click', copyCaption);

  // Close modal buttons & backdrop click
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      AudioEngine.playSfx('click');
      $(btn.dataset.close).classList.add('hidden');
      if (btn.dataset.close === 'settingsModal' && STATE.mode === 'paused') {
        dom.pauseModal.classList.remove('hidden');
      }
    });
  });

  // Tab switchers
  document.querySelectorAll('[data-shop-tab]').forEach(b => b.addEventListener('click', () => {
    AudioEngine.playSfx('click');
    currentShopTab = b.dataset.shopTab;
    previewSelection = {
      tab: currentShopTab,
      id: currentShopTab === 'chars' ? save.selectedChar : currentShopTab === 'hats' ? save.selectedHat : save.selectedTrail
    };
    document.querySelectorAll('[data-shop-tab]').forEach(x => x.classList.toggle('active', x === b));
    renderShop();
  }));
  document.querySelectorAll('[data-quest-tab]').forEach(b => b.addEventListener('click', () => {
    AudioEngine.playSfx('click');
    currentQuestTab = b.dataset.questTab;
    document.querySelectorAll('[data-quest-tab]').forEach(x => x.classList.toggle('active', x === b));
    renderQuests();
  }));
  document.querySelectorAll('[data-board-tab]').forEach(b => b.addEventListener('click', () => {
    AudioEngine.playSfx('click');
    currentBoardTab = b.dataset.boardTab;
    document.querySelectorAll('[data-board-tab]').forEach(x => x.classList.toggle('active', x === b));
    renderBoard();
  }));

  // Save player nickname
  $('btnSaveName').addEventListener('click', () => {
    const clean = dom.playerNameInput.value.trim().slice(0, 16) || 'NoobHero';
    save.playerName = clean;
    persistSave();
    AudioEngine.playSfx('click');
    showToast(`Nickname set to "${clean}"!`);
    renderBoard();
  });

  // Menu logo 7-tap Easter egg!
  $('logoTitleBtn').addEventListener('click', () => {
    AudioEngine.ensure();
    STATE.logoTapCount++;
    AudioEngine.playSfx('coin', STATE.logoTapCount);
    spawnBurst(viewW * 0.5, viewH * 0.25, ['#ffd23f', '#ff5a5f', '#38d989'], 6, 180, 'star');
    if (STATE.logoTapCount === 7) {
      STATE.logoTapCount = 0;
      if (!save.secrets.logoEgg) {
        save.secrets.logoEgg = true;
        save.coins += 100;
        persistSave();
        unlockAchievement('logo_egg');
        showToast('🐣 GIGA NOOB SECRET! +100$!');
      } else {
        showToast('🎉 GIGA NOOB CONFETTI!');
      }
      AudioEngine.playSfx('fanfare');
      spawnBurst(viewW * 0.5, viewH * 0.3, ['#ffd23f', '#ff5a5f', '#38d989', '#39b8ff'], 28, 380, 'rect');
      refreshMenuIndicators();
    }
  });

  // Coin pill 5-tap mobile Konami Easter egg or opens Shop
  $('btnMenuCoins').addEventListener('click', () => {
    STATE.coinTapCount++;
    if (STATE.coinTapCount >= 5) {
      STATE.coinTapCount = 0;
      triggerKonamiSecret();
      return;
    }
    setTimeout(() => { STATE.coinTapCount = 0; }, 1200);
    openShop('chars');
  });

  // Settings toggles
  dom.toggleSfx.addEventListener('click', () => {
    save.settings.sfx = !save.settings.sfx;
    AudioEngine.syncVolumes();
    persistSave(); syncSettingsUI(); refreshMenuIndicators();
    AudioEngine.playSfx('click');
  });
  dom.toggleMusic.addEventListener('click', () => {
    save.settings.music = !save.settings.music;
    AudioEngine.syncVolumes();
    if (save.settings.music && STATE.mode === 'playing') AudioEngine.startMusic();
    else AudioEngine.stopMusic();
    persistSave(); syncSettingsUI(); refreshMenuIndicators();
  });
  dom.volumeSlider.addEventListener('input', () => {
    save.settings.volume = Number(dom.volumeSlider.value) / 100;
    AudioEngine.syncVolumes();
    dom.volumeValueLabel.textContent = `${dom.volumeSlider.value}%`;
    persistSave();
  });
  dom.toggleTouchBtns.addEventListener('click', () => {
    const order = ['auto', 'on', 'off'];
    save.settings.touchBtns = order[(order.indexOf(save.settings.touchBtns) + 1) % order.length];
    persistSave(); syncSettingsUI();
    if (STATE.mode === 'playing') dom.touchControls.classList.toggle('hidden', !shouldShowTouchPads());
  });
  dom.toggleHaptics.addEventListener('click', () => {
    save.settings.haptics = !save.settings.haptics;
    persistSave(); syncSettingsUI();
  });
  dom.toggleLowFx.addEventListener('click', () => {
    save.settings.lowFx = !save.settings.lowFx;
    persistSave(); syncSettingsUI();
  });
  dom.toggleBigHead.addEventListener('click', () => {
    save.settings.bigHead = !save.settings.bigHead;
    persistSave(); syncSettingsUI();
    showToast(`Big Head Mode: ${save.settings.bigHead ? 'ON' : 'OFF'}`);
  });

  // DO NOT PRESS Easter egg!
  $('btnDoNotPress').addEventListener('click', () => {
    AudioEngine.playSfx('fart');
    vibrate([60, 40, 60]);
    STATE.menuFlipTimer = 4.2;
    if (!save.secrets.buttonEgg) {
      save.secrets.buttonEgg = true;
      persistSave();
      unlockAchievement('button_egg');
    }
    showToast('🚨 ERROR 404: Too much noob detected (jk lol)');
    syncSettingsUI();
    refreshMenuIndicators();
  });

  // Reset save (two-tap confirm without ugly native confirm blocking tests)
  let resetConfirmArm = false;
  $('btnResetData').addEventListener('click', (e) => {
    const b = e.currentTarget;
    if (!resetConfirmArm) {
      resetConfirmArm = true;
      b.textContent = 'Tap Again!';
      setTimeout(() => { resetConfirmArm = false; b.textContent = 'Reset Save'; }, 3000);
      return;
    }
    resetConfirmArm = false;
    b.textContent = 'Reset Save';
    save = defaultSave();
    persistSave();
    syncSettingsUI();
    refreshMenuIndicators();
    showToast('Save wiped! Fresh noob energy.');
  });

  /* -----------------------------------------------------------------------
     19. MAIN RAF LOOP & INIT
     ----------------------------------------------------------------------- */
  let lastTs = 0;
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const rawDt = (ts - lastTs) / 1000;
    lastTs = ts;
    const dt = clamp(rawDt, 0, 0.05);
    STATE.time += dt;

    if (STATE.mode === 'menu') updateMenu(dt);
    else if (STATE.mode === 'playing') updatePlaying(dt);
    else if (STATE.mode === 'dying') updateDying(dt);
    else if (STATE.mode === 'replay') updateReplay(dt);

    renderMain();

    if (!dom.charsModal.classList.contains('hidden')) {
      drawPreviewCanvas();
    }

    requestAnimationFrame(loop);
  }

  function init() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    seedBackground();
    player.x = playerX;
    player.y = groundY;
    refreshMenuIndicators();
    dom.menuSpeech.textContent = pick(MENU_QUIPS);

    // Offline PWA Service Worker registration (only when served over http/https)
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }

    requestAnimationFrame(loop);
  }

  // Expose tiny read-only debug hook for automated sanity checks
  window.__NOOB_LIFE__ = {
    getState: () => ({
      mode: STATE.mode,
      score: Math.floor(STATE.score),
      distance: Math.floor(STATE.distance),
      coins: save.coins,
      runCoins: STATE.runCoins,
      obstacles: obstacles.length,
      playerY: Math.round(player.y),
      groundY: Math.round(groundY),
      onGround: player.onGround,
      sliding: player.sliding,
      speed: Math.round(STATE.speed),
      bestScore: save.bestScore
    })
  };

  init();
})();
