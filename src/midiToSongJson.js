const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

// Converte número de nota MIDI (0–127) para notação musical (ex.: 60 -> "C4")
function midiNumberToNoteName(midi) {
    if (midi < 24 || midi > 108) return null;
    const name = NOTE_NAMES[midi % 12];
    const octave = Math.floor(midi / 12) - 1;
    return `${name}${octave}`;
}

// Mapeia notas de percussão General MIDI (Canal 10) para os tokens do musicEngine.js
function midiDrumToToken(midi) {
    if (midi === 35 || midi === 36) return 'K'; // Bombo (Kick)
    if (midi === 38 || midi === 40 || midi === 37) return 'S'; // Tarola (Snare)
    if (midi === 46 || midi === 49 || midi === 57) return 'O'; // Prato aberto / Crash
    return 'H'; // Hi-hat fechado / restantes percussões
}

// Mapeia o número de programa General MIDI (0–127) para os timbres do musicEngine.js
function gmProgramToInstrument(program, channel) {
    if (channel === 9) return 'drums'; // Canal 10 MIDI = Percussão
    if (program >= 0 && program <= 7) return 'piano';
    if (program >= 8 && program <= 15) return 'harp';
    if (program >= 16 && program <= 23) return 'pad';
    if (program >= 24 && program <= 31) return 'harp';
    if (program >= 32 && program <= 39) return 'chipBass';
    if (program >= 40 && program <= 55) return 'strings';
    if (program >= 56 && program <= 79) return 'flute';
    if (program >= 80 && program <= 87) return 'chipLead';
    return 'pad';
}

function getDefaultGain(instrument) {
    const gains = {
    flute: 0.13,
    piano: 0.135,
    harp: 0.09,
    strings: 0.065,
    pad: 0.065,
    chipLead: 0.085,
    chipBass: 0.12,
    drums: 0.10,
    };
    return gains[instrument] ?? 0.10;
}

// Leitura de Variable-Length Quantity (VLQ) do formato binário MIDI
function readVLQ(view, state) {
    let value = 0;
    while (state.offset < view.byteLength) {
        const byte = view.getUint8(state.offset++);
        value = (value << 7) | (byte & 0x7f);
        if ((byte & 0x80) === 0) break;
    }
    return value;
}

function readAscii(view, state, length) {
    let text = '';
    for (let i = 0; i < length && state.offset < view.byteLength; i++) {
        text += String.fromCharCode(view.getUint8(state.offset++));
    }
    return text;
}

