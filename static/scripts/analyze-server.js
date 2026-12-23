// Read-only analysis of a server installation for support.
//
// In the running container, from the folder with docker-compose.yml:
//   docker compose exec -T -u alarmiator alarmiator_service node - < analyze-server.js > alarmiator-report.txt
//
// Without Docker, from the server folder: node - < analyze-server.js > alarmiator-report.txt
//
const path = require('path');
const fs = require('fs');
const os = require('os');
const load = (name) => require(require.resolve(name, { paths: [process.cwd()] }));

const print = (line = '') => console.log(line);
let db;
const all = (sql, params = []) => new Promise((resolve, reject) =>
    db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows)));
const list = (values) => values.length ? values.join(', ') : 'none';

async function section(title, body) {
    print();
    print(`== ${title}`);
    try {
        await body();
    } catch (err) {
        const missing = /no such (table|column): [\w.]+/.exec(err.message);
        print(`  could not be read: ${missing ? missing[0] : err.code || 'error'}`);
    }
}

function fileInfo(file) {
    return fs.existsSync(file) ? `${(fs.statSync(file).size / 1024 / 1024).toFixed(1)} MB` : 'missing';
}

function knownKeys() {
    return new Set([...Object.keys(load('./utils/permissions').GROUPS), 'ORDERS']);
}

async function environment() {
    print(`  server version: ${require(path.resolve('package.json')).version}`);
    const head = path.resolve('.git/HEAD');
    const revision = fs.existsSync(head) ? fs.readFileSync(head, 'utf8').trim() : '';
    print(`  revision: ${/^([0-9a-f]{7,40}|ref: [\w./-]+)$/.test(revision) ? revision : 'unknown'}`);
    print(`  node: ${process.version}, ${os.platform()} ${os.release()} ${os.arch()}`);
    print(`  docker: ${fs.existsSync('/.dockerenv') ? 'yes' : 'no'}`);
    print(`  timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
    print(`  ALARMIATOR_* variables set (names only): ${list(Object.keys(process.env).filter(k => k.startsWith('ALARMIATOR_')).sort())}`);
}

const MB = (bytes) => Math.round(bytes / 1024 / 1024);

function folderSize(folder) {
    let bytes = 0;
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
        const file = path.join(folder, entry.name);
        try {
            if (entry.isDirectory()) bytes += folderSize(file);
            else if (entry.isFile()) bytes += fs.statSync(file).size;
        } catch {
        }
    }
    return bytes;
}

async function system() {
    const cores = os.cpus().length;
    print(`  cpu cores: ${cores}, load average (1, 5, 15 min): ${os.loadavg().map(n => n.toFixed(2)).join(', ')}`);
    print(`  memory: ${MB(os.totalmem())} MB total, ${MB(os.freemem())} MB free`);
    if (fs.existsSync('/proc/meminfo')) {
        const info = fs.readFileSync('/proc/meminfo', 'utf8');
        const kb = (key) => Number(new RegExp(`${key}:\\s+(\\d+)`).exec(info)?.[1] || 0);
        print(`  memory available: ${Math.round(kb('MemAvailable') / 1024)} MB, swap: ${Math.round(kb('SwapTotal') / 1024)} MB total, `
            + `${Math.round(kb('SwapFree') / 1024)} MB free`);
    }
    for (const [label, file] of [['memory', '/sys/fs/cgroup/memory.max'], ['cpu (quota period)', '/sys/fs/cgroup/cpu.max']]) {
        if (fs.existsSync(file)) print(`  container limit ${label}: ${fs.readFileSync(file, 'utf8').trim()}`);
    }
    print(`  system running for: ${(os.uptime() / 3600).toFixed(1)} hours`);
    const disk = fs.statfsSync(path.resolve('store'));
    print(`  disk of store/: ${MB(disk.blocks * disk.bsize)} MB total, ${MB(disk.bavail * disk.bsize)} MB free`);
    for (const folder of ['store', 'logs', 'backup', 'uploads']) {
        if (fs.existsSync(path.resolve(folder))) print(`  size of ${folder}/: ${MB(folderSize(path.resolve(folder)))} MB`);
    }
}

async function database(file) {
    print(`  database: ${fileInfo(file)}, write-ahead log: ${fileInfo(`${file}-wal`)}`);
    const [journal] = await all('PRAGMA journal_mode');
    print(`  journal mode: ${journal.journal_mode}`);
    const check = await all('PRAGMA quick_check(20)');
    print(`  integrity: ${check.length === 1 && check[0].quick_check === 'ok' ? 'ok' : `${check.length} problem(s), up to 20 counted`}`);
    const broken = {};
    (await all('PRAGMA foreign_key_check')).forEach(row => (broken[row.table] ||= new Set()).add(row.rowid));
    print(`  rows with broken references: ${list(Object.entries(broken).map(([table, rows]) => `${table}: ${rows.size}`))}`);
    if (broken.xt_operations_usergroups) {
        print('    (xt_operations_usergroups: harmless, the table declares references to the wrong tables)');
    }
}

async function migrations() {
    const executed = (await all('SELECT name FROM SequelizeMeta ORDER BY name')).map(r => r.name);
    const files = fs.readdirSync(path.resolve('migrations')).filter(f => f.endsWith('.js')).sort();
    print(`  executed: ${executed.length}, files: ${files.length}, last executed: ${executed.at(-1) || 'none'}`);
    const pending = files.filter(f => !executed.includes(f));
    print(`  result: ${pending.length ? 'INCOMPLETE, the first file below is the next or the failed one'
        : 'all migrations recorded as executed (errors a migration only logged are not visible here)'}`);
    print(`  not executed: ${pending.length || 'none'}`);
    pending.slice(0, 20).forEach(f => print(`    ${f}`));
    if (pending.length > 20) print(`    ... and ${pending.length - 20} more`);
    print(`  executed but no file (downgrade or other branch): ${list(executed.filter(f => !files.includes(f)))}`);
}

async function tableSizes() {
    const tables = await all("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
    for (const { name } of tables) {
        const [row] = await all(`SELECT COUNT(*) AS n FROM "${name.replace(/"/g, '""')}"`);
        print(`  ${name}: ${row.n}`);
    }
}

