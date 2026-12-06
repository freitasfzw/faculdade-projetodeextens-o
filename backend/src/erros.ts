/** Erro previsto, cuja mensagem pode ser mostrada ao usuário. */
export class ErroDaAplicacao extends Error {
  constructor(
    readonly status: number,
    mensagem: string,
    readonly campos?: Record<string, string>,
  ) {
    super(mensagem);
  }
}

export const naoEncontrado = (mensagem: string) => new ErroDaAplicacao(404, mensagem);
export const conflito = (mensagem: string, campos?: Record<string, string>) =>
  new ErroDaAplicacao(409, mensagem, campos);

/** Verifica se o PostgreSQL recusou a operação por uma restrição específica. */
export function violou(erro: unknown, restricao: string): boolean {
  return erro instanceof Error && 'constraint' in erro && erro.constraint === restricao;
}
