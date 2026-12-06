import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

let http: HttpTestingController;
beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
  });
  http = TestBed.inject(HttpTestingController);
});
afterEach(() => http.verify());

async function abrir(rota: string) {
  const tela = await RouterTestingHarness.create(rota);
  const pagina = tela.fixture.nativeElement as HTMLElement;
  return {
    pagina,
    estabilizar: () => tela.fixture.whenStable(),
    preencher(id: string, valor: string) {
      const campo = pagina.querySelector<HTMLInputElement>(`#${id}`)!;
      campo.value = valor;
      campo.dispatchEvent(new Event('input'));
    },
    async salvar() {
      pagina.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
      await tela.fixture.whenStable();
    },
  };
}

it('oferece as quatro telas na navegação', async () => {
  const fixture = TestBed.createComponent(App);
  await fixture.whenStable();
  expect(fixture.nativeElement.querySelectorAll('nav a').length).toBe(4);
});

it('cadastra um material e limpa o formulário', async () => {
  const t = await abrir('/materiais/novo');
  t.preencher('descricao', 'Cadeira');
  t.preencher('quantidade', '10');
  t.preencher('localizacao', 'Sala 1');
  t.preencher('estado_conservacao', 'Bom');
  await t.salvar();
  const requisicao = http.expectOne({ method: 'POST', url: '/api/materiais' });
  expect(requisicao.request.body).toEqual({
    descricao: 'Cadeira', quantidade: 10, localizacao: 'Sala 1', estado_conservacao: 'Bom',
  });
  requisicao.flush({ descricao: 'Cadeira' });
  await t.estabilizar();
  expect(t.pagina.querySelector('[role=status]')?.textContent).toContain('"Cadeira" cadastrado');
  expect(t.pagina.querySelector<HTMLInputElement>('#descricao')?.value).toBe('');
});

it('não envia material com quantidade zero ou campos em branco', async () => {
  const t = await abrir('/materiais/novo');
  t.preencher('descricao', '   ');
  t.preencher('quantidade', '0');
  await t.salvar();
  expect(t.pagina.querySelector('#descricao-erro')?.textContent).toBe('Campo obrigatório.');
  expect(t.pagina.querySelector('#quantidade-erro')?.textContent).toBe('Deve ser maior que zero.');
});

it('mostra no campo a identificação funcional duplicada', async () => {
  const t = await abrir('/responsaveis/novo');
  t.preencher('nome', 'Fulano');
  t.preencher('identificacao_funcional', 'F-1');
  await t.salvar();
  const mensagem = 'Identificação funcional já cadastrada.';
  http.expectOne('/api/responsaveis').flush(
    { mensagem, campos: { identificacao_funcional: mensagem } },
    { status: 409, statusText: 'Conflict' },
  );
  await t.estabilizar();
  expect(t.pagina.querySelector('#identificacao_funcional-erro')?.textContent).toBe(mensagem);
});

it('lista os materiais sem interpretar HTML digitado', async () => {
  const t = await abrir('/materiais');
  http.expectOne('/api/materiais').flush([{
    id_material: 1, descricao: '<b>Mesa</b>', quantidade: 2, localizacao: 'Sala 1',
    estado_conservacao: 'Bom', data_cadastro: '2026-12-06', id_responsavel: null, nome_responsavel: null,
  }]);
  await t.estabilizar();
  const linha = t.pagina.querySelector('tbody tr')!;
  expect(linha.textContent).toContain('<b>Mesa</b>');
  expect(linha.textContent).toContain('06/12/2026');
  expect(linha.querySelector('b')).toBeNull();
});

it('permite tentar de novo quando a consulta falha', async () => {
  const t = await abrir('/materiais');
  http.expectOne('/api/materiais').flush(null, { status: 500, statusText: 'Erro' });
  await t.estabilizar();
  t.pagina.querySelector<HTMLButtonElement>('[role=alert] button')!.click();
  http.expectOne('/api/materiais').flush([]);
  await t.estabilizar();
  expect(t.pagina.textContent).toContain('Nenhum material cadastrado.');
});

it('mostra os três atalhos no menu principal', async () => {
  const { pagina } = await abrir('/');
  const destinos = [...pagina.querySelectorAll('li a')].map((a) => a.getAttribute('href'));
  expect(destinos).toEqual(['/materiais/novo', '/materiais', '/responsaveis/novo']);
});

it('leva o foco ao conteúdo pelo link de atalho', async () => {
  const fixture = TestBed.createComponent(App);
  document.body.append(fixture.nativeElement);
  await fixture.whenStable();
  fixture.nativeElement.querySelector('.pular').click();
  expect(document.activeElement?.id).toBe('conteudo');
});

it('cadastra um responsável como ativo por padrão', async () => {
  const t = await abrir('/responsaveis/novo');
  t.preencher('nome', 'Fulano');
  t.preencher('identificacao_funcional', 'F-1');
  await t.salvar();
  const requisicao = http.expectOne('/api/responsaveis');
  expect(requisicao.request.body.situacao).toBe('ativo');
  requisicao.flush({ nome: 'Fulano' });
  await t.estabilizar();
  expect(t.pagina.querySelector('[role=status]')?.textContent).toContain('"Fulano" cadastrado');
});

it('avisa quando o servidor não responde ao cadastro de material', async () => {
  const t = await abrir('/materiais/novo');
  for (const [id, valor] of [['descricao', 'Mesa'], ['quantidade', '1'], ['localizacao', 'Sala'], ['estado_conservacao', 'Bom']]) {
    t.preencher(id, valor);
  }
  await t.salvar();
  http.expectOne('/api/materiais').error(new ProgressEvent('error'));
  await t.estabilizar();
  expect(t.pagina.querySelector('[role=alert]')?.textContent).toContain('Não foi possível acessar o servidor');
  expect(t.pagina.querySelector<HTMLInputElement>('#descricao')?.value).toBe('Mesa');
});
