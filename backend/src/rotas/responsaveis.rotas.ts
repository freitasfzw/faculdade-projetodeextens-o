import { Router } from 'express';
import type { Banco } from '../persistencia/banco.js';
import { criarServicoDeResponsaveis } from '../servicos/responsaveis.servico.js';

export function rotasDeResponsaveis(banco: Banco) {
  const servico = criarServicoDeResponsaveis(banco);
  const rotas = Router();
  rotas.get('/', async (_req, res) => { res.json(await servico.listar()); });
  rotas.post('/', async (req, res) => { res.status(201).json(await servico.cadastrar(req.body)); });
  return rotas;
}
