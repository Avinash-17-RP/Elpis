import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const elpisDir = path.resolve(__dirname, '../../Elpis');
const bridgeScript = path.resolve(elpisDir, 'api_bridge.py');
const pythonCommand = process.env.PYTHON_BIN || 'python';

const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = new Map();

const parseJson = (stdout) => {
  const text = String(stdout || '').trim();
  if (!text) throw new Error('Elpis bridge returned empty output');

  try {
    return JSON.parse(text);
  } catch {
    const firstObj = text.indexOf('{');
    const firstArr = text.indexOf('[');
    const candidates = [firstObj, firstArr].filter((idx) => idx >= 0);
    const start = candidates.length ? Math.min(...candidates) : -1;
    const endObj = text.lastIndexOf('}');
    const endArr = text.lastIndexOf(']');
    const end = Math.max(endObj, endArr);

    if (start >= 0 && end > start) {
      const maybeJson = text.slice(start, end + 1);
      try {
        return JSON.parse(maybeJson);
      } catch {
        throw new Error('Elpis bridge returned invalid JSON');
      }
    }

    throw new Error('Elpis bridge returned invalid JSON');
  }
};

const runBridge = async ({ mode, scenario, dataset, limit, steps }) => {
  const args = ['--mode', mode];
  if (scenario) args.push('--scenario', scenario);
  if (dataset) args.push('--dataset', dataset);
  if (limit) args.push('--limit', String(limit));
  if (steps) args.push('--steps', String(steps));

  const { stdout, stderr } = await execFileAsync(pythonCommand, [bridgeScript, ...args], {
    cwd: elpisDir,
    windowsHide: true,
    maxBuffer: 10 * 1024 * 1024,
  });

  if (stderr && String(stderr).trim().length > 0) {
    console.warn('[elpis warning]', String(stderr).trim());
  }

  return parseJson(stdout);
};

const getCacheKey = ({ mode, scenario, dataset, limit, steps }) => `${mode}:${scenario || 'na'}:${dataset || 'na'}:${limit || 'na'}:${steps || 'na'}`;

const getElpisData = async ({ mode, scenario = null, dataset = null, limit = null, steps = null, forceRefresh = false }) => {
  const key = getCacheKey({ mode, scenario, dataset, limit, steps });
  const now = Date.now();

  if (!forceRefresh && cache.has(key)) {
    const entry = cache.get(key);
    if (now - entry.ts < CACHE_TTL_MS) {
      return entry.data;
    }
  }

  const data = await runBridge({ mode, scenario, dataset, limit, steps });
  cache.set(key, { ts: now, data });
  return data;
};

export { getElpisData };
