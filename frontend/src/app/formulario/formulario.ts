import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormGroup, ValidationErrors } from '@angular/forms';
import { ErroDaApi } from '../api/modelos';

/** Diferente de `Validators.required`, também recusa texto só com espaços. */
export function textoObrigatorio(controle: AbstractControl<string>): ValidationErrors | null {
  return controle.value?.trim() ? null : { required: true };
}

export function mensagemDeErro(erros: ValidationErrors | null): string {
  if (!erros) return '';
  if (erros['servidor']) return erros['servidor'];
  if (erros['required']) return 'Campo obrigatório.';
  if (erros['min']) return 'Deve ser maior que zero.';
  if (erros['max']) return 'Valor muito alto.';
  if (erros['pattern']) return 'Informe um número inteiro.';
  if (erros['maxlength']) return `Use no máximo ${erros['maxlength'].requiredLength} caracteres.`;
  return 'Valor inválido.';
}

/** Marca os campos e leva o foco ao primeiro problema. O id do campo é o nome do controle. */
export function mostrarErros(formulario: FormGroup): void {
  formulario.markAllAsTouched();
  const invalido = Object.entries(formulario.controls).find(([, controle]) => controle.invalid);
  if (invalido) document.getElementById(invalido[0])?.focus();
}

/** Leva os erros da API aos campos e devolve a mensagem geral. */
export function aplicarErroDaApi(formulario: FormGroup, erro: HttpErrorResponse): string {
  const corpo = erro.error as Partial<ErroDaApi> | null;
  for (const [campo, mensagem] of Object.entries(corpo?.campos ?? {})) {
    formulario.get(campo)?.setErrors({ servidor: mensagem });
  }
  mostrarErros(formulario);
  return corpo?.mensagem ?? 'Não foi possível acessar o servidor. Tente novamente.';
}