async function organizations() {
    const orgs = await all('SELECT id, parent FROM organizations ORDER BY id');
    orgs.forEach(o => print(`  organization ${o.id}: parent ${o.parent || 'none'}`));
}

async function accounts() {
    const rows = await all(`SELECT u.superuser, u.state, u.basedataid, b.id AS member, b.organizationid AS org
        FROM users u LEFT JOIN basedata b ON b.id = u.basedataid`);
    const count = (filter) => rows.filter(filter).length;
    print(`  accounts: ${rows.length}, active: ${count(r => r.state === 1)}, superusers: ${count(r => r.superuser === 1)}`);
    print(`  without a member: ${count(r => !r.member)}, member without organization: ${count(r => r.member && !r.org)}`);
    print(`  superuser account ids: ${list((await all('SELECT id FROM users WHERE superuser = 1 ORDER BY id')).map(u => u.id))}`);
    const first = await all('SELECT superuser FROM users WHERE id = 1');
    print(`  account id 1: ${first.length ? `exists, superuser ${first[0].superuser}` : 'does not exist'}`);
}

async function rights() {
    const { GROUPS_ARRAY, LEVELS } = load('./utils/permissions');
    const users = await all(`SELECT u.id, u.superuser, u.state, b.organizationid AS org
        FROM users u LEFT JOIN basedata b ON b.id = u.basedataid ORDER BY u.id`);
    const orgs = (await all('SELECT id FROM organizations ORDER BY id')).map(o => o.id);
    const permissions = await all('SELECT userId, orgId, permissionGroup, level FROM user_org_permissions');
    const level = new Map(permissions.map(p => [`${p.userId}:${p.orgId}:${p.permissionGroup}`, p.level]));
    const has = (user, org, group) => level.get(`${user}:${org}:${group}`) || 0;

    const active = users.filter(u => u.state === 1);
    orgs.forEach(org => {
        const managers = active.filter(u => has(u.id, org, 'BASEDATA') >= LEVELS.WRITE).length;
        const oldManagers = active.filter(u => has(u.id, org, 'USERS') >= LEVELS.WRITE
            && has(u.id, org, 'BASEDATA') < LEVELS.WRITE).length;
        print(`  organization ${org}:`);
        print(`    accounts that can manage user rights (Stammdaten write): ${managers || 'NOBODY'}`);
        if (oldManagers) {
            print(`    accounts with the old USERS right but without Stammdaten write: ${oldManagers}`);
        }
        print('    right: does an active account have it in full (level 3)?');
        GROUPS_ARRAY.forEach(group => {
            const highest = active.reduce((max, u) => Math.max(max, has(u.id, org, group)), 0);
            print(`      ${group}: ${highest >= LEVELS.DELETE ? 'yes' : `NO (highest level: ${highest})`}`);
        });
    });

    const userIds = new Set(users.map(u => u.id));
    const orgIds = new Set(orgs);
    print(`  rights of deleted accounts: ${permissions.filter(p => !userIds.has(p.userId)).length} rows`);
    print(`  rights on deleted organizations: ${permissions.filter(p => !orgIds.has(p.orgId)).length} rows`);
    const known = knownKeys();
    const unchecked = permissions.filter(p => !GROUPS_ARRAY.includes(p.permissionGroup));
    const keys = [...new Set(unchecked.map(p => known.has(p.permissionGroup) ? p.permissionGroup : 'other'))];
    print(`  rows of groups this version does not check: ${unchecked.length} (${list(keys.sort())})`);
    print('    ("other" and the old names are usually harmless leftovers of the upgrade)');
}

