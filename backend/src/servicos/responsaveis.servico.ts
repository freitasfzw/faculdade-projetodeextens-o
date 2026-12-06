import { z } from 'zod';
import { conflito, violou } from '../erros.js';
import type { Banco } from '../persistencia/banco.js';
import { criarRepositorioDeResponsaveis } from '../persistencia/responsaveis.repositorio.js';
import { texto, validar } from '../validacao.js';

const esquema = z.object({
  nome: texto(150),
  identificacao_funcional: texto(50),
  situacao: z.enum(['ativo', 'inativo'], 'Use "ativo" ou "inativo".').default('ativo'),
});

export function criarServicoDeResponsaveis(banco: Banco) {
  const repositorio = criarRepositorioDeResponsaveis(banco);
  return {
    listar: () => repositorio.listar(),

    async cadastrar(dados: unknown) {
      const novo = validar(esquema, dados);
      try {
        return await repositorio.inserir(novo);
      } catch (erro) {
        if (violou(erro, 'responsaveis_identificacao_unica')) {
          const mensagem = 'Identificação funcional já cadastrada.';
          throw conflito(mensagem, { identificacao_funcional: mensagem });
        }
        throw erro;
      }
    },
  };
}
