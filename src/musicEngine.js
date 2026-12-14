import zonesConfig from './musicas/zones.json';

const songModules = import.meta.glob('./musicas/*.json', { eager: true });

function buildMusicLibrary() {
    const songs = {};
    for (const [filePath, mod] of Object.entries(songModules)) {
        const fileName = filePath.split('/').pop().replace(/\.json$/i, '');
        if (fileName === 'zones') continue;
        songs[fileName] = mod.default || mod;
    }
    return {
        zones: zonesConfig,
        songs,
    };
}

const musicLibrary = buildMusicLibrary();

// =======================================================================================
// CONVERSOR DE NOTAS, ACORDES E PERCUSSÃO (NOTAÇÃO MUSICAL / MIDI -> HZ)
// =======================================================================================
const NOTE_SEMITONES = {
    C: 0, 'C#': 1, Db: 1,
    D: 2, 'D#': 3, Eb: 3,
    E: 4,
    F: 5, 'F#': 6, Gb: 6,
    G: 7, 'G#': 8, Ab: 8,
    A: 9, 'A#': 10, Bb: 10,
    B: 11,
};

// Posição estéreo de cada instrumento (-1 = esquerda, 0 = centro, +1 = direita)
const INSTRUMENT_PAN = {
    flute: -0.18,
    piano: -0.10,
    harp: 0.28,
    strings: 0.20,
    pad: 0.0,
    chipLead: -0.12,
    chipBass: 0.0,
    drums: 0.06,
};

