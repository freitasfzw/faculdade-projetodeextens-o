import { criarApp } from './app.js';
import { lerAmbiente } from './config/ambiente.js';
import { criarPool, type Banco } from './persistencia/banco.js';

const ambiente = lerAmbiente();
const pool = criarPool(ambiente.DATABASE_URL);

const servidor = criarApp(pool as Banco).listen(ambiente.PORTA, ambiente.HOST, (erro) => {
  if (erro) throw erro;
  console.log(`API em http://${ambiente.HOST}:${ambiente.PORTA}`);
});

// O systemd encerra o serviço com SIGTERM.
for (const sinal of ['SIGTERM', 'SIGINT'] as const) {
  process.once(sinal, () => servidor.close(() => void pool.end()));
}
