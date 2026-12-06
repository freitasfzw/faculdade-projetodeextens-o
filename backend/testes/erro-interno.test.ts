import request from 'supertest';
import { expect, it, vi } from 'vitest';
import { criarApp } from '../src/app.js';

it.each([
  ['get', '/api/materiais', undefined],
  ['post', '/api/responsaveis', { nome: 'Fulano', identificacao_funcional: 'F-1' }],
  ['put', '/api/materiais/1/responsavel', { id_responsavel: 1 }],
] as const)('falha do banco em %s %s não expõe detalhes internos', async (metodo, rota, corpo) => {
  const registro = vi.spyOn(console, 'error').mockImplementation(() => {});
  const app = criarApp({ query: () => Promise.reject(new Error('senha do banco incorreta')) });
  const r = await request(app)[metodo](rota).send(corpo);
  expect(r.status).toBe(500);
  expect(r.body).toEqual({ mensagem: 'Erro interno. Tente novamente.' });
  expect(registro).toHaveBeenCalledOnce();
  registro.mockRestore();
});
