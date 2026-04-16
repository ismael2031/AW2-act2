import fs from 'node:fs/promises';
import path from 'node:path';

const filePath = path.resolve('./users.json');

export async function saveData(data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

export async function readData() {
  const data = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(data);
}