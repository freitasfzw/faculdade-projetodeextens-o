export interface NovoMaterial {
  descricao: string;
  quantidade: number;
  localizacao: string;
  estado_conservacao: string;
}

export interface Material extends NovoMaterial {
  id_material: number;
  data_cadastro: string;
  id_responsavel: number | null;
  nome_responsavel: string | null;
}

export interface NovoResponsavel {
  nome: string;
  identificacao_funcional: string;
  situacao: 'ativo' | 'inativo';
}

export interface Responsavel extends NovoResponsavel {
  id_responsavel: number;
}

export interface ErroDaApi {
  mensagem: string;
  campos?: Record<string, string>;
}
