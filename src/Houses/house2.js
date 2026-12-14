import * as THREE from 'three';
import { createBaseCabinRoom } from '../cabinBase.js';

// Variáveis globais =====================================================================
const ROOM_CONFIG = {
    wallColor: 0x6e4d3b,
    floorColor: 0x856046,
    ceilingColor: 0x543a2c,
    trimColor: 0x3b261b,
    signText: 'CASINHA 02 · SOUND STUDIO',
    signBorder: '#f97316',
    lampColor: 0xff9e44,
};

const COLORS = {
    rugOuter: 0x7c2d12,
    rugInner: 0x1e293b,
    foamDark: 0x1e293b,
    foamWarm: 0xc2410c,
    bezel: 0x182026,
    screenGlow: 0xf97316,
    studioSpot: 0xffedd5,
    deskWood: 0x2b1e16,
    mixerChassis: 0x18202c,
    mixerTrim: 0xd97706,
};

const AUDIO_CONFIG = {
    defaultMasterLevel: 0.78,
    defaultChannelLevel: 0.75,
    tempoMinMultiplier: 0.5,
    tempoMaxMultiplier: 1.5,
    maxConsoleChannels: 4,
};

const ANIM_CONFIG = {
    screenUpdateInterval: 0.042,
    hoverScale: 1.09,
    doorOpenAngle: 0.52,
};

const CAMERA_VIEWS = {
    CENTER: {
        camPos: new THREE.Vector3(0, 1.85, 0.45),
        lookAt: new THREE.Vector3(0, 1.85, -3.2),
        leftLabel: '◀ Analisador',
        rightLabel: 'Mesa de Som ▶',
        hint: 'Clica na porta para sair ou vira para a Mesa de Som à direita',
    },
    LEFT: {
        camPos: new THREE.Vector3(-0.2, 1.95, 0.45),
        lookAt: new THREE.Vector3(-3.4, 1.95, 0.45),
        leftLabel: null,
        rightLabel: 'Porta ▶',
        hint: 'Analisador RTA & SOUND_LOG.md — clica no ecrã para ler de perto',
    },
    RIGHT: {
        camPos: new THREE.Vector3(0.45, 1.92, 0.45),
        lookAt: new THREE.Vector3(2.85, 1.38, 0.45),
        leftLabel: '◀ Porta',
        rightLabel: null,
        hint: 'Clica na mesa para aproximar, escolhe a música e edita os canais e BPM',
    },
};

const MONITOR_FOCUS = {
    camPos: new THREE.Vector3(-1.38, 1.98, 0.45),
    lookAt: new THREE.Vector3(-3.38, 1.98, 0.45),
};

const MIXER_FOCUS = {
    camPos: new THREE.Vector3(2.22, 2.38, 0.45),
    lookAt: new THREE.Vector3(2.78, 1.26, 0.45),
};

const INSTRUMENT_LABELS = {
    piano: 'PIANO',
    flute: 'FLAUTA',
    harp: 'HARPA',
    strings: 'CORDAS',
    pad: 'PAD',
    chipLead: 'SYNTH',
    chipBass: 'BAIXO',
    drums: 'BATERIA',
};

const TIMBRE_CYCLE = ['ORIGINAL', 'piano', 'flute', 'harp', 'strings', 'chipLead'];

const FADER_CONFIGS = [
    { key: 'ch0',    label: 'CH 1',   z: -0.88, capColor: 0x38bdf8, accent: '#38bdf8' },
    { key: 'ch1',    label: 'CH 2',   z: -0.70, capColor: 0xfbbf24, accent: '#fbbf24' },
    { key: 'ch2',    label: 'CH 3',   z: -0.52, capColor: 0x34d399, accent: '#34d399' },
    { key: 'ch3',    label: 'CH 4',   z: -0.34, capColor: 0xe879f9, accent: '#e879f9' },
    { key: 'tempo',  label: 'TEMPO',  z: -0.16, capColor: 0xfb923c, accent: '#fb923c' },
    { key: 'master', label: 'MASTER', z:  0.02, capColor: 0xef4444, accent: '#fca5a5' },
];

const BUTTON_CONFIGS = [
    {
        id: 'PREV_SONG',
        label: '◀ ANT.',
        x: -0.04,
        z: 0.25,
        hex: '#38bdf8',
        color: 0x38bdf8,
        emissive: 0x0369a1,
        hint: 'Música Anterior — Clica para recuar na lista de músicas',
    },
    {
        id: 'NEXT_SONG',
        label: 'PROX. ▶',
        x: -0.04,
        z: 0.54,
        hex: '#38bdf8',
        color: 0x38bdf8,
        emissive: 0x0369a1,
        hint: 'Próxima Música — Clica para avançar na lista de músicas',
    },
    {
        id: 'CYCLE_TIMBRE',
        label: 'TIMBRE',
        x: -0.04,
        z: 0.83,
        hex: '#a78bfa',
        color: 0xa78bfa,
        emissive: 0x6d28d9,
        hint: 'Trocar Timbre — Muda o instrumento principal da música ao vivo',
    },
    {
        id: 'PLAY_PAUSE',
        label: 'PLAY',
        x: -0.27,
        z: 0.25,
        hex: '#22c55e',
        color: 0x22c55e,
        emissive: 0x15803d,
        hint: 'PLAY / PAUSE — Inicia ou pausa a reprodução da música',
    },
    {
        id: 'TOGGLE_ECHO',
        label: 'ECHO',
        x: -0.27,
        z: 0.54,
        hex: '#f59e0b',
        color: 0xf59e0b,
        emissive: 0xb45309,
        hint: 'ECHO (Delay) — Liga ou desliga o efeito de eco',
    },
    {
        id: 'TOGGLE_REVERB',
        label: 'REVERB',
        x: -0.27,
        z: 0.83,
        hex: '#e879f9',
        color: 0xe879f9,
        emissive: 0xa21caf,
        hint: 'REVERB — Liga ou desliga a reverberação de sala',
    },
];

const HOUSE_2_SKILLS = [
    {
        id: 'live-foh',
        tag: 'Engenharia de Som Ao Vivo',
        title: 'Mistura de Som ao Vivo',
        role: 'Operação de mesas digitais Behringer (2024–2026)',
        desc: 'Configuração e operação de mesas digitais Behringer em contexto de eventos ao vivo. Gestão de entradas, saídas, roteamento, buses e monição para bandas e DJs.',
        tech: ['Behringer Digital Mixers', 'FOH & Monição', 'Routing & Buses'],
        link: '',
    },
    {
        id: 'signal-processing',
        tag: 'Processamento & Acústica',
        title: 'Dinâmica & Fluxo de Sinal',
        role: 'Controlo técnico de áudio e efeitos',
        desc: 'Estruturação de ganho, equalização, compressão, noise gates e gestão de efeitos temporais (Echo/Delay e Reverb) sem feedback.',
        tech: ['EQ Paramétrico', 'Compressão & Gates', 'Delay & Reverb'],
        link: '',
    },
    {
        id: 'recording-production',
        tag: 'Estúdio & Pós-Produção',
        title: 'Captação & Produção Áudio',
        role: 'Gravação multipista e tratamento sonoro',
        desc: 'Ligação entre a prática musical e a técnica de estúdio. Captação limpa de instrumentos e vozes, mistura multipista e análise espetral de frequências.',
        tech: ['Gravação Multipista', 'Análise RTA', 'Mistura Estéreo'],
        link: '',
    },
];
// =======================================================================================

