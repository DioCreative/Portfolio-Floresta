import * as THREE from 'three';
import { createBaseCabinRoom } from '../cabinBase.js';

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
// MOTOR DE ÁUDIO MULTI-PISTA (PIANO, VIOLA, BATERIA, CORO MASCULINO, CORO FEMININO)
// =======================================================================================
function createStudioAudioEngine() {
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

    const stemGains = {
        piano: null,
        viola: null,
        drums: null,
        choirM: null,
        choirF: null,
    };

    const stemLevels = {
        piano: 0.80,
        viola: 0.75,
        drums: 0.70,
        choirM: 0.65,
        choirF: 0.65,
    };

    let masterLevel = 0.75;
    let isPlaying = false;
    let echoEnabled = false;
    let reverbEnabled = false;
    let currentTrackIndex = 0;
    let stepTimer = null;
    let stepIndex = 0;

    const tracks = [
        {
            name: '01. Floresta Calma',
            tempoMs: 420,
            chords: [
                { piano: [174.61, 261.63, 329.63], viola: [349.23, 440.00, 523.25, 440.00], choirM: [130.81, 174.61], choirF: [329.63, 440.00] },
                { piano: [164.81, 246.94, 293.66], viola: [329.63, 392.00, 493.88, 392.00], choirM: [123.47, 164.81], choirF: [293.66, 392.00] },
                { piano: [146.83, 220.00, 261.63], viola: [293.66, 349.23, 440.00, 349.23], choirM: [110.00, 146.83], choirF: [261.63, 349.23] },
                { piano: [130.81, 196.00, 246.94], viola: [261.63, 329.63, 392.00, 329.63], choirM: [98.00,  130.81], choirF: [246.94, 329.63] },
            ],
        },
        {
            name: '02. Brisa Acústica',
            tempoMs: 360,
            chords: [
                { piano: [220.00, 261.63, 329.63], viola: [440.00, 523.25, 659.25, 523.25], choirM: [110.00, 164.81], choirF: [329.63, 440.00] },
                { piano: [174.61, 220.00, 261.63], viola: [349.23, 440.00, 523.25, 440.00], choirM: [87.31,  130.81], choirF: [261.63, 349.23] },
                { piano: [130.81, 196.00, 261.63], viola: [392.00, 493.88, 523.25, 392.00], choirM: [130.81, 196.00], choirF: [329.63, 392.00] },
                { piano: [196.00, 246.94, 293.66], viola: [392.00, 493.88, 587.33, 493.88], choirM: [98.00,  146.83], choirF: [293.66, 392.00] },
            ],
        },
        {
            name: '03. Serra & Horizonte',
            tempoMs: 400,
            chords: [
                { piano: [146.83, 220.00, 293.66], viola: [293.66, 349.23, 440.00, 587.33], choirM: [146.83, 220.00], choirF: [349.23, 440.00] },
                { piano: [116.54, 174.61, 233.08], viola: [233.08, 293.66, 349.23, 466.16], choirM: [116.54, 174.61], choirF: [293.66, 349.23] },
                { piano: [174.61, 220.00, 261.63], viola: [349.23, 440.00, 523.25, 440.00], choirM: [130.81, 174.61], choirF: [329.63, 440.00] },
                { piano: [130.81, 196.00, 261.63], viola: [261.63, 329.63, 392.00, 523.25], choirM: [130.81, 196.00], choirF: [329.63, 392.00] },
            ],
        },
    ];

    function createImpulseResponse(audioCtx, duration = 2.6, decay = 2.4) {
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
        const length = audioCtx.sampleRate * 1.0;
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

        masterGain = ctx.createGain();
        masterGain.gain.value = masterLevel;

        dryGain = ctx.createGain();
        dryGain.gain.value = 0.85;

        delayNode = ctx.createDelay(1.0);
        delayNode.delayTime.value = 0.32;
        delayFeedback = ctx.createGain();
        delayFeedback.gain.value = 0.45;
        delayWetGain = ctx.createGain();
        delayWetGain.gain.value = echoEnabled ? 0.65 : 0.0;

        delayNode.connect(delayFeedback);
        delayFeedback.connect(delayNode);
        delayNode.connect(delayWetGain);

        reverbNode = ctx.createConvolver();
        reverbNode.buffer = createImpulseResponse(ctx, 2.6, 2.4);
        reverbWetGain = ctx.createGain();
        reverbWetGain.gain.value = reverbEnabled ? 0.80 : 0.0;
        reverbNode.connect(reverbWetGain);

        const mixBus = ctx.createGain();
        mixBus.gain.value = 1.0;

        Object.keys(stemGains).forEach((key) => {
            const g = ctx.createGain();
            g.gain.value = stemLevels[key];
            g.connect(mixBus);
            stemGains[key] = g;
        });

        mixBus.connect(dryGain);
        mixBus.connect(delayNode);
        mixBus.connect(reverbNode);

        analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        freqData = new Uint8Array(analyser.frequencyBinCount);

        dryGain.connect(masterGain);
        delayWetGain.connect(masterGain);
        reverbWetGain.connect(masterGain);
        masterGain.connect(analyser);
        analyser.connect(ctx.destination);
    }

    function playPianoChord(freqs, dur = 1.3) {
        if (!ctx || stemLevels.piano <= 0.01) return;
        const now = ctx.currentTime;
        freqs.forEach((f) => {
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const env = ctx.createGain();

            osc1.type = 'triangle';
            osc1.frequency.setValueAtTime(f, now);
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(f * 2, now);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1800, now);
            filter.frequency.exponentialRampToValueAtTime(380, now + dur);

            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(0.09, now + 0.015);
            env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

            osc1.connect(filter);
            osc2.connect(filter);
            filter.connect(env);
            env.connect(stemGains.piano);

            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + dur + 0.05);
            osc2.stop(now + dur + 0.05);
        });
    }

    function playViolaPluck(freq, dur = 0.42) {
        if (!ctx || stemLevels.viola <= 0.01) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, now);
        filter.frequency.exponentialRampToValueAtTime(320, now + dur);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.085, now + 0.008);
        env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(filter);
        filter.connect(env);
        env.connect(stemGains.viola);

        osc.start(now);
        osc.stop(now + dur + 0.04);
    }

    function playDrumStep(beat) {
        if (!ctx || stemLevels.drums <= 0.01) return;
        const now = ctx.currentTime;

        if (beat === 0 || beat === 2) {
            const kickOsc = ctx.createOscillator();
            const kickEnv = ctx.createGain();
            kickOsc.type = 'sine';
            kickOsc.frequency.setValueAtTime(135, now);
            kickOsc.frequency.exponentialRampToValueAtTime(42, now + 0.14);

            kickEnv.gain.setValueAtTime(0.32, now);
            kickEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

            kickOsc.connect(kickEnv);
            kickEnv.connect(stemGains.drums);
            kickOsc.start(now);
            kickOsc.stop(now + 0.24);
        }

        if (beat === 1 || beat === 3) {
            const noise = ctx.createBufferSource();
            noise.buffer = noiseBuffer;
            const snFilter = ctx.createBiquadFilter();
            snFilter.type = 'bandpass';
            snFilter.frequency.setValueAtTime(1100, now);
            const snEnv = ctx.createGain();
            snEnv.gain.setValueAtTime(0.16, now);
            snEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

            noise.connect(snFilter);
            snFilter.connect(snEnv);
            snEnv.connect(stemGains.drums);
            noise.start(now);
            noise.stop(now + 0.18);
        }

        const hat = ctx.createBufferSource();
        hat.buffer = noiseBuffer;
        const hatFilter = ctx.createBiquadFilter();
        hatFilter.type = 'highpass';
        hatFilter.frequency.setValueAtTime(6500, now);
        const hatEnv = ctx.createGain();
        hatEnv.gain.setValueAtTime(0.055, now);
        hatEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

        hat.connect(hatFilter);
        hatFilter.connect(hatEnv);
        hatEnv.connect(stemGains.drums);
        hat.start(now);
        hat.stop(now + 0.07);
    }

    function playChoirPad(freqs, targetGainNode, formantFreq, dur = 1.55) {
        if (!ctx || targetGainNode.gain.value <= 0.01) return;
        const now = ctx.currentTime;

        freqs.forEach((f) => {
            [-5, 5].forEach((detuneCents) => {
                const osc = ctx.createOscillator();
                const formant = ctx.createBiquadFilter();
                const env = ctx.createGain();

                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(f, now);
                osc.detune.setValueAtTime(detuneCents, now);

                formant.type = 'bandpass';
                formant.frequency.setValueAtTime(formantFreq, now);
                formant.Q.setValueAtTime(3.2, now);

                env.gain.setValueAtTime(0.0001, now);
                env.gain.linearRampToValueAtTime(0.09, now + 0.35);
                env.gain.linearRampToValueAtTime(0.07, now + dur - 0.3);
                env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

                osc.connect(formant);
                formant.connect(env);
                env.connect(targetGainNode);

                osc.start(now);
                osc.stop(now + dur + 0.05);
            });
        });
    }

    function playStep() {
        if (!isPlaying) return;
        const track = tracks[currentTrackIndex];
        const barIndex = Math.floor(stepIndex / 4) % track.chords.length;
        const beatInBar = stepIndex % 4;
        const chordData = track.chords[barIndex];

        if (beatInBar === 0) {
            const barDur = (track.tempoMs * 4) / 1000;
            playPianoChord(chordData.piano, barDur * 0.95);
            playChoirPad(chordData.choirM, stemGains.choirM, 420, barDur * 0.98);
            playChoirPad(chordData.choirF, stemGains.choirF, 880, barDur * 0.98);
        }

        playViolaPluck(chordData.viola[beatInBar], 0.38);
        playDrumStep(beatInBar);

        stepIndex++;
    }

    function restartLoop() {
        if (stepTimer) clearInterval(stepTimer);
        if (!isPlaying) return;
        playStep();
        stepTimer = setInterval(playStep, tracks[currentTrackIndex].tempoMs);
    }

    function start() {
        init();
        if (ctx.state === 'suspended') ctx.resume();
        if (isPlaying) return;
        isPlaying = true;
        restartLoop();
    }

    function stop() {
        isPlaying = false;
        if (stepTimer) {
            clearInterval(stepTimer);
            stepTimer = null;
        }
    }

    function togglePlay() {
        if (isPlaying) stop();
        else start();
        return isPlaying;
    }

    function nextTrack() {
        init();
        currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
        stepIndex = 0;
        if (isPlaying) restartLoop();
        return tracks[currentTrackIndex].name;
    }

    function setFaderValue(channelKey, value) {
        init();
        const clamped = THREE.MathUtils.clamp(value, 0, 1);
        if (channelKey === 'master') {
            masterLevel = clamped;
            if (masterGain && ctx) {
                masterGain.gain.setTargetAtTime(masterLevel, ctx.currentTime, 0.03);
            }
        } else if (stemLevels[channelKey] !== undefined) {
            stemLevels[channelKey] = clamped;
            if (stemGains[channelKey] && ctx) {
                stemGains[channelKey].gain.setTargetAtTime(clamped, ctx.currentTime, 0.03);
            }
        }
        return clamped;
    }

    function toggleEcho() {
        init();
        echoEnabled = !echoEnabled;
        if (delayWetGain && ctx) {
            delayWetGain.gain.setTargetAtTime(echoEnabled ? 0.65 : 0.0, ctx.currentTime, 0.05);
        }
        return echoEnabled;
    }

    function toggleReverb() {
        init();
        reverbEnabled = !reverbEnabled;
        if (reverbWetGain && ctx) {
            reverbWetGain.gain.setTargetAtTime(reverbEnabled ? 0.80 : 0.0, ctx.currentTime, 0.05);
        }
        return reverbEnabled;
    }

    function getFrequencies() {
        if (!analyser || !freqData || !isPlaying) return null;
        analyser.getByteFrequencyData(freqData);
        return freqData;
    }

    return {
        start,
        stop,
        togglePlay,
        nextTrack,
        setFaderValue,
        toggleEcho,
        toggleReverb,
        getFrequencies,
        getState: () => ({
            isPlaying,
            masterLevel,
            stemLevels: { ...stemLevels },
            echoEnabled,
            reverbEnabled,
            trackName: tracks[currentTrackIndex].name,
        }),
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
    const mdLines = [
        '# Casinha 02 — Engenharia de Som',
        '',
        'Nos últimos 2 anos aprendi a operar mesas',
        'de mistura digitais Behringer e a gerir o',
        'som ao vivo e em estúdio.',
        '',
        '## Explora a Régie à direita (▶):',
        '- **Zoom na Mesa**: clica na consola para',
        '  aproximar e misturar cada canal.',
        '- **6 Faders**: arrasta para controlar Piano,',
        '  Viola, Bateria, Coro H, Coro M e Master.',
        '- **Botões**: Play/Pause, Música, Echo, Reverb.',
        '- **3 Módulos**: clica neles para detalhes.',
        '',
        '> Dica: experimenta isolar só o coro com',
        '> Reverb ligado!',
    ];

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    let lastDraw = 0;

    function update(elapsedTime) {
        if (elapsedTime - lastDraw < 0.042) return;
        lastDraw = elapsedTime;

        const state = audioEngine.getState();
        const freqs = audioEngine.getFrequencies();

        ctx.fillStyle = '#120d0a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#291a12';
        ctx.fillRect(0, 0, canvas.width, 30);
        ctx.fillStyle = '#fb923c';
        ctx.font = 'bold 13px monospace';
        ctx.fillText('● ● ●   dio@regie:~/casinha-02/SOUND_LOG.md  [RTA LIVE]', 14, 20);

        const numBars = 14;
        const barW = 11;
        const gap = 4;
        const baseBottom = 385;
        const maxBarH = 310;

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
            const by = baseBottom - h;

            const barGrad = ctx.createLinearGradient(0, baseBottom, 0, baseBottom - maxBarH);
            barGrad.addColorStop(0, '#22c55e');
            barGrad.addColorStop(0.65, '#f59e0b');
            barGrad.addColorStop(1, '#ef4444');

            ctx.fillStyle = barGrad;
            ctx.fillRect(bx, by, barW, h);
        }

        ctx.font = 'bold 11px monospace';
        ctx.fillStyle = state.isPlaying ? '#4ade80' : '#94a3b8';
        ctx.fillText(state.isPlaying ? '▶ ON AIR' : '❚❚ PAUSED', 14, 412);

        ctx.fillStyle = '#fdba74';
        ctx.fillText(`MST:${Math.round(state.masterLevel * 100)}%`, 110, 412);

        ctx.fillStyle = state.echoEnabled ? '#38bdf8' : '#64748b';
        ctx.fillText(`ECHO:${state.echoEnabled ? 'ON' : 'OFF'}`, 14, 432);

        ctx.fillStyle = state.reverbEnabled ? '#e879f9' : '#64748b';
        ctx.fillText(`REV:${state.reverbEnabled ? 'ON' : 'OFF'}`, 110, 432);

        const panelX = rtaWidth;
        const panelW = canvas.width - panelX;

        ctx.fillStyle = '#18110d';
        ctx.fillRect(panelX, 30, panelW, canvas.height - 30);

        ctx.strokeStyle = 'rgba(251, 146, 60, 0.3)';
        ctx.strokeRect(panelX + 0.5, 30.5, panelW - 1, canvas.height - 31);

        mdLines.forEach((line, idx) => {
            const ly = 58 + idx * 23;
            if (line.startsWith('# ')) {
                ctx.font = 'bold 18px monospace';
                ctx.fillStyle = '#fdba74';
            } else if (line.startsWith('## ')) {
                ctx.font = 'bold 15px monospace';
                ctx.fillStyle = '#38bdf8';
            } else if (line.startsWith('- ')) {
                ctx.font = '14px monospace';
                ctx.fillStyle = '#fed7aa';
            } else if (line.startsWith('> ')) {
                ctx.font = 'italic 13px monospace';
                ctx.fillStyle = '#fde047';
            } else {
                ctx.font = '14px monospace';
                ctx.fillStyle = '#f8fafc';
            }
            ctx.fillText(line, panelX + 18, ly);
        });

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
        ctx.font = 'bold 19px monospace';
        ctx.fillText(`BEHRINGER X32  |  ${state.trackName}`, 18, 32);

        const meters = [
            { label: 'PIA', val: state.stemLevels.piano, col: '#38bdf8' },
            { label: 'VIO', val: state.stemLevels.viola, col: '#fbbf24' },
            { label: 'BAT', val: state.stemLevels.drums, col: '#f87171' },
            { label: 'C.H', val: state.stemLevels.choirM, col: '#34d399' },
            { label: 'C.M', val: state.stemLevels.choirF, col: '#e879f9' },
            { label: 'MST', val: state.masterLevel, col: '#22c55e' },
        ];

        meters.forEach((m, idx) => {
            const mx = 20 + idx * 80;
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(mx, 54, 66, 22);
            ctx.fillStyle = m.col;
            ctx.fillRect(mx, 54, 66 * m.val, 22);

            ctx.fillStyle = '#e2e8f0';
            ctx.font = 'bold 13px monospace';
            ctx.fillText(`${m.label} ${Math.round(m.val * 100)}%`, mx, 93);
        });

        const badges = [
            { label: state.isPlaying ? '▶ PLAYING' : '❚❚ PAUSED', active: state.isPlaying, col: '#22c55e', x: 20 },
            { label: `ECHO: ${state.echoEnabled ? 'ON' : 'OFF'}`, active: state.echoEnabled, col: '#f59e0b', x: 185 },
            { label: `REVERB: ${state.reverbEnabled ? 'ON' : 'OFF'}`, active: state.reverbEnabled, col: '#d946ef', x: 350 },
        ];

        badges.forEach((b) => {
            ctx.fillStyle = b.active ? b.col : '#1e293b';
            ctx.fillRect(b.x, 118, 142, 48);
            ctx.fillStyle = b.active ? '#07101d' : '#94a3b8';
            ctx.font = 'bold 17px monospace';
            ctx.fillText(b.label, b.x + 12, 148);
        });

        texture.needsUpdate = true;
    }

    refresh({
        isPlaying: false,
        masterLevel: 0.75,
        stemLevels: { piano: 0.8, viola: 0.75, drums: 0.7, choirM: 0.65, choirF: 0.65 },
        echoEnabled: false,
        reverbEnabled: false,
        trackName: '01. Floresta Calma',
    });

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
    ctx.font = 'bold 42px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 66);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function createFaderLabelTexture(label, accentHex = '#cbd5e1') {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 256, 96);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 88);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 40px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 50);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

