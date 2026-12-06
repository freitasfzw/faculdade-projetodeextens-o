# Sistema de Gestão de Material Carga

Projeto de extensão acadêmica: aplicação web interna para digitalizar e facilitar o controle de material carga em uma Organização Militar do Exército Brasileiro.

- **Público-alvo:** militares responsáveis pela gestão e conferência dos materiais
- **Arquitetura:** monolítica em camadas
- **Banco de dados:** PostgreSQL
- **Situação:** em desenvolvimento; banco, API e telas de cadastro e consulta prontos; autenticação pendente

## 1. Problema identificado

O controle de material carga é feito predominantemente de forma manual, com papel, caneta e anotações. Na investigação com o militar responsável, foram identificadas estas dificuldades:

- Saber exatamente quais materiais estão registrados na carga.
- Localizar materiais.
- Falta de centralização das informações sobre estado de conservação e quantidade.
- Identificar os responsáveis pelos materiais.
- Divergências recorrentes durante as conferências anuais.
- Conferência demorada: uma carga extensa pode levar aproximadamente um mês.
- Passagens de função e transferência de responsabilidade.

## 2. Objetivo

Centralizar os registros em um sistema informatizado que permita:

1. Cadastrar materiais.
2. Consultar materiais cadastrados.
3. Registrar responsáveis.
4. Associar materiais aos responsáveis.

O diferencial é uma interface simples, direcionada à rotina de controle de material carga, sem a complexidade de plataformas genéricas de gerenciamento de ativos.

## 3. Escopo do MVP

### Requisitos funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RF-01 | Cadastrar materiais com descrição, quantidade, localização e estado de conservação | Obrigatório |
| RF-02 | Consultar materiais cadastrados e suas informações | Obrigatório |
| RF-03 | Cadastrar responsáveis, com nome e identificação funcional | Obrigatório |
| RF-04 | Associar um responsável a um material previamente cadastrado | Desejável |

### Regras de negócio

- A quantidade deve ser maior que zero.
- Os campos obrigatórios devem ser preenchidos.
- A identificação funcional não pode ser duplicada.
- Apenas registros previamente cadastrados podem ser associados.

### Fora do escopo inicial

Estas funcionalidades poderão ser consideradas em versões futuras:

- Aplicativo Android ou iOS nativo.
- Integração com sistemas institucionais.
- Leitura automática de QR Code ou código de barras.
- Histórico avançado de movimentações.
- Gestão completa de cautelas.

## 4. Requisitos não funcionais

| ID | Tema | Definição |
|---|---|---|
| RNF01 | Autenticação | Login individual, hash Argon2id, sessão protegida, logout e limitação de tentativas |
| RNF02 | Segurança (OWASP) | HTTPS, validação no servidor, consultas parametrizadas ou ORM seguro, prevenção de XSS e SQL Injection, autorização por operação, segredos fora do código-fonte e mensagens de erro seguras |
| RNF03 | Desempenho e portabilidade | Consulta carregada em até 3 segundos com 500 materiais, em cinco medições após aquecimento e sob condições documentadas; implantação reproduzível em Linux |
| RNF04 | Acessibilidade | Navegação por teclado, foco visível, rótulos associados aos campos e contraste mínimo de 4,5:1 |

## 5. Arquitetura e tecnologias

| Camada | Conteúdo |
|---|---|
| Apresentação | Angular, TypeScript, HTML, CSS |
| Processamento | API, regras de negócio, validações, autorização |
| Persistência | PostgreSQL, consultas, relacionamentos |

| Tecnologia | Responsabilidade |
|---|---|
| Angular | Interface web |
| TypeScript | Lógica e tipagem |
| HTML5 | Estrutura das telas |
| CSS3 | Estilização e responsividade |
| Angular Router | Navegação |
| Angular HttpClient | Comunicação com a API |
| Angular CLI | Desenvolvimento e compilação |
| Node.js | Ambiente do backend e ferramentas |
| Express | Rotas da API |
| Apache2 | Hospedagem da interface |
| PostgreSQL | Banco de dados |

