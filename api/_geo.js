'use strict';
/* 独立模块（geo230b）：服务器上的 api/_lib.js 有一份 OVH 专用的覆盖版本（shared/overrides），部署时会盖掉仓库里的 _lib.js，
   所以 IP → 国家放在这个单独文件里，admin.js 直接 require，不依赖 _lib 的版本。 */
/* 2026-12-02 · IP → 国家（geo230）。服务器从 Vercel 搬到 OVH 之后，x-vercel-ip-country 头没有了，后台「地区」一直是空的。
   改成本地查表：DB-IP 免费国家库（dbip-country-lite，CC BY 4.0，每月更新），放在 /opt/miru/shared/geo/ 下，
   第一次用到时读进内存（IPv4 精确；IPv6 按前 48 位查），之后每次查询是二分查找，不发任何外部请求。没有库文件时返回空，不影响别的功能。 */
let _geo = null;
function geoV4(ip) { const m = String(ip).trim().split('.'); if (m.length !== 4) return null; let n = 0; for (const x of m) { const v = Number(x); if (!(v >= 0 && v <= 255) || x === '') return null; n = n * 256 + v; } return n; }
function geoV6(ip) {
  ip = String(ip).trim().toLowerCase(); if (!ip.includes(':')) return null;
  const sp = ip.split('::'); if (sp.length > 2) return null;
  const hs = sp[0] ? sp[0].split(':') : [], ts = sp.length === 2 ? (sp[1] ? sp[1].split(':') : []) : null;
  const parts = ts === null ? hs : hs.concat(Array(Math.max(0, 8 - hs.length - ts.length)).fill('0'), ts);
  if (parts.length !== 8) return null;
  let n = 0; for (let i = 0; i < 3; i++) { const v = parseInt(parts[i] || '0', 16); if (!(v >= 0 && v <= 65535)) return null; n = n * 65536 + v; }
  return n;
}
function geoLoad() {
  if (_geo !== null) return _geo;
  _geo = false;
  try {
    const fs = require('fs'), zlib = require('zlib');
    const cands = [process.env.MIRU_GEO_CSV, '/opt/miru/shared/geo/dbip-country-lite.csv', '/opt/miru/shared/geo/dbip-country-lite.csv.gz'].filter(Boolean);
    const p = cands.find(f => { try { return fs.statSync(f).isFile(); } catch (_) { return false; } });
    if (!p) return _geo;
    let buf = fs.readFileSync(p); if (/\.gz$/.test(p)) buf = zlib.gunzipSync(buf);
    const s4 = [], e4 = [], c4 = [], s6 = [], e6 = [], c6 = [];
    for (const line of buf.toString('utf8').split('\n')) {
      const a = line.split(','); if (a.length < 3) continue;
      const cc = a[2].trim().replace(/"/g, '').toUpperCase(); if (!cc || cc === 'ZZ') continue;
      const s0 = a[0].replace(/"/g, ''), e0 = a[1].replace(/"/g, '');
      if (s0.includes(':')) { const s = geoV6(s0), e = geoV6(e0); if (s != null && e != null) { s6.push(s); e6.push(e); c6.push(cc); } }
      else { const s = geoV4(s0), e = geoV4(e0); if (s != null && e != null) { s4.push(s); e4.push(e); c4.push(cc); } }
    }
    _geo = { s4: Float64Array.from(s4), e4: Float64Array.from(e4), c4, s6: Float64Array.from(s6), e6: Float64Array.from(e6), c6 };
  } catch (_) { _geo = false; }
  return _geo;
}
function geoFind(S, E, C, x) { let lo = 0, hi = S.length - 1, best = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (S[m] <= x) { best = m; lo = m + 1; } else hi = m - 1; } return best >= 0 && E[best] >= x ? C[best] : ''; }
function geo(ip) {
  ip = String(ip || '').trim(); if (!ip) return '';
  const g = geoLoad(); if (!g) return '';
  if (ip.startsWith('::ffff:') && ip.includes('.')) ip = ip.slice(7);
  if (ip.includes(':')) { const x = geoV6(ip); return x == null ? '' : geoFind(g.s6, g.e6, g.c6, x); }
  const x = geoV4(ip); return x == null ? '' : geoFind(g.s4, g.e4, g.c4, x);
}
const geoReady = () => !!geoLoad();
module.exports = { geo, geoReady };
