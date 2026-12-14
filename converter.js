import fs from 'fs';
import path from 'path';
import { midiToSongJson } from './src/midiToSongJson.js';

const midiPath = process.argv[2];
const customTitle = process.argv[3];

if (!midiPath) {
    console.log('Uso: node converter.js <caminho-do-ficheiro.mid> [Titulo]');
    process.exit(1);
}

const rawName = path.basename(midiPath, path.extname(midiPath));
const id = rawName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
const title = customTitle || rawName;

const fileBuffer = fs.readFileSync(midiPath);
const midiBlob = new Blob([fileBuffer]);

const { data, detectedBpm } = await midiToSongJson(midiBlob, {
    id,
    title,
    maxMeasures: 32,
});

fs.mkdirSync('./src/musicas', { recursive: true });
const outPath = `./src/musicas/${id}.json`;
fs.writeFileSync(outPath, JSON.stringify(data[id], null, 2));

console.log(`Guardado em ${outPath} (BPM detetado: ${detectedBpm})`);
console.log(`Para ativar, adiciona "${id}" à zona desejada em src/musicas/zones.json.`);