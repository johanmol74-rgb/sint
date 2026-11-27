// Maakt videos/videos.json op basis van de bestanden in de map videos/
import { readdirSync, writeFileSync } from 'node:fs';
const ok = /\.(mp4|webm|mov|m4v)$/i;
const lijst = readdirSync('videos').filter(f => ok.test(f)).sort();
writeFileSync('videos/videos.json', JSON.stringify(lijst, null, 2));
console.log(`${lijst.length} filmpje(s) in videos/videos.json`);
