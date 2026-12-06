import { z } from 'zod';
import { naoEncontrado, violou } from '../erros.js';
import type { Banco } from '../persistencia/banco.js';
import { criarRepositorioDeMateriais } from '../persistencia/materiais.repositorio.js';
import { inteiroPositivo, texto, validar } from '../validacao.js';

const esquema = z.object({
  descricao: texto(255),
  quantidade: inteiroPositivo,
  localizacao: texto(150),
  estado_conservacao: texto(50),
});

const esquemaDeAssociacao = z.object({ id_responsavel: inteiroPositivo });

export function criarServicoDeMateriais(banco: Banco) {
  const repositorio = criarRepositorioDeMateriais(banco);

  async function buscar(id: number) {
    const material = await repositorio.buscar(id);
    if (!material) throw naoEncontrado('Material não encontrado.');
    return material;
  }

  return {
    buscar,
    listar: () => repositorio.listar(),
    cadastrar: async (dados: unknown) => buscar(await repositorio.inserir(validar(esquema, dados))),

    async associarResponsavel(idMaterial: number, dados: unknown) {
      const { id_responsavel } = validar(esquemaDeAssociacao, dados);
      try {
        await repositorio.associarResponsavel(idMaterial, id_responsavel);
      } catch (erro) {
        if (violou(erro, 'materiais_responsavel_fk')) throw naoEncontrado('Responsável não encontrado.');
        throw erro;
      }
      return buscar(idMaterial); // responde 404 se o material não existir
    },
  };
}
