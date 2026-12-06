import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { criarApiDeTeste } from './apoio/api.js';

let t: Awaited<ReturnType<typeof criarApiDeTeste>>;
beforeAll(async () => {
  t = await criarApiDeTeste();
  await t.api.post('/api/materiais').send({
    descricao: 'Cadeira', quantidade: 1, localizacao: 'Sala 1', estado_conservacao: 'Bom',
  });
  for (const n of [1, 2]) {
    await t.api.post('/api/responsaveis').send({ nome: `Pessoa ${n}`, identificacao_funcional: `F-${n}` });
  }
});
afterAll(() => t.fechar());

const associar = (material: number, corpo: object) =>
  t.api.put(`/api/materiais/${material}/responsavel`).send(corpo);

describe('RF-04: associação de responsável', () => {
  it('associa e depois substitui o responsável atual', async () => {
    expect((await associar(1, { id_responsavel: 1 })).body.nome_responsavel).toBe('Pessoa 1');
    expect((await associar(1, { id_responsavel: 2 })).body.nome_responsavel).toBe('Pessoa 2');
  });

  it('recusa registros não cadastrados', async () => {
    expect((await associar(99, { id_responsavel: 1 })).body.mensagem).toBe('Material não encontrado.');
    expect((await associar(1, { id_responsavel: 99 })).body.mensagem).toBe('Responsável não encontrado.');
    expect((await t.api.get('/api/materiais/1')).body.id_responsavel).toBe(2);
  });

  it('recusa requisição sem responsável', async () => {
    expect((await associar(1, {})).status).toBe(400);
  });
});
