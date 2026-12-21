(() => {
  // ================== WEAPON DATA + FIRST-PERSON VIEWMODELS ==================
  const WEAPONS = {
    dual_pistols: {
      id: 'dual_pistols', team: 'red', label: 'ປືນຄູ່',
      damage: 22, fireRateMs: 220, magSize: 24, reserve: 96, reloadMs: 1400, spread: 16, audio: 'dual',
      svg: `<svg viewBox="0 0 48 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h15v4H12l-2 6H6l1-6H4z"/><path d="M27 7h15v4h-7l-2 6h-4l1-6h-3z"/></svg>`,
      fpSvg: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(-32,10)">
          <path d="M98 122 L128 82 L152 82 L144 128 Z" fill="#1e1b2e" stroke="#e2e8f0" stroke-width="2"/>
          <rect x="118" y="64" width="26" height="42" rx="4" fill="#334155" stroke="#fff" stroke-width="2"/>
          <path d="M88 158 C92 128 118 116 146 130 L158 220 L80 220 Z" fill="#cbd5e1" opacity="0.92"/>
          <path d="M92 152 L144 152 L148 220 L86 220 Z" fill="#2e1065" opacity="0.88"/>
        </g>
        <g transform="translate(94,10)">
          <path d="M126 122 L148 82 L172 82 L176 128 Z" fill="#1e1b2e" stroke="#e2e8f0" stroke-width="2"/>
          <rect x="138" y="64" width="26" height="42" rx="4" fill="#334155" stroke="#fff" stroke-width="2"/>
          <path d="M118 130 C144 116 172 128 176 158 L184 220 L108 220 Z" fill="#cbd5e1" opacity="0.92"/>
          <path d="M122 152 L174 152 L178 220 L116 220 Z" fill="#2e1065" opacity="0.88"/>
        </g>
      </svg>`
    },
    thompson: {
      id: 'thompson', team: 'red', label: 'ທອມສັນ',
      damage: 18, fireRateMs: 105, magSize: 45, reserve: 180, reloadMs: 1900, spread: 20, audio: 'smg',
      svg: `<svg viewBox="0 0 54 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h38v3H28l-2 6h-4l1-6H14l-7 5-4-1 5-4H3z"/><circle cx="29" cy="14" r="3.8"/><line x1="41" y1="9.5" x2="50" y2="9.5"/></svg>`,
      fpSvg: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
        <circle cx="178" cy="126" r="34" fill="#18181b" stroke="#94a3b8" stroke-width="3"/>
        <circle cx="178" cy="126" r="14" fill="#27272a" stroke="#64748b" stroke-width="2"/>
        <path d="M156 54 L204 54 L218 152 L144 152 Z" fill="#1f2937" stroke="#f8fafc" stroke-width="2"/>
        <rect x="171" y="18" width="18" height="44" rx="4" fill="#475569" stroke="#fff" stroke-width="1.8"/>
        <path d="M138 148 L224 148 L244 220 L122 220 Z" fill="#451a03" stroke="#92400e" stroke-width="2"/>
        <path d="M116 168 L158 146 L166 220 L108 220 Z" fill="#cbd5e1"/>
        <path d="M244 166 L198 144 L192 220 L254 220 Z" fill="#cbd5e1"/>
      </svg>`
    },
    m4: {
      id: 'm4', team: 'red', label: 'M4',
      damage: 30, fireRateMs: 135, magSize: 30, reserve: 120, reloadMs: 1700, spread: 12, audio: 'm4',
      svg: `<svg viewBox="0 0 56 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h9l2-2h14l1 2h12v2H29l-2 5h-3l1-5h-7l-1 6h-3l1-6H3z"/><line x1="41" y1="10" x2="53" y2="10"/><line x1="16" y1="6" x2="22" y2="6"/></svg>`,
      fpSvg: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="172" y="14" width="16" height="58" rx="4" fill="#334155" stroke="#fff" stroke-width="1.8"/>
        <path d="M150 66 L210 66 L226 158 L138 158 Z" fill="#18181b" stroke="#e2e8f0" stroke-width="2"/>
        <rect x="166" y="76" width="28" height="22" rx="3" fill="#0f172a" stroke="#c084fc" stroke-width="2"/>
        <circle cx="180" cy="87" r="4" fill="#ef4444"/>
        <rect x="164" y="128" width="32" height="44" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1.6"/>
        <path d="M116 158 L164 134 L172 220 L108 220 Z" fill="#cbd5e1"/>
        <path d="M248 162 L196 136 L188 220 L256 220 Z" fill="#cbd5e1"/>
      </svg>`
    },
    magnum: {
      id: 'magnum', team: 'blue', label: 'ແມັກນຳ',
      damage: 48, fireRateMs: 520, magSize: 6, reserve: 36, reloadMs: 1800, spread: 8, audio: 'magnum',
      svg: `<svg viewBox="0 0 46 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h32v3.5H20l-2 6.5h-5l1-6.5h-8z"/><circle cx="19" cy="8.8" r="2.2"/></svg>`,
      fpSvg: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="166" y="20" width="28" height="62" rx="4" fill="#94a3b8" stroke="#fff" stroke-width="2"/>
        <circle cx="180" cy="88" r="24" fill="#64748b" stroke="#fff" stroke-width="2.2"/>
        <circle cx="170" cy="88" r="5" fill="#0f172a"/><circle cx="190" cy="88" r="5" fill="#0f172a"/>
        <path d="M160 104 L200 104 L212 190 L148 190 Z" fill="#1e293b" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M118 172 C126 132 152 126 180 132 C208 126 234 132 242 172 L248 220 L112 220 Z" fill="#cbd5e1"/>
        <path d="M124 166 L236 166 L242 220 L118 220 Z" fill="#1e1b4b"/>
      </svg>`
    },
    mini_uzi: {
      id: 'mini_uzi', team: 'blue', label: 'ມິນິອູຊີ',
      damage: 15, fireRateMs: 85, magSize: 36, reserve: 144, reloadMs: 1450, spread: 24, audio: 'uzi',
      svg: `<svg viewBox="0 0 46 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h22v5h-6v7h-4v-7h-7v6H9V6z"/><line x1="30" y1="8.5" x2="40" y2="8.5"/></svg>`,
      fpSvg: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="172" y="34" width="16" height="36" rx="2" fill="#475569" stroke="#fff" stroke-width="1.8"/>
        <rect x="148" y="68" width="64" height="68" rx="6" fill="#1e293b" stroke="#e2e8f0" stroke-width="2"/>
        <rect x="166" y="136" width="28" height="44" rx="3" fill="#0f172a" stroke="#94a3b8" stroke-width="1.8"/>
        <path d="M128 158 C134 128 158 122 180 128 C202 122 226 128 232 158 L242 220 L118 220 Z" fill="#cbd5e1"/>
      </svg>`
    },
    ak: {
      id: 'ak', team: 'blue', label: 'AK',
      damage: 34, fireRateMs: 155, magSize: 30, reserve: 120, reloadMs: 1950, spread: 14, audio: 'ak',
      svg: `<svg viewBox="0 0 56 20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l8-4h19l2-2h6l1 2h6v2H32l-1 6-3 1-1-5-7 0-1 5h-3l1-5-6 3z"/><line x1="45" y1="9" x2="53" y2="9"/></svg>`,
      fpSvg: `<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
        <rect x="172" y="14" width="16" height="58" rx="3" fill="#334155" stroke="#fff" stroke-width="1.8"/>
        <path d="M150 68 L210 68 L224 162 L140 162 Z" fill="#7c2d12" stroke="#fed7aa" stroke-width="2"/>
        <rect x="158" y="96" width="44" height="52" rx="4" fill="#18181b" stroke="#e2e8f0" stroke-width="2"/>
        <path d="M116 158 L164 134 L172 220 L108 220 Z" fill="#cbd5e1"/>
        <path d="M248 162 L196 136 L188 220 L256 220 Z" fill="#cbd5e1"/>
      </svg>`
    }
  };

  const TEAM_WEAPONS = {
    red: ['dual_pistols', 'thompson', 'm4'],
    blue: ['magnum', 'mini_uzi', 'ak']
  };

  // ================== AUDIO ENGINE ==================
  let audioCtx = null;
  let soundEnabled = true;

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playNoiseBurst(ctx, duration, freq, q, vol) {
    const len = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = freq; filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    src.start();
  }

  function playGunSound(type) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (type === 'magnum') {
      osc.type = 'sawtooth'; osc.frequency.setValueAtTime(190, now); osc.frequency.exponentialRampToValueAtTime(38, now + 0.22);
      gain.gain.setValueAtTime(0.38, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      playNoiseBurst(ctx, 0.26, 750, 0.6, 0.5);
    } else if (type === 'ak') {
      osc.type = 'triangle'; osc.frequency.setValueAtTime(155, now); osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
      gain.gain.setValueAtTime(0.3, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      playNoiseBurst(ctx, 0.15, 1100, 0.85, 0.38);
    } else if (type === 'm4') {
      osc.type = 'square'; osc.frequency.setValueAtTime(220, now); osc.frequency.exponentialRampToValueAtTime(65, now + 0.11);
      gain.gain.setValueAtTime(0.24, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      playNoiseBurst(ctx, 0.12, 1600, 1.1, 0.34);
    } else if (type === 'smg' || type === 'uzi') {
      osc.type = 'triangle'; osc.frequency.setValueAtTime(type === 'uzi' ? 320 : 210, now); osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);
      gain.gain.setValueAtTime(0.2, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      playNoiseBurst(ctx, 0.08, type === 'uzi' ? 2100 : 1400, 1.2, 0.28);
    } else {
      osc.type = 'square'; osc.frequency.setValueAtTime(280, now); osc.frequency.exponentialRampToValueAtTime(90, now + 0.09);
      gain.gain.setValueAtTime(0.22, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      playNoiseBurst(ctx, 0.1, 1800, 1.0, 0.28);
    }
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.26);
  }

  function playSimpleTone(f1, f2, dur, type = 'sine', vol = 0.16) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(f1, now); osc.frequency.exponentialRampToValueAtTime(f2, now + dur);
    gain.gain.setValueAtTime(vol, now); gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(now); osc.stop(now + dur);
  }

  // ================== STATE ==================
  const myId = 'p_' + Math.random().toString(36).slice(2, 9);
  const state = {
    phase: 'lobby',
    playerName: 'Soldier_01',
    team: 'red',
    roomCode: '',
    isHost: false,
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
    targetLocked: false,
    players: {}, // real connected PvP players keyed by playerId
    screenShake: 0,
    lastTickAt: 0,
    timerAcc: 0
  };

  // ================== ONLINE PvP NETWORKING (PeerJS WebRTC + Local BroadcastChannel fallback) ==================
  let peer = null;
  let hostConn = null; // used by clients to talk to host
  const clientConns = new Map(); // used by host: playerId -> DataConnection
  let bc = null;

  const $ = (id) => document.getElementById(id);
  const cameraFeed = $('cameraFeed');
  const arCanvas = $('arCanvas');
  const ctx2d = arCanvas.getContext('2d');
  const probeCanvas = document.createElement('canvas');
  probeCanvas.width = 48; probeCanvas.height = 48;
  const probeCtx = probeCanvas.getContext('2d', { willReadFrequently: true });

  const toastMsg = $('toastMsg');
  let toastTimer = null;
  function showToast(text) {
    toastMsg.textContent = text;
    toastMsg.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastMsg.classList.remove('show'), 2400);
  }

  function setConnStatus(mode, label) {
    const dot = $('connDot');
    const txt = $('connText');
    dot.classList.remove('online', 'error');
    if (mode === 'online') dot.classList.add('online');
    if (mode === 'error') dot.classList.add('error');
    txt.textContent = label;
  }

  function cleanupNetwork() {
    clientConns.forEach((c) => { try { c.close(); } catch (_) {} });
    clientConns.clear();
    if (hostConn) { try { hostConn.close(); } catch (_) {} hostConn = null; }
    if (peer) { try { peer.destroy(); } catch (_) {} peer = null; }
    if (bc) { try { bc.close(); } catch (_) {} bc = null; }
  }

  function makeMyRecord() {
    return {
      id: myId,
      name: (state.playerName || 'Player').trim().slice(0, 16),
      team: state.team,
      ready: state.isReady,
      isHost: state.isHost,
      hp: Math.round(state.hp),
      deadCooldown: Math.ceil(state.deadCooldown),
      weaponId: getCurrentWeaponId(),
      kills: state.myKills,
      deaths: state.myDeaths
    };
  }

  function getCurrentWeaponId() {
    return state.equippedList[state.activeWeaponIdx] || TEAM_WEAPONS[state.team][2];
  }

  function getCurrentWeapon() {
    return WEAPONS[getCurrentWeaponId()];
  }

  function broadcastFromHost(payload) {
    clientConns.forEach((conn) => {
      if (conn && conn.open) {
        try { conn.send(payload); } catch (_) {}
      }
    });
    if (bc) { try { bc.postMessage(payload); } catch (_) {} }
  }

  function sendToRoom(payload) {
    if (state.isHost) {
      handleNetMessage(payload, myId);
      broadcastFromHost(payload);
    } else {
      if (hostConn && hostConn.open) {
        try { hostConn.send(payload); } catch (_) {}
      }
      if (bc) { try { bc.postMessage(payload); } catch (_) {} }
    }
  }

  function syncMyPlayerState() {
    state.players[myId] = makeMyRecord();
    renderLobby();
    sendToRoom({ type: 'PLAYER_UPDATE', player: state.players[myId] });
  }

  function handleNetMessage(msg, senderId) {
    if (!msg || !msg.type) return;

    if (msg.type === 'ROOM_SNAPSHOT') {
      state.players = msg.players || {};
      state.redDeaths = msg.redDeaths || 0;
      state.blueDeaths = msg.blueDeaths || 0;
      state.matchMinutes = msg.matchMinutes || state.matchMinutes;
      renderLobby();
      renderLiveEnemiesHud();
      updateScoreboardDOM();
      return;
    }

    if (msg.type === 'PLAYER_UPDATE' && msg.player) {
      state.players[msg.player.id] = msg.player;
      renderLobby();
      renderLiveEnemiesHud();
      if (state.isHost && senderId !== myId) {
        broadcastFromHost({
          type: 'ROOM_SNAPSHOT',
          players: state.players,
          redDeaths: state.redDeaths,
          blueDeaths: state.blueDeaths,
          matchMinutes: state.matchMinutes
        });
      }
      return;
    }

    if (msg.type === 'PLAYER_LEAVE' && msg.playerId) {
      delete state.players[msg.playerId];
      renderLobby();
      renderLiveEnemiesHud();
      if (state.isHost) {
        broadcastFromHost({
          type: 'ROOM_SNAPSHOT',
          players: state.players,
          redDeaths: state.redDeaths,
          blueDeaths: state.blueDeaths,
          matchMinutes: state.matchMinutes
        });
      }
      return;
    }

    if (msg.type === 'START_GAME') {
      state.matchMinutes = msg.matchMinutes || state.matchMinutes;
      if (state.phase !== 'playing') startMatchLocal();
      return;
    }

    if (msg.type === 'END_GAME') {
      state.redDeaths = msg.redDeaths ?? state.redDeaths;
      state.blueDeaths = msg.blueDeaths ?? state.blueDeaths;
      if (state.phase === 'playing') endMatchLocal();
      return;
    }

    if (msg.type === 'HIT_PLAYER') {
      if (state.isHost && senderId !== myId) {
        broadcastFromHost(msg);
      }
      if (msg.targetId === myId && state.phase === 'playing') {
        takeDamageLocal(msg.damage, msg.shooterName, msg.shooterId, msg.weaponId);
      }
      return;
    }

    if (msg.type === 'KILL_CONFIRMED') {
      if (state.isHost && senderId !== myId) {
        broadcastFromHost(msg);
      }
      if (msg.victimTeam === 'red') state.redDeaths++;
      else state.blueDeaths++;
      if (state.players[msg.victimId]) {
        state.players[msg.victimId].hp = 0;
        state.players[msg.victimId].deadCooldown = 30;
      }
      updateScoreboardDOM();
      renderLiveEnemiesHud();
      addKillFeed(`${msg.killerName} ຂ້າ ${msg.victimName}`);
      if (msg.killerId === myId) {
        state.myKills++;
        showLootPopup(msg.victimWeaponId || TEAM_WEAPONS[msg.victimTeam][0], msg.victimName);
        playSimpleTone(740, 1180, 0.16, 'triangle', 0.24);
      }
    }
  }

  function initLocalChannel(code) {
    try {
      if ('BroadcastChannel' in window) {
        bc = new BroadcastChannel('pen_nong_nai_pvp_' + code);
        bc.onmessage = (e) => {
          const msg = e.data;
          if (!msg) return;
          if (msg.type === 'JOIN_REQUEST' && state.isHost) {
            state.players[msg.player.id] = msg.player;
            renderLobby();
            bc.postMessage({
              type: 'ROOM_SNAPSHOT',
              players: state.players,
              redDeaths: state.redDeaths,
              blueDeaths: state.blueDeaths,
              matchMinutes: state.matchMinutes
            });
          } else {
            handleNetMessage(msg, msg.senderId || 'bc');
          }
        };
      }
    } catch (_) {}
  }

  function hostRoom(code) {
    cleanupNetwork();
    state.roomCode = code;
    state.isHost = true;
    state.players = { [myId]: makeMyRecord() };
    initLocalChannel(code);
    renderLobby();
    setConnStatus('connecting', 'ກຳລັງສ້າງຫ້ອງອອນລາຍ...');

    if (typeof Peer === 'undefined') {
      setConnStatus('online', 'ໂໝດທ້ອງຖິ່ນ (ບໍ່ມີ PeerJS)');
      showToast(`ສ້າງຫ້ອງ #${code} ແລ້ວ`);
      return;
    }

    const hostPeerId = `pen-nong-nai-${code}-host`;
    peer = new Peer(hostPeerId, { debug: 0 });
    peer.on('open', () => {
      setConnStatus('online', `ອອນລາຍ • ຫ້ອງ #${code}`);
      showToast(`ສ້າງຫ້ອງອອນລາຍ #${code} ສຳເລັດ!`);
    });
    peer.on('connection', (conn) => {
      conn.on('data', (data) => {
        if (data && data.type === 'JOIN_REQUEST' && data.player) {
          const countInTeam = Object.values(state.players).filter((p) => p.team === data.player.team).length;
          if (Object.keys(state.players).length >= 30 || countInTeam >= 15) {
            conn.send({ type: 'ROOM_FULL' });
            return;
          }
          clientConns.set(data.player.id, conn);
          state.players[data.player.id] = data.player;
          renderLobby();
          renderLiveEnemiesHud();
          const snap = {
            type: 'ROOM_SNAPSHOT',
            players: state.players,
            redDeaths: state.redDeaths,
            blueDeaths: state.blueDeaths,
            matchMinutes: state.matchMinutes
          };
          broadcastFromHost(snap);
          showToast(`${data.player.name} ເຂົ້າມາແລ້ວ!`);
        } else {
          handleNetMessage(data, conn.peer);
        }
      });
      conn.on('close', () => {
        for (const [pid, c] of clientConns.entries()) {
          if (c === conn) {
            clientConns.delete(pid);
            handleNetMessage({ type: 'PLAYER_LEAVE', playerId: pid }, myId);
            break;
          }
        }
      });
    });
    peer.on('error', (err) => {
      if (err && err.type === 'unavailable-id') {
        setConnStatus('error', 'ລະຫັດນີ້ມີຄົນສ້າງແລ້ວ');
        showToast('ຫ້ອງນີ້ມີຢູ່ແລ້ວ — ກົດ ເຂົ້າຮ່ວມ ຫຼື ສຸ່ມລະຫັດໃໝ່');
      } else {
        setConnStatus('online', `ຫ້ອງ #${code} (ພ້ອມ)`);
      }
    });
  }

  function joinRoom(code) {
    cleanupNetwork();
    state.roomCode = code;
    state.isHost = false;
    state.players = { [myId]: makeMyRecord() };
    initLocalChannel(code);
    renderLobby();
    setConnStatus('connecting', `ກຳລັງເຂົ້າຫ້ອງ #${code}...`);

    if (bc) {
      bc.postMessage({ type: 'JOIN_REQUEST', player: makeMyRecord() });
    }

    if (typeof Peer === 'undefined') {
      setConnStatus('online', `ເຂົ້າຫ້ອງ #${code}`);
      showToast(`ເຂົ້າຫ້ອງ #${code} ແລ້ວ`);
      return;
    }

    peer = new Peer(undefined, { debug: 0 });
    peer.on('open', () => {
      const hostPeerId = `pen-nong-nai-${code}-host`;
      hostConn = peer.connect(hostPeerId, { reliable: true });
      hostConn.on('open', () => {
        setConnStatus('online', `ເຊື່ອມຕໍ່ຫ້ອງ #${code} ແລ້ວ`);
        hostConn.send({ type: 'JOIN_REQUEST', player: makeMyRecord() });
        showToast(`ຈອຍຫ້ອງອອນລາຍ #${code} ສຳເລັດ!`);
      });
      hostConn.on('data', (data) => {
        if (data && data.type === 'ROOM_FULL') {
          showToast('ຫ້ອງ ຫຼື ທີມນີ້ເຕັມແລ້ວ (15/15)');
          setConnStatus('error', 'ຫ້ອງເຕັມ');
          return;
        }
        handleNetMessage(data, 'host');
      });
      hostConn.on('close', () => {
        setConnStatus('error', 'ຫົວໜ້າຫ້ອງຕັດການເຊື່ອມຕໍ່');
      });
    });
    peer.on('error', () => {
      setConnStatus('error', 'ບໍ່ພົບຫ້ອງ — ລອງສ້າງຫ້ອງໃໝ່');
      showToast('ບໍ່ພົບຫົວໜ້າຫ້ອງທີ່ລະຫັດ #' + code);
    });
  }

  // ================== FULLSCREEN & CAMERA ==================
  async function toggleFullscreen() {
    ensureAudio();
    try {
      if (!document.fullscreenElement) {
        const el = document.documentElement;
        if (el.requestFullscreen) await el.requestFullscreen();
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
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
      if (state.cameraStream) { state.cameraStream.getTracks().forEach((t) => t.stop()); state.cameraStream = null; }
      cameraFeed.style.display = 'none';
      state.cameraActive = false;
      $('camToggleLobbyText').textContent = 'ກ້ອງຈິງ';
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('ອຸປະກອນບໍ່ຮອງຮັບກ້ອງ');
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
      showToast('ບໍ່ໄດ້ຮັບອະນຸຍາດກ້ອງ — ລອງກົດອີກຄັ້ງ');
    }
  }

  // ================== LOBBY RENDERING (ONLY REAL JOINED PLAYERS) ==================
  function renderTeamButtonIcons() {
    $('redBtnIcons').innerHTML = TEAM_WEAPONS.red.map((wid) => WEAPONS[wid].svg).join('');
    $('blueBtnIcons').innerHTML = TEAM_WEAPONS.blue.map((wid) => WEAPONS[wid].svg).join('');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderLobby() {
    $('activeRoomLabel').textContent = state.roomCode || '----';
    $('hostStatusText').textContent = state.roomCode
      ? (state.isHost ? 'ສະຖານະ: ຫົວໜ້າຫ້ອງ' : 'ສະຖານະ: ສະມາຊິກ')
      : 'ກະລຸນາສ້າງ ຫຼື ເຂົ້າຫ້ອງ';

    $('selectRedBtn').classList.toggle('red-active', state.team === 'red');
    $('selectBlueBtn').classList.toggle('blue-active', state.team === 'blue');

    const all = Object.values(state.players);
    const reds = all.filter((p) => p.team === 'red');
    const blues = all.filter((p) => p.team === 'blue');

    $('totalPlayersCount').textContent = all.length;
    $('redCountLabel').textContent = `${reds.length}/15`;
    $('blueCountLabel').textContent = `${blues.length}/15`;

    const renderList = (list, el) => {
      if (list.length === 0) {
        el.innerHTML = `<div class="empty-roster-hint">ລໍຖ້າຜູ້ຫຼິ້ນເຂົ້າຮ່ວມ...</div>`;
        return;
      }
      el.innerHTML = list.map((p) => `
        <div class="player-item ${p.id === myId ? 'is-me' : ''}">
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

    $('startGameBtn').disabled = !state.roomCode;

    const preview = $('teamWeaponPreview');
    preview.innerHTML = TEAM_WEAPONS[state.team].map((wid) => {
      const w = WEAPONS[wid];
      return `<div class="weapon-icon-chip" title="${w.label}">${w.svg}</div>`;
    }).join('');
  }

  // ================== GAMEPLAY ==================
  function setupWeaponsForPlayer() {
    state.equippedList = [...TEAM_WEAPONS[state.team]];
    state.activeWeaponIdx = 2;
    state.ammoState = {};
    Object.keys(WEAPONS).forEach((wid) => {
      state.ammoState[wid] = { mag: WEAPONS[wid].magSize, reserve: WEAPONS[wid].reserve };
    });
    state.reloading = false;
    state.reloadProgress = 0;
    renderWeaponBar();
    updateHudWeapon();
  }

  function startMatchLocal() {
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
    $('hudPlayerName').textContent = state.playerName;
    $('hudTeamDot').style.background = state.team === 'red' ? 'var(--red)' : 'var(--blue)';
    updateHpDOM();
    updateScoreboardDOM();
    renderLiveEnemiesHud();

    lobbyScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    gameScreen.classList.add('active');
    syncMyPlayerState();
    playSimpleTone(440, 880, 0.22, 'triangle', 0.16);
  }

  function endMatchLocal() {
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

    let winnerText = 'DRAW!';
    let color = '#f0abfc';
    if (state.redDeaths < state.blueDeaths) {
      winnerText = state.team === 'red' ? 'VICTORY!' : 'DEFEAT';
      color = state.team === 'red' ? '#60a5fa' : '#fca5a5';
    } else if (state.blueDeaths < state.redDeaths) {
      winnerText = state.team === 'blue' ? 'VICTORY!' : 'DEFEAT';
      color = state.team === 'blue' ? '#60a5fa' : '#fca5a5';
    }
    const wt = $('resWinnerText');
    wt.textContent = winnerText;
    wt.style.color = color;
    playSimpleTone(523, 880, 0.4, 'triangle', 0.22);
  }

  function renderWeaponBar() {
    const bar = $('weaponBar');
    bar.innerHTML = state.equippedList.map((wid, idx) => {
      const w = WEAPONS[wid];
      return `<button type="button" class="weapon-slot ${idx === state.activeWeaponIdx ? 'active' : ''}" data-widx="${idx}" title="${w.label}">${w.svg}</button>`;
    }).join('');
    bar.querySelectorAll('.weapon-slot').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.deadCooldown > 0) return;
        const i = Number(btn.dataset.widx);
        if (i === state.activeWeaponIdx) return;
        state.activeWeaponIdx = i;
        state.reloading = false;
        $('reloadBarWrap').classList.remove('active');
        $('fpWeaponWrap').classList.remove('reloading');
        renderWeaponBar();
        updateHudWeapon();
        syncMyPlayerState();
      });
    });
  }

  function updateHudWeapon() {
    const w = getCurrentWeapon();
    const st = state.ammoState[w.id];
    $('hudGunIconWrap').innerHTML = w.svg;
    $('fpWeaponSvgHost').innerHTML = w.fpSvg;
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

  function renderLiveEnemiesHud() {
    const wrap = $('liveEnemiesBar');
    if (!wrap) return;
    const enemies = Object.values(state.players).filter((p) => p.team !== state.team);
    wrap.innerHTML = enemies.slice(0, 6).map((e) => {
      const dead = (e.deadCooldown || 0) > 0;
      const pct = dead ? 0 : Math.max(0, Math.min(100, e.hp ?? 100));
      return `
        <div class="enemy-hp-chip">
          <div class="enemy-hp-chip-top">
            <span>${escapeHtml(e.name)}</span>
            <span style="color:${dead ? '#fca5a5' : '#86efac'}">${dead ? `${e.deadCooldown}s` : `${pct}%`}</span>
          </div>
          <div class="enemy-hp-track"><div class="enemy-hp-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');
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

  function showLootPopup(weaponId, fromName) {
    const w = WEAPONS[weaponId];
    if (!w) return;
    state.pendingLoot = { weaponId, fromName };
    $('lootFromName').textContent = fromName;
    $('lootGunIconWrap').innerHTML = w.svg;
    $('lootGunStats').textContent = `DMG ${w.damage} • MAG ${w.magSize}`;
    $('lootPopup').classList.add('active');
  }

  // Real-time center camera color/contrast target detector
  function detectTargetInCamera() {
    if (!state.cameraActive || cameraFeed.readyState < 2) return false;
    try {
      const vw = cameraFeed.videoWidth;
      const vh = cameraFeed.videoHeight;
      const boxSize = Math.min(vw, vh) * 0.22;
      probeCtx.drawImage(cameraFeed, (vw - boxSize) / 2, (vh - boxSize) / 2, boxSize, boxSize, 0, 0, 48, 48);
      const data = probeCtx.getImageData(0, 0, 48, 48).data;
      const targetTeam = state.team === 'red' ? 'blue' : 'red';
      let hits = 0;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        if (targetTeam === 'blue' && b > r + 26 && b > 85) hits++;
        else if (targetTeam === 'red' && r > b + 28 && r > 95 && g < 150) hits++;
      }
      return hits > 45;
    } catch (_) {
      return false;
    }
  }

  function triggerRecoilAndMuzzle() {
    const fp = $('fpWeaponWrap');
    const mb = $('fpMuzzleBurst');
    const mf = $('muzzleFlash');
    const ret = $('reticle');
    fp.classList.add('recoil');
    mb.classList.add('flash');
    mf.style.opacity = '1';
    ret.classList.add('kick');
    state.screenShake = Math.min(10, state.screenShake + 4.5);
    setTimeout(() => {
      fp.classList.remove('recoil');
      mb.classList.remove('flash');
      mf.style.opacity = '0';
      ret.classList.remove('kick');
    }, 65);
  }

  function flashHitMarker(isKill) {
    const hm = $('hitMarker');
    hm.style.opacity = '1';
    hm.querySelectorAll('line').forEach((l) => l.setAttribute('stroke', isKill ? '#ef4444' : '#fde047'));
    setTimeout(() => { hm.style.opacity = '0'; }, 130);
  }

  function startReload() {
    if (state.phase !== 'playing' || state.deadCooldown > 0 || state.reloading) return;
    const w = getCurrentWeapon();
    const st = state.ammoState[w.id];
    if (st.mag >= w.magSize || st.reserve <= 0) return;
    state.reloading = true;
    state.reloadProgress = 0;
    $('reloadBarWrap').classList.add('active');
    $('fpWeaponWrap').classList.add('reloading');
    playSimpleTone(320, 180, 0.12, 'triangle', 0.12);
  }

  function finishReload() {
    const w = getCurrentWeapon();
    const st = state.ammoState[w.id];
    const take = Math.min(w.magSize - st.mag, st.reserve);
    st.mag += take;
    st.reserve -= take;
    state.reloading = false;
    $('reloadBarWrap').classList.remove('active');
    $('fpWeaponWrap').classList.remove('reloading');
    updateHudWeapon();
    playSimpleTone(500, 740, 0.1, 'square', 0.12);
  }

  function shootOnce() {
    if (state.phase !== 'playing' || state.deadCooldown > 0 || state.reloading) return;
    const now = performance.now();
    const w = getCurrentWeapon();
    if (now - state.lastShotAt < w.fireRateMs) return;
    const st = state.ammoState[w.id];
    if (st.mag <= 0) { startReload(); return; }

    state.lastShotAt = now;
    st.mag--;
    updateHudWeapon();
    playGunSound(w.audio);
    triggerRecoilAndMuzzle();

    // Find alive real enemy players in the PvP room
    const aliveEnemies = Object.values(state.players).filter((p) => p.team !== state.team && (p.deadCooldown || 0) <= 0);
    if (aliveEnemies.length === 0) return;

    // Send hit if aiming at locked target color (real camera) or direct tap fire
    const shouldRegisterHit = state.cameraActive ? (state.targetLocked || Math.random() < 0.65) : true;
    if (shouldRegisterHit) {
      const target = aliveEnemies[0];
      flashHitMarker(false);
      playSimpleTone(1100, 680, 0.05, 'sine', 0.12);
      sendToRoom({
        type: 'HIT_PLAYER',
        targetId: target.id,
        shooterId: myId,
        shooterName: state.playerName,
        damage: w.damage,
        weaponId: w.id
      });
    }
  }

  function takeDamageLocal(amount, shooterName, shooterId) {
    if (state.deadCooldown > 0) return;
    state.hp = Math.max(0, state.hp - amount);
    updateHpDOM();
    state.screenShake = Math.min(12, state.screenShake + 6);

    // Bright red damage flash like the video
    const vig = $('hitVignette');
    vig.style.opacity = '1';
    setTimeout(() => { vig.style.opacity = '0'; }, 240);
    playSimpleTone(130, 55, 0.18, 'sawtooth', 0.24);

    if (state.hp <= 0) {
      state.deadCooldown = 30;
      state.isFiring = false;
      state.reloading = false;
      state.myDeaths++;
      $('reloadBarWrap').classList.remove('active');
      $('fpWeaponWrap').classList.remove('reloading');
      $('deathOverlay').classList.add('active');
      $('deathCountdown').textContent = '30';
      sendToRoom({
        type: 'KILL_CONFIRMED',
        killerId: shooterId,
        killerName: shooterName || 'Enemy',
        victimId: myId,
        victimName: state.playerName,
        victimTeam: state.team,
        victimWeaponId: getCurrentWeaponId()
      });
    }
    syncMyPlayerState();
  }

  // ================== RENDER LOOP ==================
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    arCanvas.width = Math.floor(window.innerWidth * dpr);
    arCanvas.height = Math.floor(window.innerHeight * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - state.lastTickAt) / 1000 || 0.016);
    state.lastTickAt = now;
    const w = window.innerWidth;
    const h = window.innerHeight;

    ctx2d.save();
    if (state.screenShake > 0.1) {
      ctx2d.translate((Math.random() - 0.5) * state.screenShake, (Math.random() - 0.5) * state.screenShake);
      state.screenShake *= 0.8;
    }

    if (state.cameraActive) {
      ctx2d.clearRect(0, 0, w, h);
    } else {
      // Dark street standby backdrop when camera is off
      const bg = ctx2d.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#090414');
      bg.addColorStop(0.55, '#1b0933');
      bg.addColorStop(1, '#07030d');
      ctx2d.fillStyle = bg;
      ctx2d.fillRect(0, 0, w, h);
    }

    if (state.phase === 'playing') {
      state.targetLocked = detectTargetInCamera();
      $('reticle').classList.toggle('locked', state.targetLocked);

      state.timerAcc += dt;
      if (state.timerAcc >= 1) {
        state.timerAcc -= 1;
        state.timeLeftSec = Math.max(0, state.timeLeftSec - 1);
        updateScoreboardDOM();
        if (state.timeLeftSec <= 0 && state.isHost) {
          sendToRoom({ type: 'END_GAME', redDeaths: state.redDeaths, blueDeaths: state.blueDeaths });
        }
      }

      if (state.isFiring) shootOnce();

      if (state.reloading) {
        state.reloadProgress += (dt * 1000) / getCurrentWeapon().reloadMs;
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
          syncMyPlayerState();
          showToast('ເກີດໃໝ່ແລ້ວ! 100%');
        }
      }
    }

    ctx2d.restore();
    requestAnimationFrame(tick);
  }

  // ================== EVENT BINDINGS ==================
  $('playerNameInput').addEventListener('input', (e) => {
    state.playerName = e.target.value;
    if (state.roomCode) syncMyPlayerState();
  });

  $('selectRedBtn').addEventListener('click', () => {
    state.team = 'red';
    playSimpleTone(420, 480, 0.06, 'sine', 0.1);
    if (state.roomCode) syncMyPlayerState();
    else renderLobby();
  });

  $('selectBlueBtn').addEventListener('click', () => {
    state.team = 'blue';
    playSimpleTone(420, 520, 0.06, 'sine', 0.1);
    if (state.roomCode) syncMyPlayerState();
    else renderLobby();
  });

  $('roomCodeInput').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
  });

  $('createRoomBtn').addEventListener('click', () => {
    state.playerName = ($('playerNameInput').value || 'Soldier_01').trim();
    const code = $('roomCodeInput').value.length === 4
      ? $('roomCodeInput').value
      : String(Math.floor(1000 + Math.random() * 9000));
    $('roomCodeInput').value = code;
    hostRoom(code);
  });

  $('joinRoomBtn').addEventListener('click', () => {
    state.playerName = ($('playerNameInput').value || 'Soldier_01').trim();
    const val = $('roomCodeInput').value.trim();
    if (val.length !== 4) {
      showToast('ກະລຸນາໃສ່ລະຫັດຫ້ອງໃຫ້ຄົບ 4 ໂຕ');
      return;
    }
    joinRoom(val);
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
    if (state.roomCode) syncMyPlayerState();
    else renderLobby();
  });

  $('startGameBtn').addEventListener('click', () => {
    if (!state.roomCode) { showToast('ກະລຸນາສ້າງ ຫຼື ເຂົ້າຫ້ອງກ່ອນ'); return; }
    sendToRoom({ type: 'START_GAME', matchMinutes: state.matchMinutes });
  });

  const bindFire = (btn) => {
    const startF = (ev) => { ev.preventDefault(); ensureAudio(); state.isFiring = true; btn.classList.add('firing'); shootOnce(); };
    const stopF = () => { state.isFiring = false; btn.classList.remove('firing'); };
    btn.addEventListener('pointerdown', startF);
    window.addEventListener('pointerup', stopF);
    window.addEventListener('pointercancel', stopF);
    btn.addEventListener('pointerleave', stopF);
  };
  bindFire($('fireBtnLeft'));
  bindFire($('fireBtnRight'));

  $('reloadBtn').addEventListener('click', startReload);

  $('pickupGunBtn').addEventListener('click', () => {
    if (!state.pendingLoot) return;
    const wid = state.pendingLoot.weaponId;
    if (!state.equippedList.includes(wid)) state.equippedList.push(wid);
    state.activeWeaponIdx = state.equippedList.indexOf(wid);
    state.ammoState[wid] = { mag: WEAPONS[wid].magSize, reserve: WEAPONS[wid].reserve };
    state.reloading = false;
    $('reloadBarWrap').classList.remove('active');
    $('fpWeaponWrap').classList.remove('reloading');
    $('lootPopup').classList.remove('active');
    state.pendingLoot = null;
    renderWeaponBar();
    updateHudWeapon();
    syncMyPlayerState();
    playSimpleTone(480, 920, 0.14, 'triangle', 0.18);
  });

  $('dropGunBtn').addEventListener('click', () => {
    $('lootPopup').classList.remove('active');
    state.pendingLoot = null;
    playSimpleTone(320, 180, 0.1, 'sine', 0.12);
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
    renderLobby();
  });

  $('playAgainBtn').addEventListener('click', () => {
    sendToRoom({ type: 'START_GAME', matchMinutes: state.matchMinutes });
  });

  $('backLobbyBtn').addEventListener('click', () => {
    state.phase = 'lobby';
    resultScreen.classList.remove('active');
    lobbyScreen.classList.add('active');
    renderLobby();
  });

  $('dismissRotateBtn').addEventListener('click', () => {
    $('rotateOverlay').classList.remove('show-hint');
  });

  window.addEventListener('keydown', (e) => {
    if (state.phase !== 'playing') return;
    if (e.code === 'Space') { e.preventDefault(); shootOnce(); }
    if (e.code === 'KeyR') startReload();
  });

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('beforeunload', () => {
    if (state.roomCode) sendToRoom({ type: 'PLAYER_LEAVE', playerId: myId });
    cleanupNetwork();
  });

  window.addEventListener('load', () => {
    resizeCanvas();
    renderTeamButtonIcons();
    state.players = { [myId]: makeMyRecord() };
    renderLobby();
    setConnStatus('connecting', 'ກົດສ້າງ ຫຼື ເຂົ້າຫ້ອງ');
    state.lastTickAt = performance.now();
    requestAnimationFrame(tick);
  });
})();
