import { describe, expect, it } from 'vitest';
import { lerAmbiente } from '../../src/config/ambiente.js';

describe('lerAmbiente', () => {
  it('usa endereço local e porta 3000 por padrão', () => {
    expect(lerAmbiente({ DATABASE_URL: 'postgres://x' })).toEqual({
      DATABASE_URL: 'postgres://x', HOST: '127.0.0.1', PORTA: 3000,
    });
  });

  it('informa o nome da variável inválida sem revelar o valor', () => {
    const ler = () => lerAmbiente({ DATABASE_URL: 'postgres://x', PORTA: 'valor-secreto' });
    expect(ler).toThrow('PORTA');
    expect(ler).not.toThrow('valor-secreto');
  });

  it('exige o endereço do banco', () => {
    expect(() => lerAmbiente({})).toThrow('DATABASE_URL');
  });
});
