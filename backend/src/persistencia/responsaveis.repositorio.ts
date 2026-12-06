import type { Banco } from './banco.js';

export interface Responsavel {
  id_responsavel: number;
  nome: string;
  identificacao_funcional: string;
  situacao: 'ativo' | 'inativo';
}
export type NovoResponsavel = Omit<Responsavel, 'id_responsavel'>;

const COLUNAS = 'id_responsavel, nome, identificacao_funcional, situacao';

export const criarRepositorioDeResponsaveis = (banco: Banco) => ({
  async inserir(r: NovoResponsavel): Promise<Responsavel> {
    const { rows } = await banco.query<Responsavel>(
      `INSERT INTO responsaveis (nome, identificacao_funcional, situacao)
       VALUES ($1, $2, $3) RETURNING ${COLUNAS}`,
      [r.nome, r.identificacao_funcional, r.situacao],
    );
    return rows[0]!;
  },

  async listar(): Promise<Responsavel[]> {
    const { rows } = await banco.query<Responsavel>(
      `SELECT ${COLUNAS} FROM responsaveis ORDER BY nome, id_responsavel`,
    );
    return rows;
  },
});
