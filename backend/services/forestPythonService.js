import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const scriptPath = path.resolve(__dirname, '../../forest_dashboard_fixed (1).py');
const datasetPath = path.resolve(__dirname, '../../Data_set/Forest Area.csv');
const pythonCommand = process.env.PYTHON_BIN || 'python';

let cache = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 5 * 60 * 1000;

const parseJsonOutput = (stdout) => {
  const text = String(stdout || '').trim();
  if (!text) throw new Error('Python script produced empty output');
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Python script returned invalid JSON');
  }
};

const runPythonForestScript = async () => {
  const { stdout, stderr } = await execFileAsync(pythonCommand, [scriptPath, '--json', '--dataset', datasetPath], {
    windowsHide: true,
    maxBuffer: 5 * 1024 * 1024,
  });

  if (stderr && String(stderr).trim().length > 0) {
    // Non-fatal warnings can appear on stderr; preserve for debugging if JSON is valid.
    console.warn('[forest python warning]', String(stderr).trim());
  }

  return parseJsonOutput(stdout);
};

const getForestDashboardData = async ({ forceRefresh = false } = {}) => {
  const now = Date.now();
  const validCache = cache && now - cacheTimestamp < CACHE_TTL_MS;
  if (!forceRefresh && validCache) return cache;

  const payload = await runPythonForestScript();
  cache = payload;
  cacheTimestamp = now;
  return payload;
};

export { getForestDashboardData };
