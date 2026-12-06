import { FormControl } from '@angular/forms';
import { mensagemDeErro, textoObrigatorio } from './formulario';

describe('textoObrigatorio', () => {
  it('recusa texto vazio ou só com espaços', () => {
    expect(textoObrigatorio(new FormControl('', { nonNullable: true }))).toEqual({ required: true });
    expect(textoObrigatorio(new FormControl('   ', { nonNullable: true }))).toEqual({ required: true });
    expect(textoObrigatorio(new FormControl('Mesa', { nonNullable: true }))).toBeNull();
  });
});

describe('mensagemDeErro', () => {
  it.each([
    [null, ''],
    [{ servidor: 'Já cadastrado.', required: true }, 'Já cadastrado.'],
    [{ required: true }, 'Campo obrigatório.'],
    [{ min: {}, pattern: {} }, 'Deve ser maior que zero.'],
    [{ max: {} }, 'Valor muito alto.'],
    [{ pattern: {} }, 'Informe um número inteiro.'],
    [{ maxlength: { requiredLength: 50 } }, 'Use no máximo 50 caracteres.'],
    [{ outro: true }, 'Valor inválido.'],
  ])('%o -> %s', (erros, mensagem) => {
    expect(mensagemDeErro(erros)).toBe(mensagem);
  });
});
