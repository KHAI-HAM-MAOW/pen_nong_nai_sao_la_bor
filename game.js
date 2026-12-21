(() => {
  // ================== WEAPON DATA (Red vs Blue) ==================
  const WEAPONS = {
    dual_pistols: {
      id: 'dual_pistols',
      team: 'red',
      label: 'ປືນຄູ່',
      damage: 22,
      fireRateMs: 220,
      magSize: 24,
      reserve: 96,
      reloadMs: 1400,
      spread: 14,
      audio: 'dual',
      svg: `<svg viewBox="0 0 48 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h15v4H12l-2 6H6l1-6H4z"/><path d="M27 7h15v4h-7l-2 6h-4l1-6h-3z"/></svg>`
    },
    thompson: {
      id: 'thompson',
      team: 'red',
      label: 'ທອມສັນ',
      damage: 18,
      fireRateMs: 105,
      magSize: 45,
      reserve: 180,
      reloadMs: 1900,
      spread: 20,
      audio: 'smg',
      svg: `<svg viewBox="0 0 54 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h38v3H28l-2 6h-4l1-6H14l-7 5-4-1 5-4H3z"/><circle cx="29" cy="14" r="3.8"/><line x1="41" y1="9.5" x2="50" y2="9.5"/></svg>`
    },
    m4: {
      id: 'm4',
      team: 'red',
      label: 'M4',
      damage: 30,
      fireRateMs: 135,
      magSize: 30,
      reserve: 120,
      reloadMs: 1700,
      spread: 10,
      audio: 'm4',
      svg: `<svg viewBox="0 0 56 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h9l2-2h14l1 2h12v2H29l-2 5h-3l1-5h-7l-1 6h-3l1-6H3z"/><line x1="41" y1="10" x2="53" y2="10"/><line x1="16" y1="6" x2="22" y2="6"/></svg>`
    },
    magnum: {
      id: 'magnum',
      team: 'blue',
      label: 'ແມັກນຳ',
      damage: 48,
      fireRateMs: 520,
      magSize: 6,
      reserve: 36,
      reloadMs: 1800,
      spread: 6,
      audio: 'magnum',
      svg: `<svg viewBox="0 0 46 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h32v3.5H20l-2 6.5h-5l1-6.5h-8z"/><circle cx="19" cy="8.8" r="2.2"/></svg>`
    },
    mini_uzi: {
      id: 'mini_uzi',
      team: 'blue',
      label: 'ມິນິອູຊີ',
      damage: 15,
      fireRateMs: 85,
      magSize: 36,
      reserve: 144,
      reloadMs: 1450,
      spread: 24,
      audio: 'uzi',
      svg: `<svg viewBox="0 0 46 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h22v5h-6v7h-4v-7h-7v6H9V6z"/><line x1="30" y1="8.5" x2="40" y2="8.5"/></svg>`
    },
    ak: {
      id: 'ak',
      team: 'blue',
      label: 'AK',
      damage: 34,
      fireRateMs: 155,
      magSize: 30,
      reserve: 120,
      reloadMs: 1950,
      spread: 14,
      audio: 'ak',
      svg: `<svg viewBox="0 0 56 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l8-4h19l2-2h6l1 2h6v2H32l-1 6-3 1-1-5-7 0-1 5h-3l1-5-6 3z"/><line x1="45" y1="9" x2="53" y2="9"/></svg>`
    }
  };

  const TEAM_WEAPONS = {
    red: ['dual_pistols', 'thompson', 'm4'],
    blue: ['magnum', 'mini_uzi', 'ak']
  };

  const SAMPLE_LAO_NAMES = [
    'ທ້າວຕົ້ນ', 'ສົມຊາຍ', 'ນາງຟ້າ', 'ບຸນມີ', 'ວິໄລ', 'ອານຸສອນ',
    'ແສງດາວ', 'ສຸລິຍາ', 'ຄຳຫຼ້າ', 'ພອນໄຊ', 'ມະນີ', 'ສາຍຝົນ',
    'ເພັດ', 'ຈັນທອນ', 'ດາລາ', 'ຕູ່', 'ນ້ອຍ', 'ແກ້ວ', 'ກິ່ງ', 'ປ໋ອງ',
    'ຕ້າ', 'ບິກ', 'ໂຈ້', 'ແອັນ', 'ນັດ', 'ຝົນ', 'ລົດ', 'ຕ໋ອກ', 'ອ໋ອດ'
  ];

  // ================== SYNTHESIZED AUDIO ENGINE ==================
  let audioCtx = null;
  let soundEnabled = true;

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playNoiseBurst(ctx, duration, freq, q, vol) {
    const len = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  function playGunSound(type) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'magnum') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.22);
      gain.gain.setValueAtTime(0.36, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      playNoiseBurst(ctx, 0.26, 750, 0.6, 0.48);
    } else if (type === 'ak') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      playNoiseBurst(ctx, 0.15, 1100, 0.85, 0.36);
    } else if (type === 'm4') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.11);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      playNoiseBurst(ctx, 0.12, 1600, 1.1, 0.32);
    } else if (type === 'smg' || type === 'uzi') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(type === 'uzi' ? 320 : 210, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      playNoiseBurst(ctx, 0.08, type === 'uzi' ? 2100 : 1400, 1.2, 0.25);
    } else {
      osc.type = 'square';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.09);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      playNoiseBurst(ctx, 0.1, 1800, 1.0, 0.26);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  function playSimpleTone(freqStart, freqEnd, dur, type = 'sine', vol = 0.16) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  // ================== STATE ==================
  const state = {
    phase: 'lobby',
    playerName: 'Soldier_01',
    team: 'red',
    roomCode: '4821',
    isHost: true,
    isReady: false,
    matchMinutes: 5,
    timeLeftSec: 300,
    hp: 100,
    deadCooldown: 0,
    myKills: 0,
    myDeaths: 0,
    redDeaths: 0,
    blueDeaths: 0,
    equippedList: [],
    activeWeaponIdx: 2,
    ammoState: {},
    reloading: false,
    reloadProgress: 0,
    lastShotAt: 0,
    isFiring: false,
    pendingLoot: null,
    cameraActive: false,
    cameraStream: null,
    roster: [],
    enemies: [],
    particles: [],
    screenShake: 0,
    lastTickAt: 0,
    timerAcc: 0
  };

  let bc = null;
  try {
    if ('BroadcastChannel' in window) {
      bc = new BroadcastChannel('pen_nong_nai_room');
      bc.onmessage = (e) => {
        const msg = e.data;
        if (!msg || msg.roomCode !== state.roomCode) return;
        if (msg.type === 'START_GAME' && state.phase === 'lobby') {
          state.matchMinutes = msg.matchMinutes;
          startMatch();
        } else if (msg.type === 'PLAYER_KILL') {
          if (msg.victimTeam === 'red') state.redDeaths++;
          else state.blueDeaths++;
          updateScoreboardDOM();
        }
      };
    }
  } catch (_) {}

  // ================== DOM REFS ==================
  const $ = (id) => document.getElementById(id);
  const cameraFeed = $('cameraFeed');
  const arCanvas = $('arCanvas');
  const ctx2d = arCanvas.getContext('2d');

  const lobbyScreen = $('lobbyScreen');
  const gameScreen = $('gameScreen');
  const resultScreen = $('resultScreen');

  const toastMsg = $('toastMsg');
  let toastTimer = null;
  function showToast(text) {
    toastMsg.textContent = text;
    toastMsg.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastMsg.classList.remove('show'), 2200);
  }

  // ================== FULLSCREEN & CAMERA ==================
  async function toggleFullscreen() {
    ensureAudio();
    try {
      if (!document.fullscreenElement) {
        const el = document.documentElement;
        if (el.requestFullscreen) await el.requestFullscreen();
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('landscape').catch(() => {});
        }
        showToast('ເປີດໂໝດເຕັມຈໍແລ້ວ');
      } else {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    } catch (_) {
      showToast('iOS: ກົດ Share → Add to Home Screen ເພື່ອເຕັມຈໍ');
    }
  }

  async function toggleCamera() {
    ensureAudio();
    if (state.cameraActive) {
      if (state.cameraStream) {
        state.cameraStream.getTracks().forEach((t) => t.stop());
        state.cameraStream = null;
      }
      cameraFeed.style.display = 'none';
      state.cameraActive = false;
      $('camToggleLobbyText').textContent = 'ກ້ອງຈິງ';
      showToast('ສະຫຼັບໄປໂໝດຈຳລອງ AR');
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('ອຸປະກອນບໍ່ຮອງຮັບກ້ອງ — ໃຊ້ໂໝດຈຳລອງ AR ແທນ');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      state.cameraStream = stream;
      cameraFeed.srcObject = stream;
      cameraFeed.style.display = 'block';
      state.cameraActive = true;
      $('camToggleLobbyText').textContent = 'ປິດກ້ອງ';
      showToast('ເປີດກ້ອງມືຖືສຳເລັດ!');
    } catch (_) {
      showToast('ບໍ່ໄດ້ຮັບອະນຸຍາດກ້ອງ — ໃຊ້ໂໝດຈຳລອງ AR ຕໍ່');
    }
  }

  // ================== LOBBY & ROSTER ==================
  function generateRoster() {
    const roster = [];
    roster.push({
      id: 'me',
      name: state.playerName || 'Soldier_01',
      team: state.team,
      ready: state.isReady,
      isMe: true,
      isHost: state.isHost
    });
    const neededRed = state.team === 'red' ? 14 : 15;
    const neededBlue = state.team === 'blue' ? 14 : 15;
    let idx = 0;
    for (let i = 0; i < neededRed; i++) {
      roster.push({
        id: 'r' + i,
        name: SAMPLE_LAO_NAMES[idx++ % SAMPLE_LAO_NAMES.length],
        team: 'red',
        ready: true,
        isMe: false,
        isHost: false
      });
    }
    for (let i = 0; i < neededBlue; i++) {
      roster.push({
        id: 'b' + i,
        name: SAMPLE_LAO_NAMES[idx++ % SAMPLE_LAO_NAMES.length],
        team: 'blue',
        ready: true,
        isMe: false,
        isHost: false
      });
    }
    state.roster = roster;
    renderLobby();
  }

  function renderTeamButtonIcons() {
    $('redBtnIcons').innerHTML = TEAM_WEAPONS.red.map((wid) => WEAPONS[wid].svg).join('');
    $('blueBtnIcons').innerHTML = TEAM_WEAPONS.blue.map((wid) => WEAPONS[wid].svg).join('');
  }

  function renderLobby() {
    $('activeRoomLabel').textContent = state.roomCode;
    $('hostStatusText').textContent = state.isHost ? 'ສະຖານະ: ຫົວໜ້າຫ້ອງ' : 'ສະຖານະ: ສະມາຊິກ';
    $('selectRedBtn').classList.toggle('red-active', state.team === 'red');
    $('selectBlueBtn').classList.toggle('blue-active', state.team === 'blue');

    const me = state.roster.find((p) => p.isMe);
    if (me) {
      me.name = state.playerName || 'Soldier_01';
      me.team = state.team;
      me.ready = state.isReady;
    }

    const reds = state.roster.filter((p) => p.team === 'red');
    const blues = state.roster.filter((p) => p.team === 'blue');

    $('totalPlayersCount').textContent = state.roster.length;
    $('redCountLabel').textContent = `${reds.length}/15`;
    $('blueCountLabel').textContent = `${blues.length}/15`;

    const renderList = (list, el) => {
      el.innerHTML = list.map((p) => `
        <div class="player-item ${p.isMe ? 'is-me' : ''}">
          <span class="player-name">${p.isHost ? '★ ' : ''}${escapeHtml(p.name)}</span>
          <span class="ready-dot ${p.ready ? 'ready' : ''}"></span>
        </div>
      `).join('');
    };
    renderList(reds, $('redRosterList'));
    renderList(blues, $('blueRosterList'));

    const readyBtn = $('readyBtn');
    readyBtn.classList.toggle('is-ready', state.isReady);
    readyBtn.textContent = state.isReady ? 'ພ້ອມແລ້ວ ✓' : 'ກຽມພ້ອມ';

    // Weapon preview strip: PURE GUN ICONS (no text names)
    const preview = $('teamWeaponPreview');
    preview.innerHTML = TEAM_WEAPONS[state.team].map((wid) => {
      const w = WEAPONS[wid];
      return `<div class="weapon-icon-chip" title="${w.label}">${w.svg}</div>`;
    }).join('');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // ================== MATCH INIT ==================
  function setupWeaponsForPlayer() {
    state.equippedList = [...TEAM_WEAPONS[state.team]];
    state.activeWeaponIdx = 2;
    state.ammoState = {};
    Object.keys(WEAPONS).forEach((wid) => {
      state.ammoState[wid] = {
        mag: WEAPONS[wid].magSize,
        reserve: WEAPONS[wid].reserve
      };
    });
    state.reloading = false;
    state.reloadProgress = 0;
    renderWeaponBar();
    updateHudWeapon();
  }

  function spawnEnemies() {
    state.enemies = [];
    const enemyTeam = state.team === 'red' ? 'blue' : 'red';
    const enemyNames = state.roster.filter((p) => p.team === enemyTeam).map((p) => p.name);
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 5; i++) {
      const depth = 0.72 + (i % 3) * 0.22;
      state.enemies.push({
        id: i,
        name: enemyNames[i % enemyNames.length] || `Enemy_${i + 1}`,
        team: enemyTeam,
        x: (0.18 + i * 0.16) * w,
        y: (0.44 + (i % 2) * 0.08) * h,
        baseY: (0.44 + (i % 2) * 0.08) * h,
        vx: (Math.random() < 0.5 ? -1 : 1) * (28 + Math.random() * 34),
        phase: Math.random() * Math.PI * 2,
        scale: depth,
        hp: 100,
        maxHp: 100,
        deadCooldown: 0,
        hitFlash: 0,
        shootCooldown: 2.8 + Math.random() * 4.5,
        weaponId: TEAM_WEAPONS[enemyTeam][i % 3]
      });
    }
  }

  function startMatch() {
    ensureAudio();
    state.playerName = ($('playerNameInput').value || 'Soldier_01').trim();
    state.phase = 'playing';
    state.timeLeftSec = state.matchMinutes * 60;
    state.hp = 100;
    state.deadCooldown = 0;
    state.myKills = 0;
    state.myDeaths = 0;
    state.redDeaths = 0;
    state.blueDeaths = 0;
    state.pendingLoot = null;
    $('lootPopup').classList.remove('active');
    $('deathOverlay').classList.remove('active');

    setupWeaponsForPlayer();
    resizeCanvas();
    spawnEnemies();

    $('hudPlayerName').textContent = state.playerName;
    $('hudTeamDot').style.background = state.team === 'red' ? 'var(--red)' : 'var(--blue)';
    updateHpDOM();
    updateScoreboardDOM();

    lobbyScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    gameScreen.classList.add('active');
    playSimpleTone(440, 880, 0.22, 'triangle', 0.15);
  }

  function endMatch() {
    state.phase = 'ended';
    state.isFiring = false;
    gameScreen.classList.remove('active');
    $('deathOverlay').classList.remove('active');
    resultScreen.classList.add('active');

    $('resRoomCode').textContent = state.roomCode;
    $('resRedDeaths').textContent = state.redDeaths;
    $('resBlueDeaths').textContent = state.blueDeaths;
    $('resMyKills').textContent = state.myKills;
    $('resMyDeaths').textContent = state.myDeaths;

    let winnerText = 'ສະເໝີກັນ!';
    let color = '#f0abfc';
    if (state.redDeaths < state.blueDeaths) {
      winnerText = 'ທີມສີແດງ ຊະນະ!';
      color = '#fca5a5';
    } else if (state.blueDeaths < state.redDeaths) {
      winnerText = 'ທີມສີຟ້າ ຊະນະ!';
      color = '#93c5fd';
    }
    const wt = $('resWinnerText');
    wt.textContent = winnerText;
    wt.style.color = color;
    playSimpleTone(523, 784, 0.4, 'triangle', 0.2);
  }

  // ================== HUD UPDATES ==================
  function getCurrentWeapon() {
    const wid = state.equippedList[state.activeWeaponIdx] || TEAM_WEAPONS[state.team][0];
    return WEAPONS[wid];
  }

  function renderWeaponBar() {
    const bar = $('weaponBar');
    bar.innerHTML = state.equippedList.map((wid, idx) => {
      const w = WEAPONS[wid];
      const active = idx === state.activeWeaponIdx ? 'active' : '';
      return `
        <button type="button" class="weapon-slot ${active}" data-widx="${idx}" title="${w.label}" aria-label="${w.label}">
          ${w.svg}
        </button>
      `;
    }).join('');
    bar.querySelectorAll('.weapon-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.deadCooldown > 0) return;
        const i = Number(btn.dataset.widx);
        if (i === state.activeWeaponIdx) return;
        state.activeWeaponIdx = i;
        state.reloading = false;
        $('reloadBarWrap').classList.remove('active');
        renderWeaponBar();
        updateHudWeapon();
        playSimpleTone(620, 420, 0.08, 'square', 0.09);
      });
    });
  }

  function updateHudWeapon() {
    const w = getCurrentWeapon();
    const st = state.ammoState[w.id];
    $('hudGunIconWrap').innerHTML = w.svg;
    $('hudAmmo').textContent = st.mag;
    $('hudReserve').textContent = st.reserve;
  }

  function updateHpDOM() {
    const hp = Math.max(0, Math.round(state.hp));
    $('hpPercentText').textContent = `${hp}%`;
    $('heartBox').classList.toggle('low', hp <= 30 && hp > 0);
  }

  function updateScoreboardDOM() {
    $('redDeathsCount').textContent = state.redDeaths;
    $('blueDeathsCount').textContent = state.blueDeaths;
    const m = Math.floor(state.timeLeftSec / 60);
    const s = Math.floor(state.timeLeftSec % 60);
    $('matchTimerDisplay').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function addKillFeed(text) {
    const feed = $('killFeed');
    const el = document.createElement('div');
    el.className = 'kill-toast';
    el.textContent = text;
    feed.prepend(el);
    while (feed.children.length > 3) feed.lastChild.remove();
    setTimeout(() => el.remove(), 2500);
  }

  function spawnDamageText(x, y, dmg, isKill) {
    const el = document.createElement('div');
    el.className = 'dmg-float';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = isKill ? '#ef4444' : '#f0abfc';
    el.textContent = isKill ? `KILL -${dmg}` : `-${dmg}`;
    gameScreen.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }

  // ================== COMBAT ACTIONS ==================
  function startReload() {
    if (state.phase !== 'playing' || state.deadCooldown > 0 || state.reloading) return;
    const w = getCurrentWeapon();
    const st = state.ammoState[w.id];
    if (st.mag >= w.magSize || st.reserve <= 0) return;

    state.reloading = true;
    state.reloadProgress = 0;
    $('reloadBarWrap').classList.add('active');
    playSimpleTone(320, 180, 0.12, 'triangle', 0.12);
  }

  function finishReload() {
    const w = getCurrentWeapon();
    const st = state.ammoState[w.id];
    const needed = w.magSize - st.mag;
    const take = Math.min(needed, st.reserve);
    st.mag += take;
    st.reserve -= take;
    state.reloading = false;
    $('reloadBarWrap').classList.remove('active');
    updateHudWeapon();
    playSimpleTone(500, 740, 0.1, 'square', 0.12);
  }

  function triggerMuzzleAndRecoil() {
    const mf = $('muzzleFlash');
    mf.style.opacity = '1';
    setTimeout(() => { mf.style.opacity = '0'; }, 55);
    const ret = $('reticle');
    ret.classList.add('kick');
    setTimeout(() => ret.classList.remove('kick'), 65);
    state.screenShake = Math.min(10, state.screenShake + 4.5);
  }

  function flashHitMarker(isKill) {
    const hm = $('hitMarker');
    hm.style.opacity = '1';
    hm.querySelectorAll('line').forEach((l) => {
      l.setAttribute('stroke', isKill ? '#ef4444' : '#f0abfc');
    });
    setTimeout(() => { hm.style.opacity = '0'; }, 120);
  }

  function shootOnce() {
    if (state.phase !== 'playing' || state.deadCooldown > 0 || state.reloading) return;
    const now = performance.now();
    const w = getCurrentWeapon();
    if (now - state.lastShotAt < w.fireRateMs) return;

    const st = state.ammoState[w.id];
    if (st.mag <= 0) {
      startReload();
      return;
    }

    state.lastShotAt = now;
    st.mag--;
    updateHudWeapon();
    playGunSound(w.audio);
    triggerMuzzleAndRecoil();

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    let bestEnemy = null;
    let bestDist = Infinity;
    for (const e of state.enemies) {
      if (e.deadCooldown > 0) continue;
      const bw = 62 * e.scale;
      const bh = 138 * e.scale;
      const left = e.x - bw * 0.55;
      const right = e.x + bw * 0.55;
      const top = e.y - bh * 0.58;
      const bottom = e.y + bh * 0.48;
      if (cx >= left - w.spread && cx <= right + w.spread && cy >= top - w.spread && cy <= bottom + w.spread) {
        const d = Math.hypot(cx - e.x, cy - e.y);
        if (d < bestDist) {
          bestDist = d;
          bestEnemy = e;
        }
      }
    }

    if (bestEnemy) {
      const isHeadshot = cy < bestEnemy.y - 22 * bestEnemy.scale;
      const dmg = isHeadshot ? Math.round(w.damage * 1.45) : w.damage;
      bestEnemy.hp = Math.max(0, bestEnemy.hp - dmg);
      bestEnemy.hitFlash = 0.16;

      for (let i = 0; i < 6; i++) {
        state.particles.push({
          x: cx + (Math.random() - 0.5) * 14,
          y: cy + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 180,
          vy: (Math.random() - 0.5) * 180,
          life: 0.35,
          color: isHeadshot ? '#ef4444' : '#f0abfc'
        });
      }

      if (bestEnemy.hp <= 0) {
        bestEnemy.deadCooldown = 30;
        state.myKills++;
        if (bestEnemy.team === 'red') state.redDeaths++;
        else state.blueDeaths++;
        updateScoreboardDOM();
        flashHitMarker(true);
        spawnDamageText(bestEnemy.x, bestEnemy.y - 54 * bestEnemy.scale, dmg, true);
        playSimpleTone(740, 1180, 0.16, 'triangle', 0.22);
        addKillFeed(`${state.playerName} ຂ້າ ${bestEnemy.name}`);
        showLootPopup(bestEnemy.weaponId, bestEnemy.name);
        if (bc) bc.postMessage({ type: 'PLAYER_KILL', roomCode: state.roomCode, victimTeam: bestEnemy.team });
      } else {
        flashHitMarker(false);
        spawnDamageText(bestEnemy.x, bestEnemy.y - 50 * bestEnemy.scale, dmg, false);
        playSimpleTone(1100, 680, 0.05, 'sine', 0.11);
      }
    }
  }

  function showLootPopup(weaponId, fromName) {
    const w = WEAPONS[weaponId];
    if (!w) return;
    state.pendingLoot = { weaponId, fromName };
    $('lootFromName').textContent = fromName;
    $('lootGunIconWrap').innerHTML = w.svg;
    $('lootGunStats').textContent = `DMG ${w.damage} • MAG ${w.magSize}`;
    $('lootPopup').classList.add('active');
  }

  function takeDamage(amount, fromName) {
    if (state.phase !== 'playing' || state.deadCooldown > 0) return;
    state.hp = Math.max(0, state.hp - amount);
    updateHpDOM();
    state.screenShake = Math.min(12, state.screenShake + 6);

    const vig = $('hitVignette');
    vig.style.opacity = '0.92';
    setTimeout(() => { vig.style.opacity = '0'; }, 240);
    playSimpleTone(130, 55, 0.18, 'sawtooth', 0.22);

    if (state.hp <= 0) {
      state.deadCooldown = 30;
      state.isFiring = false;
      state.reloading = false;
      $('reloadBarWrap').classList.remove('active');
      state.myDeaths++;
      if (state.team === 'red') state.redDeaths++;
      else state.blueDeaths++;
      updateScoreboardDOM();
      $('deathOverlay').classList.add('active');
      $('deathCountdown').textContent = '30';
      addKillFeed(`${fromName || 'ສັດຕູ'} ກຳຈັດ ${state.playerName}`);
      if (bc) bc.postMessage({ type: 'PLAYER_KILL', roomCode: state.roomCode, victimTeam: state.team });
    }
  }

  // ================== RENDER LOOP ==================
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    arCanvas.width = Math.floor(w * dpr);
    arCanvas.height = Math.floor(h * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawStreetArenaBg(w, h) {
    // Dark purple street urban night arena
    const sky = ctx2d.createLinearGradient(0, 0, 0, h * 0.56);
    sky.addColorStop(0, '#090414');
    sky.addColorStop(0.55, '#1d0a36');
    sky.addColorStop(1, '#3b1261');
    ctx2d.fillStyle = sky;
    ctx2d.fillRect(0, 0, w, h * 0.56);

    ctx2d.fillStyle = '#0f061d';
    const blds = [
      [0.02, 0.13, 0.11], [0.14, 0.21, 0.13], [0.29, 0.09, 0.12],
      [0.44, 0.17, 0.15], [0.62, 0.11, 0.11], [0.75, 0.23, 0.14], [0.90, 0.12, 0.10]
    ];
    blds.forEach(([px, py, pw]) => {
      ctx2d.fillRect(px * w, (0.56 - py) * h, pw * w, py * h + 12);
    });

    const g = ctx2d.createLinearGradient(0, h * 0.54, 0, h);
    g.addColorStop(0, '#1e1033');
    g.addColorStop(1, '#090412');
    ctx2d.fillStyle = g;
    ctx2d.fillRect(0, h * 0.54, w, h * 0.46);

    ctx2d.strokeStyle = 'rgba(192, 132, 252, 0.12)';
    ctx2d.lineWidth = 1;
    for (let i = -5; i <= 5; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + i * 26, h * 0.54);
      ctx2d.lineTo(w * 0.5 + i * 165, h);
      ctx2d.stroke();
    }
    for (let r = 1; r <= 4; r++) {
      const yy = h * (0.54 + r * 0.11);
      ctx2d.beginPath();
      ctx2d.moveTo(0, yy);
      ctx2d.lineTo(w, yy);
      ctx2d.stroke();
    }
  }

  function drawEnemy(e) {
    const s = e.scale;
    const isDead = e.deadCooldown > 0;
    const teamColor = e.team === 'red' ? '#ef4444' : '#3b82f6';

    ctx2d.save();
    ctx2d.translate(e.x, e.y);
    if (isDead) ctx2d.globalAlpha = 0.42;

    ctx2d.fillStyle = 'rgba(0,0,0,0.45)';
    ctx2d.beginPath();
    ctx2d.ellipse(0, 58 * s, 24 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx2d.fill();

    const fillCol = e.hitFlash > 0 ? '#ffffff' : (isDead ? '#475569' : teamColor);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx2d.lineWidth = 1.6;

    ctx2d.fillStyle = '#0f0720';
    ctx2d.fillRect(-13 * s, 16 * s, 10 * s, 40 * s);
    ctx2d.fillRect(3 * s, 16 * s, 10 * s, 40 * s);

    ctx2d.fillStyle = fillCol;
    ctx2d.beginPath();
    ctx2d.roundRect(-20 * s, -24 * s, 40 * s, 42 * s, 8 * s);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = e.hitFlash > 0 ? '#ffffff' : '#e2e8f0';
    ctx2d.beginPath();
    ctx2d.arc(0, -40 * s, 14 * s, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = fillCol;
    ctx2d.fillRect(-13 * s, -47 * s, 26 * s, 6 * s);

    ctx2d.fillStyle = '#0f0720';
    ctx2d.fillRect(-8 * s, -6 * s, 30 * s, 6 * s);

    ctx2d.globalAlpha = 1;
    ctx2d.font = `700 ${Math.max(10, Math.round(11 * s))}px 'TiktokCustom', 'Noto Sans Lao', sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = 'rgba(0,0,0,0.8)';
    ctx2d.fillText(e.name, 1, -74 * s + 1);
    ctx2d.fillStyle = '#fff';
    ctx2d.fillText(e.name, 0, -74 * s);

    const barW = 54 * s;
    const barH = 7 * s;
    const barY = -66 * s;
    if (isDead) {
      ctx2d.fillStyle = 'rgba(12, 4, 24, 0.78)';
      ctx2d.strokeStyle = '#fff';
      ctx2d.lineWidth = 1.2;
      ctx2d.beginPath();
      ctx2d.roundRect(-barW / 2, barY - 4, barW, 17 * s, 6);
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.fillStyle = '#f0abfc';
      ctx2d.font = `800 ${Math.max(10, Math.round(11 * s))}px 'TiktokCustom', sans-serif`;
      ctx2d.fillText(`${Math.ceil(e.deadCooldown)}s`, 0, barY + 9 * s);
    } else {
      ctx2d.fillStyle = 'rgba(0,0,0,0.58)';
      ctx2d.fillRect(-barW / 2, barY, barW, barH);
      const pct = Math.max(0, e.hp / e.maxHp);
      ctx2d.fillStyle = '#22c55e';
      ctx2d.fillRect(-barW / 2 + 1, barY + 1, (barW - 2) * pct, barH - 2);
      ctx2d.strokeStyle = 'rgba(255,255,255,0.82)';
      ctx2d.lineWidth = 1;
      ctx2d.strokeRect(-barW / 2, barY, barW, barH);
    }

    ctx2d.restore();
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - state.lastTickAt) / 1000 || 0.016);
    state.lastTickAt = now;

    const w = window.innerWidth;
    const h = window.innerHeight;

    ctx2d.save();
    if (state.screenShake > 0.1) {
      const sx = (Math.random() - 0.5) * state.screenShake;
      const sy = (Math.random() - 0.5) * state.screenShake;
      ctx2d.translate(sx, sy);
      state.screenShake *= 0.8;
    }

    if (state.cameraActive) {
      ctx2d.clearRect(0, 0, w, h);
    } else {
      drawStreetArenaBg(w, h);
    }

    if (state.phase === 'playing') {
      state.timerAcc += dt;
      if (state.timerAcc >= 1) {
        state.timerAcc -= 1;
        state.timeLeftSec = Math.max(0, state.timeLeftSec - 1);
        updateScoreboardDOM();
        if (state.timeLeftSec <= 0) endMatch();
      }

      if (state.isFiring) shootOnce();

      if (state.reloading) {
        const curW = getCurrentWeapon();
        state.reloadProgress += (dt * 1000) / curW.reloadMs;
        $('reloadFill').style.width = `${Math.min(100, state.reloadProgress * 100)}%`;
        if (state.reloadProgress >= 1) finishReload();
      }

      if (state.deadCooldown > 0) {
        state.deadCooldown = Math.max(0, state.deadCooldown - dt);
        $('deathCountdown').textContent = Math.ceil(state.deadCooldown);
        if (state.deadCooldown === 0) {
          state.hp = 100;
          updateHpDOM();
          $('deathOverlay').classList.remove('active');
          showToast('ເກີດໃໝ່ແລ້ວ! ເລືອດ 100%');
        }
      }

      for (const e of state.enemies) {
        if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);

        if (e.deadCooldown > 0) {
          e.deadCooldown = Math.max(0, e.deadCooldown - dt);
          if (e.deadCooldown === 0) {
            e.hp = e.maxHp;
            e.x = (0.14 + Math.random() * 0.72) * w;
          }
        } else {
          e.phase += dt * 1.4;
          e.x += e.vx * dt;
          e.y = e.baseY + Math.sin(e.phase) * 6;
          const pad = 64;
          if (e.x < pad) { e.x = pad; e.vx = Math.abs(e.vx); }
          if (e.x > w - pad) { e.x = w - pad; e.vx = -Math.abs(e.vx); }

          e.shootCooldown -= dt;
          if (e.shootCooldown <= 0) {
            e.shootCooldown = 5.5 + Math.random() * 5.5;
            if (state.deadCooldown <= 0 && Math.random() < 0.42) {
              takeDamage(12 + Math.floor(Math.random() * 14), e.name);
            }
          }
        }
      }

      const sorted = [...state.enemies].sort((a, b) => a.scale - b.scale);
      sorted.forEach(drawEnemy);

      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) {
          state.particles.splice(i, 1);
          continue;
        }
        ctx2d.globalAlpha = Math.max(0, p.life * 2.5);
        ctx2d.fillStyle = p.color;
        ctx2d.beginPath();
        ctx2d.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.globalAlpha = 1;
      }
    }

    ctx2d.restore();
    requestAnimationFrame(tick);
  }

  // ================== EVENT BINDINGS ==================
  $('playerNameInput').addEventListener('input', (e) => {
    state.playerName = e.target.value;
    renderLobby();
  });

  $('selectRedBtn').addEventListener('click', () => {
    state.team = 'red';
    playSimpleTone(420, 480, 0.06, 'sine', 0.1);
    renderLobby();
  });

  $('selectBlueBtn').addEventListener('click', () => {
    state.team = 'blue';
    playSimpleTone(420, 520, 0.06, 'sine', 0.1);
    renderLobby();
  });

  $('roomCodeInput').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
  });

  $('createRoomBtn').addEventListener('click', () => {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    $('roomCodeInput').value = code;
    state.roomCode = code;
    state.isHost = true;
    generateRoster();
    showToast(`ສ້າງຫ້ອງ #${code} ສຳເລັດ`);
  });

  $('joinRoomBtn').addEventListener('click', () => {
    const val = $('roomCodeInput').value.trim();
    if (val.length !== 4) {
      showToast('ກະລຸນາໃສ່ລະຫັດຫ້ອງໃຫ້ຄົບ 4 ໂຕ');
      return;
    }
    state.roomCode = val;
    state.isHost = true;
    generateRoster();
    showToast(`ເຂົ້າຮ່ວມຫ້ອງ #${val} ແລ້ວ`);
  });

  $('timerRow').querySelectorAll('.timer-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $('timerRow').querySelectorAll('.timer-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.matchMinutes = Number(chip.dataset.min);
    });
  });

  $('readyBtn').addEventListener('click', () => {
    ensureAudio();
    state.isReady = !state.isReady;
    playSimpleTone(state.isReady ? 520 : 340, state.isReady ? 700 : 280, 0.09, 'triangle', 0.12);
    renderLobby();
  });

  $('startGameBtn').addEventListener('click', () => {
    state.roomCode = $('roomCodeInput').value.length === 4 ? $('roomCodeInput').value : state.roomCode;
    if (bc) bc.postMessage({ type: 'START_GAME', roomCode: state.roomCode, matchMinutes: state.matchMinutes });
    startMatch();
  });

  const bindFire = (btn) => {
    const startF = (ev) => {
      ev.preventDefault();
      ensureAudio();
      state.isFiring = true;
      btn.classList.add('firing');
      shootOnce();
    };
    const stopF = () => {
      state.isFiring = false;
      btn.classList.remove('firing');
    };
    btn.addEventListener('pointerdown', startF);
    window.addEventListener('pointerup', stopF);
    window.addEventListener('pointercancel', stopF);
    btn.addEventListener('pointerleave', stopF);
  };
  bindFire($('fireBtnLeft'));
  bindFire($('fireBtnRight'));

  $('reloadBtn').addEventListener('click', startReload);
  $('simHitBtn').addEventListener('click', () => takeDamage(25, 'ທົດສອບ'));

  $('pickupGunBtn').addEventListener('click', () => {
    if (!state.pendingLoot) return;
    const wid = state.pendingLoot.weaponId;
    if (!state.equippedList.includes(wid)) {
      state.equippedList.push(wid);
    }
    state.activeWeaponIdx = state.equippedList.indexOf(wid);
    state.ammoState[wid] = {
      mag: WEAPONS[wid].magSize,
      reserve: WEAPONS[wid].reserve
    };
    state.reloading = false;
    $('reloadBarWrap').classList.remove('active');
    $('lootPopup').classList.remove('active');
    state.pendingLoot = null;
    renderWeaponBar();
    updateHudWeapon();
    playSimpleTone(480, 920, 0.14, 'triangle', 0.18);
    showToast('ເກັບປືນໃໝ່ແລ້ວ!');
  });

  $('dropGunBtn').addEventListener('click', () => {
    $('lootPopup').classList.remove('active');
    state.pendingLoot = null;
    playSimpleTone(320, 180, 0.1, 'sine', 0.12);
    showToast('ຖິ້ມປືນແລ້ວ');
  });

  const toggleSound = () => {
    soundEnabled = !soundEnabled;
    showToast(soundEnabled ? 'ເປີດສຽງປືນແລ້ວ' : 'ປິດສຽງແລ້ວ');
  };
  $('soundLobbyBtn').addEventListener('click', toggleSound);
  $('soundGameBtn').addEventListener('click', toggleSound);

  $('fullscreenLobbyBtn').addEventListener('click', toggleFullscreen);
  $('fullscreenGameBtn').addEventListener('click', toggleFullscreen);
  $('camToggleLobbyBtn').addEventListener('click', toggleCamera);
  $('camToggleGameBtn').addEventListener('click', toggleCamera);

  $('exitMatchBtn').addEventListener('click', () => {
    state.phase = 'lobby';
    state.isFiring = false;
    gameScreen.classList.remove('active');
    $('deathOverlay').classList.remove('active');
    lobbyScreen.classList.add('active');
  });

  $('playAgainBtn').addEventListener('click', startMatch);
  $('backLobbyBtn').addEventListener('click', () => {
    state.phase = 'lobby';
    resultScreen.classList.remove('active');
    lobbyScreen.classList.add('active');
  });

  $('dismissRotateBtn').addEventListener('click', () => {
    $('rotateOverlay').classList.remove('show-hint');
  });

  window.addEventListener('keydown', (e) => {
    if (state.phase !== 'playing') return;
    if (e.code === 'Space') { e.preventDefault(); shootOnce(); }
    if (e.code === 'KeyR') startReload();
    if (e.code === 'KeyH') takeDamage(25, 'ທົດສອບ');
  });

  window.addEventListener('resize', resizeCanvas);

  window.addEventListener('load', () => {
    resizeCanvas();
    renderTeamButtonIcons();
    generateRoster();
    state.lastTickAt = performance.now();
    requestAnimationFrame(tick);
  });
})();
