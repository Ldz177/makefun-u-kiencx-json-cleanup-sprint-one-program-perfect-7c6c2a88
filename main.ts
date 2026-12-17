import { mkdirSync, writeFileSync } from 'node:fs';

const entry = `// Keep the first record for each id, then sort by numeric id.
// Records are stored whole, so every field is preserved as-is.
const { readFileSync } = require('node:fs');

const records = JSON.parse(readFileSync(0, 'utf8'));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// Compare ids directly instead of subtracting them: exact for every
// safe-integer id, including negatives and near Number.MAX_SAFE_INTEGER.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);
process.stdout.write(JSON.stringify(sorted));
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
