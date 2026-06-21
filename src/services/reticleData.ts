import localReticles from '../data/reticles.json';
import type { Reticle } from '../types/reticle';
import {
  normalizeReticleRows,
  sortReticles,
  type RawReticleRow,
} from '../utils/normalizeReticles';

export async function loadReticles(): Promise<Reticle[]> {
  return sortReticles(localReticles as Reticle[]);
}

export async function loadReticlesFromGoogleSheetCsv(csvUrl: string): Promise<Reticle[]> {
  const response = await fetch(csvUrl);

  if (!response.ok) {
    throw new Error(`CSV request failed with status ${response.status}`);
  }

  const csvText = await response.text();
  const rows = parseCsv(csvText);
  const reticles = normalizeReticleRows(rows);

  if (reticles.length === 0) {
    throw new Error('The CSV did not contain any reticle rows.');
  }

  return reticles;
}

function parseCsv(csvText: string): RawReticleRow[] {
  const records = parseCsvRecords(csvText);
  const [headerRow, ...bodyRows] = records;

  if (!headerRow) {
    return [];
  }

  const headers = headerRow.map((header) => header.trim());

  return bodyRows
    .filter((row) => row.some((value) => value.trim() !== ''))
    .map((row) =>
      Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ''])) as RawReticleRow,
    );
}

function parseCsvRecords(csvText: string): string[][] {
  const records: string[][] = [];
  let row: string[] = [];
  let field = '';
  let insideQuotes = false;

  for (let index = 0; index < csvText.length; index += 1) {
    const char = csvText[index];
    const nextChar = csvText[index + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        field += '"';
        index += 1;
      } else {
        insideQuotes = !insideQuotes;
      }
      continue;
    }

    if (char === ',' && !insideQuotes) {
      row.push(field);
      field = '';
      continue;
    }

    if ((char === '\n' || char === '\r') && !insideQuotes) {
      if (char === '\r' && nextChar === '\n') {
        index += 1;
      }

      row.push(field);
      records.push(row);
      row = [];
      field = '';
      continue;
    }

    field += char;
  }

  row.push(field);
  records.push(row);

  return records;
}
