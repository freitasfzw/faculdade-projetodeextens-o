CREATE TABLE responsaveis (
  id_responsavel INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome VARCHAR(150) NOT NULL CHECK (btrim(nome) <> ''),
  identificacao_funcional VARCHAR(50) NOT NULL CHECK (btrim(identificacao_funcional) <> ''),
  situacao VARCHAR(10) NOT NULL DEFAULT 'ativo' CHECK (situacao IN ('ativo', 'inativo')),
  CONSTRAINT responsaveis_identificacao_unica UNIQUE (identificacao_funcional)
);