O backend usa Express com TypeScript (ver [Decisões técnicas](#11-decisões-técnicas)).

## 6. Modelo de dados inicial

### `materiais`

| Campo | Tipo | Regra |
|---|---|---|
| `id_material` | INTEGER | PK, autoincremento |
| `descricao` | VARCHAR | Obrigatório |
| `quantidade` | INTEGER | Obrigatório, maior que zero |
| `localizacao` | VARCHAR | Obrigatório |
| `estado_conservacao` | VARCHAR | Obrigatório |
| `data_cadastro` | DATE | Obrigatório |

### `responsaveis`

| Campo | Tipo | Regra |
|---|---|---|
| `id_responsavel` | INTEGER | PK, autoincremento |
| `nome` | VARCHAR | Obrigatório |
| `identificacao_funcional` | VARCHAR | Obrigatório e único |
| `situacao` | VARCHAR | Ativo/inativo |

O campo `id_responsavel` em `materiais` é opcional e referencia `responsaveis`.

**Relacionamento (RF-04):** 1:N, em que um responsável pode ter vários materiais. Implementado com uma referência ao responsável no registro do material.

## 7. Telas e design

Telas planejadas:

1. Menu principal.
2. Cadastro de material.
3. Consulta/listagem de materiais.
4. Cadastro de responsável, incluída para atender ao RF-03.

Identidade visual em azul-marinho e branco, com interface administrativa, simples e responsiva.

### Referências visuais

São telas de outros sistemas, usadas apenas como inspiração de layout. As funcionalidades que aparecem nelas não fazem parte do escopo.

| Referência | Elementos de interesse |
|---|---|
| RankMetrics, controle de estoque | Menu lateral azul-marinho, cartões de resumo, barra de busca e filtros, tabela com etiquetas coloridas de situação |
| Sigeflex, cadastro de produto | Formulário em seções, rótulos acima dos campos, ações Voltar e Salvar no topo |
| Buk, inventário | Tabela limpa com etiquetas de status, botão de criação em destaque, formulário curto com Voltar e Criar |

## 8. Infraestrutura de implantação

A implantação está planejada para a infraestrutura interna da Organização Militar:

- **Virtualização:** Proxmox.
- **Sistema operacional:** Linux em contêiner.
- **Interface:** Angular compilado e servido pelo Apache2.
- **Backend:** API em Node.js, gerenciada pelo systemd.
- **Banco:** PostgreSQL em contêiner.
- **Acesso:** rede interna, por DNS institucional.

Senhas e segredos devem ficar fora do código-fonte. Também devem ser previstos backups e documentação de instalação.

## 9. Validação com o usuário

O sistema será apresentado ao militar responsável pelo material carga, usando dados fictícios, em três tarefas:

1. Localizar a funcionalidade de cadastro na tela inicial.
2. Cadastrar um material fictício.
3. Consultar o material e identificar suas informações, utilizando também a navegação por teclado.

| Critério | Meta | Resultado |
|---|---|---|
| Sucesso independente | 3 de 3 tarefas | A registrar após o teste |
| Tempo de cadastro | Até 180 segundos | A registrar após o teste |
| Satisfação | Nota mínima 4/5 | A registrar após o teste |

## 10. Plano de desenvolvimento

- [x] **Estrutura inicial:** repositório, projeto Angular, backend Node.js e configuração do ambiente.
- [x] **Banco de dados:** PostgreSQL, tabelas, chaves primárias, restrições e relacionamentos.
- [x] **API:** endpoints de materiais e responsáveis, validações e tratamento de erros.
- [x] **Frontend:** telas do protótipo e cadastro de responsável integrados com a API.
- [ ] **Associação na interface (RF-04):** disponível na API, ainda sem tela.
- [ ] **Autenticação e segurança:** login, permissões, sessões, Argon2id e controles OWASP.
- [ ] **Testes e implantação:** validação dos RFs e RNFs, teste com o representante e implantação no Proxmox.

### Diretrizes

- Desenvolver o MVP gradualmente, começando pela estrutura do projeto, banco de dados e API.
- Manter o escopo acadêmico definido e não inventar requisitos.
- Explicar as decisões técnicas antes de introduzir funcionalidades não previstas.

### Como executar

Requisitos: Node.js 22.12 ou superior da série 22 e um banco PostgreSQL vazio.

```bash
# API
cd backend
npm ci
cp .env.example .env   # ajuste DATABASE_URL
npm run migrar
npm run dev

# Interface, em outro terminal, a partir da raiz do projeto
cd frontend
npm ci
npm start              # http://localhost:4200
```

Testes: `npm test` em cada pasta. Para rodar todos e ver a cobertura total, use `node scripts/cobertura.mjs` na raiz do projeto. Os do backend usam um PostgreSQL em memória e não precisam de banco instalado. Os endpoints estão descritos em [backend/README.md](backend/README.md).

## 11. Decisões técnicas

| Tema | Decisão | Motivo |
|---|---|---|
| Backend | Express com TypeScript | O MVP é pequeno; as camadas são separadas em pastas, sem a estrutura adicional do NestJS |
| Relacionamento | Um responsável atual por material | O histórico avançado de movimentações está fora do escopo inicial |
| Autenticação | Um único perfil administrativo, com login individual | Atende ao RNF01 sem criar níveis de permissão não previstos |

## 12. Registro de commits

As mensagens seguem o padrão `tipo: descrição do que foi feito`, com os tipos `feat`, `fix`, `test`, `docs`, `refactor` e `chore`. Exemplo: `feat: formulário de cadastro de materiais`.

Commits reais do projeto, em ordem:

| Código do commit (SHA) | Mensagem do commit (o que foi feito?) | Data do commit |
|---|---|---|
| e9f6d30 | docs: contexto e planejamento inicial do projeto | 06/12/2026 |
| 7c54cd2 | chore: estrutura inicial do backend e decisões técnicas | 06/12/2026 |
| a0a5a96 | feat: banco de dados com migrações, restrições e testes | 06/12/2026 |
| 070ab39 | feat: base da API com validação e tratamento de erros | 06/12/2026 |
| df90ca8 | feat: cadastro de responsáveis (RF-03) | 06/12/2026 |
| 0c7963f | feat: cadastro de materiais (RF-01) | 06/12/2026 |
| a72aa9d | feat: consulta de materiais (RF-02) | 06/12/2026 |
| 20795e9 | feat: associação de responsável ao material (RF-04) | 06/12/2026 |
| 39794d8 | feat: base do frontend em Angular | 06/12/2026 |

## 13. ODS relacionado

**ODS 16: Paz, Justiça e Instituições Eficazes.** Meta 16.6: desenvolver instituições eficazes, responsáveis e transparentes.

O projeto contribui ao melhorar a organização e a rastreabilidade administrativa dos materiais sob responsabilidade da Organização Militar.
