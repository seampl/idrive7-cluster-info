'use strict';
const fs = require('fs');
const path = require('path');
const { DIR } = require('./providers');

function createTemperatureProvider(opts) {
    const dir = opts.dir || DIR, now = opts.now || Date.now;
    const file = path.join(dir, 'cluster_centre_temps.json');
    const tmp = file + '.' + process.pid + '.tmp';
    function wanted() {
        if (!opts.enabled()) return [];
        try {
            const req = JSON.parse(fs.readFileSync(path.join(dir, 'wanted.json'), 'utf8'));
            const age = now() - req.t;
            if (typeof req.t !== 'number' || age < 0 || age >= 3000 || !Array.isArray(req.values)) return [];
            let claims = [];
            try {
                const owner = JSON.parse(fs.readFileSync(path.join(dir, 'id7_cockpit_plus.json'), 'utf8'));
                if (owner && Number.isFinite(owner.t) && now() >= owner.t && now() - owner.t < 3000 && Array.isArray(owner.claims)) claims = owner.claims;
            } catch (e) {}
            return ['gearbox', 'iat'].filter((k) => req.values.indexOf(k) >= 0 && claims.indexOf(k) < 0);
        } catch (e) { return []; }
    }
    function clear() {
        [file, tmp].forEach((f) => { try { fs.unlinkSync(f); } catch (e) { /* absent */ } });
    }
    function publish(readings) {
        const values = {};
        wanted().forEach((k) => {
            const v = readings[k];
            if (v && typeof v.c === 'number' && isFinite(v.c)) values[k] = { c: v.c };
        });
        if (!Object.keys(values).length) return clear();
        try {
            fs.writeFileSync(tmp, JSON.stringify({ v: 1, t: now(), app: 'Cluster Centre', values }), { mode: 0o644 });
            fs.renameSync(tmp, file);
        } catch (e) { clear(); }
    }
    return { wanted, publish, clear };
}
module.exports = { createTemperatureProvider };
