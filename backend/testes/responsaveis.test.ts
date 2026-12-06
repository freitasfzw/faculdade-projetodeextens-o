import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { criarApiDeTeste } from './apoio/api.js';

let t: Awaited<ReturnType<typeof criarApiDeTeste>>;
beforeAll(async () => { t = await criarApiDeTeste(); });
afterAll(() => t.fechar());

describe('RF-03: cadastro de responsáveis', () => {
  it('cadastra como ativo por padrão e lista', async () => {
    const r = await t.api.post('/api/responsaveis').send({ nome: ' Fulano ', identificacao_funcional: 'F-001' });
    expect(r.status).toBe(201);
    expect(r.body).toEqual({
      id_responsavel: 1, nome: 'Fulano', identificacao_funcional: 'F-001', situacao: 'ativo',
    });
    expect((await t.api.get('/api/responsaveis')).body).toEqual([r.body]);
  });

  it('recusa identificação funcional duplicada', async () => {
    const r = await t.api.post('/api/responsaveis').send({ nome: 'Beltrano', identificacao_funcional: 'F-001' });
    expect(r.status).toBe(409);
    expect(r.body.campos).toHaveProperty('identificacao_funcional');
  });

  it('recusa campos obrigatórios vazios e situação desconhecida', async () => {
    const r = await t.api.post('/api/responsaveis').send({ nome: '   ', situacao: 'outra' });
    expect(r.status).toBe(400);
    expect(Object.keys(r.body.campos).sort()).toEqual(['identificacao_funcional', 'nome', 'situacao']);
  });

  it('recusa requisição sem corpo', async () => {
    expect((await t.api.post('/api/responsaveis')).status).toBe(400);
  });
});
