import express from 'express';
import type { Banco } from './persistencia/banco.js';
import { rotasDeMateriais } from './rotas/materiais.rotas.js';
import { rotasDeResponsaveis } from './rotas/responsaveis.rotas.js';
import { rotaInexistente, tratarErros } from './rotas/tratamento-de-erros.js';

export function criarApp(banco: Banco) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '20kb' }));

  app.use('/api/materiais', rotasDeMateriais(banco));
  app.use('/api/responsaveis', rotasDeResponsaveis(banco));

  app.use(rotaInexistente);
  app.use(tratarErros);
  return app;
}
