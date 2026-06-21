import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import XLSX from 'xlsx';
import {
  normalizeReticleRows,
  type RawReticleRow,
} from '../src/utils/normalizeReticles';

const workbookPath = resolve('data/raw/MASTER_BO7.xlsx');
const outputPath = resolve('src/data/reticles.json');
const sheetName = 'BO7 Reticles';

const workbook = XLSX.readFile(workbookPath);
const worksheet = workbook.Sheets[sheetName];

if (!worksheet) {
  throw new Error(`Sheet "${sheetName}" was not found in ${workbookPath}.`);
}

const rows = XLSX.utils.sheet_to_json<RawReticleRow>(worksheet, {
  defval: '',
  raw: true,
});

const reticles = normalizeReticleRows(rows);

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(reticles, null, 2)}\n`, 'utf8');

console.log(`Imported ${reticles.length} reticles from "${sheetName}".`);
console.log(`Wrote ${outputPath}.`);
