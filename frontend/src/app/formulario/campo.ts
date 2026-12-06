import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { mensagemDeErro } from './formulario';

/** Campo com rótulo e mensagem de erro associados, para leitores de tela (RNF04). */
@Component({
  selector: 'app-campo',
  imports: [ReactiveFormsModule],
  template: `
    @let invalido = controle().touched && controle().invalid;
    <label [for]="nome()">{{ rotulo() }}</label>
    @if (numerico()) {
      <input type="number" min="1" step="1" [id]="nome()" [formControl]="controle()" aria-required="true"
        [attr.aria-invalid]="invalido" [attr.aria-describedby]="invalido ? nome() + '-erro' : null" />
    } @else {
      <input type="text" autocomplete="off" [id]="nome()" [formControl]="controle()" aria-required="true"
        [attr.aria-invalid]="invalido" [attr.aria-describedby]="invalido ? nome() + '-erro' : null" />
    }
    @if (invalido) {
      <p class="mensagem-erro" [id]="nome() + '-erro'">{{ mensagem(controle().errors) }}</p>
    }
  `,
})
export class Campo {
  readonly nome = input.required<string>();
  readonly rotulo = input.required<string>();
  readonly controle = input.required<FormControl>();
  readonly numerico = input(false);
  protected readonly mensagem = mensagemDeErro;
}
