import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { criarBancoDeTeste } from './apoio/banco.js';

let bd: Awaited<ReturnType<typeof criarBancoDeTeste>>;
beforeAll(async () => { bd = await criarBancoDeTeste(); });
afterAll(() => bd.fechar());

const inserirMaterial = (quantidade: number, responsavel: number | null = null) =>
  bd.banco.query(
    `INSERT INTO materiais (descricao, quantidade, localizacao, estado_conservacao, id_responsavel)
     VALUES ('Cadeira', $1, 'Sala 1', 'Bom', $2)`,
    [quantidade, responsavel],
  );

describe('esquema do banco', () => {
  it('não reaplica migrações já registradas', async () => {
    expect(await bd.migrar()).toEqual([]);
  });

  it('aceita quantidade positiva e recusa zero ou negativa', async () => {
    await expect(inserirMaterial(1)).resolves.toBeDefined();
    await expect(inserirMaterial(0)).rejects.toMatchObject({ code: '23514' });
    await expect(inserirMaterial(-1)).rejects.toMatchObject({ code: '23514' });
  });

  it('recusa identificação funcional duplicada', async () => {
    const inserir = () =>
      bd.banco.query(`INSERT INTO responsaveis (nome, identificacao_funcional) VALUES ('Fulano', 'F-1')`);
    await inserir();
    await expect(inserir()).rejects.toMatchObject({ code: '23505' });
  });

  it('recusa associação com responsável inexistente', async () => {
    await expect(inserirMaterial(1, 999)).rejects.toMatchObject({ code: '23503' });
  });
});
