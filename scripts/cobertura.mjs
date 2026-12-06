// Roda os testes do backend e do frontend e soma as linhas cobertas dos dois.
// Uso: node scripts/cobertura.mjs
import { spawnSync } from 'node:child_process';
import { globSync, readFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

let cobertas = 0;
let total = 0;
const resumo = [];

for (const projeto of ['backend', 'frontend']) {
  const pasta = fileURLToPath(new URL(`../${projeto}`, import.meta.url));
  rmSync(`${pasta}/coverage`, { recursive: true, force: true }); // evita ler resultado antigo
  const { status } = spawnSync('npm', ['run', '-s', 'cobertura'], { cwd: pasta, stdio: 'inherit' });
  if (status !== 0) {
    console.error(`\nFALHOU: testes do ${projeto}`);
    process.exit(1);
  }
  const [arquivo] = globSync('coverage/**/coverage-summary.json', { cwd: pasta });
  const { lines } = JSON.parse(readFileSync(`${pasta}/${arquivo}`, 'utf8')).total;
  cobertas += lines.covered;
  total += lines.total;
  resumo.push(`${projeto}: ${lines.pct}% (${lines.covered}/${lines.total} linhas)`);
}

console.log(`\n${resumo.join('\n')}`);
console.log(`COBERTURA TOTAL: ${((cobertas / total) * 100).toFixed(2)}% (${cobertas}/${total} linhas)`);
