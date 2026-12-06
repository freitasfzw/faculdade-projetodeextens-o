CREATE TABLE materiais (
  id_material INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  descricao VARCHAR(255) NOT NULL CHECK (btrim(descricao) <> ''),
  quantidade INTEGER NOT NULL CHECK (quantidade > 0),
  localizacao VARCHAR(150) NOT NULL CHECK (btrim(localizacao) <> ''),
  estado_conservacao VARCHAR(50) NOT NULL CHECK (btrim(estado_conservacao) <> ''),
  data_cadastro DATE NOT NULL DEFAULT CURRENT_DATE
);