const songModules = import.meta.glob('../musicas/*.json', { eager: true });

function loadAllStudioSongs() {
    const list = [];
    for (const [filePath, mod] of Object.entries(songModules)) {
        const id = filePath.split('/').pop().replace(/\.json$/i, '');
        if (id === 'zones') continue;
        const data = mod.default || mod;
        if (data && Array.isArray(data.tracks)) {
            list.push({
                id,
                title: data.title || id,
                bpm: data.bpm || 100,
                tracks: data.tracks.slice(0, AUDIO_CONFIG.maxConsoleChannels),
            });
        }
    }
    return list.sort((a, b) => a.title.localeCompare(b.title));
}

const NOTE_SEMITONES = {
    C: 0, 'C#': 1, Db: 1,
    D: 2, 'D#': 3, Eb: 3,
    E: 4,
    F: 5, 'F#': 6, Gb: 6,
    G: 7, 'G#': 8, Ab: 8,
    A: 9, 'A#': 10, Bb: 10,
    B: 11,
};

function noteToFreq(token) {
    if (!token || token === 'R' || token === '-') return null;
    if (/^\d+$/.test(token)) {
        return 440 * Math.pow(2, (Number(token) - 69) / 12);
    }
    const match = token.match(/^([A-G](?:#|b)?)(-?\d)$/);
    if (!match) return null;
    const midi = (Number(match[2]) + 1) * 12 + NOTE_SEMITONES[match[1]];
    return 440 * Math.pow(2, (midi - 69) / 12);
}

function parseTokenGroup(notePart, isDrums) {
    if (!notePart || notePart === 'R' || notePart === '-') return [];
    const clean = notePart.replace(/^\[|\]$/g, '');
    const tokens = clean.split(',').map((t) => t.trim()).filter(Boolean);
    if (isDrums) return tokens;
    return tokens.map(noteToFreq).filter((f) => f !== null);
}

function parseScoreData(scoreInput, instrument) {
    const rawStr = Array.isArray(scoreInput) ? scoreInput.join(' ') : String(scoreInput || '');
    const isDrums = instrument === 'drums';
    return rawStr
        .replace(/\|/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((item) => {
            const [notePart, durPart, velPart] = item.split(':');
            const velocity = velPart !== undefined ? Math.min(1.3, Math.max(0.1, Number(velPart))) : 1.0;
            return {
                values: parseTokenGroup(notePart, isDrums),
                steps: Math.max(1, Number(durPart) || 4),
                velocity,
            };
        });
}

// =======================================================================================
// MOTOR DE ÁUDIO DA RÉGIE
// =======================================================================================
function createStudioAudioEngine(songsList) {
    let ctx = null;
    let masterGain = null;
    let dryGain = null;
    let delayNode = null;
    let delayFeedback = null;
    let delayWetGain = null;
    let reverbNode = null;
    let reverbWetGain = null;
    let analyser = null;
    let freqData = null;
    let noiseBuffer = null;

    const channelGains = [null, null, null, null];
    const channelLevels = Array(AUDIO_CONFIG.maxConsoleChannels).fill(AUDIO_CONFIG.defaultChannelLevel);

    let masterLevel = AUDIO_CONFIG.defaultMasterLevel;
    let tempoFaderNorm = 0.50;
    let isPlaying = false;
    let echoEnabled = false;
    let reverbEnabled = false;
    let currentSongIndex = 0;
    let timbreCycleIndex = 0;
    let activeTracks = [];

    function createImpulseResponse(audioCtx, duration = 2.5, decay = 2.5) {
        const rate = audioCtx.sampleRate;
        const length = Math.floor(rate * duration);
        const impulse = audioCtx.createBuffer(2, length, rate);
        for (let ch = 0; ch < 2; ch++) {
            const data = impulse.getChannelData(ch);
            for (let i = 0; i < length; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
            }
        }
        return impulse;
    }

    function createNoiseBuffer(audioCtx) {
        const length = audioCtx.sampleRate;
        const buf = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < length; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        return buf;
    }

    function init() {
        if (ctx) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        ctx = new AudioCtx();
        noiseBuffer = createNoiseBuffer(ctx);

        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -16;
        compressor.ratio.value = 3.5;

        masterGain = ctx.createGain();
        masterGain.gain.value = masterLevel;

        dryGain = ctx.createGain();
        dryGain.gain.value = 0.85;

        delayNode = ctx.createDelay(1.0);
        delayNode.delayTime.value = 0.30;
        delayFeedback = ctx.createGain();
        delayFeedback.gain.value = 0.44;
        delayWetGain = ctx.createGain();
        delayWetGain.gain.value = echoEnabled ? 0.62 : 0.0;

        delayNode.connect(delayFeedback);
        delayFeedback.connect(delayNode);
        delayNode.connect(delayWetGain);

        reverbNode = ctx.createConvolver();
        reverbNode.buffer = createImpulseResponse(ctx, 2.5, 2.5);
        reverbWetGain = ctx.createGain();
        reverbWetGain.gain.value = reverbEnabled ? 0.78 : 0.0;
        reverbNode.connect(reverbWetGain);

        const mixBus = ctx.createGain();
        mixBus.gain.value = 1.0;

        for (let i = 0; i < AUDIO_CONFIG.maxConsoleChannels; i++) {
            const g = ctx.createGain();
            g.gain.value = channelLevels[i] / AUDIO_CONFIG.defaultChannelLevel;
            g.connect(mixBus);
            channelGains[i] = g;
        }

        mixBus.connect(dryGain);
        mixBus.connect(delayNode);
        mixBus.connect(reverbNode);

        analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        freqData = new Uint8Array(analyser.frequencyBinCount);

        dryGain.connect(masterGain);
        delayWetGain.connect(masterGain);
        reverbWetGain.connect(masterGain);
        masterGain.connect(compressor);
        compressor.connect(analyser);
        analyser.connect(ctx.destination);
    }

    function getTempoMultiplier() {
        const span = AUDIO_CONFIG.tempoMaxMultiplier - AUDIO_CONFIG.tempoMinMultiplier;
        return AUDIO_CONFIG.tempoMinMultiplier + tempoFaderNorm * span;
    }

    function getEffectiveBpm() {
        const song = songsList[currentSongIndex];
        const baseBpm = song ? song.bpm : 100;
        return Math.round(baseBpm * getTempoMultiplier());
    }

    function getLeadChannelIndex(song) {
        if (!song) return -1;
        return song.tracks.findIndex((t) => t.instrument !== 'drums');
    }

    function getResolvedInstrument(channelIdx, originalInstrument) {
        const song = songsList[currentSongIndex];
        const leadIdx = getLeadChannelIndex(song);
        if (channelIdx === leadIdx && timbreCycleIndex > 0) {
            return TIMBRE_CYCLE[timbreCycleIndex];
        }
        return originalInstrument;
    }

    function loadSong(index, resetMix = true) {
        if (!songsList.length) return;
        currentSongIndex = (index + songsList.length) % songsList.length;
        const song = songsList[currentSongIndex];

        if (resetMix) {
            timbreCycleIndex = 0;
            tempoFaderNorm = 0.50;
            for (let i = 0; i < AUDIO_CONFIG.maxConsoleChannels; i++) {
                channelLevels[i] = i < song.tracks.length ? AUDIO_CONFIG.defaultChannelLevel : 0.0;
                if (channelGains[i] && ctx) {
                    channelGains[i].gain.setTargetAtTime(
                        channelLevels[i] / AUDIO_CONFIG.defaultChannelLevel,
                        ctx.currentTime,
                        0.02
                    );
                }
            }
        }

        // Cache das partituras já processadas para troca instantânea entre faixas
        if (!song._parsedTracks) {
            song._parsedTracks = song.tracks.map((trk, idx) => ({
                channelIdx: idx,
                originalInstrument: trk.instrument || 'piano',
                baseGain: trk.gain ?? 0.11,
                events: parseScoreData(trk.score, trk.instrument || 'piano'),
            }));
        }

        activeTracks = song._parsedTracks.map((pt) => ({
            ...pt,
            eventIndex: 0,
            timeUntilNext: 0,
        }));
    }

    loadSong(0, true);

    function triggerDrumHit(hitType, peakGain, targetBus) {
        if (!ctx || ctx.state !== 'running') return;
        const now = ctx.currentTime;

        if (hitType === 'K') {
            const osc = ctx.createOscillator();
            const env = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(145, now);
            osc.frequency.exponentialRampToValueAtTime(42, now + 0.12);
            env.gain.setValueAtTime(peakGain * 1.4, now);
            env.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
            osc.connect(env);
            env.connect(targetBus);
            osc.start(now);
            osc.stop(now + 0.26);
        } else if (hitType === 'S') {
            const noise = ctx.createBufferSource();
            noise.buffer = noiseBuffer;
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1450, now);
            const env = ctx.createGain();
            env.gain.setValueAtTime(peakGain * 0.9, now);
            env.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
            noise.connect(filter);
            filter.connect(env);
            env.connect(targetBus);
            noise.start(now);
            noise.stop(now + 0.20);
        } else if (hitType === 'H' || hitType === 'O') {
            const isOpen = hitType === 'O';
            const decay = isOpen ? 0.24 : 0.055;
            const noise = ctx.createBufferSource();
            noise.buffer = noiseBuffer;
            const filter = ctx.createBiquadFilter();
            filter.type = 'highpass';
            filter.frequency.setValueAtTime(6800, now);
            const env = ctx.createGain();
            env.gain.setValueAtTime(peakGain * (isOpen ? 0.36 : 0.32), now);
            env.gain.exponentialRampToValueAtTime(0.0001, now + decay);
            noise.connect(filter);
            filter.connect(env);
            env.connect(targetBus);
            noise.start(now);
            noise.stop(now + decay + 0.02);
        }
    }

    function triggerNote(instrument, freq, durationSec, peakGain, targetBus) {
        if (!ctx || ctx.state !== 'running' || !freq) return;
        const now = ctx.currentTime;
        const dur = Math.max(0.07, durationSec * 0.94);

        const env = ctx.createGain();
        env.connect(targetBus);

        if (instrument === 'flute') {
            const osc = ctx.createOscillator();
            const over = ctx.createOscillator();
            const overG = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            over.type = 'triangle';
            over.frequency.setValueAtTime(freq * 2, now);
            overG.gain.value = 0.09;

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.05);
            env.gain.setValueAtTime(peakGain * 0.85, now + Math.max(0.06, dur - 0.07));
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.05);

            osc.connect(env);
            over.connect(overG);
            overG.connect(env);
            osc.start(now);
            over.start(now);
            osc.stop(now + dur + 0.07);
            over.stop(now + dur + 0.07);
        } else if (instrument === 'piano' || instrument === 'harp') {
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const h2Gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc1.type = 'triangle';
            osc1.frequency.setValueAtTime(freq, now);
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(freq * 2, now);
            h2Gain.gain.value = instrument === 'piano' ? 0.34 : 0.25;

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(instrument === 'piano' ? 2800 : 2200, now);
            filter.frequency.exponentialRampToValueAtTime(340, now + dur + 0.28);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.009);
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.30);

            osc1.connect(filter);
            osc2.connect(h2Gain);
            h2Gain.connect(filter);
            filter.connect(env);
            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + dur + 0.34);
            osc2.stop(now + dur + 0.34);
        } else if (instrument === 'strings' || instrument === 'pad') {
            const oscA = ctx.createOscillator();
            const oscB = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();

            oscA.type = instrument === 'strings' ? 'sawtooth' : 'triangle';
            oscB.type = 'sine';
            oscA.frequency.setValueAtTime(freq, now);
            oscB.frequency.setValueAtTime(freq, now);
            oscA.detune.setValueAtTime(-7, now);
            oscB.detune.setValueAtTime(7, now);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(instrument === 'strings' ? 1250 : 840, now);

            const atk = Math.min(0.24, dur * 0.32);
            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain * 0.7, now + atk);
            env.gain.setValueAtTime(peakGain * 0.6, now + Math.max(atk, dur - 0.14));
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.20);

            oscA.connect(filter);
            oscB.connect(filter);
            filter.connect(env);
            oscA.start(now);
            oscB.start(now);
            oscA.stop(now + dur + 0.24);
            oscB.stop(now + dur + 0.24);
        } else if (instrument === 'chipLead') {
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, now);
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1750, now);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.01);
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.02);

            osc.connect(filter);
            filter.connect(env);
            osc.start(now);
            osc.stop(now + dur + 0.04);
        } else if (instrument === 'chipBass') {
            const osc = ctx.createOscillator();
            const sub = ctx.createOscillator();
            const subG = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            sub.type = 'sine';
            sub.frequency.setValueAtTime(freq * 0.5, now);
            subG.gain.value = 0.5;

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(720, now);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.012);
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.03);

            osc.connect(filter);
            sub.connect(subG);
            subG.connect(filter);
            filter.connect(env);
            osc.start(now);
            sub.start(now);
            osc.stop(now + dur + 0.05);
            sub.stop(now + dur + 0.05);
        }
    }

    function updateAudioClock(delta) {
        if (!isPlaying || !ctx || ctx.state !== 'running') return;
        const safeDelta = Math.min(delta, 0.1);
        const stepDurationSec = 60 / getEffectiveBpm() / 4;

        for (let i = 0; i < activeTracks.length; i++) {
            const trk = activeTracks[i];
            if (!trk.events.length) continue;

            trk.timeUntilNext -= safeDelta;
            if (trk.timeUntilNext <= 0) {
                const ev = trk.events[trk.eventIndex];
                const durSec = ev.steps * stepDurationSec;
                const bus = channelGains[trk.channelIdx];

                if (ev.values.length > 0 && bus && channelLevels[trk.channelIdx] > 0.01) {
                    const resolvedInst = getResolvedInstrument(trk.channelIdx, trk.originalInstrument);
                    const gainVal = trk.baseGain * ev.velocity;

                    if (trk.originalInstrument === 'drums') {
                        for (let n = 0; n < ev.values.length; n++) {
                            triggerDrumHit(ev.values[n], gainVal, bus);
                        }
                    } else {
                        for (let n = 0; n < ev.values.length; n++) {
                            triggerNote(resolvedInst, ev.values[n], durSec, gainVal, bus);
                        }
                    }
                }

                trk.timeUntilNext += durSec;
                trk.eventIndex = (trk.eventIndex + 1) % trk.events.length;
            }
        }
    }

    function start() {
        init();
        if (ctx.state === 'suspended') ctx.resume();
        isPlaying = true;
    }

    function stop() {
        isPlaying = false;
    }

    function togglePlay() {
        if (isPlaying) stop();
        else start();
        return isPlaying;
    }

    function changeSong(step) {
        init();
        loadSong(currentSongIndex + step, true);
        return songsList[currentSongIndex];
    }

    function cycleLeadTimbre() {
        init();
        timbreCycleIndex = (timbreCycleIndex + 1) % TIMBRE_CYCLE.length;
        const mode = TIMBRE_CYCLE[timbreCycleIndex];
        return mode === 'ORIGINAL' ? 'Original da Música' : (INSTRUMENT_LABELS[mode] || mode);
    }

    function setFaderValue(faderKey, normValue) {
        init();
        const clamped = THREE.MathUtils.clamp(normValue, 0, 1);

        if (faderKey === 'master') {
            masterLevel = clamped;
            if (masterGain && ctx) {
                masterGain.gain.setTargetAtTime(masterLevel, ctx.currentTime, 0.03);
            }
            return { norm: clamped, text: `MASTER: ${Math.round(clamped * 100)}%` };
        }

        if (faderKey === 'tempo') {
            tempoFaderNorm = clamped;
            const bpm = getEffectiveBpm();
            const pct = Math.round(getTempoMultiplier() * 100);
            return { norm: clamped, text: `TEMPO: ${bpm} BPM (${pct}%)` };
        }

        if (faderKey.startsWith('ch')) {
            const chIdx = Number(faderKey.replace('ch', ''));
            const song = songsList[currentSongIndex];
            if (!song || chIdx >= song.tracks.length) {
                return { norm: 0, text: `CH ${chIdx + 1}: Canal livre nesta música` };
            }
            channelLevels[chIdx] = clamped;
            if (channelGains[chIdx] && ctx) {
                channelGains[chIdx].gain.setTargetAtTime(
                    clamped / AUDIO_CONFIG.defaultChannelLevel,
                    ctx.currentTime,
                    0.03
                );
            }
            const inst = getResolvedInstrument(chIdx, song.tracks[chIdx].instrument);
            const label = INSTRUMENT_LABELS[inst] || inst.toUpperCase();
            return { norm: clamped, text: `CH ${chIdx + 1} (${label}): ${Math.round(clamped * 100)}%` };
        }

        return { norm: clamped, text: '' };
    }

    function toggleEcho() {
        init();
        echoEnabled = !echoEnabled;
        if (delayWetGain && ctx) {
            delayWetGain.gain.setTargetAtTime(echoEnabled ? 0.62 : 0.0, ctx.currentTime, 0.05);
        }
        return echoEnabled;
    }

    function toggleReverb() {
        init();
        reverbEnabled = !reverbEnabled;
        if (reverbWetGain && ctx) {
            reverbWetGain.gain.setTargetAtTime(reverbEnabled ? 0.78 : 0.0, ctx.currentTime, 0.05);
        }
        return reverbEnabled;
    }

    function getFrequencies() {
        if (!analyser || !freqData || !isPlaying) return null;
        analyser.getByteFrequencyData(freqData);
        return freqData;
    }

    function getState() {
        const song = songsList[currentSongIndex] || { title: 'Sem Faixas', bpm: 100, tracks: [] };
        const channels = [0, 1, 2, 3].map((idx) => {
            const trk = song.tracks[idx];
            if (!trk) {
                return { active: false, label: '---', level: 0 };
            }
            const inst = getResolvedInstrument(idx, trk.instrument);
            return {
                active: true,
                label: INSTRUMENT_LABELS[inst] || inst.toUpperCase(),
                level: channelLevels[idx],
            };
        });

        return {
            isPlaying,
            songIndex: currentSongIndex + 1,
            songCount: songsList.length,
            songTitle: song.title,
            baseBpm: song.bpm,
            effectiveBpm: getEffectiveBpm(),
            tempoNorm: tempoFaderNorm,
            masterLevel,
            channels,
            timbreMode: TIMBRE_CYCLE[timbreCycleIndex],
            echoEnabled,
            reverbEnabled,
        };
    }

    return {
        start,
        stop,
        togglePlay,
        changeSong,
        cycleLeadTimbre,
        setFaderValue,
        toggleEcho,
        toggleReverb,
        updateAudioClock,
        getFrequencies,
        getState,
    };
}

