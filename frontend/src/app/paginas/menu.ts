import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  template: `
    <h1>Menu principal</h1>
    <ul>
      <li><a class="painel" routerLink="/materiais/novo">
        <strong>Cadastrar material</strong>
        <span>Registrar descrição, quantidade, localização e estado.</span>
      </a></li>
      <li><a class="painel" routerLink="/materiais">
        <strong>Consultar materiais</strong>
        <span>Ver os materiais registrados na carga.</span>
      </a></li>
      <li><a class="painel" routerLink="/responsaveis/novo">
        <strong>Cadastrar responsável</strong>
        <span>Registrar nome e identificação funcional.</span>
      </a></li>
    </ul>
  `,
  styles: `
    ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; }
    a { display: block; height: 100%; text-decoration: none; }
    a:hover { border-color: var(--marinho); }
    strong { display: block; margin-bottom: 0.25rem; color: var(--marinho); font-size: 1.1rem; }
    span { color: var(--texto-suave); }
  `,
})
export class Menu {}
