import { describe, expect, it } from 'vitest';
import { inteiroPositivo, texto, validarId } from '../../src/validacao.js';

describe('texto', () => {
  it('remove espaços das pontas', () => {
    expect(texto(10).parse('  Mesa ')).toBe('Mesa');
  });

  it('aceita o tamanho máximo e recusa um caractere a mais', () => {
    expect(texto(3).safeParse('abc').success).toBe(true);
    expect(texto(3).safeParse('abcd').success).toBe(false);
  });

  it('recusa vazio e caractere nulo, que o PostgreSQL não armazena', () => {
    expect(texto(10).safeParse('   ').success).toBe(false);
    expect(texto(10).safeParse('a\0b').success).toBe(false);
  });
});

describe('inteiroPositivo', () => {
  it.each([[1, true], [0, false], [-1, false], [1.5, false], ['1', false]])('%s -> %s', (valor, esperado) => {
    expect(inteiroPositivo.safeParse(valor).success).toBe(esperado);
  });
});

describe('validarId', () => {
  it('converte o texto da URL em número e recusa o restante', () => {
    expect(validarId('7')).toBe(7);
    expect(() => validarId('7a')).toThrow('Identificador inválido.');
  });
});