async function legacyGroups() {
    const groups = await all('SELECT id, permissions FROM permission_groups ORDER BY id');
    const assigned = await all('SELECT group_id, COUNT(*) AS n FROM xt_user_permission_groups GROUP BY group_id');
    const known = knownKeys();
    groups.forEach(group => {
        let keys = [];
        try {
            keys = Object.entries(JSON.parse(group.permissions))
                .filter(([key]) => known.has(key)).map(([key, value]) => `${key}=${Number(value)}`);
        } catch {
            keys = ['unreadable'];
        }
        const count = assigned.find(a => a.group_id === group.id);
        print(`  group ${group.id}: ${count ? count.n : 0} account(s), ${list(keys)}`);
    });
}

const PRINTABLE_SETTINGS = [
    'alarmingArchiveAfterMinutes', 'alarmingCloseAfterMinutes', 'drivinglicenseCheckMonths', 'logretentiondays',
    'mtncAssetsDaysInFutureWindow', 'mtncRespiratoryExaminationsDaysInFutureWindow',
    'notificationDaysBeforeExpiringDrivingLicenses', 'operationDeletionDays', 'operationDeletionEnabled',
    'operationRetentionDays', 'operationRetentionEnabled', 'webuiSecurityLevel',
];
const HIDDEN_SETTINGS = [
    'externalfqdn', 'externalip', 'githubPassword', 'instancename', 'notificationRoleAdminNotifications',
    'notificationRoleExpiringDrivingLicenses', 'notificationRoleRespiratory', 'serveruuid', 'sslStorePath',
    'wallboardORAPIKey',
];
const isSet = (value) => value === undefined || value === null || value === '' ? 'empty' : 'set';
const isPlain = (value) => /^(\d{1,6}|true|false)$/i.test(String(value));

async function settings() {
    let other = 0;
    for (const { keyword, value } of await all('SELECT keyword, value FROM configuration ORDER BY keyword')) {
        if (PRINTABLE_SETTINGS.includes(keyword)) {
            print(`  ${keyword}: ${isPlain(value) ? value : isSet(value)}`);
        } else if (HIDDEN_SETTINGS.includes(keyword)) {
            print(`  ${keyword}: ${isSet(value)}`);
        } else {
            other++;
        }
    }
    print(`  other settings (not shown): ${other}`);
}

const SHIPPED_PLUGINS = [
    'alamos', 'alarmiatormobile', 'backuprobot', 'divera247', 'dsrs', 'dyndnss', 'externalip', 'httpgeneric', 'icalimport',
    'katsys', 'katsysproxy', 'mailsender', 'mpfeuerels', 'mqttlocations', 'releaseradar', 'rescuetablet', 'restapi', 'serialid',
    'sms77io', 'sms77iovoice', 'spaceport', 'textparser', 'wallboard', 'webhook',
];
const SHIPPED_PLUGIN_FOLDERS = [
    'inbound/alamos', 'inbound/api', 'inbound/externalip', 'inbound/icalimporter', 'inbound/katsys',
    'inbound/mqttlocation', 'inbound/pocsagfme', 'inbound/releaseradar', 'inbound/textparser', 'outbound/alarmiator',
    'outbound/backuprobot', 'outbound/divera247', 'outbound/dsrs', 'outbound/dyndnss', 'outbound/httpgeneric',
    'outbound/katsysproxy', 'outbound/mailsender', 'outbound/mpfeuerels', 'outbound/rescuetablet',
    'outbound/sms77io', 'outbound/spaceport', 'outbound/voicedial', 'outbound/wallboard', 'outbound/webhook',
];

