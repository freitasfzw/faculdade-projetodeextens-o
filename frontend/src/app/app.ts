import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly itens = [
    { rota: '/', nome: 'Menu principal' },
    { rota: '/materiais/novo', nome: 'Cadastrar material' },
    { rota: '/materiais', nome: 'Consultar materiais' },
    { rota: '/responsaveis/novo', nome: 'Cadastrar responsável' },
  ];

  protected irAoConteudo(evento: Event, conteudo: HTMLElement): void {
    evento.preventDefault(); // com <base href="/">, o link recarregaria a página inicial
    conteudo.focus();
  }
}
