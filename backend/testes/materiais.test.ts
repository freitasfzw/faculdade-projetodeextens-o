import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { criarApiDeTeste } from './apoio/api.js';

let t: Awaited<ReturnType<typeof criarApiDeTeste>>;
beforeAll(async () => { t = await criarApiDeTeste(); });
afterAll(() => t.fechar());

const cadeira = { descricao: 'Cadeira', quantidade: 10, localizacao: 'Sala 1', estado_conservacao: 'Bom' };

describe('RF-01: cadastro de materiais', () => {
  it('cadastra com data e sem responsável', async () => {
    const r = await t.api.post('/api/materiais').send(cadeira);
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ ...cadeira, id_material: 1, id_responsavel: null });
    expect(r.body.data_cadastro).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it.each([0, -1, 1.5, '10', null, 2_147_483_648])('recusa quantidade %s', async (quantidade) => {
    const r = await t.api.post('/api/materiais').send({ ...cadeira, quantidade });
    expect(r.status).toBe(400);
    expect(Object.keys(r.body.campos)).toEqual(['quantidade']);
  });

  it('aponta todos os campos obrigatórios ausentes', async () => {
    const r = await t.api.post('/api/materiais').send({});
    expect(r.status).toBe(400);
    expect(Object.keys(r.body.campos).sort()).toEqual(Object.keys(cadeira).sort());
  });

  it('trata comandos SQL como texto comum', async () => {
    const descricao = "Mesa'); DROP TABLE materiais; --";
    const r = await t.api.post('/api/materiais').send({ ...cadeira, descricao });
    expect(r.status).toBe(201);
    expect(r.body.descricao).toBe(descricao);
  });
});