// =======================================================================================
// PARSER BINÁRIO DE STANDARD MIDI FILE (SMF FORMATO 0 E FORMATO 1)
// =======================================================================================
function parseStandardMidi(arrayBuffer) {
    const view = new DataView(arrayBuffer);
    const state = { offset: 0 };

    const headerId = readAscii(view, state, 4);
    if (headerId !== 'MThd') {
        throw new Error('Ficheiro inválido: cabeçalho MThd não encontrado.');
    }

    const headerLen = view.getUint32(state.offset);
    state.offset += 4;

    const format = view.getUint16(state.offset);
    const numTracks = view.getUint16(state.offset + 2);
    const division = view.getUint16(state.offset + 4);
    state.offset += headerLen;

    // Ticks por semínima (quarter note)
    const ticksPerQuarter = (division & 0x8000) === 0 ? division : 480;

    let detectedBpm = 120;
    let foundTempo = false;

    // Agrupa notas por chave "trackIndex:channel" (suporta SMF Format 0 e Format 1)
    const channelStreams = new Map();

    function getStream(trackIdx, channel) {
        const key = `${trackIdx}:${channel}`;
        if (!channelStreams.has(key)) {
            channelStreams.set(key, {
            trackIdx,
            channel,
            program: channel === 9 ? 0 : 0,
            notes: [],
            activeNotes: new Map(),
            });
        }
        return channelStreams.get(key);
    }

    for (let t = 0; t < numTracks && state.offset < view.byteLength; t++) {
        const chunkId = readAscii(view, state, 4);
        const chunkLen = view.getUint32(state.offset);
        state.offset += 4;
        const trackEnd = Math.min(view.byteLength, state.offset + chunkLen);

        if (chunkId !== 'MTrk') {
            state.offset = trackEnd;
            continue;
        }

        let absTicks = 0;
        let runningStatus = 0;

        while (state.offset < trackEnd) {
            const deltaTicks = readVLQ(view, state);
            absTicks += deltaTicks;

            if (state.offset >= trackEnd) break;
            let statusByte = view.getUint8(state.offset);

            if (statusByte < 0x80) {
            // Running status: reutiliza o byte de estado anterior
            statusByte = runningStatus;
            } else {
            state.offset++;
            if (statusByte < 0xf0) {
                runningStatus = statusByte;
            }
            }

            if (statusByte === 0xff) {
            // Meta Event
            const metaType = view.getUint8(state.offset++);
            const metaLen = readVLQ(view, state);

            if (metaType === 0x51 && metaLen === 3 && !foundTempo) {
                const usPerQuarter =
                (view.getUint8(state.offset) << 16) |
                (view.getUint8(state.offset + 1) << 8) |
                view.getUint8(state.offset + 2);
                if (usPerQuarter > 0) {
                detectedBpm = Math.round(60000000 / usPerQuarter);
                foundTempo = true;
                }
            }
            state.offset += metaLen;
            } else if (statusByte === 0xf0 || statusByte === 0xf7) {
            // SysEx Event
            const sysexLen = readVLQ(view, state);
            state.offset += sysexLen;
            } else {
            const eventType = statusByte & 0xf0;
            const channel = statusByte & 0x0f;
            const stream = getStream(t, channel);

            if (eventType === 0xc0) {
                // Program Change (1 byte)
                stream.program = view.getUint8(state.offset++);
            } else if (eventType === 0xd0) {
                // Channel Pressure (1 byte)
                state.offset += 1;
            } else if (eventType === 0x90) {
                // Note On (2 bytes)
                const note = view.getUint8(state.offset++);
                const vel = view.getUint8(state.offset++);

                if (vel > 0) {
                stream.activeNotes.set(note, { startTick: absTicks, vel });
                } else {
                // Note On com velocidade 0 equivale a Note Off
                const started = stream.activeNotes.get(note);
                if (started) {
                    stream.notes.push({
                    note,
                    startTick: started.startTick,
                    endTick: Math.max(started.startTick + 1, absTicks),
                    vel: started.vel,
                    });
                    stream.activeNotes.delete(note);
                }
                }
            } else if (eventType === 0x80) {
                // Note Off (2 bytes)
                const note = view.getUint8(state.offset++);
                state.offset++; // vel off
                const started = stream.activeNotes.get(note);
                if (started) {
                stream.notes.push({
                    note,
                    startTick: started.startTick,
                    endTick: Math.max(started.startTick + 1, absTicks),
                    vel: started.vel,
                });
                stream.activeNotes.delete(note);
                }
            } else {
                // Control Change (0xB0), Pitch Bend (0xE0), Poly Pressure (0xA0) -> 2 bytes
                state.offset += 2;
            }
            }
        }

        state.offset = trackEnd;
    }

    return { format, ticksPerQuarter, detectedBpm, streams: Array.from(channelStreams.values()) };
}