// =======================================================================================
// TEXTURAS DINÂMICAS DO ESTÚDIO
// =======================================================================================
function createAudioMonitorTexture(audioEngine) {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');

    const rtaWidth = 235;
    const panelX = rtaWidth;
    const panelW = canvas.width - panelX;

    const mdLines = [
        '# Casinha 02 — Engenharia de Som',
        '',
        'Bem-vindo à régie da floresta! A mesa',
        'Behringer X32 está ligada a todas as',
        'músicas da biblioteca JSON do mundo.',
        '',
        '## O que podes editar na Mesa (▶):',
        '- **Seleção (◀ ANT / PROX ▶)**: escolhe',
        '  qualquer música do portefólio.',
        '- **Canais CH1–CH4**: arrasta os faders',
        '  para isolar ou misturar cada pista.',
        '- **Fader TEMPO**: acelera ou abranda o',
        '  BPM da música em tempo real.',
        '- **Botão TIMBRE**: troca o instrumento',
        '  principal da música ao vivo!',
        '- **FX**: ativa Echo (Delay) e Reverb.',
    ];

    // Pré-renderiza o painel de texto estático uma única vez
    const staticPanel = document.createElement('canvas');
    staticPanel.width = panelW;
    staticPanel.height = canvas.height - 30;
    const sCtx = staticPanel.getContext('2d');

    sCtx.fillStyle = '#18110d';
    sCtx.fillRect(0, 0, panelW, staticPanel.height);
    sCtx.strokeStyle = 'rgba(251, 146, 60, 0.3)';
    sCtx.strokeRect(0.5, 0.5, panelW - 1, staticPanel.height - 1);

    mdLines.forEach((line, idx) => {
        const ly = 28 + idx * 23;
        if (line.startsWith('# ')) {
            sCtx.font = 'bold 18px monospace';
            sCtx.fillStyle = '#fdba74';
        } else if (line.startsWith('## ')) {
            sCtx.font = 'bold 15px monospace';
            sCtx.fillStyle = '#38bdf8';
        } else if (line.startsWith('- ')) {
            sCtx.font = '14px monospace';
            sCtx.fillStyle = '#fed7aa';
        } else {
            sCtx.font = '14px monospace';
            sCtx.fillStyle = '#f8fafc';
        }
        sCtx.fillText(line, 18, ly);
    });

    // Barra superior e painel direito desenhados inicialmente
    ctx.fillStyle = '#291a12';
    ctx.fillRect(0, 0, canvas.width, 30);
    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('● ● ●   dio@regie:~/casinha-02/SOUND_LOG.md  [RTA LIVE]', 14, 20);
    ctx.drawImage(staticPanel, panelX, 30);

    const baseBottom = 370;
    const maxBarH = 295;
    const barGrad = ctx.createLinearGradient(0, baseBottom, 0, baseBottom - maxBarH);
    barGrad.addColorStop(0, '#22c55e');
    barGrad.addColorStop(0.65, '#f59e0b');
    barGrad.addColorStop(1, '#ef4444');

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    let lastDraw = 0;

    function update(elapsedTime) {
        if (elapsedTime - lastDraw < ANIM_CONFIG.screenUpdateInterval) return;
        lastDraw = elapsedTime;

        const state = audioEngine.getState();
        const freqs = audioEngine.getFrequencies();

        // Limpa e redesenha apenas a coluna esquerda do analisador RTA
        ctx.fillStyle = '#120d0a';
        ctx.fillRect(0, 30, rtaWidth, canvas.height - 30);

        const numBars = 14;
        const barW = 11;
        const gap = 4;

        ctx.fillStyle = barGrad;
        for (let i = 0; i < numBars; i++) {
            let norm = 0.08;
            if (freqs) {
                norm = Math.max(0.08, freqs[i] / 255);
            } else if (state.isPlaying) {
                norm = 0.25 + Math.abs(Math.sin(elapsedTime * 5 + i * 0.6)) * 0.55;
            } else {
                norm = 0.08 + Math.abs(Math.sin(elapsedTime * 1.5 + i * 0.4)) * 0.06;
            }

            const h = norm * maxBarH;
            const bx = 14 + i * (barW + gap);
            ctx.fillRect(bx, baseBottom - h, barW, h);
        }

        ctx.font = 'bold 11px monospace';
        ctx.fillStyle = '#fde68a';
        ctx.fillText(state.songTitle.slice(0, 26), 14, 394);

        ctx.fillStyle = state.isPlaying ? '#4ade80' : '#94a3b8';
        ctx.fillText(state.isPlaying ? '▶ ON AIR' : '❚❚ PAUSE', 14, 414);

        ctx.fillStyle = '#38bdf8';
        ctx.fillText(`${state.effectiveBpm} BPM`, 110, 414);

        ctx.fillStyle = state.echoEnabled ? '#f59e0b' : '#64748b';
        ctx.fillText(`ECHO:${state.echoEnabled ? 'ON' : 'OFF'}`, 14, 434);

        ctx.fillStyle = state.reverbEnabled ? '#e879f9' : '#64748b';
        ctx.fillText(`REV:${state.reverbEnabled ? 'ON' : 'OFF'}`, 110, 434);

        texture.needsUpdate = true;
    }

    update(1);
    return { texture, update };
}

function createMixerDisplayTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    function refresh(state) {
        ctx.fillStyle = '#07101d';
        ctx.fillRect(0, 0, 512, 192);

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, 504, 184);

        ctx.fillStyle = '#0f253e';
        ctx.fillRect(8, 8, 496, 36);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 17px monospace';
        const headerText = `${String(state.songIndex).padStart(2, '0')}/${String(state.songCount).padStart(2, '0')} · ${state.songTitle}`;
        ctx.fillText(headerText.slice(0, 27), 16, 31);

        ctx.fillStyle = '#fbbf24';
        ctx.textAlign = 'right';
        ctx.fillText(`${state.effectiveBpm} BPM`, 494, 31);
        ctx.textAlign = 'start';

        const chColors = ['#38bdf8', '#fbbf24', '#34d399', '#e879f9'];
        const meters = [
            ...state.channels.map((ch, idx) => ({
                label: ch.active ? ch.label.slice(0, 6) : 'LIVRE',
                val: ch.level,
                col: ch.active ? chColors[idx] : '#334155',
                text: ch.active ? `${Math.round(ch.level * 100)}%` : '---',
            })),
            {
                label: 'TEMPO',
                val: state.tempoNorm,
                col: '#fb923c',
                text: `${Math.round((AUDIO_CONFIG.tempoMinMultiplier + state.tempoNorm) * 100)}%`,
            },
            {
                label: 'MASTER',
                val: state.masterLevel,
                col: '#22c55e',
                text: `${Math.round(state.masterLevel * 100)}%`,
            },
        ];

        meters.forEach((m, idx) => {
            const mx = 16 + idx * 81;
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(mx, 54, 70, 22);
            ctx.fillStyle = m.col;
            ctx.fillRect(mx, 54, 70 * m.val, 22);

            ctx.fillStyle = '#e2e8f0';
            ctx.font = 'bold 12px monospace';
            ctx.fillText(m.label, mx, 92);
            ctx.fillStyle = '#94a3b8';
            ctx.fillText(m.text, mx, 108);
        });

        const timbreLabel =
            state.timbreMode === 'ORIGINAL'
                ? 'TIMBRE: ORIG'
                : `TIMBRE: ${INSTRUMENT_LABELS[state.timbreMode] || state.timbreMode}`;

        const badges = [
            { label: state.isPlaying ? '▶ ON AIR' : '❚❚ PAUSE', active: state.isPlaying, col: '#22c55e', x: 16, w: 112 },
            { label: timbreLabel, active: state.timbreMode !== 'ORIGINAL', col: '#38bdf8', x: 136, w: 146 },
            { label: `ECHO:${state.echoEnabled ? 'ON' : 'OFF'}`, active: state.echoEnabled, col: '#f59e0b', x: 290, w: 100 },
            { label: `REV:${state.reverbEnabled ? 'ON' : 'OFF'}`, active: state.reverbEnabled, col: '#d946ef', x: 398, w: 98 },
        ];

        badges.forEach((b) => {
            ctx.fillStyle = b.active ? b.col : '#1e293b';
            ctx.fillRect(b.x, 124, b.w, 48);
            ctx.fillStyle = b.active ? '#07101d' : '#94a3b8';
            ctx.font = 'bold 14px monospace';
            ctx.fillText(b.label, b.x + 8, 153);
        });

        texture.needsUpdate = true;
    }

    return { texture, refresh };
}

