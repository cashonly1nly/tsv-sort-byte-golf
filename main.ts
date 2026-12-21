// Sort rows by second field, numeric-aware: pad digit runs to
// 99 (max 89, padded starts '0') so text order is value order
// (leading zeros equal), other chars ASCII, run vs char by its
// first digit, prefix first; stable sort keeps equal-key order.
import fs from 'fs'
let e = process.env, i = e.MAKEFUN_INPUT_DIR || '/input', o = e.MAKEFUN_OUTPUT_DIR || '/output'
let f = fs.readdirSync(i)[0]
let r = fs.readFileSync(i + '/' + f, 'utf8').split('\n')
r.pop() // last LF
let k = x => x.split('\t')[1].replace(/\d+/g, m => m.padStart(99, 0))
r = r.map(x => [k(x), x]).sort((a, b) => (a[0] > b[0]) - (a[0] < b[0])).map(x => x[1])
fs.writeFileSync(o + '/' + f.slice(0, -3) + '.out', r.join('\n') + '\n')