function manifests() {
    const found = new Map();
    for (const folder of SHIPPED_PLUGIN_FOLDERS) {
        try {
            const manifest = JSON.parse(fs.readFileSync(path.resolve('plugins', folder, 'manifest.json'), 'utf8'));
            if (SHIPPED_PLUGINS.includes(manifest.namespace)) found.set(manifest.namespace, manifest);
        } catch {
        }
    }
    return found;
}

function fieldValue(field, value) {
    if (value === undefined) return 'not changed';
    if (field.type === 'boolean' && /^(true|false)$/i.test(String(value))) return String(value);
    if (/port$/i.test(field.fieldname) && /^\d{1,5}$/.test(String(value))) return String(value);
    return isSet(value);
}

const LEGACY_PLUGINS = ['alarmdepesche', 'fcm', 'ilsfax', 'mqttclient', 'sendemail'];

async function plugins() {
    const known = manifests();
    const rows = await all('SELECT namespace, version, state, plgtype, configstore FROM pluginstore ORDER BY namespace');
    let unknown = 0;
    for (const row of rows) {
        const manifest = known.get(row.namespace);
        const state = row.state === 1 ? 'ACTIVE' : 'inactive';
        if (!manifest && LEGACY_PLUGINS.includes(row.namespace)) {
            print(`  ${row.namespace} (old entry without plugin folder): ${state}`);
            continue;
        }
        if (!manifest) {
            print(`  custom or removed plugin ${++unknown}: ${state}`);
            continue;
        }
        const version = /^\d+(\.\d+){1,3}$/.test(row.version) ? row.version : 'unknown';
        print(`  ${manifest.namespace} (${manifest.plgtype}, ${version}): ${state}`);
        let stored = [];
        try {
            stored = JSON.parse(row.configstore).fields || [];
        } catch {
            print('    configuration unreadable');
        }
        for (const field of manifest.configstore?.fields || []) {
            const value = stored.find(f => f.fieldname === field.fieldname)?.value;
            print(`    ${field.fieldname}: ${fieldValue(field, value)}`);
        }
    }
}

async function processes() {
    if (!fs.existsSync('/proc/self/cmdline')) {
        print('  only available on Linux');
        return;
    }
    const root = process.cwd();
    let count = 0;
    for (const pid of fs.readdirSync('/proc').filter(name => /^\d+$/.test(name) && Number(name) !== process.pid)) {
        let args, status, cwd = root;
        try {
            args = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0').filter(Boolean);
            status = fs.readFileSync(`/proc/${pid}/status`, 'utf8');
        } catch {
            continue;
        }
        if (!/(^|\/)node(js)?$/.test(args[0] || '')) continue;
        try {
            cwd = fs.readlinkSync(`/proc/${pid}/cwd`);
        } catch {
        }
        const script = args.slice(1).map(a => path.resolve(cwd, a))
            .map(file => path.relative(root, file))
            .find(file => (file === 'app.js' || /^models\/\w+\.js$/.test(file)
                || SHIPPED_PLUGIN_FOLDERS.some(folder => file.startsWith(`plugins/${folder}/`) && /\/(app|base|index|service)\.js$/.test(file)))
                && fs.existsSync(path.join(root, file)));
        const memory = /VmRSS:\s+(\d+)/.exec(status);
        print(`  pid ${pid} (parent ${/PPid:\s+(\d+)/.exec(status)?.[1]}): ${script || 'other script'}, `
            + `${memory ? Math.round(memory[1] / 1024) : '?'} MB`);
        count++;
    }
    print(`  node processes: ${count}${count ? '' : ' (server not running, or this is a one-off container)'}`);
}

async function main() {
    print('ALARMiator server analysis');
    print(`created: ${new Date().toISOString()}`);
    await section('Environment', environment);
    await section('System load and storage', system);
    await section('Running node processes', processes);

    const file = path.resolve('store/coredatabase.db');
    await section('Database', async () => {
        const sqlite3 = load('sqlite3');
        db = await new Promise((resolve, reject) => {
            const d = new sqlite3.Database(file, sqlite3.OPEN_READONLY, err => err ? reject(err) : resolve(d));
        });
        db.configure('busyTimeout', 10000);
        await database(file);
    });
    if (db) {
        await section('Migrations', migrations);
        await section('Table sizes (rows)', tableSizes);
        await section('Server settings', settings);
        await section('Plugins', plugins);
        await section('Organizations', organizations);
        await section('Accounts', accounts);
        await section('User rights', rights);
        await section('Permission groups of the old release', legacyGroups);
        await new Promise(resolve => db.close(resolve));
    }
    print();
    print('End of report');
}

main().catch(err => { console.error(err.code || err.message); process.exitCode = 1; });
