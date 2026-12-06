import request from 'supertest';
import { criarApp } from '../../src/app.js';
import { criarBancoDeTeste } from './banco.js';

export async function criarApiDeTeste() {
  const { banco, fechar } = await criarBancoDeTeste();
  return { api: request(criarApp(banco)), banco, fechar };
}
