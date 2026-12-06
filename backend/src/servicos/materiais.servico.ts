import { z } from 'zod';
import { naoEncontrado } from '../erros.js';
import type { Banco } from '../persistencia/banco.js';
import { criarRepositorioDeMateriais } from '../persistencia/materiais.repositorio.js';
import { inteiroPositivo, texto, validar } from '../validacao.js';

const esquema = z.object({
  descricao: texto(255),
  quantidade: inteiroPositivo,
  localizacao: texto(150),
  estado_conservacao: texto(50),
});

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
  };
}
