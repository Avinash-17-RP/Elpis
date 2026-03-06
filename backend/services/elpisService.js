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
    // Some scripts may print logs before JSON. Extract the last JSON object block.
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start >= 0 && end > start) {
      const jsonText = text.slice(start, end + 1);
      return JSON.parse(jsonText);
    }
    throw new Error('Elpis bridge returned invalid JSON');
  }
};

const runBridge = async ({ mode, scenario, dataset, limit, steps, country }) => {
  const args = ['--mode', mode];
  if (scenario) args.push('--scenario', scenario);
  if (dataset) args.push('--dataset', dataset);
  if (limit !== null && limit !== undefined && limit !== '' && Number.isFinite(Number(limit))) {
    args.push('--limit', String(limit));
  }
  if (steps !== null && steps !== undefined && steps !== '' && Number.isFinite(Number(steps))) {
    args.push('--steps', String(steps));
  }
  if (country) args.push('--country', country);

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

const getCacheKey = ({ mode, scenario, dataset, limit, steps, country }) =>
  `${mode}:${scenario || 'na'}:${dataset || 'na'}:${limit || 'na'}:${steps || 'na'}:${country || 'na'}`;

const getElpisData = async ({ mode, scenario = null, dataset = null, limit = null, steps = null, country = null, forceRefresh = false }) => {
  const key = getCacheKey({ mode, scenario, dataset, limit, steps, country });
  const now = Date.now();

  if (!forceRefresh && cache.has(key)) {
    const entry = cache.get(key);
    if (now - entry.ts < CACHE_TTL_MS) {
      return entry.data;
    }
  }

  const data = await runBridge({ mode, scenario, dataset, limit, steps, country });
  cache.set(key, { ts: now, data });
  return data;
};

export { getElpisData };
