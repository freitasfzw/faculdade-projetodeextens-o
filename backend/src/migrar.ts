import pg from 'pg';
import { lerAmbiente } from './config/ambiente.js';
import type { Banco } from './persistencia/banco.js';
import { aplicarMigracoes } from './persistencia/migracoes.js';

const cliente = new pg.Client({ connectionString: lerAmbiente().DATABASE_URL });
await cliente.connect();
try {
  const novas = await aplicarMigracoes(cliente as Banco, (sql) => cliente.query(sql));
  console.log(novas.length ? `Migrações aplicadas: ${novas.join(', ')}` : 'Banco já atualizado.');
} finally {
  await cliente.end();
}
