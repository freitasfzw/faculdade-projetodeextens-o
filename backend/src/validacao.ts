import { z } from 'zod';
import { ErroDaAplicacao } from './erros.js';

const INTEIRO_MAXIMO = 2_147_483_647; // limite do INTEGER no PostgreSQL

export const texto = (maximo: number) =>
  z
    .string('Campo obrigatório.')
    .trim()
    .min(1, 'Campo obrigatório.')
    .max(maximo, `Use no máximo ${maximo} caracteres.`)
    .refine((valor) => !valor.includes('\0'), 'Contém caractere inválido.');

export const inteiroPositivo = z
  .int('Informe um número inteiro.')
  .min(1, 'Deve ser maior que zero.')
  .max(INTEIRO_MAXIMO, 'Valor muito alto.');

const idDaUrl = z.string().regex(/^\d{1,10}$/).transform(Number).pipe(inteiroPositivo);

export function validar<T extends z.ZodType>(esquema: T, dados: unknown): z.output<T> {
  const resultado = esquema.safeParse(dados);
  if (resultado.success) return resultado.data;

  const campos: Record<string, string> = {};
  for (const problema of resultado.error.issues) {
    const campo = problema.path.join('.');
    if (campo) campos[campo] ??= problema.message;
  }
  throw new ErroDaAplicacao(400, 'Dados inválidos.', campos);
}

export function validarId(valor: unknown): number {
  const resultado = idDaUrl.safeParse(valor);
  if (!resultado.success) throw new ErroDaAplicacao(400, 'Identificador inválido.');
  return resultado.data;
}
