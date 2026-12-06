import { z } from 'zod';

const esquema = z.object({
  DATABASE_URL: z.string().min(1),
  HOST: z.string().min(1).default('127.0.0.1'),
  PORTA: z.coerce.number().int().min(1).max(65535).default(3000),
});

export function lerAmbiente(variaveis: NodeJS.ProcessEnv = process.env) {
  const resultado = esquema.safeParse(variaveis);
  if (!resultado.success) {
    // Informa apenas os nomes: os valores podem conter segredos.
    const nomes = resultado.error.issues.map((i) => i.path.join('.')).join(', ');
    throw new Error(`Variáveis de ambiente ausentes ou inválidas: ${nomes}`);
  }
  return resultado.data;
}
