// Gives one account full rights on every organization, activates it and makes it a superuser. The superuser flag
// is what gives it the rights to other organizations.
// Run it from the folder with docker-compose.yml:
//   docker compose exec -T -u alarmiator alarmiator_service node - <username> < recover-admin.js
//       shows what would change
//   docker compose exec -T -u alarmiator alarmiator_service node - <username> --apply < recover-admin.js
//       backs up the database (into store/, contains password hashes: delete it afterwards), then changes it
// Without Docker, from the server folder: node - <username> [--apply] < recover-admin.js
const path = require('path');
const fs = require('fs');
const load = (name) => require(require.resolve(name, { paths: [process.cwd()] }));

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const username = args.find(a => !a.startsWith('--'));

async function main() {
    if (!username) throw new Error('Usage: node - <username> [--apply]');
    const sqlite3 = load('sqlite3');
    const { GROUPS_ARRAY, LEVELS } = load('./utils/permissions');
    const file = path.resolve('store/coredatabase.db');
    if (!fs.existsSync(file)) throw new Error(`No database at ${file}`);

    const db = await new Promise((resolve, reject) => {
        const d = new sqlite3.Database(file, sqlite3.OPEN_READWRITE, err => err ? reject(err) : resolve(d));
    });
    db.configure('busyTimeout', 10000);
    const all = (sql, p = []) => new Promise((res, rej) => db.all(sql, p, (e, r) => e ? rej(e) : res(r)));
    const run = (sql, p = []) => new Promise((res, rej) => db.run(sql, p, e => e ? rej(e) : res()));

    const users = await all('SELECT id, username, superuser, state FROM users WHERE username = ? COLLATE NOCASE', [username]);
    if (users.length !== 1) {
        const names = (await all('SELECT username FROM users WHERE superuser = 1')).map(u => u.username);
        throw new Error(`No user "${username}". Current superusers: ${names.join(', ') || 'none'}`);
    }
    const user = users[0];
    const orgs = await all('SELECT id, name FROM organizations');
    const current = await all('SELECT orgId, permissionGroup, level FROM user_org_permissions WHERE userId = ?', [user.id]);
    const levels = new Map(current.map(p => [`${p.orgId}:${p.permissionGroup}`, p.level]));
    const missing = [];
    for (const org of orgs) {
        for (const group of GROUPS_ARRAY) {
            if ((levels.get(`${org.id}:${group}`) || 0) < LEVELS.DELETE) missing.push([org.id, group]);
        }
    }

    console.log(`Account: ${user.username} (id ${user.id}, superuser ${user.superuser}, state ${user.state})`);
    console.log(`Organizations: ${orgs.length}. Rights to add or raise: ${missing.length}`);
    if (!apply) {
        console.log('Nothing changed. Run again with --apply to change it.');
    } else {
        const backup = path.resolve(`store/coredatabase.before-admin-recovery-${Date.now()}.db`);
        await run('VACUUM INTO ?', [backup]);
        fs.chmodSync(backup, 0o600);
        console.log(`Backup: ${backup}`);
        await run('BEGIN IMMEDIATE');
        try {
            await run('UPDATE users SET superuser = 1, state = 1 WHERE id = ?', [user.id]);
            for (const [orgId, group] of missing) {
                await run('INSERT OR REPLACE INTO user_org_permissions (userId, orgId, permissionGroup, level) VALUES (?, ?, ?, ?)',
                    [user.id, orgId, group, LEVELS.DELETE]);
            }
            await run('COMMIT');
        } catch (err) {
            await run('ROLLBACK');
            throw err;
        }
        console.log('Done. Log out and in again.');
    }
    await new Promise(res => db.close(res));
}

main().catch(err => { console.error(err.message); process.exitCode = 1; });
