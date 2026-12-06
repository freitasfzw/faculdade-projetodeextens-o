import { Router } from 'express';
import type { Banco } from '../persistencia/banco.js';
import { criarServicoDeMateriais } from '../servicos/materiais.servico.js';

export function rotasDeMateriais(banco: Banco) {
  const servico = criarServicoDeMateriais(banco);
  const rotas = Router();
  rotas.post('/', async (req, res) => { res.status(201).json(await servico.cadastrar(req.body)); });
  return rotas;
}
