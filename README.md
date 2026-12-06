# Sistema de Gestão de Material Carga

Projeto de extensão acadêmica: aplicação web interna para digitalizar e facilitar o controle de material carga em uma Organização Militar do Exército Brasileiro.

- **Público-alvo:** militares responsáveis pela gestão e conferência dos materiais
- **Arquitetura:** monolítica em camadas
- **Banco de dados:** PostgreSQL
- **Situação:** planejamento; nenhum código implementado ainda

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

**Relacionamento (RF-04):** 1:N, em que um responsável pode ter vários materiais. Será implementado com uma referência ao responsável no registro do material.

## 7. Telas e design

Telas planejadas:

1. Menu principal.
2. Cadastro de material.
3. Consulta/listagem de materiais.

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

- [ ] **Estrutura inicial:** repositório, projeto Angular, backend Node.js e configuração do ambiente.
- [ ] **Banco de dados:** PostgreSQL, tabelas, chaves primárias, restrições e relacionamentos.
- [ ] **API:** endpoints de materiais e responsáveis, validações e tratamento de erros.
- [ ] **Frontend:** três telas do protótipo integradas com a API.
- [ ] **Autenticação e segurança:** login, permissões, sessões, Argon2id e controles OWASP.
- [ ] **Testes e implantação:** validação dos RFs e RNFs, teste com o representante e implantação no Proxmox.

### Diretrizes

- Desenvolver o MVP gradualmente, começando pela estrutura do projeto, banco de dados e API.
- Manter o escopo acadêmico definido e não inventar requisitos.
- Explicar as decisões técnicas antes de introduzir funcionalidades não previstas.

## 11. Decisões técnicas

| Tema | Decisão | Motivo |
|---|---|---|
| Backend | Express com TypeScript | O MVP é pequeno; as camadas são separadas em pastas, sem a estrutura adicional do NestJS |
| Relacionamento | Um responsável atual por material | O histórico avançado de movimentações está fora do escopo inicial |
| Autenticação | Um único perfil administrativo, com login individual | Atende ao RNF01 sem criar níveis de permissão não previstos |

## 12. Registro de commits

As mensagens seguem o padrão `tipo: descrição do que foi feito`, com os tipos `feat`, `fix`, `test` e `docs`. Exemplo: `feat: formulário de cadastro de materiais`.

A tabela será preenchida com os commits reais do projeto:

| Código do commit (SHA) | Mensagem do commit (o que foi feito?) | Data do commit |
|---|---|---|
| | | |

## 13. ODS relacionado

**ODS 16: Paz, Justiça e Instituições Eficazes.** Meta 16.6: desenvolver instituições eficazes, responsáveis e transparentes.

O projeto contribui ao melhorar a organização e a rastreabilidade administrativa dos materiais sob responsabilidade da Organização Militar.
