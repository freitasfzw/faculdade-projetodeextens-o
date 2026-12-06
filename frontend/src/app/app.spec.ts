import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('mostra o nome do sistema', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const pagina = fixture.nativeElement as HTMLElement;
    expect(pagina.querySelector('h1')?.textContent).toContain('Gestão de Material Carga');
  });
});
