import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api/api.service';
import { Material } from '../api/modelos';

@Component({
  selector: 'app-consulta-materiais',
  imports: [DatePipe, RouterLink],
  template: `
    <div class="topo">
      <h1 id="titulo">Materiais cadastrados</h1>
      <a class="botao principal" routerLink="/materiais/novo">Cadastrar material</a>
    </div>
    @if (falhou()) {
      <div class="painel" role="alert">
        <p>Não foi possível carregar os materiais.</p>
        <button class="botao" type="button" (click)="carregar()">Tentar novamente</button>
      </div>
    } @else if (materiais(); as lista) {
      @if (lista.length) {
        <div class="painel rolagem" role="region" aria-labelledby="titulo" tabindex="0">
          <table>
            <thead>
              <tr>
                <th scope="col">Descrição</th>
                <th scope="col" class="numero">Quantidade</th>
                <th scope="col">Localização</th>
                <th scope="col">Estado de conservação</th>
                <th scope="col">Responsável</th>
                <th scope="col">Cadastro</th>
              </tr>
            </thead>
            <tbody>
              @for (material of lista; track material.id_material) {
                <tr>
                  <th scope="row">{{ material.descricao }}</th>
                  <td class="numero">{{ material.quantidade }}</td>
                  <td>{{ material.localizacao }}</td>
                  <td>{{ material.estado_conservacao }}</td>
                  <td>{{ material.nome_responsavel ?? 'Não definido' }}</td>
                  <td>{{ material.data_cadastro | date: 'dd/MM/yyyy' }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      } @else {
        <p class="painel">Nenhum material cadastrado.</p>
      }
    } @else {
      <p role="status">Carregando materiais…</p>
    }
  `,
  styles: `
    .topo { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 1rem; margin-bottom: 1.5rem; }
    h1 { margin-bottom: 0.5rem; }
    .rolagem { padding: 0; overflow-x: auto; }
    table { width: 100%; min-width: 48rem; border-collapse: collapse; }
    th, td { padding: 0.75rem 1rem; border-bottom: 1px solid var(--divisoria); text-align: left; overflow-wrap: anywhere; }
    thead th { color: var(--texto-suave); font-size: 0.9rem; white-space: nowrap; }
    tbody tr:last-child > * { border-bottom: 0; }
    .numero { text-align: right; font-variant-numeric: tabular-nums; }
  `,
})
export class ConsultaMateriais {
  private readonly api = inject(ApiService);
  protected readonly materiais = signal<Material[] | null>(null);
  protected readonly falhou = signal(false);

  constructor() {
    this.carregar();
  }

  protected carregar(): void {
    this.falhou.set(false);
    this.api.listarMateriais().subscribe({
      next: (lista) => this.materiais.set(lista),
      error: () => this.falhou.set(true),
    });
  }
}
