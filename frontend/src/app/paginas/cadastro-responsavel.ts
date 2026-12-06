import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../api/api.service';
import { NovoResponsavel } from '../api/modelos';
import { Campo } from '../formulario/campo';
import { aplicarErroDaApi, mostrarErros, textoObrigatorio } from '../formulario/formulario';

@Component({
  selector: 'app-cadastro-responsavel',
  imports: [ReactiveFormsModule, Campo],
  template: `
    <h1>Cadastrar responsável</h1>
    <form class="painel formulario" [formGroup]="formulario" (ngSubmit)="salvar()" novalidate>
      <app-campo nome="nome" rotulo="Nome" [controle]="formulario.controls.nome" />
      <app-campo nome="identificacao_funcional" rotulo="Identificação funcional"
        [controle]="formulario.controls.identificacao_funcional" />
      <div>
        <label for="situacao">Situação</label>
        <select id="situacao" formControlName="situacao">
          <option value="ativo">Ativo</option>
          <option value="inativo">Inativo</option>
        </select>
      </div>
      <div role="alert">@if (erro()) { <p class="mensagem-erro">{{ erro() }}</p> }</div>
      <div role="status">@if (sucesso()) { <p class="mensagem-sucesso">{{ sucesso() }}</p> }</div>
      <div class="acoes">
        <button class="botao principal" type="submit" [attr.aria-disabled]="enviando()">
          {{ enviando() ? 'Salvando…' : 'Salvar' }}
        </button>
      </div>
    </form>
  `,
})
export class CadastroResponsavel {
  private readonly api = inject(ApiService);
  protected readonly enviando = signal(false);
  protected readonly erro = signal('');
  protected readonly sucesso = signal('');

  protected readonly formulario = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: [textoObrigatorio, Validators.maxLength(150)] }),
    identificacao_funcional: new FormControl('', {
      nonNullable: true,
      validators: [textoObrigatorio, Validators.maxLength(50)],
    }),
    situacao: new FormControl<NovoResponsavel['situacao']>('ativo', { nonNullable: true }),
  });

  protected salvar(): void {
    if (this.enviando()) return;
    this.erro.set('');
    this.sucesso.set('');
    if (this.formulario.invalid) return mostrarErros(this.formulario);

    this.enviando.set(true);
    this.api.cadastrarResponsavel(this.formulario.getRawValue()).subscribe({
      next: (responsavel) => {
        this.enviando.set(false);
        this.sucesso.set(`Responsável "${responsavel.nome}" cadastrado.`);
        this.formulario.reset();
      },
      error: (erro) => {
        this.enviando.set(false);
        this.erro.set(aplicarErroDaApi(this.formulario, erro));
      },
    });
  }
}
