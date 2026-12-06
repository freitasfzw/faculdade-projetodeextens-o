import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api/api.service';
import { NovoMaterial } from '../api/modelos';
import { Campo } from '../formulario/campo';
import { aplicarErroDaApi, mostrarErros, textoObrigatorio } from '../formulario/formulario';

const texto = (maximo: number) =>
  new FormControl('', { nonNullable: true, validators: [textoObrigatorio, Validators.maxLength(maximo)] });

@Component({
  selector: 'app-cadastro-material',
  imports: [ReactiveFormsModule, RouterLink, Campo],
  template: `
    <h1>Cadastrar material</h1>
    <form class="painel formulario" [formGroup]="formulario" (ngSubmit)="salvar()" novalidate>
      <app-campo nome="descricao" rotulo="Descrição" [controle]="formulario.controls.descricao" />
      <app-campo nome="quantidade" rotulo="Quantidade" [numerico]="true" [controle]="formulario.controls.quantidade" />
      <app-campo nome="localizacao" rotulo="Localização" [controle]="formulario.controls.localizacao" />
      <app-campo nome="estado_conservacao" rotulo="Estado de conservação" [controle]="formulario.controls.estado_conservacao" />
      <div role="alert">@if (erro()) { <p class="mensagem-erro">{{ erro() }}</p> }</div>
      <div role="status">@if (sucesso()) { <p class="mensagem-sucesso">{{ sucesso() }}</p> }</div>
      <div class="acoes">
        <button class="botao principal" type="submit" [attr.aria-disabled]="enviando()">
          {{ enviando() ? 'Salvando…' : 'Salvar' }}
        </button>
        <a class="botao" routerLink="/materiais">Consultar materiais</a>
      </div>
    </form>
  `,
})
export class CadastroMaterial {
  private readonly api = inject(ApiService);
  protected readonly enviando = signal(false);
  protected readonly erro = signal('');
  protected readonly sucesso = signal('');

  protected readonly formulario = new FormGroup({
    descricao: texto(255),
    quantidade: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(2_147_483_647),
      Validators.pattern(/^\d+$/),
    ]),
    localizacao: texto(150),
    estado_conservacao: texto(50),
  });

  protected salvar(): void {
    if (this.enviando()) return;
    this.erro.set('');
    this.sucesso.set('');
    if (this.formulario.invalid) return mostrarErros(this.formulario);

    this.enviando.set(true);
    this.api.cadastrarMaterial(this.formulario.getRawValue() as NovoMaterial).subscribe({
      next: (material) => {
        this.enviando.set(false);
        this.sucesso.set(`Material "${material.descricao}" cadastrado.`);
        this.formulario.reset();
      },
      error: (erro) => {
        this.enviando.set(false);
        this.erro.set(aplicarErroDaApi(this.formulario, erro));
      },
    });
  }
}
