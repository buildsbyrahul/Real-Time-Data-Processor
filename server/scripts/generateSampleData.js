import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateBatch } from '../src/utils/dataGenerator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputPath = path.join(__dirname, 'sample-data.json');
const payload = generateBatch(1000);

fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2));

console.log(`Sample data written to ${outputPath}`);
