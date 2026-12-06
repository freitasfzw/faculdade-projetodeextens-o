-- RF-04: um responsável pode ter vários materiais (1:N).
ALTER TABLE materiais
  ADD COLUMN id_responsavel INTEGER,
  ADD CONSTRAINT materiais_responsavel_fk
    FOREIGN KEY (id_responsavel) REFERENCES responsaveis (id_responsavel);

CREATE INDEX materiais_id_responsavel_idx ON materiais (id_responsavel);