export function buildHouse2Interior() {
    const audioEngine = createStudioAudioEngine();

    const { roomScene, doorPivot, doorHitMeshes, doorRingMat } = createBaseCabinRoom({
        wallColor: 0x6e4d3b,
        floorColor: 0x856046,
        ceilingColor: 0x543a2c,
        trimColor: 0x3b261b,
        signText: 'CASINHA 02 · SOUND STUDIO',
        signBorder: '#f97316',
        lampColor: 0xff9e44,
    });

    // Luz suave dedicada à bancada da régie
    const studioSpotLight = new THREE.PointLight(0xffedd5, 1.15, 6.5);
    studioSpotLight.position.set(2.15, 2.55, 0.45);
    roomScene.add(studioSpotLight);

    // Tapete acústico escuro
    const rugOuter = new THREE.Mesh(
        new THREE.CircleGeometry(1.6, 32),
        new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.95 })
    );
    rugOuter.rotation.x = -Math.PI / 2;
    rugOuter.position.set(0, 0.008, 0.35);
    const rugInner = new THREE.Mesh(
        new THREE.CircleGeometry(1.38, 32),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.95 })
    );
    rugInner.rotation.x = -Math.PI / 2;
    rugInner.position.set(0, 0.012, 0.35);
    roomScene.add(rugOuter, rugInner);

    // Painéis acústicos na parede direita
    const foamDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.95, flatShading: true });
    const foamWarmMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.9, flatShading: true });
    [-1.4, -0.45, 0.5, 1.45].forEach((pz, idx) => {
        const panel = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.72, 0.72),
            idx % 2 === 0 ? foamDarkMat : foamWarmMat
        );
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
        new THREE.MeshStandardMaterial({ color: 0x182026, roughness: 0.4, metalness: 0.3 })
    );
    monitorGroup.add(bezel);

    const audioScreen = createAudioMonitorTexture(audioEngine);
    const screenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.62, 2.04),
        new THREE.MeshBasicMaterial({ map: audioScreen.texture })
    );
    screenMesh.position.z = 0.075;
    monitorGroup.add(screenMesh);

    const screenGlow = new THREE.PointLight(0xf97316, 0.95, 4.5);
    screenGlow.position.set(-2.6, 1.98, 0.45);
    roomScene.add(screenGlow);

    // --- PAREDE DA DIREITA: BANCADA DE RÉGIE ---
    const studioDesk = new THREE.Mesh(
        new THREE.BoxGeometry(1.42, 0.14, 4.8),
        new THREE.MeshStandardMaterial({ color: 0x2b1e16, roughness: 0.7 })
    );
    studioDesk.position.set(2.80, 1.05, 0.45);
    roomScene.add(studioDesk);

    [-1.65, 2.55].forEach((lz) => {
        const leg = new THREE.Mesh(
            new THREE.BoxGeometry(1.15, 1.0, 0.12),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5 })
        );
        leg.position.set(2.85, 0.5, lz);
        roomScene.add(leg);
    });

    // Colunas Monitores de Estúdio
    const woofers = [];
    [-1.55, 2.45].forEach((sz) => {
        const spkGroup = new THREE.Group();
        spkGroup.position.set(2.95, 1.46, sz);
        spkGroup.rotation.y = sz < 0 ? 0.25 : -0.25;

        const cabinet = new THREE.Mesh(
            new THREE.BoxGeometry(0.42, 0.68, 0.38),
            new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.6 })
        );
        const tweeter = new THREE.Mesh(
            new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16),
            new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.6 })
        );
        tweeter.rotation.z = Math.PI / 2;
        tweeter.position.set(-0.21, 0.16, 0);

        const woofer = new THREE.Mesh(
            new THREE.CylinderGeometry(0.12, 0.10, 0.04, 20),
            new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 })
        );
        woofer.rotation.z = Math.PI / 2;
        woofer.position.set(-0.21, -0.10, 0);

        spkGroup.add(cabinet, tweeter, woofer);
        roomScene.add(spkGroup);
        woofers.push(woofer);
    });

    // ===================================================================================
    // MESA DE MISTURA DIGITAL BEHRINGER
    // ===================================================================================
    const mixerGroup = new THREE.Group();
    mixerGroup.position.set(2.76, 1.26, 0.45);
    mixerGroup.rotation.z = 0.34;
    roomScene.add(mixerGroup);

    const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(1.06, 0.14, 2.08),
        new THREE.MeshStandardMaterial({ color: 0x18202c, roughness: 0.45, metalness: 0.35 })
    );
    mixerGroup.add(chassis);

    const sideTrimMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 });
    const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.16, 0.05), sideTrimMat);
    leftTrim.position.z = -1.05;
    const rightTrim = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.16, 0.05), sideTrimMat);
    rightTrim.position.z = 1.05;
    mixerGroup.add(leftTrim, rightTrim);

    const mixerDisplay = createMixerDisplayTexture();
    const oledFrame = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.015, 0.86),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    oledFrame.position.set(0.26, 0.072, 0.52);
    mixerGroup.add(oledFrame);

    const oledScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.82, 0.28),
        new THREE.MeshBasicMaterial({ map: mixerDisplay.texture })
    );
    oledScreen.rotation.order = 'YXZ';
    oledScreen.rotation.y = -Math.PI / 2;
    oledScreen.rotation.x = -Math.PI / 2;
    oledScreen.position.set(0.26, 0.081, 0.52);
    mixerGroup.add(oledScreen);

    const mixerBodyMeshes = [chassis, leftTrim, rightTrim, oledFrame, oledScreen];

    // 6 Faders arrastáveis
    const faderConfigs = [
        { key: 'piano',  label: 'PIANO',   z: -0.88, capColor: 0x38bdf8, accent: '#38bdf8' },
        { key: 'viola',  label: 'VIOLA',   z: -0.70, capColor: 0xfbbf24, accent: '#fbbf24' },
        { key: 'drums',  label: 'BATERIA', z: -0.52, capColor: 0xf87171, accent: '#f87171' },
        { key: 'choirM', label: 'CORO H',  z: -0.34, capColor: 0x34d399, accent: '#34d399' },
        { key: 'choirF', label: 'CORO M',  z: -0.16, capColor: 0xe879f9, accent: '#e879f9' },
        { key: 'master', label: 'MASTER',  z:  0.04, capColor: 0xef4444, accent: '#fca5a5' },
    ];

    const faderMinX = -0.28;
    const faderMaxX = 0.30;
    const mixerFaders = [];
    const slotMat = new THREE.MeshBasicMaterial({ color: 0x05080f });

    faderConfigs.forEach((fc) => {
        const slot = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.008, 0.018), slotMat);
        slot.position.set(0.01, 0.072, fc.z);
        mixerGroup.add(slot);

        const labelPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(0.155, 0.065),
            new THREE.MeshBasicMaterial({ map: createFaderLabelTexture(fc.label, fc.accent) })
        );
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
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.042, 0.048), capMat);
        const initialVal = fc.key === 'master'
            ? audioEngine.getState().masterLevel
            : audioEngine.getState().stemLevels[fc.key];
        cap.position.set(THREE.MathUtils.lerp(faderMinX, faderMaxX, initialVal), 0.092, fc.z);
        mixerGroup.add(cap);

        const hitZone = new THREE.Mesh(
            new THREE.BoxGeometry(0.68, 0.08, 0.14),
            new THREE.MeshBasicMaterial({ visible: false })
        );
        hitZone.position.set(0.01, 0.09, fc.z);
        mixerGroup.add(hitZone);

        const faderObj = {
            key: fc.key,
            label: fc.label,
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

    // 4 Botões com nomes impressos
    const mixerControls = [];
    const buttonConfigs = [
        {
            id: 'PLAY_PAUSE',
            label: 'PLAY',
            z: 0.22,
            hex: '#22c55e',
            color: 0x22c55e,
            emissive: 0x15803d,
            hint: 'Botão PLAY / PAUSE — Clica para tocar ou pausar a música',
        },
        {
            id: 'NEXT_TRACK',
            label: 'MÚSICA',
            z: 0.43,
            hex: '#38bdf8',
            color: 0x38bdf8,
            emissive: 0x0369a1,
            hint: 'Botão MÚSICA — Clica para mudar para a próxima música',
        },
        {
            id: 'TOGGLE_ECHO',
            label: 'ECHO',
            z: 0.64,
            hex: '#f59e0b',
            color: 0xf59e0b,
            emissive: 0xb45309,
            hint: 'Botão ECHO — Clica para ligar/desligar efeito de eco (Delay)',
        },
        {
            id: 'TOGGLE_REVERB',
            label: 'REVERB',
            z: 0.85,
            hex: '#e879f9',
            color: 0xe879f9,
            emissive: 0xa21caf,
            hint: 'Botão REVERB — Clica para ligar/desligar reverberação de sala',
        },
    ];

    buttonConfigs.forEach((btn) => {
        const btnGroup = new THREE.Group();
        btnGroup.position.set(-0.22, 0.088, btn.z);

        const sideMat = new THREE.MeshStandardMaterial({
            color: btn.color,
            emissive: btn.emissive,
            emissiveIntensity: 0.35,
            roughness: 0.35,
        });
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.04, 0.17), sideMat);
        btnGroup.add(body);

        const topTex = createButtonCapTexture(btn.label, btn.hex, '#07101d');
        const topFace = new THREE.Mesh(
            new THREE.PlaneGeometry(0.16, 0.19),
            new THREE.MeshBasicMaterial({ map: topTex })
        );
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
    });

    // --- 3 PILARES CLICÁVEIS (ESTÁTICOS NA BANCADA, SÓ CRESCEM NO HOVER) ---
    const interactiveObjects = [];

    // 1. Stagebox / Interface XLR à esquerda da mesa (assente exatamente no tampo y = 1.12 -> centro y = 1.24)
    const stageboxGroup = new THREE.Group();
    stageboxGroup.position.set(2.85, 1.24, -0.96);
    stageboxGroup.userData.baseY = 1.24;
    const sbBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.30, 0.24, 0.40),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.4 })
    );
    const xlrRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.055, 0.014, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xc2410c, emissiveIntensity: 0.5 })
    );
    xlrRing.rotation.y = Math.PI / 2;
    xlrRing.position.set(-0.155, 0, -0.08);
    const xlrRing2 = xlrRing.clone();
    xlrRing2.position.set(-0.155, 0, 0.08);
    stageboxGroup.add(sbBody, xlrRing, xlrRing2);
    roomScene.add(stageboxGroup);

    // 2. Rack de Equalização & Dinâmica à direita da mesa (assente exatamente no tampo y = 1.12 -> centro y = 1.28)
    const rackGroup = new THREE.Group();
    rackGroup.position.set(2.85, 1.28, 1.88);
    rackGroup.userData.baseY = 1.28;
    const rackBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.32, 0.44),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.4, roughness: 0.5 })
    );
    const eqWave = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.14, 0.34),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    eqWave.position.set(-0.175, 0.02, 0);
    rackGroup.add(rackBox, eqWave);
    roomScene.add(rackGroup);

    // 3. Auscultadores de Estúdio na prateleira superior
    const upperShelf = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.10, 2.2),
        new THREE.MeshStandardMaterial({ color: 0x3b261b, roughness: 0.7 })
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
    const earMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 });
    const padMat = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.85 });

    const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.055, 18), earMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(0.16, -0.02, 0);
    const padL = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.025, 18), padMat);
    padL.rotation.z = Math.PI / 2;
    padL.position.set(0.125, -0.02, 0);

    const earR = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.055, 18), earMat);
    earR.rotation.z = Math.PI / 2;
    earR.position.set(-0.16, -0.02, 0);
    const padR = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.025, 18), padMat);
    padR.rotation.z = Math.PI / 2;
    padR.position.set(-0.125, -0.02, 0);

    phonesGroup.add(band, earL, padL, earR, padR);
    roomScene.add(phonesGroup);

    const propGroups = [stageboxGroup, rackGroup, phonesGroup];
    propGroups.forEach((grp, idx) => {
        const skill = HOUSE_2_SKILLS[idx];
        grp.traverse((child) => {
            if (child.isMesh) {
                child.userData.project = skill;
                child.userData.parentGroup = grp;
                child.userData.focusPos = new THREE.Vector3(1.25, 1.85, grp.position.z + 0.35);
                child.userData.lookAtPos = new THREE.Vector3(3.0, grp.position.y, grp.position.z + 0.35);
                interactiveObjects.push(child);
            }
        });
    });

    function syncConsoleVisuals() {
        const st = audioEngine.getState();
        mixerDisplay.refresh(st);

        mixerControls.forEach((mesh) => {
            const ctrl = mesh.userData.control;
            if (!ctrl) return;
            let active = false;
            if (ctrl.controlId === 'PLAY_PAUSE') active = st.isPlaying;
            if (ctrl.controlId === 'TOGGLE_ECHO') active = st.echoEnabled;
            if (ctrl.controlId === 'TOGGLE_REVERB') active = st.reverbEnabled;
            ctrl.mat.emissiveIntensity = active ? 0.95 : 0.25;
        });
    }

    function onFaderDrag(faderObj, worldHitPoint) {
        const localPt = mixerGroup.worldToLocal(worldHitPoint.clone());
        const norm = THREE.MathUtils.clamp(
            (localPt.x - faderObj.minX) / (faderObj.maxX - faderObj.minX),
            0,
            1
        );
        const applied = audioEngine.setFaderValue(faderObj.key, norm);
        faderObj.cap.position.x = THREE.MathUtils.lerp(faderObj.minX, faderObj.maxX, applied);
        syncConsoleVisuals();
        return `${faderObj.label}: ${Math.round(applied * 100)}%`;
    }

    function onControlClick(controlId) {
        if (controlId === 'PLAY_PAUSE') {
            const playing = audioEngine.togglePlay();
            syncConsoleVisuals();
            return playing ? 'Música iniciada (▶)' : 'Música em pausa (❚❚)';
        }
        if (controlId === 'NEXT_TRACK') {
            const trackName = audioEngine.nextTrack();
            syncConsoleVisuals();
            return `Faixa selecionada: ${trackName}`;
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

    const views = {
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
            hint: 'Clica na mesa para dar zoom, arrasta os faders ou clica nos módulos',
        },
    };

    function updateInterior(
        elapsedTime,
        delta,
        hoveredProjectGroup = null,
        isDoorHovered = false,
        hoveredControl = null,
        activeFader = null
    ) {
        audioScreen.update(elapsedTime);
        const st = audioEngine.getState();

        const pulse = st.isPlaying ? 1 + Math.abs(Math.sin(elapsedTime * 11)) * 0.14 * st.masterLevel : 1;
        woofers.forEach((w) => w.scale.set(1, pulse, pulse));

        // Apenas cresce suavemente ao passar o rato, sem flutuar nem entrar na bancada
        propGroups.forEach((grp) => {
            const targetS = grp === hoveredProjectGroup ? 1.09 : 1.0;
            const nextS = THREE.MathUtils.lerp(grp.scale.x, targetS, 0.15);
            grp.scale.set(nextS, nextS, nextS);
            grp.position.y = grp.userData.baseY + (nextS - 1.0) * 0.14;
        });

        const activeCtrlObj = hoveredControl ? hoveredControl.userData.control : null;
        mixerControls.forEach((mesh) => {
            const c = mesh.userData.control;
            const targetY = c === activeCtrlObj ? c.baseY + 0.012 : c.baseY;
            c.group.position.y = THREE.MathUtils.lerp(c.group.position.y, targetY, 0.25);
        });

        mixerFaders.forEach((f) => {
            const isGrabbed = f === activeFader;
            f.capMat.emissiveIntensity = isGrabbed ? 0.85 : 0.2;
        });

        const targetDoorAngle = isDoorHovered ? 0.52 : 0;
        doorPivot.rotation.y = THREE.MathUtils.lerp(doorPivot.rotation.y, targetDoorAngle, 1 - Math.exp(-10 * delta));
    }

    return {
        scene: roomScene,
        views,
        monitorFocus: {
            camPos: new THREE.Vector3(-1.38, 1.98, 0.45),
            lookAt: new THREE.Vector3(-3.38, 1.98, 0.45),
        },
        mixerFocus: {
            camPos: new THREE.Vector3(1.52, 1.88, 0.45),
            lookAt: new THREE.Vector3(2.76, 1.26, 0.45),
        },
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