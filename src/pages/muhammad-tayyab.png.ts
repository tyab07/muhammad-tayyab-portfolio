import { readFile } from 'node:fs/promises';

// Give the full-size portfolio portrait a stable URL across builds.
export async function GET() {
  return new Response(await readFile('src/assets/muhammad-tayyab.png'), {
    headers: { 'Content-Type': 'image/png' },
  });
}