function noteToFreq(token) {
    if (!token || token === 'R' || token === '-') return null;

    if (/^\d+$/.test(token)) {
        const midi = Number(token);
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    const match = token.match(/^([A-G](?:#|b)?)(-?\d)$/);
    if (!match) return null;

    const semitone = NOTE_SEMITONES[match[1]];
    const octave = Number(match[2]);
    const midi = (octave + 1) * 12 + semitone;
    return 440 * Math.pow(2, (midi - 69) / 12);
}

function parseTokenGroup(notePart, isDrums) {
    if (!notePart || notePart === 'R' || notePart === '-') return [];
    const clean = notePart.replace(/^\[|\]$/g, '');
    const tokens = clean.split(',').map((t) => t.trim()).filter(Boolean);

    if (isDrums) {
        return tokens; // Ex.: ['K', 'H']
    }
    return tokens.map(noteToFreq).filter((f) => f !== null);
}

// Suporta "E5:4" ou "E5:4:0.85" (nota : duração : velocidade opcional)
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
// MOTOR DE SÍNTESE EXPRESSIVA EM TEMPO REAL (WEB AUDIO API)
// =======================================================================================
export function createWorldMusicEngine(initialLibrary = musicLibrary) {
    let library = initialLibrary;
    let ctx = null;
    let masterGain = null;
    let zoneFadeGain = null;
    let dryBus = null;
    let reverbNode = null;
    let reverbBus = null;
    let noiseBuffer = null;

    let isUnlocked = false;
    let isMuted = false;
    let activeZone = 'FOREST';
    let targetZone = 'FOREST';
    let fadeLevel = 0.0;

    const zonePlaylistIndex = {};
    let trackStates = [];
    let currentSongTitle = '';
    let songDurationSec = 0;
    let songElapsedSec = 0;
    let onSongChangeCallback = null;

    function createReverbImpulse(audioCtx, duration = 2.5, decay = 2.6) {
        const rate = audioCtx.sampleRate;
        const length = Math.floor(rate * duration);
        const buffer = audioCtx.createBuffer(2, length, rate);
        for (let ch = 0; ch < 2; ch++) {
            const data = buffer.getChannelData(ch);
            for (let i = 0; i < length; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
            }
        }
        return buffer;
    }

    function createNoiseBuffer(audioCtx) {
        const length = audioCtx.sampleRate * 1.0;
        const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        return buffer;
    }

    function initAudio() {
        if (ctx) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        ctx = new AudioCtx();
        noiseBuffer = createNoiseBuffer(ctx);

        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -16;
        compressor.knee.value = 12;
        compressor.ratio.value = 3.5;
        compressor.attack.value = 0.008;
        compressor.release.value = 0.22;

        masterGain = ctx.createGain();
        masterGain.gain.value = isMuted ? 0.0 : 0.76;

        zoneFadeGain = ctx.createGain();
        zoneFadeGain.gain.value = fadeLevel;

        dryBus = ctx.createGain();
        dryBus.gain.value = 0.82;

        reverbNode = ctx.createConvolver();
        reverbNode.buffer = createReverbImpulse(ctx, 2.5, 2.6);

        reverbBus = ctx.createGain();
        reverbBus.gain.value = 0.34;

        reverbNode.connect(reverbBus);
        dryBus.connect(zoneFadeGain);
        reverbBus.connect(zoneFadeGain);
        zoneFadeGain.connect(compressor);
        compressor.connect(masterGain);
        masterGain.connect(ctx.destination);
    }

    function loadZoneTracks(zoneName) {
        const playlist = library.zones?.[zoneName] || [];
        songElapsedSec = 0;

        if (!playlist.length) {
            trackStates = [];
            currentSongTitle = '';
            songDurationSec = 0;
            if (onSongChangeCallback) onSongChangeCallback(getCurrentSongInfo());
            return;
        }

        const idx = (zonePlaylistIndex[zoneName] || 0) % playlist.length;
        zonePlaylistIndex[zoneName] = idx;

        const songId = playlist[idx];
        const songData = library.songs?.[songId];
        if (!songData) {
            trackStates = [];
            currentSongTitle = '';
            songDurationSec = 0;
            if (onSongChangeCallback) onSongChangeCallback(getCurrentSongInfo());
            return;
        }

        currentSongTitle = songData.title || songId;
        const bpm = songData.bpm || 96;
        const stepDurationSec = 60 / bpm / 4;
        let maxSteps = 0;

        trackStates = (songData.tracks || []).map((trk) => {
            const instrument = trk.instrument || 'piano';
            const events = parseScoreData(trk.score, instrument);
            const totalSteps = events.reduce((acc, ev) => acc + ev.steps, 0);
            if (totalSteps > maxSteps) maxSteps = totalSteps;

            return {
                instrument,
                gain: trk.gain ?? 0.1,
                events,
                eventIndex: 0,
                timeUntilNext: 0,
                stepDurationSec,
            };
        });

        songDurationSec = maxSteps * stepDurationSec;

        if (onSongChangeCallback) {
            onSongChangeCallback(getCurrentSongInfo());
        }
    }

    loadZoneTracks(activeZone);

    function createPannerOutput(instrument, reverbSend = 1.0) {
        const panner = ctx.createStereoPanner();
        panner.pan.value = INSTRUMENT_PAN[instrument] ?? 0;
        panner.connect(dryBus);

        if (reverbSend > 0) {
            const sendGain = ctx.createGain();
            sendGain.gain.value = reverbSend;
            panner.connect(sendGain);
            sendGain.connect(reverbNode);
        }
        return panner;
    }

    // ===================================================================================
    // SÍNTESE DE PERCUSSÃO (K = BOMBO, S = TAROLA, H = HI-HAT, O = OPEN HI-HAT)
    // ===================================================================================
    function triggerDrumHit(hitType, peakGain) {
        if (!ctx || ctx.state !== 'running' || isMuted) return;
        const now = ctx.currentTime;

        if (hitType === 'K') {
            const out = createPannerOutput('drums', 0.08);
            const osc = ctx.createOscillator();
            const env = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(145, now);
            osc.frequency.exponentialRampToValueAtTime(42, now + 0.12);

            env.gain.setValueAtTime(peakGain * 1.4, now);
            env.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

            osc.connect(env);
            env.connect(out);
            osc.start(now);
            osc.stop(now + 0.26);
        } else if (hitType === 'S') {
            const out = createPannerOutput('drums', 0.55);

            // Corpo tonal da tarola
            const toneOsc = ctx.createOscillator();
            const toneEnv = ctx.createGain();
            toneOsc.type = 'triangle';
            toneOsc.frequency.setValueAtTime(195, now);
            toneOsc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
            toneEnv.gain.setValueAtTime(peakGain * 0.65, now);
            toneEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
            toneOsc.connect(toneEnv);
            toneEnv.connect(out);
            toneOsc.start(now);
            toneOsc.stop(now + 0.13);

            // Esteira de ruído filtrado
            const noise = ctx.createBufferSource();
            noise.buffer = noiseBuffer;
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1450, now);
            filter.Q.setValueAtTime(0.9, now);

            const noiseEnv = ctx.createGain();
            noiseEnv.gain.setValueAtTime(peakGain * 0.9, now);
            noiseEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

            noise.connect(filter);
            filter.connect(noiseEnv);
            noiseEnv.connect(out);
            noise.start(now);
            noise.stop(now + 0.20);
        } else if (hitType === 'H' || hitType === 'O') {
            const isOpen = hitType === 'O';
            const decay = isOpen ? 0.24 : 0.055;
            const out = createPannerOutput('drums', isOpen ? 0.45 : 0.25);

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
            env.connect(out);
            noise.start(now);
            noise.stop(now + decay + 0.02);
        }
    }

    // ===================================================================================
    // SÍNTESE MELÓDICA E HARMÓNICA COM HARMONICOS, VIBRATO E FILTROS DINÂMICOS
    // ===================================================================================
    function triggerInstrument(instrument, freq, durationSec, baseGain, velocity = 1.0) {
        if (!ctx || ctx.state !== 'running' || !freq || isMuted) return;
        const now = ctx.currentTime;
        const dur = Math.max(0.08, durationSec * 0.94);

        // Micro-humanização natural de dinâmica (±4%)
        const humanize = 0.96 + Math.random() * 0.08;
        const peakGain = baseGain * velocity * humanize;

        const reverbSend = (instrument === 'chipBass') ? 0.05 : 1.0;
        const out = createPannerOutput(instrument, reverbSend);
        const env = ctx.createGain();
        env.connect(out);

        if (instrument === 'flute') {
            const osc = ctx.createOscillator();
            const overtone = ctx.createOscillator();
            const overGain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);

            overtone.type = 'triangle';
            overtone.frequency.setValueAtTime(freq * 2, now);
            overGain.gain.value = 0.09;

            // LFO de vibrato suave que entra após 0.14s (como um sopro real)
            const vibrato = ctx.createOscillator();
            const vibratoDepth = ctx.createGain();
            vibrato.frequency.setValueAtTime(5.4, now);
            vibratoDepth.gain.setValueAtTime(0, now);
            vibratoDepth.gain.linearRampToValueAtTime(freq * 0.0065, now + 0.16);
            vibrato.connect(vibratoDepth);
            vibratoDepth.connect(osc.frequency);
            vibratoDepth.connect(overtone.frequency);

            // Sopro de ar subtil no início da nota
            const breath = ctx.createBufferSource();
            breath.buffer = noiseBuffer;
            const breathFilter = ctx.createBiquadFilter();
            breathFilter.type = 'bandpass';
            breathFilter.frequency.setValueAtTime(freq * 2.2, now);
            breathFilter.Q.setValueAtTime(2.5, now);
            const breathEnv = ctx.createGain();
            breathEnv.gain.setValueAtTime(peakGain * 0.18, now);
            breathEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
            breath.connect(breathFilter);
            breathFilter.connect(breathEnv);
            breathEnv.connect(out);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2400, now);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.055);
            env.gain.setValueAtTime(peakGain * 0.88, now + Math.max(0.065, dur - 0.08));
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.06);

            osc.connect(filter);
            overtone.connect(overGain);
            overGain.connect(filter);
            filter.connect(env);

            osc.start(now);
            overtone.start(now);
            vibrato.start(now);
            breath.start(now);

            const stopTime = now + dur + 0.08;
            osc.stop(stopTime);
            overtone.stop(stopTime);
            vibrato.stop(stopTime);
            breath.stop(now + 0.10);
        } else if (instrument === 'piano') {
            // Piano rico: fundamental + 2º e 3º harmónicos + transiente de martelo
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const osc3 = ctx.createOscillator();
            const harm2Gain = ctx.createGain();
            const harm3Gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc1.type = 'triangle';
            osc1.frequency.setValueAtTime(freq, now);

            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(freq * 2.001, now); // Ligeiro esticamento de oitava
            harm2Gain.gain.value = 0.34;

            osc3.type = 'sine';
            osc3.frequency.setValueAtTime(freq * 3.003, now);
            harm3Gain.gain.value = 0.12;

            // Key-tracking: notas mais agudas abrem mais o filtro
            const startCutoff = Math.min(4200, freq * 6.5);
            const endCutoff = Math.max(280, freq * 1.4);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(startCutoff, now);
            filter.frequency.exponentialRampToValueAtTime(endCutoff, now + dur + 0.32);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.009);
            env.gain.exponentialRampToValueAtTime(peakGain * 0.42, now + 0.18);
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.35);

            osc1.connect(filter);
            osc2.connect(harm2Gain);
            harm2Gain.connect(filter);
            osc3.connect(harm3Gain);
            harm3Gain.connect(filter);
            filter.connect(env);

            osc1.start(now);
            osc2.start(now);
            osc3.start(now);

            const stopTime = now + dur + 0.38;
            osc1.stop(stopTime);
            osc2.stop(stopTime);
            osc3.stop(stopTime);
        } else if (instrument === 'harp') {
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const harm2Gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc1.type = 'triangle';
            osc1.frequency.setValueAtTime(freq, now);

            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(freq * 2, now);
            harm2Gain.gain.value = 0.28;

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(3100, now);
            filter.frequency.exponentialRampToValueAtTime(360, now + dur + 0.25);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.006);
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.32);

            osc1.connect(filter);
            osc2.connect(harm2Gain);
            harm2Gain.connect(filter);
            filter.connect(env);

            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + dur + 0.35);
            osc2.stop(now + dur + 0.35);
        } else if (instrument === 'pad' || instrument === 'strings') {
            // Conjunto de 3 vozes desafinadas (-10, 0, +10 cents) para som orquestral largo
            const detunes = [-10, 0, 10];
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(instrument === 'strings' ? 1350 : 860, now);

            const voiceGain = peakGain / 2.2;
            const attack = Math.min(0.28, dur * 0.32);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(voiceGain, now + attack);
            env.gain.setValueAtTime(voiceGain * 0.88, now + Math.max(attack, dur - 0.14));
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.22);

            filter.connect(env);

            detunes.forEach((cents, idx) => {
                const osc = ctx.createOscillator();
                osc.type = instrument === 'strings' && idx !== 1 ? 'sawtooth' : 'triangle';
                osc.frequency.setValueAtTime(freq, now);
                osc.detune.setValueAtTime(cents, now);
                osc.connect(filter);
                osc.start(now);
                osc.stop(now + dur + 0.25);
            });
        } else if (instrument === 'chipLead') {
            // Lead chiptune expressivo com ataque definido e vibrato subtil
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const subGain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc1.type = 'square';
            osc1.frequency.setValueAtTime(freq * 1.015, now);
            osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.018);

            osc2.type = 'triangle';
            osc2.frequency.setValueAtTime(freq, now);
            osc2.detune.setValueAtTime(6, now);
            subGain.gain.value = 0.45;

            const vibrato = ctx.createOscillator();
            const vibratoDepth = ctx.createGain();
            vibrato.frequency.setValueAtTime(6.0, now);
            vibratoDepth.gain.setValueAtTime(0, now);
            vibratoDepth.gain.linearRampToValueAtTime(freq * 0.005, now + 0.12);
            vibrato.connect(vibratoDepth);
            vibratoDepth.connect(osc1.frequency);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2200, now);
            filter.frequency.exponentialRampToValueAtTime(1350, now + dur);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.01);
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.02);

            osc1.connect(filter);
            osc2.connect(subGain);
            subGain.connect(filter);
            filter.connect(env);

            osc1.start(now);
            osc2.start(now);
            vibrato.start(now);
            osc1.stop(now + dur + 0.04);
            osc2.stop(now + dur + 0.04);
            vibrato.stop(now + dur + 0.04);
        } else if (instrument === 'chipBass') {
            // Baixo com corpo fundamental + sub-oitava grave
            const osc = ctx.createOscillator();
            const subOsc = ctx.createOscillator();
            const subGain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now);

            subOsc.type = 'sine';
            subOsc.frequency.setValueAtTime(freq * 0.5, now);
            subGain.gain.value = 0.55;

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(760, now);
            filter.frequency.exponentialRampToValueAtTime(260, now + dur);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(peakGain, now + 0.012);
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.03);

            osc.connect(filter);
            subOsc.connect(subGain);
            subGain.connect(filter);
            filter.connect(env);

            osc.start(now);
            subOsc.start(now);
            osc.stop(now + dur + 0.05);
            subOsc.stop(now + dur + 0.05);
        }
    }

    function unlock() {
        initAudio();
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        isUnlocked = true;
    }

    function setZone(zoneName) {
        targetZone = zoneName;
        if (onSongChangeCallback) {
            onSongChangeCallback(getCurrentSongInfo());
        }
    }

    function getCurrentSongInfo() {
        const zone = targetZone;
        const playlist = library.zones?.[zone] || [];
        const fallbackTitle = zone === 'HOUSE_2' ? 'Régie · Mesa de Som' : 'Sem música';
        return {
            title: currentSongTitle || fallbackTitle,
            count: playlist.length,
        };
    }

    function nextSongInZone() {
        unlock();
        const zone = targetZone;
        const playlist = library.zones?.[zone] || [];
        if (playlist.length > 1) {
            const currentIdx = zonePlaylistIndex[zone] || 0;
            zonePlaylistIndex[zone] = (currentIdx + 1) % playlist.length;
            activeZone = zone;
            loadZoneTracks(zone);
        }
        return getCurrentSongInfo();
    }

    function prevSongInZone() {
        unlock();
        const zone = targetZone;
        const playlist = library.zones?.[zone] || [];
        if (playlist.length > 1) {
            const currentIdx = zonePlaylistIndex[zone] || 0;
            zonePlaylistIndex[zone] = (currentIdx - 1 + playlist.length) % playlist.length;
            activeZone = zone;
            loadZoneTracks(zone);
        }
        return getCurrentSongInfo();
    }

    function setOnSongChange(callback) {
        onSongChangeCallback = callback;
        if (onSongChangeCallback) {
            onSongChangeCallback(getCurrentSongInfo());
        }
    }

    async function loadLibraryFromJson(url) {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Erro ao carregar JSON musical: ${res.status}`);
        library = await res.json();
        loadZoneTracks(activeZone);
    }

    function toggleMute() {
        unlock();
        isMuted = !isMuted;
        if (masterGain && ctx) {
            masterGain.gain.setTargetAtTime(isMuted ? 0.0 : 0.76, ctx.currentTime, 0.05);
        }
        return isMuted;
    }

    function update(delta) {
        if (!isUnlocked || !ctx || ctx.state !== 'running') return;

        const safeDelta = Math.min(delta, 0.1);
        const fadeSpeed = 2.4;

        if (activeZone !== targetZone) {
            fadeLevel = Math.max(0, fadeLevel - safeDelta * fadeSpeed);
            if (zoneFadeGain) zoneFadeGain.gain.value = fadeLevel;

            if (fadeLevel <= 0.01) {
                activeZone = targetZone;
                loadZoneTracks(activeZone);
            }
            return;
        } else if (fadeLevel < 1.0 && trackStates.length > 0) {
            fadeLevel = Math.min(1.0, fadeLevel + safeDelta * fadeSpeed);
            if (zoneFadeGain) zoneFadeGain.gain.value = fadeLevel;
        }

        const playlist = library.zones?.[activeZone] || [];
        if (playlist.length > 1 && songDurationSec > 0) {
            songElapsedSec += safeDelta;
            if (songElapsedSec >= songDurationSec) {
                zonePlaylistIndex[activeZone] = ((zonePlaylistIndex[activeZone] || 0) + 1) % playlist.length;
                loadZoneTracks(activeZone);
            }
        }

        for (let i = 0; i < trackStates.length; i++) {
            const trk = trackStates[i];
            if (!trk.events.length) continue;

            trk.timeUntilNext -= safeDelta;
            if (trk.timeUntilNext <= 0) {
                const ev = trk.events[trk.eventIndex];
                const durSec = ev.steps * trk.stepDurationSec;

                if (ev.values.length > 0) {
                    if (trk.instrument === 'drums') {
                        for (let n = 0; n < ev.values.length; n++) {
                            triggerDrumHit(ev.values[n], trk.gain * ev.velocity);
                        }
                    } else {
                        for (let n = 0; n < ev.values.length; n++) {
                            triggerInstrument(trk.instrument, ev.values[n], durSec, trk.gain, ev.velocity);
                        }
                    }
                }

                trk.timeUntilNext += durSec;
                trk.eventIndex = (trk.eventIndex + 1) % trk.events.length;
            }
        }
    }

    return {
        unlock,
        setZone,
        nextSongInZone,
        prevSongInZone,
        setOnSongChange,
        loadLibraryFromJson,
        toggleMute,
        update,
        isMuted: () => isMuted,
        getCurrentSongTitle: () => currentSongTitle,
    };
}