function createButtonCapTexture(label, bgHex, textHex = '#090d16') {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 128);

    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 244, 116);

    ctx.fillStyle = textHex;
    ctx.font = 'bold 38px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 66);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function drawFaderLabelCanvas(canvas, label, accentHex = '#cbd5e1') {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 36px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 2);
}

function createDynamicFaderLabel(initialLabel, accentHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    drawFaderLabelCanvas(canvas, initialLabel, accentHex);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    function updateLabel(newLabel, newAccent = accentHex) {
        drawFaderLabelCanvas(canvas, newLabel, newAccent);
        texture.needsUpdate = true;
    }

    return { texture, updateLabel };
}

// =======================================================================================
// CONSTRUÇÃO DA CASINHA 02 (ESTÚDIO & MESA DE MISTURA INTERATIVA)
// =======================================================================================
export function buildHouse2Interior() {
    const songsList = loadAllStudioSongs();
    const audioEngine = createStudioAudioEngine(songsList);

    const { roomScene, doorPivot, doorHitMeshes, doorRingMat } = createBaseCabinRoom(ROOM_CONFIG);

    const studioSpotLight = new THREE.PointLight(COLORS.studioSpot, 1.15, 6.5);
    studioSpotLight.position.set(2.15, 2.55, 0.45);
    roomScene.add(studioSpotLight);

    const rugOuter = new THREE.Mesh(
        new THREE.CircleGeometry(1.6, 32),
        new THREE.MeshStandardMaterial({ color: COLORS.rugOuter, roughness: 0.95 })
    );
    rugOuter.rotation.x = -Math.PI / 2;
    rugOuter.position.set(0, 0.008, 0.35);

    const rugInner = new THREE.Mesh(
        new THREE.CircleGeometry(1.38, 32),
        new THREE.MeshStandardMaterial({ color: COLORS.rugInner, roughness: 0.95 })
    );
    rugInner.rotation.x = -Math.PI / 2;
    rugInner.position.set(0, 0.012, 0.35);
    roomScene.add(rugOuter, rugInner);

    // Painéis acústicos na parede direita (partilha geometria e materiais)
    const foamGeo = new THREE.BoxGeometry(0.08, 0.72, 0.72);
    const foamDarkMat = new THREE.MeshStandardMaterial({ color: COLORS.foamDark, roughness: 0.95, flatShading: true });
    const foamWarmMat = new THREE.MeshStandardMaterial({ color: COLORS.foamWarm, roughness: 0.9, flatShading: true });
    [-1.4, -0.45, 0.5, 1.45].forEach((pz, idx) => {
        const panel = new THREE.Mesh(foamGeo, idx % 2 === 0 ? foamDarkMat : foamWarmMat);
        panel.position.set(3.44, 2.85, pz + 0.45);
        roomScene.add(panel);
    });

    // --- PAREDE DA ESQUERDA: MONITOR RTA ---
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(-3.38, 1.98, 0.45);
    monitorGroup.rotation.y = Math.PI / 2;
    roomScene.add(monitorGroup);

    const bezel = new THREE.Mesh(
        new THREE.BoxGeometry(3.85, 2.25, 0.14),
        new THREE.MeshStandardMaterial({ color: COLORS.bezel, roughness: 0.4, metalness: 0.3 })
    );
    monitorGroup.add(bezel);

    const audioScreen = createAudioMonitorTexture(audioEngine);
    const screenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.62, 2.04),
        new THREE.MeshBasicMaterial({ map: audioScreen.texture })
    );
    screenMesh.position.z = 0.075;
    monitorGroup.add(screenMesh);

    const screenGlow = new THREE.PointLight(COLORS.screenGlow, 0.95, 4.5);
    screenGlow.position.set(-2.6, 1.98, 0.45);
    roomScene.add(screenGlow);

    // --- PAREDE DA DIREITA: BANCADA DE RÉGIE ---
    const studioDesk = new THREE.Mesh(
        new THREE.BoxGeometry(1.42, 0.14, 4.8),
        new THREE.MeshStandardMaterial({ color: COLORS.deskWood, roughness: 0.7 })
    );
    studioDesk.position.set(2.80, 1.05, 0.45);
    roomScene.add(studioDesk);

    const legGeo = new THREE.BoxGeometry(1.15, 1.0, 0.12);
    const legMat = new THREE.MeshStandardMaterial({ color: COLORS.foamDark, metalness: 0.5 });
    [-1.65, 2.55].forEach((lz) => {
        const leg = new THREE.Mesh(legGeo, legMat);
        leg.position.set(2.85, 0.5, lz);
        roomScene.add(leg);
    });

    // Colunas Monitores de Estúdio (partilham geometrias e materiais)
    const woofers = [];
    const spkCabinetGeo = new THREE.BoxGeometry(0.42, 0.68, 0.38);
    const spkCabinetMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.6 });
    const tweeterGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16);
    const tweeterMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.6 });
    const wooferGeo = new THREE.CylinderGeometry(0.12, 0.10, 0.04, 20);
    const wooferMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 });

    [-1.55, 2.45].forEach((sz) => {
        const spkGroup = new THREE.Group();
        spkGroup.position.set(2.95, 1.46, sz);
        spkGroup.rotation.y = sz < 0 ? 0.25 : -0.25;

        const cabinet = new THREE.Mesh(spkCabinetGeo, spkCabinetMat);
        const tweeter = new THREE.Mesh(tweeterGeo, tweeterMat);
        tweeter.rotation.z = Math.PI / 2;
        tweeter.position.set(-0.21, 0.16, 0);

        const woofer = new THREE.Mesh(wooferGeo, wooferMat);
        woofer.rotation.z = Math.PI / 2;
        woofer.position.set(-0.21, -0.10, 0);

        spkGroup.add(cabinet, tweeter, woofer);
        roomScene.add(spkGroup);
        woofers.push(woofer);
    });

    // ===================================================================================
    // MESA DE MISTURA DIGITAL BEHRINGER X32
    // ===================================================================================
    const mixerGroup = new THREE.Group();
    mixerGroup.position.set(2.76, 1.26, 0.45);
    mixerGroup.rotation.z = 0.34;
    roomScene.add(mixerGroup);

    const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(1.06, 0.14, 2.08),
        new THREE.MeshStandardMaterial({ color: COLORS.mixerChassis, roughness: 0.45, metalness: 0.35 })
    );
    mixerGroup.add(chassis);

    const sideTrimGeo = new THREE.BoxGeometry(1.10, 0.16, 0.05);
    const sideTrimMat = new THREE.MeshStandardMaterial({ color: COLORS.mixerTrim, roughness: 0.5 });
    const leftTrim = new THREE.Mesh(sideTrimGeo, sideTrimMat);
    leftTrim.position.z = -1.05;
    const rightTrim = new THREE.Mesh(sideTrimGeo, sideTrimMat);
    rightTrim.position.z = 1.05;
    mixerGroup.add(leftTrim, rightTrim);

    const mixerDisplay = createMixerDisplayTexture();
    const oledFrame = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.015, 0.86),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    oledFrame.position.set(0.28, 0.072, 0.54);
    mixerGroup.add(oledFrame);

    const oledScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.82, 0.28),
        new THREE.MeshBasicMaterial({ map: mixerDisplay.texture })
    );
    oledScreen.rotation.order = 'YXZ';
    oledScreen.rotation.y = -Math.PI / 2;
    oledScreen.rotation.x = -Math.PI / 2;
    oledScreen.position.set(0.28, 0.081, 0.54);
    mixerGroup.add(oledScreen);

    const mixerBodyMeshes = [chassis, leftTrim, rightTrim, oledFrame, oledScreen];

    // 6 Faders (partilham geometrias de calha, etiqueta, cap e zona de clique)
    const faderMinX = -0.28;
    const faderMaxX = 0.30;
    const mixerFaders = [];
    const slotGeo = new THREE.BoxGeometry(0.60, 0.008, 0.018);
    const slotMat = new THREE.MeshBasicMaterial({ color: 0x05080f });
    const labelGeo = new THREE.PlaneGeometry(0.155, 0.065);
    const capGeo = new THREE.BoxGeometry(0.065, 0.042, 0.048);
    const hitZoneGeo = new THREE.BoxGeometry(0.68, 0.08, 0.14);
    const hitZoneMat = new THREE.MeshBasicMaterial({ visible: false });

    FADER_CONFIGS.forEach((fc) => {
        const slot = new THREE.Mesh(slotGeo, slotMat);
        slot.position.set(0.01, 0.072, fc.z);
        mixerGroup.add(slot);

        const dynamicLabel = createDynamicFaderLabel(fc.label, fc.accent);
        const labelPlane = new THREE.Mesh(labelGeo, new THREE.MeshBasicMaterial({ map: dynamicLabel.texture }));
        labelPlane.rotation.order = 'YXZ';
        labelPlane.rotation.y = -Math.PI / 2;
        labelPlane.rotation.x = -Math.PI / 2;
        labelPlane.position.set(-0.39, 0.073, fc.z);
        mixerGroup.add(labelPlane);

        const capMat = new THREE.MeshStandardMaterial({
            color: fc.capColor,
            emissive: fc.capColor,
            emissiveIntensity: 0.2,
            roughness: 0.3,
        });
        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.set(THREE.MathUtils.lerp(faderMinX, faderMaxX, AUDIO_CONFIG.defaultChannelLevel), 0.092, fc.z);
        mixerGroup.add(cap);

        const hitZone = new THREE.Mesh(hitZoneGeo, hitZoneMat);
        hitZone.position.set(0.01, 0.09, fc.z);
        mixerGroup.add(hitZone);

        const faderObj = {
            key: fc.key,
            label: fc.label,
            baseAccent: fc.accent,
            dynamicLabel,
            cap,
            capMat,
            hitZone,
            minX: faderMinX,
            maxX: faderMaxX,
        };
        hitZone.userData.fader = faderObj;
        cap.userData.fader = faderObj;
        mixerFaders.push(faderObj);
    });

    // 6 Botões (lista única uniqueControls evita animar cada botão 2 vezes por frame)
    const mixerControls = [];
    const uniqueControls = [];
    const btnBodyGeo = new THREE.BoxGeometry(0.16, 0.04, 0.22);
    const btnTopGeo = new THREE.PlaneGeometry(0.20, 0.14);

    BUTTON_CONFIGS.forEach((btn) => {
        const btnGroup = new THREE.Group();
        btnGroup.position.set(btn.x, 0.088, btn.z);

        const sideMat = new THREE.MeshStandardMaterial({
            color: btn.color,
            emissive: btn.emissive,
            emissiveIntensity: 0.35,
            roughness: 0.35,
        });
        const body = new THREE.Mesh(btnBodyGeo, sideMat);
        btnGroup.add(body);

        const topTex = createButtonCapTexture(btn.label, btn.hex, '#07101d');
        const topFace = new THREE.Mesh(btnTopGeo, new THREE.MeshBasicMaterial({ map: topTex }));
        topFace.rotation.order = 'YXZ';
        topFace.rotation.y = -Math.PI / 2;
        topFace.rotation.x = -Math.PI / 2;
        topFace.position.y = 0.021;
        btnGroup.add(topFace);

        mixerGroup.add(btnGroup);

        const controlData = {
            controlId: btn.id,
            controlHint: btn.hint,
            group: btnGroup,
            baseY: 0.088,
            mat: sideMat,
        };
        body.userData.control = controlData;
        topFace.userData.control = controlData;
        mixerControls.push(body, topFace);
        uniqueControls.push(controlData);
    });

    // --- 3 PILARES CLICÁVEIS NA BANCADA ---
    const interactiveObjects = [];

    const stageboxGroup = new THREE.Group();
    stageboxGroup.position.set(2.85, 1.24, -0.96);
    stageboxGroup.userData.baseY = 1.24;
    const sbBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.30, 0.24, 0.40),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.4 })
    );
    const xlrRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.055, 0.014, 8, 16),
        new THREE.MeshStandardMaterial({ color: COLORS.screenGlow, emissive: COLORS.foamWarm, emissiveIntensity: 0.5 })
    );
    xlrRing.rotation.y = Math.PI / 2;
    xlrRing.position.set(-0.155, 0, -0.08);
    const xlrRing2 = xlrRing.clone();
    xlrRing2.position.set(-0.155, 0, 0.08);
    stageboxGroup.add(sbBody, xlrRing, xlrRing2);
    roomScene.add(stageboxGroup);

    const rackGroup = new THREE.Group();
    rackGroup.position.set(2.85, 1.28, 1.88);
    rackGroup.userData.baseY = 1.28;
    const rackBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.32, 0.44),
        new THREE.MeshStandardMaterial({ color: COLORS.foamDark, metalness: 0.4, roughness: 0.5 })
    );
    const eqWave = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.14, 0.34),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    eqWave.position.set(-0.175, 0.02, 0);
    rackGroup.add(rackBox, eqWave);
    roomScene.add(rackGroup);

    const upperShelf = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.10, 2.2),
        new THREE.MeshStandardMaterial({ color: ROOM_CONFIG.trimColor, roughness: 0.7 })
    );
    upperShelf.position.set(3.22, 2.22, 0.45);
    roomScene.add(upperShelf);

    const phonesGroup = new THREE.Group();
    phonesGroup.position.set(3.10, 2.37, 0.45);
    phonesGroup.userData.baseY = 2.37;
    phonesGroup.rotation.y = Math.PI / 2;

    const band = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.022, 10, 24, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.3 })
    );
    const earGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.055, 18);
    const padGeo = new THREE.CylinderGeometry(0.078, 0.078, 0.025, 18);
    const earMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 });
    const padMat = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.85 });

    const earL = new THREE.Mesh(earGeo, earMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(0.16, -0.02, 0);
    const padL = new THREE.Mesh(padGeo, padMat);
    padL.rotation.z = Math.PI / 2;
    padL.position.set(0.125, -0.02, 0);

    const earR = new THREE.Mesh(earGeo, earMat);
    earR.rotation.z = Math.PI / 2;
    earR.position.set(-0.16, -0.02, 0);
    const padR = new THREE.Mesh(padGeo, padMat);
    padR.rotation.z = Math.PI / 2;
    padR.position.set(-0.125, -0.02, 0);

    phonesGroup.add(band, earL, padL, earR, padR);
    roomScene.add(phonesGroup);

    const propGroups = [stageboxGroup, rackGroup, phonesGroup];
    propGroups.forEach((grp, idx) => {
        const skill = HOUSE_2_SKILLS[idx];
        const focusPos = new THREE.Vector3(1.25, 1.85, grp.position.z + 0.35);
        const lookAtPos = new THREE.Vector3(3.0, grp.position.y, grp.position.z + 0.35);

        grp.traverse((child) => {
            if (child.isMesh) {
                child.userData.project = skill;
                child.userData.parentGroup = grp;
                child.userData.focusPos = focusPos;
                child.userData.lookAtPos = lookAtPos;
                interactiveObjects.push(child);
            }
        });
    });

    function syncConsoleVisuals() {
        const st = audioEngine.getState();
        mixerDisplay.refresh(st);

        mixerFaders.forEach((f) => {
            if (f.key.startsWith('ch')) {
                const idx = Number(f.key.replace('ch', ''));
                const ch = st.channels[idx];
                f.cap.position.x = THREE.MathUtils.lerp(f.minX, f.maxX, ch.level);
                f.label = ch.active ? `CH${idx + 1} (${ch.label})` : `CH${idx + 1} (Livre)`;
                f.dynamicLabel.updateLabel(
                    ch.active ? ch.label : '---',
                    ch.active ? f.baseAccent : '#475569'
                );
            } else if (f.key === 'tempo') {
                f.cap.position.x = THREE.MathUtils.lerp(f.minX, f.maxX, st.tempoNorm);
                f.label = `TEMPO (${st.effectiveBpm} BPM)`;
            } else if (f.key === 'master') {
                f.cap.position.x = THREE.MathUtils.lerp(f.minX, f.maxX, st.masterLevel);
                f.label = 'MASTER';
            }
        });

        uniqueControls.forEach((ctrl) => {
            let active = false;
            if (ctrl.controlId === 'PLAY_PAUSE') active = st.isPlaying;
            if (ctrl.controlId === 'CYCLE_TIMBRE') active = st.timbreMode !== 'ORIGINAL';
            if (ctrl.controlId === 'TOGGLE_ECHO') active = st.echoEnabled;
            if (ctrl.controlId === 'TOGGLE_REVERB') active = st.reverbEnabled;
            ctrl.mat.emissiveIntensity = active ? 0.95 : 0.28;
        });
    }

    syncConsoleVisuals();

    function onFaderDrag(faderObj, worldHitPoint) {
        const localPt = mixerGroup.worldToLocal(worldHitPoint.clone());
        const norm = THREE.MathUtils.clamp(
            (localPt.x - faderObj.minX) / (faderObj.maxX - faderObj.minX),
            0,
            1
        );
        const result = audioEngine.setFaderValue(faderObj.key, norm);
        faderObj.cap.position.x = THREE.MathUtils.lerp(faderObj.minX, faderObj.maxX, result.norm);
        syncConsoleVisuals();
        return result.text;
    }

    function onControlClick(controlId) {
        if (controlId === 'PLAY_PAUSE') {
            const playing = audioEngine.togglePlay();
            syncConsoleVisuals();
            return playing ? 'Música iniciada (▶)' : 'Música em pausa (❚❚)';
        }
        if (controlId === 'PREV_SONG') {
            const song = audioEngine.changeSong(-1);
            syncConsoleVisuals();
            return `Música selecionada: ${song.title} (${song.bpm} BPM)`;
        }
        if (controlId === 'NEXT_SONG') {
            const song = audioEngine.changeSong(1);
            syncConsoleVisuals();
            return `Música selecionada: ${song.title} (${song.bpm} BPM)`;
        }
        if (controlId === 'CYCLE_TIMBRE') {
            const timbreName = audioEngine.cycleLeadTimbre();
            syncConsoleVisuals();
            return `Timbre principal: ${timbreName}`;
        }
        if (controlId === 'TOGGLE_ECHO') {
            const on = audioEngine.toggleEcho();
            syncConsoleVisuals();
            return `Efeito Echo (Delay): ${on ? 'ATIVADO' : 'DESATIVADO'}`;
        }
        if (controlId === 'TOGGLE_REVERB') {
            const on = audioEngine.toggleReverb();
            syncConsoleVisuals();
            return `Efeito Reverb (Sala): ${on ? 'ATIVADO' : 'DESATIVADO'}`;
        }
        return '';
    }

    const mixerPlane = new THREE.Plane();
    const mixerNormal = new THREE.Vector3();
    const mixerWorldPos = new THREE.Vector3();
    const mixerQuat = new THREE.Quaternion();

    function getMixerSurfacePlane() {
        mixerGroup.updateMatrixWorld(true);
        mixerGroup.getWorldPosition(mixerWorldPos);
        mixerGroup.getWorldQuaternion(mixerQuat);
        mixerNormal.set(0, 1, 0).applyQuaternion(mixerQuat).normalize();
        mixerPlane.setFromNormalAndCoplanarPoint(mixerNormal, mixerWorldPos);
        return mixerPlane;
    }

    let wasPlayingLastFrame = false;

    function updateInterior(
        elapsedTime,
        delta,
        hoveredProjectGroup = null,
        isDoorHovered = false,
        hoveredControl = null,
        activeFader = null
    ) {
        audioEngine.updateAudioClock(delta);
        audioScreen.update(elapsedTime);
        const st = audioEngine.getState();

        // Só anima a membrana dos woofers quando a música está ativa
        if (st.isPlaying) {
            const pulse = 1 + Math.abs(Math.sin(elapsedTime * 11)) * 0.14 * st.masterLevel;
            for (let i = 0; i < woofers.length; i++) {
                woofers[i].scale.set(1, pulse, pulse);
            }
            wasPlayingLastFrame = true;
        } else if (wasPlayingLastFrame) {
            for (let i = 0; i < woofers.length; i++) {
                woofers[i].scale.set(1, 1, 1);
            }
            wasPlayingLastFrame = false;
        }

        const hoverFactor = 1 - Math.exp(-10 * delta);
        const btnFactor = 1 - Math.exp(-16 * delta);

        for (let i = 0; i < propGroups.length; i++) {
            const grp = propGroups[i];
            const targetS = grp === hoveredProjectGroup ? ANIM_CONFIG.hoverScale : 1.0;
            if (Math.abs(grp.scale.x - targetS) > 0.0005) {
                const nextS = THREE.MathUtils.lerp(grp.scale.x, targetS, hoverFactor);
                grp.scale.set(nextS, nextS, nextS);
                grp.position.y = grp.userData.baseY + (nextS - 1.0) * 0.14;
            }
        }

        const activeCtrlObj = hoveredControl ? hoveredControl.userData.control : null;
        for (let i = 0; i < uniqueControls.length; i++) {
            const c = uniqueControls[i];
            const targetY = c === activeCtrlObj ? c.baseY + 0.012 : c.baseY;
            if (Math.abs(c.group.position.y - targetY) > 0.0002) {
                c.group.position.y = THREE.MathUtils.lerp(c.group.position.y, targetY, btnFactor);
            }
        }

        for (let i = 0; i < mixerFaders.length; i++) {
            const f = mixerFaders[i];
            const targetEmissive = f === activeFader ? 0.85 : 0.2;
            if (f.capMat.emissiveIntensity !== targetEmissive) {
                f.capMat.emissiveIntensity = targetEmissive;
            }
        }

        const targetDoorAngle = isDoorHovered ? ANIM_CONFIG.doorOpenAngle : 0;
        if (Math.abs(doorPivot.rotation.y - targetDoorAngle) > 0.0005) {
            doorPivot.rotation.y = THREE.MathUtils.lerp(doorPivot.rotation.y, targetDoorAngle, hoverFactor);
        }
    }

    return {
        scene: roomScene,
        views: CAMERA_VIEWS,
        monitorFocus: MONITOR_FOCUS,
        mixerFocus: MIXER_FOCUS,
        monitorMeshes: [screenMesh, bezel],
        mixerBodyMeshes,
        doorHitMeshes,
        doorRingMat,
        interactiveObjects,
        mixerControls,
        mixerFaders,
        getMixerSurfacePlane,
        onFaderDrag,
        onControlClick,
        onEnter: () => {
            audioEngine.start();
            syncConsoleVisuals();
        },
        onExit: () => {
            audioEngine.stop();
            syncConsoleVisuals();
        },
        update: updateInterior,
    };
}