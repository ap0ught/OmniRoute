/**
 * Browser-graph stand-in for Node.js builtins.
 *
 * Wired via the turbopack resolveAlias browser condition in next.config.mjs:
 * only the browser bundle sees this module; server, SSR-server, and
 * middleware graphs keep the real builtin. Dashboard client components
 * transitively import server modules (db/*, cliRuntime, …) whose top-level
 * builtin imports Turbopack otherwise hard-fails with "Module not found"
 * (webpack-era builds silently shimmed builtins to empty modules). Any
 * actual call in the browser throws here — those code paths are
 * server-only and must never execute client-side; a loud throw beats a
 * silent empty shim masking a leak.
 */
function serverOnly(): never {
  throw new Error(
    "Node.js builtin called in the browser bundle — a server-only module leaked into the client graph"
  );
}

const stub: Record<string, unknown> = new Proxy(
  {},
  {
    get: () => serverOnly,
  }
);

export default stub;
export const AsyncLocalStorage = serverOnly;
export const Buffer = serverOnly;
export const ChildProcess = serverOnly;
export const ChildProcessWithoutNullStreams = serverOnly;
export const ClientHttp2Session = serverOnly;
export const ClientHttp2Stream = serverOnly;
export const EventEmitter = serverOnly;
export const ExecFileOptions = serverOnly;
export const FSWatcher = serverOnly;
export const IncomingHttpHeaders = serverOnly;
export const IncomingMessage = serverOnly;
export const Server = serverOnly;
export const ServerResponse = serverOnly;
export const Socket = serverOnly;
export const SpawnSyncOptions = serverOnly;
export const URL = serverOnly;
export const Worker = serverOnly;
export const access = serverOnly;
export const appendFile = serverOnly;
export const appendFileSync = serverOnly;
export const arch = serverOnly;
export const basename = serverOnly;
export const chmodSync = serverOnly;
export const closeSync = serverOnly;
export const constants = stub;
export const copyFileSync = serverOnly;
export const cp = serverOnly;
export const createCipheriv = serverOnly;
export const createConnection = serverOnly;
export const createDecipheriv = serverOnly;
export const createHash = serverOnly;
export const createHmac = serverOnly;
export const createInterface = serverOnly;
export const createReadStream = serverOnly;
export const createRequire = serverOnly;
export const createServer = serverOnly;
export const createSign = serverOnly;
export const delimiter = stub;
export const dirname = serverOnly;
export const exec = serverOnly;
export const execFile = serverOnly;
export const execFileSync = serverOnly;
export const execSync = serverOnly;
export const existsSync = serverOnly;
export const extname = serverOnly;
export const fileURLToPath = serverOnly;
export const fork = serverOnly;
export const format = serverOnly;
export const generateKeyPairSync = serverOnly;
export const gunzipSync = serverOnly;
export const homedir = serverOnly;
export const hostname = serverOnly;
export const isAbsolute = serverOnly;
export const isIP = serverOnly;
export const join = serverOnly;
export const lstatSync = serverOnly;
export const mkdir = serverOnly;
export const mkdirSync = serverOnly;
export const mkdtemp = serverOnly;
export const monitorEventLoopDelay = serverOnly;
export const normalize = serverOnly;
export const openSync = serverOnly;
export const parentPort = serverOnly;
export const pathToFileURL = serverOnly;
export const pbkdf2Sync = serverOnly;
export const performance = serverOnly;
export const pipeline = serverOnly;
export const platform = serverOnly;
export const promises = stub;
export const promisify = serverOnly;
export const randomBytes = serverOnly;
export const randomInt = serverOnly;
export const randomUUID = serverOnly;
export const readFile = serverOnly;
export const readFileSync = serverOnly;
export const readdir = serverOnly;
export const readdirSync = serverOnly;
export const realpath = serverOnly;
export const realpathSync = serverOnly;
export const relative = serverOnly;
export const release = serverOnly;
export const rename = serverOnly;
export const renameSync = serverOnly;
export const resolve = serverOnly;
export const rm = serverOnly;
export const rmSync = serverOnly;
export const scryptSync = serverOnly;
export const sep = stub;
export const setImmediate = serverOnly;
export const setTimeout = serverOnly;
export const spawn = serverOnly;
export const spawnSync = serverOnly;
export const stat = serverOnly;
export const statSync = serverOnly;
export const timingSafeEqual = serverOnly;
export const tmpdir = serverOnly;
export const unlinkSync = serverOnly;
export const watch = serverOnly;
export const win32 = stub;
export const workerData = serverOnly;
export const writeFile = serverOnly;
export const writeFileSync = serverOnly;
