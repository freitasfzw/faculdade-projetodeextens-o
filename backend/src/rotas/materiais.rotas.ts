import { Router } from 'express';
import type { Banco } from '../persistencia/banco.js';
import { criarServicoDeMateriais } from '../servicos/materiais.servico.js';
import { validarId } from '../validacao.js';

export function rotasDeMateriais(banco: Banco) {
  const servico = criarServicoDeMateriais(banco);
  const rotas = Router();
  rotas.get('/', async (_req, res) => { res.json(await servico.listar()); });
  rotas.get('/:id', async (req, res) => { res.json(await servico.buscar(validarId(req.params.id))); });
  rotas.post('/', async (req, res) => { res.status(201).json(await servico.cadastrar(req.body)); });
  rotas.put('/:id/responsavel', async (req, res) => {
    res.json(await servico.associarResponsavel(validarId(req.params.id), req.body));
  });
  return rotas;
}
