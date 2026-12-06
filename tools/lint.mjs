// Lightweight static checks for recurring coding errors in index.html (no dependencies, no runtime code):
//   1. the script compiles;  2. assignment to a `const` (incl. destructured consts) in its own or an enclosing scope;
//   3. a `//` comment that swallowed code on the same line;  4. calls with more arguments than the function declares (top-level functions),
//   (fewer is not reported: optional parameters are common);  5. sw.js VERSION matches the literal in tools/offline-test.mjs;  6. `debugger` left in.
// Heuristic by design (tokenizer, not a full parser): errors fail the run; warnings are for review.  Usage: node tools/lint.mjs [file]
import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const file = process.argv[2] || 'index.html', html = readFileSync(file, 'utf8'), m = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)], code = m[m.length - 1][1];
const off = html.slice(0, html.indexOf(code)).split('\n').length - 1, errs = [], warns = [];
const err = (l, msg) => errs.push(`line ${l + off}: ${msg}`), warn = (l, msg) => warns.push(`line ${l + off}: ${msg}`);
try { new vm.Script(code); } catch (e) { err(1, 'does not compile: ' + e.message); }
// ---- tokenizer (strings, template literals, comments, regex literals skipped; line numbers kept)
const T = []; let i = 0, line = 1; const n = code.length, prevIsValue = () => { const t = T[T.length - 1]; return t && (t.k === 'id' && !/^(return|typeof|case|in|of|new|delete|void|throw|else|do|yield|await)$/.test(t.v) || t.k === 'num' || t.v === ')' || t.v === ']' || t.v === '}'); };
while (i < n) {
  const c = code[i];
  if (c === '\n') { line++; i++; continue; } if (/\s/.test(c)) { i++; continue; }
  if (c === '/' && code[i + 1] === '/') { const e = code.indexOf('\n', i), cm = code.slice(i + 2, e < 0 ? n : e); const sw = cm.match(/\b[A-Za-z_$][\w$]*\.[A-Za-z_$][\w$]*\([^()]*\);\s+[A-Za-z_$][\w$.]*\(/); if (sw && /;\s*$|;\s+\S/.test(cm) && (cm.match(/;/g) || []).length >= 2) warn(line, 'comment may have swallowed code: ' + cm.trim().slice(0, 90)); i = e < 0 ? n : e; continue; }
  if (c === '/' && code[i + 1] === '*') { const e = code.indexOf('*/', i + 2); for (const ch of code.slice(i, e + 2)) if (ch === '\n') line++; i = e + 2; continue; }
  if (c === '"' || c === "'") { let j = i + 1; while (j < n && code[j] !== c) { if (code[j] === '\\') j++; j++; } T.push({ k: 'str', v: 's', l: line }); i = j + 1; continue; }
  if (c === '`') { let j = i + 1, d = 0; while (j < n) { if (code[j] === '\\') { j += 2; continue; } if (code[j] === '\n') line++; if (code[j] === '`' && d === 0) break; if (code[j] === '$' && code[j + 1] === '{') { d++; j += 2; continue; } if (code[j] === '}' && d > 0) d--; j++; } T.push({ k: 'str', v: 't', l: line }); i = j + 1; continue; }
  if (c === '/' && !prevIsValue()) { let j = i + 1, cls = false; while (j < n && (code[j] !== '/' || cls)) { if (code[j] === '\\') j++; else if (code[j] === '[') cls = true; else if (code[j] === ']') cls = false; j++; } j++; while (/[a-z]/.test(code[j] || '')) j++; T.push({ k: 're', v: 'r', l: line }); i = j; continue; }
  if (/[A-Za-z_$]/.test(c)) { let j = i + 1; while (/[\w$]/.test(code[j] || '')) j++; T.push({ k: 'id', v: code.slice(i, j), l: line }); i = j; continue; }
  if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(code[i + 1] || ''))) { let j = i + 1; while (/[\w.]/.test(code[j] || '') && !(code[j] === '.' && code[j + 1] === '.')) j++; T.push({ k: 'num', v: 'n', l: line }); i = j; continue; }
  const ops = ['>>>=', '...', '===', '!==', '**=', '<<=', '>>=', '>>>', '&&=', '||=', '??=', '=>', '==', '!=', '<=', '>=', '&&', '||', '??', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '++', '--', '**', '<<', '>>', '?.'];
  const op = ops.find(o => code.startsWith(o, i)) || c; T.push({ k: 'op', v: op, l: line }); i += op.length;
}
// ---- scopes: const / let / param tracking and assignment-to-const detection
const declEq = new Set(), KW = /^(if|for|while|switch|catch|function|return|typeof)$/; const scopes = [{ v: new Map() }]; let pending = null;
const matchOpen = (idx) => { let d = 0; for (let j = idx; j >= 0; j--) { if (T[j].v === ')') d++; else if (T[j].v === '(') { d--; if (!d) return j; } } return -1; };
const patternIds = (a, b) => { const o = []; for (let j = a; j < b; j++) if (T[j].k === 'id' && T[j + 1] && T[j + 1].v !== ':' && !/^(const|let|var|of|in)$/.test(T[j].v) && T[j - 1] && T[j - 1].v !== '.') o.push(T[j].v); return o; };
const declare = (names, kind) => { const sc = scopes[scopes.length - 1]; for (const nm of names) sc.v.set(nm, kind); };
for (let t = 0; t < T.length; t++) {
  const tk = T[t];
  if (tk.v === '{' && tk.k === 'op') { const sc = { v: new Map() }; scopes.push(sc);
    if (T[t - 1] && T[t - 1].v === ')') { const o = matchOpen(t - 1); if (o > 0 && (T[o - 1].k === 'id' && !KW.test(T[o - 1].v) || (T[o - 1].v === 'function') || T[o - 2] && T[o - 2].v === 'function')) { for (let j = o + 1; j < t - 1; j++) if (T[j].k === 'id' && T[j - 1].v !== '.' && T[j + 1] && /[,)=\]]/.test(T[j + 1].v)) sc.v.set(T[j].v, 'param'); } }
    continue; }
  if (tk.v === '}' && tk.k === 'op') { if (scopes.length > 1) scopes.pop(); continue; }
  if (tk.k === 'id' && (tk.v === 'const' || tk.v === 'let' || tk.v === 'var') && T[t - 1] && T[t - 1].v !== '.') {
    const kind = tk.v === 'const' ? 'const' : 'let'; let j = t + 1, depth = 0, seg = true, names = [], needEq = false;
    for (; j < T.length; j++) { const x = T[j];
      if (/^[(\[{]$/.test(x.v) && x.k === 'op') depth++; else if (/^[)\]}]$/.test(x.v) && x.k === 'op') { if (depth === 0) break; depth--; }
      if (depth === 0 && x.v === ';' && x.k === 'op') break;
      if (depth === 0 && (x.v === 'of' || x.v === 'in') && x.k === 'id') break;
      if (depth === 0 && needEq && x.v === '=' && x.k === 'op') { declEq.add(j); needEq = false; }
      if (seg && x.k === 'id') { names.push(x.v); seg = false; needEq = true; }
      else if (seg && x.v === '[' && x.k === 'op') { let d2 = 0, k2 = j; for (; k2 < T.length; k2++) { if (T[k2].v === '[') d2++; else if (T[k2].v === ']') { d2--; if (!d2) break; } } names.push(...patternIds(j, k2)); seg = false; needEq = true; j = k2; }
      if (depth === 0 && x.v === ',' && x.k === 'op') seg = true;
    }
    declare(names, kind); t = t; continue; }
  if (tk.k === 'op' && /^(=|\+=|-=|\*=|\/=|%=|\*\*=|<<=|>>=|>>>=|&=|\|=|\^=|&&=|\|\|=|\?\?=|\+\+|--)$/.test(tk.v)) {
    if (declEq.has(t)) continue; const prev = T[t - 1], next = T[t + 1]; let id = null;
    if (tk.v === '++' || tk.v === '--') { if (prev && prev.k === 'id' && T[t - 2] && T[t - 2].v !== '.') id = prev; else if (next && next.k === 'id' && !(T[t - 1] && (T[t - 1].k === 'id' || T[t - 1].v === ')' || T[t - 1].v === ']'))) id = next; }
    else if (prev && prev.k === 'id' && !(T[t - 2] && (T[t - 2].v === '.' || T[t - 2].v === '?.'))) id = prev;
    if (id) { for (let s = scopes.length - 1; s >= 0; s--) { const k = scopes[s].v.get(id.v); if (k) { if (k === 'const' && !(T[t - 2] && /^(const|let|var)$/.test(T[t - 2].v))) { const isDecl = T[t - 2] && /^(,)$/.test(T[t - 2].v) && false; if (!isDecl) err(id.l, `assignment to const '${id.v}'`); } break; } } }
  }
}
// ---- calls with the wrong number of arguments (top-level functions)
const sigs = new Map(); const fnRe = /^function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/gm; let fm; while ((fm = fnRe.exec(code))) { const ps = fm[2].split(',').map(x => x.trim()).filter(Boolean); sigs.set(fm[1], { max: ps.some(p => p.startsWith('...')) ? 99 : ps.length, req: ps.filter(p => !p.includes('=') && !p.startsWith('...')).length }); }
for (let t = 0; t < T.length - 1; t++) { const tk = T[t]; if (tk.k !== 'id' || !sigs.has(tk.v) || T[t + 1].v !== '(' || (T[t - 1] && (T[t - 1].v === '.' || T[t - 1].v === 'function'))) continue;
  let d = 0, args = 0, any = false, j = t + 1; for (; j < T.length; j++) { const x = T[j]; if (/^[(\[{]$/.test(x.v) && x.k === 'op') d++; else if (/^[)\]}]$/.test(x.v) && x.k === 'op') { d--; if (d === 0) break; } else if (d === 1 && x.v === ',' && x.k === 'op') args++; if (d >= 1 && !(j === t + 1)) any = true; }
  const cnt = any ? args + 1 : 0, sg = sigs.get(tk.v); if (cnt > sg.max) err(tk.l, `${tk.v}() called with ${cnt} arguments, declares ${sg.max}`); }       // (fewer arguments are normal: optional parameters are rarely given defaults here)
code.split('\n').forEach((l, k) => { if (/\bdebugger\b/.test(l) && !/['"`]/.test(l)) err(k + 1, 'debugger statement'); });
// ---- release rule: sw.js VERSION == offline-test literal
try { const sw = readFileSync('sw.js', 'utf8').match(/VERSION\s*=\s*'([^']+)'/), ot = readFileSync('tools/offline-test.mjs', 'utf8').match(/swv: '([^']+)'/), ot2 = readFileSync('tools/offline-test.mjs', 'utf8').match(/replace\("'([^']+)'"/);
  if (!sw || !ot || sw[1] !== ot[1] || (ot2 && ot2[1] !== sw[1])) errs.push(`version mismatch: sw.js ${sw && sw[1]} vs offline-test ${ot && ot[1]}/${ot2 && ot2[1]}`); else console.log('version ' + sw[1] + ' consistent'); } catch (e) { warns.push('version check skipped: ' + e.message); }
console.log(`${file}: ${T.length} tokens, ${sigs.size} top-level functions`); for (const w of warns) console.log('WARN  ' + w); for (const e of errs) console.log('ERROR ' + e);
console.log(`${errs.length} error(s), ${warns.length} warning(s)`); process.exit(errs.length ? 1 : 0);