// =======================================================================================
// QUANTIZAÇÃO PARA A GREMHA DE SEMICOLCHEIAS DO songs.json
// =======================================================================================
function quantizeStreamToScore(notes, ticksPerQuarter, totalSteps, isDrums) {
    const stepTicks = ticksPerQuarter / 4; // 1 semicolcheia

    // Agrupa eventos pelo passo inicial (startStep)
    const onsetsByStep = new Map();

    for (const n of notes) {
        const startStep = Math.round(n.startTick / stepTicks);
        if (startStep < 0 || startStep >= totalSteps) continue;

        const rawDurSteps = Math.max(1, Math.round((n.endTick - n.startTick) / stepTicks));
        const token = isDrums ? midiDrumToToken(n.note) : midiNumberToNoteName(n.note);
        if (!token) continue;

        if (!onsetsByStep.has(startStep)) {
            onsetsByStep.set(startStep, []);
        }
        onsetsByStep.get(startStep).push({
            token,
            durSteps: rawDurSteps,
            vel: n.vel,
        });
    }

    const onsetSteps = Array.from(onsetsByStep.keys()).sort((a, b) => a - b);
    if (onsetSteps.length === 0) return [];

    const bars = [];

    for (let barStart = 0; barStart < totalSteps; barStart += 16) {
        const barEnd = Math.min(totalSteps, barStart + 16);
        const tokens = [];
        let cursor = barStart;

        while (cursor < barEnd) {
            const group = onsetsByStep.get(cursor);

            if (!group || group.length === 0) {
            // Procura o próximo ataque dentro deste compasso para emitir pausa "R:N"
            const nextInBar = onsetSteps.find((s) => s > cursor && s < barEnd);
            const restSteps = (nextInBar ?? barEnd) - cursor;
            tokens.push(`R:${restSteps}`);
            cursor += restSteps;
            } else {
            // Calcula duração até ao próximo ataque ou fim do compasso para evitar sobreposição
            const nextInBar = onsetSteps.find((s) => s > cursor && s < barEnd) ?? barEnd;
            const maxAvailable = nextInBar - cursor;

            const uniqueTokens = [...new Set(group.map((g) => g.token))];
            const avgVel = group.reduce((acc, g) => acc + g.vel, 0) / group.length;
            const normVel = 0.8 + (avgVel / 127) * 0.35; // [0.80 .. 1.15]

            let stepSpan;
            if (isDrums) {
                stepSpan = Math.min(maxAvailable, 4);
            } else {
                const avgDur = Math.round(group.reduce((acc, g) => acc + g.durSteps, 0) / group.length);
                stepSpan = Math.max(1, Math.min(avgDur, maxAvailable));
            }

            const noteExpr =
                uniqueTokens.length > 1 ? `[${uniqueTokens.join(',')}]` : uniqueTokens[0];
            tokens.push(`${noteExpr}:${stepSpan}:${normVel.toFixed(2)}`);

            cursor += stepSpan;
            }
        }

        bars.push(tokens.join(' '));
    }

    // Formata 2 compassos por linha com " | "
    const scoreLines = [];
    for (let b = 0; b < bars.length; b += 2) {
    scoreLines.push(bars[b + 1] ? `${bars[b]} | ${bars[b + 1]}` : bars[b]);
    }

    return scoreLines;
}

// =======================================================================================
// FUNÇÃO PRINCIPAL EXPORTADA: CONVERTE .MID / .MIDI PARA O FORMATO DO songs.json
// =======================================================================================
export async function midiToSongJson(fileOrUrl, options = {}) {
    const {
        id = 'musica_midi',
        title = 'Música MIDI',
        bpmOverride = null,
        maxMeasures = null, // null = lê a música do início ao fim
        instrumentOverrides = {},
    } = options;

    let arrayBuffer;
    if (fileOrUrl instanceof ArrayBuffer) {
        arrayBuffer = fileOrUrl;
    } else if (ArrayBuffer.isView(fileOrUrl)) {
        arrayBuffer = fileOrUrl.buffer.slice(
        fileOrUrl.byteOffset,
        fileOrUrl.byteOffset + fileOrUrl.byteLength
    );
    } else if (fileOrUrl instanceof File || fileOrUrl instanceof Blob) {
        arrayBuffer = await fileOrUrl.arrayBuffer();
    } else {
        const response = await fetch(fileOrUrl);
        if (!response.ok) throw new Error(`Erro ao carregar MIDI: ${response.status}`);
        arrayBuffer = await response.arrayBuffer();
    }

    const { ticksPerQuarter, detectedBpm, streams } = parseStandardMidi(arrayBuffer);
    const bpm = bpmOverride || detectedBpm;

    const maxTick = streams.reduce(
    (max, s) => s.notes.reduce((m, n) => Math.max(m, n.endTick), max),
    0
    );
    const autoMeasures = Math.max(1, Math.ceil(maxTick / (ticksPerQuarter * 4)));
    const totalSteps = (maxMeasures ?? autoMeasures) * 16;

    // Filtra apenas pistas que contêm notas e converte cada uma
    const tracks = [];
    let validTrackIndex = 0;

    for (const stream of streams) {
        if (stream.notes.length === 0) continue;

        const autoInstrument = gmProgramToInstrument(stream.program, stream.channel);
        const instrument = instrumentOverrides[validTrackIndex] || autoInstrument;
        const isDrums = instrument === 'drums';

        const score = quantizeStreamToScore(stream.notes, ticksPerQuarter, totalSteps, isDrums);
        if (score.length > 0) {
            tracks.push({
            instrument,
            gain: getDefaultGain(instrument),
            score,
            });
            validTrackIndex++;
        }
    }

    const songObject = {
        [id]: {
            title,
            bpm,
            tracks,
        },
    };

    // Devolve o JSON formatado pronto a colar dentro de "songs" no src/songs.json
    const jsonString = JSON.stringify(songObject, null, 2).slice(2, -2);
    return { data: songObject, jsonString, detectedBpm };
}