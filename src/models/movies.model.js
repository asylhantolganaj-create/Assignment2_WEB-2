const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_PATH = path.join(__dirname, '..', '..', 'data', 'movies.json');

async function readAll() {
  try {
    const raw = await fs.readFile(DATA_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await writeAll([]);
      return [];
    }
    throw err;
  }
}

async function writeAll(records) {
  await fs.writeFile(DATA_PATH, JSON.stringify(records, null, 2), 'utf8');
}

function validate(record, { partial = false } = {}) {
  const errors = [];
  const currentYear = new Date().getFullYear();

  const check = (field, rule, message) => {
    if (partial && !(field in record)) return;
    if (!rule(record[field])) errors.push(message);
  };

  check('title', v => typeof v === 'string' && v.trim().length > 0, 'title is required');
  check('genre', v => typeof v === 'string' && v.trim().length > 0, 'genre is required');
  check('year', v => Number.isInteger(v) && v >= 1888 && v <= currentYear, `year must be an integer between 1888 and ${currentYear}`);
  check('rating', v => typeof v === 'number' && v >= 0 && v <= 10, 'rating must be a number between 0 and 10');

  return errors;
}

async function findAll(filter) {
  const records = await readAll();
  if (!filter) return records;
  const [key, value] = Object.entries(filter)[0];
  return records.filter(r => String(r[key]).toLowerCase() === String(value).toLowerCase());
}

async function findById(id) {
  const records = await readAll();
  return records.find(r => r.id === id) || null;
}

async function create(data) {
  const records = await readAll();
  const now = new Date().toISOString();
  const record = {
    id: crypto.randomUUID(),
    title: data.title,
    genre: data.genre,
    year: data.year,
    rating: data.rating,
    createdAt: now,
    updatedAt: now
  };
  records.push(record);
  await writeAll(records);
  return record;
}

async function update(id, data, { partial = false } = {}) {
  const records = await readAll();
  const idx = records.findIndex(r => r.id === id);
  if (idx === -1) return null;

  const existing = records[idx];
  const updated = partial
    ? {
        ...existing,
        ...(('title' in data) && { title: data.title }),
        ...(('genre' in data) && { genre: data.genre }),
        ...(('year' in data) && { year: data.year }),
        ...(('rating' in data) && { rating: data.rating })
      }
    : {
        id: existing.id,
        title: data.title,
        genre: data.genre,
        year: data.year,
        rating: data.rating,
        createdAt: existing.createdAt,
        updatedAt: existing.updatedAt
      };

  updated.updatedAt = new Date().toISOString();
  records[idx] = updated;
  await writeAll(records);
  return updated;
}

async function remove(id) {
  const records = await readAll();
  const idx = records.findIndex(r => r.id === id);
  if (idx === -1) return false;
  records.splice(idx, 1);
  await writeAll(records);
  return true;
}

module.exports = { validate, findAll, findById, create, update, remove };