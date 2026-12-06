import type { Banco } from './banco.js';

export interface Material {
  id_material: number;
  descricao: string;
  quantidade: number;
  localizacao: string;
  estado_conservacao: string;
  data_cadastro: string;
  id_responsavel: number | null;
  nome_responsavel: string | null;
}
export type NovoMaterial = Pick<
  Material,
  'descricao' | 'quantidade' | 'localizacao' | 'estado_conservacao'
>;

// A data sai como texto (AAAA-MM-DD) para não mudar de dia por fuso horário.
const CONSULTA = `
  SELECT m.id_material, m.descricao, m.quantidade, m.localizacao, m.estado_conservacao,
         to_char(m.data_cadastro, 'YYYY-MM-DD') AS data_cadastro,
         m.id_responsavel, r.nome AS nome_responsavel
    FROM materiais m
    LEFT JOIN responsaveis r ON r.id_responsavel = m.id_responsavel`;

export const criarRepositorioDeMateriais = (banco: Banco) => ({
  async inserir(m: NovoMaterial): Promise<number> {
    const { rows } = await banco.query<{ id_material: number }>(
      `INSERT INTO materiais (descricao, quantidade, localizacao, estado_conservacao)
       VALUES ($1, $2, $3, $4) RETURNING id_material`,
      [m.descricao, m.quantidade, m.localizacao, m.estado_conservacao],
    );
    return rows[0]!.id_material;
  },

  async listar(): Promise<Material[]> {
    const { rows } = await banco.query<Material>(`${CONSULTA} ORDER BY m.descricao, m.id_material`);
    return rows;
  },

  async buscar(id: number): Promise<Material | undefined> {
    const { rows } = await banco.query<Material>(`${CONSULTA} WHERE m.id_material = $1`, [id]);
    return rows[0];
  },

  async associarResponsavel(idMaterial: number, idResponsavel: number): Promise<void> {
    await banco.query('UPDATE materiais SET id_responsavel = $2 WHERE id_material = $1', [
      idMaterial,
      idResponsavel,
    ]);
  },
});
