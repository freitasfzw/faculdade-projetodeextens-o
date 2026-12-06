import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Material, NovoMaterial, NovoResponsavel, Responsavel } from './modelos';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  listarMateriais() {
    return this.http.get<Material[]>('/api/materiais');
  }

  cadastrarMaterial(material: NovoMaterial) {
    return this.http.post<Material>('/api/materiais', material);
  }

  cadastrarResponsavel(responsavel: NovoResponsavel) {
    return this.http.post<Responsavel>('/api/responsaveis', responsavel);
  }
}
