import fs from 'fs/promises';

const file = process.argv[2] || 'mocha-report.json';
const raw = await fs.readFile(file, 'utf8');
const report = JSON.parse(raw);

const totalMs = report.stats?.duration ?? null;
console.log(`Total test run time: ${totalMs ?? 'N/A'} ms (${totalMs ? (totalMs/1000).toFixed(2)+' s' : 'N/A'})`);

const tests = report.tests || [];
if (tests.length) {
  tests.sort((a, b) => (b.duration || 0) - (a.duration || 0));
  console.log('\nTop 10 slowest tests:');
  tests.slice(0, 10).forEach(t => {
    console.log(`${String(t.duration || 0).padStart(6)} ms  -  ${t.fullTitle}`);
  });
} else {
  console.log('No individual test data found in report.');
}