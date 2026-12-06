import { Routes } from '@angular/router';
import { CadastroMaterial } from './paginas/cadastro-material';
import { CadastroResponsavel } from './paginas/cadastro-responsavel';
import { ConsultaMateriais } from './paginas/consulta-materiais';
import { Menu } from './paginas/menu';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Menu, title: 'Menu principal | Material Carga' },
  { path: 'materiais', component: ConsultaMateriais, title: 'Materiais cadastrados | Material Carga' },
  { path: 'materiais/novo', component: CadastroMaterial, title: 'Cadastrar material | Material Carga' },
  { path: 'responsaveis/novo', component: CadastroResponsavel, title: 'Cadastrar responsável | Material Carga' },
  { path: '**', redirectTo: '' },
];
