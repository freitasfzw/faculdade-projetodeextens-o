import type { ErrorRequestHandler, RequestHandler } from 'express';
import { ErroDaAplicacao } from '../erros.js';

export const rotaInexistente: RequestHandler = (_req, res) => {
  res.status(404).json({ mensagem: 'Recurso não encontrado.' });
};

export const tratarErros: ErrorRequestHandler = (erro, _req, res, proximo) => {
  if (res.headersSent) return proximo(erro);
  if (erro instanceof ErroDaAplicacao) {
    res.status(erro.status).json({ mensagem: erro.message, campos: erro.campos });
    return;
  }
  // Erros do próprio Express: JSON malformado, corpo grande demais etc.
  if (erro?.status >= 400 && erro?.status < 500) {
    res.status(erro.status).json({ mensagem: 'Requisição inválida.' });
    return;
  }
  // Detalhes internos ficam apenas no registro do servidor.
  console.error(erro);
  res.status(500).json({ mensagem: 'Erro interno. Tente novamente.' });
};
