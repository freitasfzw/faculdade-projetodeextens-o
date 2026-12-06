# API de Material Carga

| Método | Rota | Função | Requisito |
|---|---|---|---|
| POST | `/api/materiais` | Cadastra um material | RF-01 |
| GET | `/api/materiais` | Lista os materiais | RF-02 |
| GET | `/api/materiais/:id` | Consulta um material | RF-02 |
| POST | `/api/responsaveis` | Cadastra um responsável | RF-03 |
| GET | `/api/responsaveis` | Lista os responsáveis | RF-03 |
| PUT | `/api/materiais/:id/responsavel` | Define o responsável atual | RF-04 |

Erros retornam `mensagem` e, quando houver, `campos` com o problema de cada campo.

## Camadas

- `src/rotas`: recebe a requisição e devolve a resposta.
- `src/servicos`: validações e regras de negócio.
- `src/persistencia`: consultas parametrizadas ao PostgreSQL.
- `migracoes`: criação das tabelas, em ordem numérica.

## Atenção

A autenticação ainda não foi implementada. Até lá, use apenas dados fictícios e mantenha `HOST=127.0.0.1`, para que a API só aceite conexões do próprio computador.
