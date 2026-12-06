import { afterAll, beforeAll, expect, it } from 'vitest';
import { criarApiDeTeste } from './apoio/api.js';

let t: Awaited<ReturnType<typeof criarApiDeTeste>>;
beforeAll(async () => { t = await criarApiDeTeste(); });
afterAll(() => t.fechar());

it('responde 404 para rota inexistente', async () => {
  const r = await t.api.get('/api/nao-existe');
  expect(r.status).toBe(404);
  expect(r.headers['x-powered-by']).toBeUndefined();
});

it('responde 400 para JSON malformado, sem expor detalhes', async () => {
  const r = await t.api.post('/api/materiais').type('json').send('{"descricao":');
  expect(r.status).toBe(400);
  expect(r.body).toEqual({ mensagem: 'Requisição inválida.' });
});
