// Simple test runner for ts-array-utils (plain JS, no build needed)

const { chunk, flatten, groupBy, zip, unzip, unique, partition } = await import('../src/index.ts').catch(() =>
  import('../dist/index.js')
);

let pass = 0, fail = 0;
const ok = (cond, msg) => cond ? (pass++, console.log('PASS', msg)) : (fail++, console.error('FAIL', msg));

// chunk
ok(JSON.stringify(chunk([1,2,3,4,5], 2)) === '[[1,2],[3,4],[5]]', 'chunk');
try { chunk([], 0); fail++; } catch { pass++; } // chunk throws on size=0

// flatten
ok(JSON.stringify(flatten([1,[2,[3]],4])) === '[1,2,3,4]', 'flatten nested');

// groupBy
const g = groupBy(['one','two','three'], s => s.length);
ok(JSON.stringify(g[3].sort()) === '["one","two"]', 'groupBy length 3');
ok(JSON.stringify(g[5]) === '["three"]', 'groupBy length 5');

// zip / unzip
ok(JSON.stringify(zip([1,2],[3,4])) === '[[1,3],[2,4]]', 'zip');
const [as, bs] = unzip([[1,'a'],[2,'b']]);
ok(JSON.stringify(as) === '[1,2]' && JSON.stringify(bs) === '["a","b"]', 'unzip');

// unique
ok(JSON.stringify(unique([1,2,2,3,1])) === '[1,2,3]', 'unique primitives');
const items = [{id:1},{id:2},{id:1}];
ok(unique(items, x => x.id).length === 2, 'unique by key');

// partition
const [evens, odds] = partition([1,2,3,4,5], n => n % 2 === 0);
ok(JSON.stringify(evens) === '[2,4]', 'partition evens');
ok(JSON.stringify(odds) === '[1,3,5]', 'partition odds');

console.log(\`\n\${pass} passed, \${fail} failed\`);
if (fail) process.exit(1);
