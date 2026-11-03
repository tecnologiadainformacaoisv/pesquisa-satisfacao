# Changelog — Pesquisa de Satisfação ISV

Todas as versões seguem [Semantic Versioning](https://semver.org/lang/pt-BR/):  
`MAJOR.MINOR.PATCH` — MAJOR permanece 0 enquanto pré-produção; 1.0.0 no primeiro deploy real.

---

## [1.1.61] — 2026-11-03
### Adicionado
- `supabase/`: escopo de acesso opcional por **unidade** (além de município) no login do dashboard — coluna `perfis.unidades` (migration 0004), filtro extra em `dashboard-proxy`, suporte no convite (`admin-convidar`) e no painel `admin.html` (novo seletor de unidades, populado a partir do(s) município(s) marcado(s)). Caso de uso: diretora administrativa com acesso restrito só à UPA Jurema (Caucaia), não às outras 3 unidades do município.

### Corrigido
- `dashboard.html` + `supabase/functions/dashboard-proxy`: base **Escritório Central** (clima organizacional) não tem coluna Município/Unidade, então não dava pra filtrar por escopo — ficava acessível pra qualquer usuário autenticado, inclusive quem tem acesso restrito a só 1 unidade. Bloqueado em duas camadas: `dashboard.html` esconde o botão pra quem não é `super_admin`, e `dashboard-proxy` agora recusa (403) a ação `dadosEscritorio` no servidor pra quem não é `super_admin` — a interface sozinha não bastava, dava pra chamar a Edge Function direto com um JWT válido e pegar os dados mesmo sem o botão aparecer.

---

## [1.1.60] — 2026-10-16
### Corrigido
- `dashboard.html`: dropdown de Mês somava respostas de todos os anos juntos, ignorando o filtro de Ano (ex: "Dezembro" aparecia com total alto mesmo sem o ano corrente ter chegado lá) — `contagemPorMes()` agora respeita o Ano selecionado, igual `contagemPorDia()` já fazia.

### Alterado — UX/UI do dashboard (sessão de revisão visual)
- NPS Score vira o elemento "hero" da tela: banner escuro em destaque, primeiro na ordem (antes do bloco de métricas gerais), número bem maior; removido o card duplicado de NPS na grade de métricas (o número só aparecia uma vez agora).
- Fundo da página trocado de um azul claro (quase a mesma cor da marca) para um cinza neutro — dá mais contraste pro azul institucional se destacar onde importa.
- Cards de filtro/seletor de base/gerador de QR ficam mais discretos (sem sombra, borda fina) vs. cards de conteúdo (gráficos/métricas/comentários), que mantêm a elevação.
- Removido o padrão "eyebrow label" (texto pequeno e espaçado) dos rótulos dos cards de métrica — mantido caixa alta, mas maior e mais legível.
- Fonte Manrope (Google Fonts) adicionada pra títulos/números grandes, dando hierarquia tipográfica real; corpo de texto continua em Segoe UI. Gráficos (Chart.js) passam a usar Segoe UI em vez da fonte padrão dele.
- Ícones de emoji decorativos dos cards de métrica tiveram a opacidade ajustada (estavam quase invisíveis); logo do ISV (versão branca, gerada a partir do PNG oficial) adicionada ao lado do título do cabeçalho, substituindo o emoji 🏥.
- Contraste de texto secundário melhorado (`#95a5a6` → `#64748b`) em vários pontos: subtítulos de gráfico, "sub" dos cards de métrica, nota do seletor de base, data dos comentários, estado vazio, "Atualizado às...", contador de comentários.
- Foco de teclado visível (`:focus-visible`) adicionado a botões/selects/inputs/links — antes dependia só de troca de cor de borda, indicador fraco pra navegação por teclado.
- `css/instituto.css`: suporte a `prefers-reduced-motion` — desliga hover lift/transições decorativas pra quem pediu isso no sistema operacional.
- Layouts que quebram linha em telas estreitas agora centralizam a linha incompleta em vez de ficar grudados à esquerda (cabeçalho, botões de base de dados, grade de métricas — ex: "Tempo Espera" sozinho numa segunda fileira).
- Botão "Atualizar" do cabeçalho ganha destaque visual (sólido, igual o "Gerar QR Code") por ser a ação mais usada.
- Gráfico de barras do NPS (Detratores/Neutros/Promotores) mantém o fundo escuro também na impressão (decisão deliberada — alternar cores dinamicamente no `beforeprint` se provou instável com o Chart.js, cortando barras/eixos na prévia de impressão do Chrome).

---

## [1.1.59] — 2026-10-15
### Corrigido
- `pesquisa.html`: ao abrir um QR code de acesso direto (`?municipio=&unidade=`) num celular que já tinha configurado algum tablet antes, a tela mostrava por alguns segundos a unidade antiga salva no `localStorage` antes de trocar pra unidade correta do QR ("flash" da unidade errada). Agora, quando a URL traz esses parâmetros, a tela fica em estado de carregamento neutro até a validação terminar, em vez de renderizar a config antiga primeiro.
- `pesquisa.html`: botão "Iniciar Pesquisa" nasce desabilitado ("Carregando...") até a configuração da unidade (local ou validada por QR) ser confirmada — evita iniciar a pesquisa antes da unidade certa estar definida.
- `pesquisa.html`: corrigido caso extremo de link de QR malformado (só `municipio` ou só `unidade` na URL, sem o par completo) que deixava a tela presa em "Carregando..." permanentemente — agora cai no fallback normal (config local ou tela de "não configurada").

---

## [1.1.58] — 2026-10-15
### Alterado
- `dashboard.html`: padding de baixo ajustado no painel do gerador de QR code (`#qrToolSection`) e na caixa de preview do cartaz (`.qr-poster-box`), a gosto do usuário via teste visual no live server.

---

## [1.1.57] — 2026-10-15
### Alterado
- `dashboard.html`: fórmula do "NPS Score" muda a pedido da diretoria — passa a ser `(promotores + neutros − detratores) / total × 100`, em vez da fórmula clássica de mercado `(promotores − detratores) / total × 100`. Afeta só a exibição no dashboard; não muda os dados salvos nem o cálculo de % de promotores/neutros/detratores individualmente.

---

## [1.1.56] — 2026-10-15
### Revertido
- `css/instituto.css`: desfeita a borda de 2px em `.card-panel` (adicionada na v1.1.55) — usuário não gostou do resultado visual, a reavaliar depois.

---

## [1.1.55] — 2026-10-15
### Alterado
- `dashboard.html`: nome do PDF do cartaz passa a ser legível ("Unidade - Município.pdf", com acentos e espaços) em vez de slug ASCII, pra identificar o equipamento só pelo nome do arquivo baixado.
- `dashboard.html`: preview do cartaz esconde a barra de ferramentas nativa do visualizador de PDF do navegador (`#toolbar=0`) — o ícone de salvar dela ignorava o nome de arquivo definido pelo app; só o botão "Baixar PDF" deve ser usado.
- `dashboard.html`: título/subtítulo do gerador de QR code centralizados.
- `css/instituto.css`: `.card-panel` (base de todas as caixas do dashboard — filtros, métricas, gráficos, comentários, gerador de QR) ganha borda de 2px na cor institucional (`--instituto-primary-2`), separando visualmente os setores da tela.

---

## [1.1.54] — 2026-10-15
### Adicionado
- `dashboard.html`: botão "Gerar QR Code" agora compõe o cartaz completo (template oficial + logo do município + QR) em vez de gerar só o QR cru, e o resultado vira um PDF (via jsPDF) exibido numa caixa sobreposta à tela (modal) para visualização e download — não fica mais embutido na própria aba do dashboard.
### Alterado
- `dashboard.html`: toolbar do gerador de QR code centralizada, com os selects de Município/Unidade ganhando o mesmo estilo arredondado dos demais filtros do dashboard (antes usavam o select nativo do navegador, sem estilo).

---

## [1.1.53] — 2026-10-15
### Adicionado
- `pesquisa.html`: logos oficiais de mais 10 municípios em `MUNICIPIO_LOGOS` (baixados dos sites oficiais das prefeituras) — Forquilha, Guaraciaba do Norte, Iguatu, Lavras da Mangabeira, Massapé, Orós, Pacatuba, Pedra Branca, Tabuleiro do Norte, Várzea Alegre. Aparecem no header do formulário quando o tablet/QR code está configurado pra esses municípios.
- `sw.js`: adicionados ao cache os logos de município que faltavam (incluindo `maracanau.jpeg` e `caps-tabuleiro-ana-rita.jpeg`, da v1.1.49, que nunca tinham sido cacheados).

---

## [1.1.52] — 2026-10-14
### Corrigido
- `dashboard.html`: botão "Gerar QR Code" invisível — usava `.btn-outline` (texto branco em fundo transparente, feita pro cabeçalho escuro) dentro de um card de fundo branco, ficando texto branco sobre branco. Trocado pra `.btn--primary` (fundo colorido, visível).

---

## [1.1.51] — 2026-10-14
### Corrigido
- `dashboard.html`: dropdown de Município do gerador de QR code nunca aparecia populado — faltava a função que preenchia as opções (só existia a cascata de Unidade). Corrigido com `popularQrMunicipio()`, chamada no carregamento inicial e em todo refresh.

---

## [1.1.50] — 2026-10-14
### Alterado
- Gerador de QR code (unidades sem tablet físico) movido de `supabase/admin.html` (só super_admin/TI) pra `dashboard.html`, visível também pra papel `admin` — quem contata as unidades no dia a dia (analista de qualidade) não precisa de acesso de TI só pra gerar um link/QR. Sem trava por município do perfil (gera de qualquer unidade da rede, de propósito). Escondido do relatório impresso.

---

## [1.1.49] — 2026-10-14
### Adicionado
- `pesquisa.html`: logo institucional mostrado quando a unidade é configurada — agora suporta logo por UNIDADE específica (`UNIDADE_LOGOS`, tem prioridade sobre o logo genérico de município), além do logo por município já existente (`MUNICIPIO_LOGOS`). Adicionados: logo "Prefeitura de Maracanaú" (município) e brasão do CAPS de Tabuleiro do Norte (só pra essa unidade — não deveria aparecer nas demais unidades do município).

---

## [1.1.48] — 2026-10-14
### Adicionado
- `pesquisa.html`: acesso direto via QR code pra unidades sem tablet físico (ex: 4 UBS de Lavras da Mangabeira) — URL com `?municipio=X&unidade=Y` pula o overlay de configuração direto pro formulário, no celular do próprio paciente. Município/unidade são validados contra a aba Equipamentos real antes de aceitar (evita virar "município fantasma" se o link tiver erro de digitação); não grava no `localStorage` (não deve "lembrar" o scan de um paciente pro próximo que usar o mesmo aparelho).

---

## [1.1.46] — 2026-09-17
### Alterado
- `index.html`: card do Dashboard (5º item, ímpar no grid de 2 colunas) ficava sozinho grudado à esquerda na última linha. Agora ocupa a largura toda (`grid-column: 1 / -1`) e vira um banner horizontal (ícone | texto | botão) — centralizado, maior, melhor encaixado no grid. Em telas estreitas (≤560px) volta ao layout em coluna, igual aos outros cards.

---

## [1.1.45] — 2026-09-17
### Alterado
- `index.html`: título do card "Pesquisa — Escritório Central" encurtado para "Pesquisa — Escritório" — quebrava em 2 linhas (único dos 4 cards), desalinhando a simetria com os demais.

---

## [1.1.44] — 2026-09-17
### Adicionado
- Novo formulário `pesquisa-escritorio.html` (Escritório Central) — pesquisa de clima organizacional (identificação opcional + 8 blocos Likert 1-5: ambiente físico, liderança, comunicação interna, reconhecimento, remuneração, equilíbrio vida-trabalho, propósito, satisfação geral + NPS + 3 perguntas abertas), portado de mockup estático fornecido pelo usuário. Sem overlay de configuração de unidade — pesquisa não é vinculada a município/unidade de saúde. Backend: novo tipo `escritorio` em `doPost`/`doGet` do Apps Script, gravando na nova aba `Respostas_Escritorio`.
- `sw.js`: `pesquisa-escritorio.html` adicionado ao App Shell; `APP_VERSION` bumpada.

---

## [1.1.43] — 2026-09-14
### Alterado
- `dashboard.html`: contagem de respostas nos dropdowns (Mês, Dia, Município, Unidade) — Mês e Dia ganham contagem pela primeira vez; e em todos os 4, a contagem só aparece enquanto o dropdown está aberto (ex: "Setembro (312)") — assim que fecha/seleciona, volta a mostrar só o nome puro, sem "(N)" grudado no valor selecionado. Cor (verde/cinza) de Município/Unidade continua sempre visível.

---

## [1.1.42] — 2026-09-14
### Alterado
- `dashboard.html`: filtro Ano — texto "Total (todos os anos)" encurtado pra "(Total)". Filtro Unidade mais largo (200px → 260px, só ele) — nomes longos de unidade (ex: "Anexo Cacimba Velha de Cima (CSF Tangente)") cortavam.

---

## [1.1.41] — 2026-09-14
### Adicionado
- `dashboard.html`: opções de Município/Unidade coloridas por contagem — verde quem tem resposta, cinza itálico quem está cadastrado mas ainda sem nenhuma.

---

## [1.1.40] — 2026-09-14
### Adicionado
- `dashboard.html`: dropdowns de Município e Unidade mostram a contagem de respostas entre parênteses (ex: "Caucaia (312)") — evita ter que clicar em cada um só pra descobrir se está vazio. Calculado a partir dos dados já carregados no cliente, sem chamada nova ao servidor. Ordem alfabética mantida.

---

## [1.1.39] — 2026-09-14
### Alterado
- `dashboard.html`: barra de informações do relatório impresso — total de respostas ganha rótulo "Total de respostas:" (antes aparecia solto, sem negrito, junto dos outros campos rotulados: Base/Período/Município/Unidade).

---

## [1.1.38] — 2026-09-14
### Alterado
- `dashboard.html`: título do cabeçalho impresso aumentado (20px → 28px).

---

## [1.1.37] — 2026-09-14
### Alterado
- `dashboard.html`: título "Relatório de Satisfação do Paciente" do cabeçalho impresso centralizado (era alinhado à esquerda).

---

## [1.1.36] — 2026-09-14
### Alterado
- `dashboard.html`: relatório impresso — título "Gráficos" removido (linha divisória continua), a pedido do usuário. Cards de "Métricas gerais" mais compactos (padding/fonte menores só na impressão), pra sobrar espaço do card de NPS subir pra mesma página em vez de começar sozinho na seguinte.

---

## [1.1.35] — 2026-09-14
### Alterado
- `dashboard.html`: relatório impresso — gráficos, cards e espaçamentos reduzidos especificamente na impressão (senão iguais ao tamanho de tela), pra sobrar menos espaço em branco entre páginas quando só 1 gráfico cabia onde teria espaço pra mais.

---

## [1.1.34] — 2026-09-14
### Revertido
- `dashboard.html`: removida por completo a feature de capa no relatório impresso (v1.1.24 a v1.1.33, 8+ tentativas) — problema recorrente de renderização na transição capa→página 2 sem solução estável encontrada. Voltou ao estado anterior à capa (v1.1.23: timbrado como fundo de página inteira, sem capa própria), mantendo os 2 fixes que já tinham sido feitos nesse meio tempo e são independentes da capa: `<img>` fixed em vez de `background-attachment:fixed` (bug de renderização "espinhos") e `box-decoration-break: clone` (padding repetindo em toda página).

---

## [1.1.33] — 2026-09-14
### Alterado
- `dashboard.html`: relatório impresso — trocada por completo a técnica usada pra separar a capa (sem timbrado) das páginas de conteúdo (com timbrado repetido). Em vez de padding no `body` + margin negativo na capa pra "cancelar"/"cobrir" (fonte de bugs recorrentes especificamente na transição capa→página 2, mesmo com a matemática conferida), usa `@page :first { margin: 0 }` (capa) + `@page { margin: 34mm 16mm 38mm }` (demais páginas) — recurso nativo de CSS Paged Media, sem cálculo manual em mm.

---

## [1.1.32] — 2026-09-14
### Revertido
- `dashboard.html`: a reestruturação da v1.1.31 (timbrado como background de `#printConteudo` em vez de `<img>` fixed) saiu pior — imagem distorcida e texto do cabeçalho vazando na capa em todas as páginas. Revertido pra arquitetura da v1.1.30 (`<img>` fixed + capa mascarando com folga de 3mm), que estava correta na matemática (conferida pelo revisor), enquanto se investiga com mais cuidado antes de tentar de novo.

---

## [1.1.30] — 2026-09-14
### Corrigido
- `dashboard.html`: rodapé de contato do timbrado repetido (páginas de conteúdo) vazava numa frestinha por baixo da capa impressa. Capa ganhou 3mm de folga só na borda inferior (topo/laterais já cobriam exato) pra garantir cobertura total da página física.

---

## [1.1.29] — 2026-09-14
### Alterado
- `dashboard.html`: os 4 círculos decorativos da capa (reconstruídos em CSS na v1.1.28, aproximação visual imprecisa) viraram uma única imagem real (`assets/capa-circulos.png`), recortada de um PNG exportado pelo próprio usuário direto do Word — fica pixel-fiel ao modelo em vez de aproximado.

---

## [1.1.28] — 2026-09-14
### Alterado
- `dashboard.html`: capa do relatório impresso reconstruída a partir de um print real do modelo Word (`docs/Capa.dotx`) — logo pequena no canto superior esquerdo, bloco de título/subtítulo alinhado à esquerda (não mais centralizado), tagline como pílula verde com texto branco, e 4 círculos decorativos azul/verde (tentativa em CSS puro, substituída na v1.1.29 por uma imagem real) sangrando pelas bordas esquerda/inferior da página.

---

## [1.1.27] — 2026-09-14
### Alterado
- `dashboard.html`: capa do relatório impresso — as barras de acento azul/verde no topo e rodapé (adicionadas na v1.1.26) ainda pareciam um "cabeçalho/rodapé" pro usuário. Removidas; no lugar, um realce verde suave só atrás do texto do título (baseado no modelo real `docs/Capa.dotx`, que usa faixas coloridas do tamanho do texto, não barras de página inteira).

---

## [1.1.26] — 2026-09-14
### Corrigido
- `dashboard.html`: capa do relatório impresso estava mostrando o mesmo timbrado repetido (cabeçalho/marca d'água/rodapé) que aparece nas páginas de conteúdo. A capa agora tem fundo branco opaco e design próprio (barras de acento azul/verde no topo e no rodapé, sem repetir o cabeçalho/rodapé do timbrado), full-bleed até a borda física da página.

---

## [1.1.25] — 2026-09-14
### Corrigido
- `dashboard.html`: relatório impresso — o timbrado saía com um padrão de "espinhos"/interferência visual em vez da imagem, tanto na capa quanto nas páginas seguintes. Causa: `background-image` + `background-attachment: fixed` + `background-size: 100% 100%` no `body` é uma combinação com bug real de renderização em impressão no Chrome. Trocado por uma tag `<img id="printTimbradoBg">` de verdade com `position: fixed`, técnica confiável pra repetir algo em toda página impressa.

---

## [1.1.24] — 2026-09-14
### Corrigido
- `dashboard.html`: relatório impresso — `padding-top`/`padding-bottom` do `body` (respiro entre o conteúdo real e a arte do timbrado) só se aplicava na 1ª e na última página; nas páginas do meio o conteúdo colava direto na borda/rodapé do timbrado. Corrigido com `box-decoration-break: clone`, que repete esse respiro em toda página.
### Adicionado
- `dashboard.html`: capa própria no relatório impresso (página 1, antes do conteúdo) — baseada no modelo `docs/Timbrado ISV.dotx` (logo, tagline "Inovar para cuidar, Gerir para transformar!", Título/Subtítulo). Título = município filtrado (ou "Rede ISV" se "Todos"); Subtítulo = período + unidade filtrada, ou contagem real de equipamentos de saúde daquele município (vinda da aba Equipamentos).

---

## [1.1.23] — 2026-09-14
### Adicionado
- `dashboard.html`: relatório impresso ganha o timbrado oficial do ISV (`assets/timbrado-isv.png`) como fundo de página inteira — cabeçalho azul/verde com logo, marca d'água central e rodapé com contato/CNPJ sangrando até a borda do papel (`@page margin: 0`, imagem fixada via `background-attachment: fixed` pra repetir em toda página). O cabeçalho de texto do relatório (título/período/filtros) passa a ficar dentro da área em branco do timbrado, sem duplicar a logo.

---

## [1.1.22] — 2026-09-14
### Corrigido
- `dashboard.html`: relatório impresso — a seção "Comentários" podia sair com uma página quase em branco (só o título) antes da lista de comentários aparecer, porque `.comments-section` tinha `break-inside: avoid` (a caixa inteira, com 200+ comentários às vezes, não cabia de uma vez e o navegador jogava tudo pra página seguinte). Removido de `.comments-section` — cada `.comment-item` individual continua protegido contra ser cortado ao meio.

---

## [1.1.21] — 2026-09-14
### Alterado
- `dashboard.html`: relatório impresso ("🖨 Imprimir Relatório") reformulado — antes era literalmente a tela do dashboard impressa (inclusive o próprio botão de imprimir aparecia no papel, bug real). Agora tem cabeçalho dedicado (logo ISV, título, base/período/município/unidade aplicados, total de respostas, data de geração), seções separadas por título ("Métricas gerais", "Gráficos", "Comentários" — esta começa em página nova), rodapé, e toda a navegação/filtros/botões somem do papel.
- `dashboard.html` / `supabase/functions/dashboard-proxy`: mitigação de falha intermitente ao carregar dados (404 com página de challenge da Cloudflare) — retry automático 1x em qualquer falha, cache-buster movido do navegador pra dentro da Edge Function, auto-refresh de 30s pra 60s, `Cache-Control: no-store`.
- `supabase/admin.html`: campo de município no convite/edição de usuário trocado de texto livre pra um seletor com checkbox (evita erro de digitação); edição inline de usuário existente (papel/municípios) adicionada — antes só dava pra convidar/listar.
- `appscript/codigo.js`: consolidado (426 → 359 linhas) extraindo padrões repetidos (`jsonResponse_`, `idJaExiste_`, `lerAbaComoJson_`), sem mudança de comportamento.

---

## [1.1.20] — 2026-09-09
### Alterado
- `dashboard.html`: login trocado de senha única compartilhada pra Supabase Auth (e-mail + senha individual, convite feito por admin). Adiciona botão "Sair". Sessão persiste via supabase-js (localStorage próprio, refresh token) em vez da lógica manual anterior.
- `dashboard.html`: as 4 chamadas de dados (`dados`, `dadosAntigos`, `dadosInternos`/`dadosColaboradores`, `config`) trocadas de fetch direto ao Apps Script (com `DADOS_TOKEN` embutido) pra passar pela Edge Function `dashboard-proxy` — o token não existe mais no código-fonte do dashboard, fica guardado como secret no servidor.

---

## [1.1.19] — 2026-09-08
### Alterado
- `index.html`: título do card de Paciente Externo padronizado pra "Pesquisa — Paciente Externo", seguindo o mesmo padrão dos cards de Interno/Colaborador (antes era só "Formulário de Pesquisa", genérico e inconsistente com os demais).

---

## [1.1.18] — 2026-09-02
### Corrigido
- Achado durante bateria de testes de toque real (puppeteer): o auto-reload do Service Worker (existe desde v0.3.2, recarrega a página sozinha quando uma versão nova ativa) podia disparar bem no meio de alguém preenchendo o overlay de configuração do tablet, perdendo a senha/seleção digitada. Corrigido nos 3 formulários (`pesquisa.html`, `pesquisa-interno.html`, `pesquisa-colaborador.html`): o reload automático agora também verifica se o overlay de configuração está fechado antes de recarregar. Não afeta o fluxo normal de resposta do paciente/colaborador — só a tela de configuração.
### Testado
- Bateria de teste de toque real (não API) rodada nos 3 formulários via automação de navegador (puppeteer): configuração completa + clique em cada estrela/NPS/Sim-Não + envio, confirmando dado correto na planilha única de produção. 0 erros de console.
- Script de limpeza de dados de teste (`appscript/limpezaTestes.js`) usado para remover 10 linhas de teste acumuladas ao longo dos testes desta sessão, com conferência prévia (dry-run) antes da exclusão definitiva.

---

## [1.1.17] — 2026-09-02
### Corrigido
- Achado numa auditoria geral pós-Fase 2: o gráfico "Evolução Mensal — NPS" ignorava o filtro de Município/Unidade (só os outros 3 gráficos/cards respeitavam) — filtrar por uma unidade específica continuava mostrando a tendência agregada de todas as unidades da base, sem nenhum aviso visual disso. Corrigido: o gráfico de tendência agora respeita Município/Unidade (mas continua ignorando Mês/Dia/Ano de propósito, já que é sempre "últimos 12 meses").
- `expansaoEquipamentos.js`: commit da função `desativarDuplicatasCaucaia()` (já executada contra produção em 2026-09-01, corrigindo 3 unidades de Caucaia cadastradas em duplicidade na Etapa 1).

---

## [1.1.16] — 2026-09-01
### Revertido
- Filtro de Dia no dashboard volta a abrir sempre em "Todos" (revertendo o padrão "dia atual" introduzido na v1.1.10). Na prática, ao apresentar o dashboard, ficou confuso parecer que só havia 1 resposta no dia — "Todos" é mais representativo como visão padrão.
### Corrigido
- Relatório impresso (`window.print()`) escondia os `<select>` de filtro (Mês/Dia/Ano/Município/Unidade) por completo — o PDF/impresso não mostrava quais filtros geraram os números exibidos. Agora eles continuam visíveis na impressão, só sem aparência de dropdown (sem borda/fundo/seta).

---

## [1.1.15] — 2026-09-01
### Adicionado
- Dashboard (`dashboard.html`) ganha 2 bases novas no seletor: **Paciente Interno** e **Colaborador**, ao lado de Nova/Antiga — Etapa 5 da Fase 2, fecha o ciclo de visibilidade dos dados migrados/coletados nas etapas anteriores.
- `codigo.js`: `doGet` ganha `?action=dadosInternos` e `?action=dadosColaboradores`, protegidos pelo mesmo `token` de `dados`/`dadosAntigos`.
### Alterado
- Cards de métricas do dashboard passam a ser gerados dinamicamente por base (`renderCardsGrid()`) em vez de IDs fixos por campo — necessário porque Colaborador não tem NPS e tem um campo Sim/Não (Alimentação) que não existe nas outras bases. Comportamento das bases Nova/Antiga não muda, só a forma como o HTML é gerado.
- Seção de NPS (gauge + 2 gráficos) fica oculta quando a base ativa não tem NPS (só acontece em Colaborador).

---

## [1.1.14] — 2026-09-01
### Adicionado
- Novo formulário `pesquisa-colaborador.html` — Colaborador, Etapa 4 da Fase 2. Mesmo padrão de `pesquisa-interno.html` (arquivo separado, overlay de configuração próprio). Perguntas: Instalações, Higiene, Segurança, Meios de trabalho, Conforto/bem-estar, Reconhecimento (líderes), Reconhecimento (colegas) — estrelas 1-5 — mais Alimentação (Sim/Não, componente novo de 2 botões) e Comentário.
- `codigo.js`: `doPost` ganha mais um branch, `tipo: 'colaborador'` → `doPostColaborador`, gravando em `Respostas_Colaboradores`. Aditivo apenas — Externo e Interno permanecem inalterados.
- `index.html` ganha card linkando pro formulário de Colaborador.
- `sw.js` cacheia `pesquisa-colaborador.html`.

---

## [1.1.13] — 2026-09-01
### Adicionado
- Novo formulário `pesquisa-interno.html` — Paciente Interno (internado), Etapa 3 da Fase 2. Fluxo separado de `pesquisa.html` (mesmo padrão de `dashboard.html`), com overlay de configuração próprio (senha + Município/Unidade, mesma mecânica do Externo). Perguntas: Recepção, Enfermagem, Médico, Serviço Social, Higiene/Limpeza (estrelas 1-5) + NPS 0-10 + Comentário.
- `codigo.js`: `doPost` passa a aceitar um campo `tipo` no payload. Mudança **aditiva only** — ausência de `tipo` (todo tablet de Caucaia hoje) mantém o comportamento idêntico de sempre, gravando em `Respostas_Externas`. `tipo: 'interno'` grava em `Respostas_Internas` via nova função `doPostInterno`.
- `index.html` ganha card novo linkando pro formulário de Paciente Interno.
- `sw.js` cacheia `pesquisa-interno.html`.

---

## [1.1.12] — 2026-08-28
### Corrigido
- Achado do revisor numa revisão geral pós-implantação (sem mudança de código associada, revisão pedida "a frio"): `trySyncQueue()` sobrescrevia a fila offline inteira (`localStorage`) usando o snapshot tirado no início da sincronização. Se um paciente terminasse o formulário e sua resposta caísse na fila (offline ou falha de envio) *durante* a janela em que uma sincronização anterior já estava rodando (a fila é processada um item por vez, com 800ms de espera entre eles — pode levar vários segundos), essa resposta nova era perdida silenciosamente: gravada no `localStorage` nesse meio-tempo, depois apagada quando a sincronização terminava, sem nunca chegar na planilha nem continuar na fila. Corrigido: agora `trySyncQueue()` relê a fila do zero ao final e remove só os itens confirmados como enviados (por ID), preservando qualquer entrada nova que tenha entrado durante a sincronização.

---

## [1.1.11] — 2026-08-28
### Alterado
- Envio das respostas do paciente (`pesquisa.html`) passa a usar `fetch()` (body form-urlencoded, sem preflight CORS) como transporte principal, em vez do formulário via `<iframe>` oculto. Testado no 4º tablet físico assim que chegou — motivo da troca: o iframe nunca deixava o cliente ler o status real da resposta do Apps Script (sucesso/erro/duplicado ficavam invisíveis, só dava pra assumir sucesso pelo evento `load`). `postDataComIframe` foi mantido como fallback automático caso o `fetch` falhe em algum device (rede/CORS atípicos), então não há regressão de comportamento nos tablets já em campo.

---

## [1.1.10] — 2026-08-21
### Adicionado
- Filtro de Dia no dashboard agora tenta cair no **dia atual** por padrão, na base Nova — as unidades atendem todo dia, então normalmente já vai ter resposta pra mostrar sem precisar filtrar manualmente. Se não houver dado ainda no dia (raro), cai automaticamente pra "Todos" (comportamento já existente reaproveitado). Base Antiga (histórico fechado) continua abrindo em "Total"/"Todos" como antes.
### Corrigido
- Achado do revisor antes de publicar: a troca de base não estava preservando a seleção de Dia (só mês/ano/município/unidade) — toda troca pra base Nova resetava o Dia pro atual mesmo se o usuário tivesse um dia específico selecionado pra comparar entre bases. Corrigido incluindo `dia` no objeto de persistência de `trocarBase()`.

---

## [1.1.9] — 2026-08-21
### Corrigido
- `renderizarComentarios()` no dashboard escapava `<`/`>` nos comentários (proteção contra XSS, já suficiente) mas não `&` — um comentário de paciente contendo `&` literal podia renderizar errado em casos raros. Corrigido a ordem/cobertura do escape (`&` primeiro, depois `<`/`>`).
- CLAUDE.md: uma referência histórica fixa ("Mitigação aplicada em vX.Y.Z") estava sendo reescrita a cada bump de versão pelo script de versionamento (substituição global de `v1.1.N` no arquivo inteiro) — voltou a apontar sempre pra versão *atual* em vez da versão em que a mitigação realmente foi implantada (v1.1.7). Corrigido de volta pro valor correto; atenção redobrada em bumps futuros pra não reincidir.

---

## [1.1.8] — 2026-08-20
### Adicionado (backend)
- Rate limit simples no `doPost` (`CacheService`, limite global — Apps Script não expõe IP do chamador em web apps) contra flood óbvio no endpoint público de envio.
- Validação de cabeçalho em `getDados()`/`getDadosAntigos()`: se uma célula de cabeçalho da planilha for editada sem querer, retorna erro claro em vez de virar `NaN`/`undefined` silencioso.
### Corrigido
- Sessão de login do dashboard agora renova a validade a cada acesso (antes expirava exatos 30 dias após o login original, sem aviso, mesmo em quem usa todo dia).
- Dashboard mostra um aviso visível (⚠ ao lado do contador de respostas) quando falha ao carregar dados do servidor — antes caía silenciosamente no backup local, parecendo "sem respostas hoje" em vez de sinalizar falha de API.
### Achado do revisor, mitigado
- O rate limit inicial (100 req/60s) poderia disparar sob uso legítimo (várias unidades resincronizando ao mesmo tempo após queda de rede) e, como `pesquisa.html` não distingue erro de sucesso no envio (transporte via iframe só olha se "carregou"), a resposta do paciente sumiria da fila sem aviso. Subido para 1000/60s — margem generosa que ainda barra flood malicioso real sem chegar perto do pico legítimo esperado. O problema de fundo (cliente não lê a resposta do servidor) continua sendo débito técnico conhecido, documentado, não corrigido nesta versão — precisa de teste real em tablet antes de trocar o transporte.

---

## [1.1.7] — 2026-08-20
### Corrigido (segurança)
- **Endpoints de dados de paciente agora exigem token**: `?action=dados` e `?action=dadosAntigos` eram públicos e anônimos — qualquer pessoa com a URL do Apps Script baixava todos os comentários/notas de pacientes, sem nunca passar pela senha do dashboard. Agora exigem `?token=` (`DADOS_TOKEN`, definido em `appscript/codigo.js` e `dashboard.html`, precisam ser idênticos). `?action=config` e `?action=configuracao` continuam públicos de propósito (tablets se autoconfiguram sem login). Confirmado ao vivo: sem token → bloqueado; token errado → bloqueado; token certo → funciona; POST de resposta do paciente segue 100% aberto, sem mudança.
- **Nota:** é mitigação parcial (segredo compartilhado, não autenticação real) — ver seção "Proteção de acesso aos dados" no CLAUDE.md para detalhes e a opção mais robusta (restrição por domínio Workspace) avaliada e adiada por risco técnico não testado.

---

## [1.1.6] — 2026-08-20
### Corrigido
- **Injeção de fórmula no Google Sheets/Excel** (spreadsheet formula injection): comentário do paciente começando com `=`, `+`, `-` ou `@` podia ser interpretado como fórmula ao abrir a planilha (ex.: `=HYPERLINK(...)`). Corrigido nos dois pontos onde o texto chega numa planilha: `doPost` (backend, antes do `appendRow`) e `exportarCSV()` (dashboard) — prefixo de apóstrofo força texto puro.
### Documentado
- Revisão de segurança encontrou exposição pública dos dados (endpoints `?action=dados`/`?action=dadosAntigos` são anônimos — a senha do dashboard protege só a interface, não o dado). Sem correção de baixo esforço na arquitetura atual; registrado no CLAUDE.md como decisão de negócio pendente, não uma correção silenciosa.

---

## [1.1.5] — 2026-08-20
### Corrigido
- **Corrida entre trocas de base rápidas:** clicar em "Antiga" e "Nova" em sequência antes do primeiro fetch terminar podia deixar a UI marcando uma base enquanto exibia dados da outra (a base antiga demora mais pra carregar — até 30s — então uma resposta atrasada podia sobrescrever a troca mais recente). Adicionado token de geração (`trocaBaseSeq`) em `trocarBase()` que descarta resultados obsoletos.
- **Fallback de `atualizar()` ignorava a base ativa:** se `todosDados` estivesse vazio (ex.: falha transitória ao carregar a base antiga), o código sempre recarregava a base *nova*, substituindo silenciosamente os dados exibidos mesmo com "Pesquisa Antiga" selecionada na tela.
- **Cache "envenenado" por falha de rede:** `carregarDadosAntigos()` agora retorna `null` em caso de erro (em vez de `[]`), distinguindo "falhou, tenta de novo na próxima troca" de "carregou e realmente está vazia".
### Adicionado
- `docs/migracao-respostas-antigas.md` — documenta os critérios usados na migração do Google Forms (mapeamento de campos/unidades, exclusões, geração de ID), já que o script rodou uma única vez via função temporária e não ficou no código-fonte.

---

## [1.1.4] — 2026-08-18
### Adicionado
- Filtros de Mês, Ano, Município e Unidade agora **persistem ao trocar de base** (Pesquisa Nova ↔ Antiga) sempre que o valor selecionado existir na base de destino — permite comparar, por exemplo, agosto da base antiga com agosto da base nova sem reconfigurar o filtro a cada troca. O que não existir na outra base (ex.: ano 2025, que só existe na base antiga) cai no padrão de sempre (Total para a antiga, mês atual para a nova).
- Mês sempre persiste entre as bases (são os mesmos 12 meses fixos, independem dos dados existirem ou não); Dia já se adaptava sozinho e continua funcionando igual.

---

## [1.1.3] — 2026-08-18
### Corrigido
- Login do dashboard não pede senha mais a cada refresh — sessão salva em `localStorage` por 30 dias após o primeiro login bem-sucedido. Antes, um refresh normal da página voltava sempre pro overlay de senha, mesmo dentro da mesma visita.

---

## [1.1.2] — 2026-08-18
### Adicionado
- Opção **"Total (todos os anos)"** no filtro de Ano e **"Todos os meses"** no filtro de Mês — compõem livremente (ex.: "agosto de todos os anos", ou simplesmente tudo). Resolve não dar pra ver o período inteiro da base antiga (quase 2 anos de histórico) sem navegar mês a mês.
- Ao trocar para a base **Pesquisa Antiga**, os filtros já abrem em "Total" (fazia pouco sentido defaultar pro mês/ano atual num histórico fechado); trocar para "Pesquisa Nova" continua defaultando no mês atual.
- Filtro de Dia se adapta ao escopo de Mês/Ano ativo (inclusive quando algum dos dois está em "Total").
### Corrigido
- `exportarCSV()` agora usa os dados já filtrados na tela (`dadosFiltrados`) em vez de recalcular só por mês/ano — antes não respeitava filtro de Dia, Município ou Unidade na exportação.
### Alterado
- Botões do seletor de base invertidos: **Pesquisa Antiga à esquerda, Pesquisa Nova à direita** (ajuste estético).

---

## [1.1.1] — 2026-08-18
### Adicionado
- Versão visível no dashboard: badge ao lado do título ("🏥 Dashboard de Satisfação `v1.1.1`") e no título da aba do navegador — permite confirmar de relance qual build está carregada, sem abrir o DevTools (o Service Worker pode segurar uma versão antiga em cache)
- O badge lê do `<meta name="app-version">`, fonte única de verdade, para nunca ficar dessincronizado da versão real

---

## [1.1.0] — 2026-08-18
### Adicionado
- **Seletor de base no dashboard: "Pesquisa Nova" × "Pesquisa Antiga"**. As duas bases não se misturam de propósito — o formulário antigo tinha Enfermagem e Serviço Social (removidas no novo) e não tinha Tempo de Espera (criada no novo); somar tudo distorceria as médias.
  - **Pesquisa Nova:** comportamento anterior (aba `Respostas`, tablets), com Tempo de Espera.
  - **Pesquisa Antiga:** aba `Respostas_Antigas` (Google Forms migrado), com cards e gráfico de Enfermagem e Serviço Social; sem Tempo de Espera.
- Migração do histórico do Google Forms: **19.847 respostas** (17/08/2025 a 18/08/2026) para a aba `Respostas_Antigas`, preservando o esquema completo do formulário antigo. "UPA Centro" mapeada para "UPA Luiz Nerys" (mesma unidade renomeada); 14 respostas de um cluster suspeito de duplicata com o PWA (06/08/2026, Abelardo Gadelha) ficaram de fora.
- Endpoint `?action=dadosAntigos` no Apps Script, lendo a aba `Respostas_Antigas`.
- Exportação CSV e gráfico de categorias adaptam colunas/séries conforme a base ativa; CSV agora inclui a Unidade.
### Corrigido
- Cache-buster nos GETs do dashboard — o Apps Script serve GET atrás de um cache do Google e podia devolver resposta antiga (confirmado na prática ao testar o endpoint novo).
- Auto-refresh de 30s não recarrega a base antiga (histórico estático de ~20 mil linhas); o botão manual continua recarregando a base ativa.

---

## [1.0.14] — 2026-08-18
### Corrigido
- Filtros de Município/Unidade do dashboard agora combinam a aba **Equipamentos** (fonte de verdade de quem está ativo) com as respostas já recebidas — antes eram montados só a partir das respostas, então uma unidade recém-cadastrada só aparecia no filtro depois da primeira resposta chegar. Causou confusão numa apresentação ao vivo (unidade nova "sumida" do filtro).

---

## [1.0.13] — 2026-08-05
### Adicionado
- Filtro de **Dia** no dashboard, ao lado de Mês/Ano — lista dinamicamente só os dias com respostas no mês/ano selecionado (`atualizarDiasDisponiveis()`), atualiza sozinho ao trocar mês/ano ou dar refresh, preservando a seleção quando ainda válida

---

## [1.0.12] — 2026-08-04
### Adicionado
- `navigator.storage.persist()` chamado em `pesquisa.html` e `dashboard.html` — pede ao navegador para não descartar cache/localStorage sob pressão de armazenamento, importante em tablets fixos que ficam meses sem reiniciar
- Retry periódico da fila offline (`pesquisa.html`, a cada 5 min): cobre o caso do Wi-Fi ficar "conectado" mas sem internet de verdade, cenário em que a sincronização antes só era tentada numa transição real de offline→online
### Corrigido
- `trySyncQueue()` ganhou um lock (`_syncEmAndamento`) para evitar que o novo retry periódico rode em paralelo com uma sincronização já em andamento (evento `online` real) e envie a mesma resposta duas vezes
- Timeout do envio via iframe (`postDataComIframe`) aumentado de 10s para 20s — reduz falso-negativo em rede lenta, que fazia uma resposta já gravada no Apps Script ser reenfileirada e reenviada depois, duplicando a linha na planilha

---

## [Backend — Apps Script] — 2026-08-04 (deployments @8 e @9, sem bump de versão do PWA)
### Corrigido
- `doPost` agora verifica se `data.id` já existe na aba Respostas antes de gravar (`appendRow`) — se já existir, retorna sucesso sem duplicar a linha. Testado ao vivo (reenvio do mesmo ID não duplica).
- `lock.tryLock(10000)` (retorno ignorado) trocado por `lock.waitLock(30000)` — o código antigo prosseguia e gravava mesmo quando falhava em obter o lock, sem proteção nenhuma contra escrita concorrente. Teste de stress real (20 envios simultâneos) confirmou o bug: 1 resposta se perdeu silenciosamente. Após o fix, reteste com 30 simultâneos confirmou 0 perdas.
### Conhecido (não bloqueador hoje)
- O envio do cliente usa um iframe oculto (contorna CORS do Apps Script) e nunca lê o corpo da resposta — só confia no evento de carregamento. Se `waitLock` estourar 30s (baixíssima chance no volume atual de tablets) ou o `JSON.parse` falhar no backend, a resposta de erro (`{status:'error'}`, HTTP 200) é interpretada como sucesso pelo cliente e não é reenfileirada. Corrigir exigiria trocar o transporte (ex.: `fetch()` com leitura real da resposta), avaliado para depois da implantação inicial.
- Dedup por ID faz varredura completa da coluna A a cada envio (`O(n)`) — sem impacto hoje, mas vale revisitar se a planilha crescer muito ao longo dos meses.

---

## [1.0.11] — 2026-08-04
### Corrigido
- Revertido para o emoji `⭐` (formato arredondado/com relevo aprovado pela diretoria) em vez do glifo de texto `★` da v1.0.10
- Estrela não selecionada agora usa **o mesmo emoji `⭐`**, só com `filter: grayscale(1) opacity(0.4)` (cinza/apagada) — ao selecionar, o filtro vira brilho dourado (`drop-shadow`). Isso garante a mesma forma exata nos dois estados, resolvendo em definitivo a inconsistência visual entre "antes" e "depois" de tocar a estrela

---

## [1.0.10] — 2026-08-04
### Corrigido
- Estrela preenchida trocada do emoji `⭐` (ícone colorido/glossy do sistema) para o glifo de texto `★`, colorido via CSS — antes ficava visualmente muito diferente da estrela vazia (`☆`, glifo de texto simples), já que emoji e texto usam fontes/estilos completamente distintos

---

## [1.0.9] — 2026-08-04
### Removido
- Botão "Enviar sem comentário" removido do step de comentário — era redundante com "Enviar Pesquisa" (ambos chamavam `salvarResposta()` sem nenhuma distinção; os dois já enviavam com o campo vazio se não preenchido)

---

## [1.0.8] — 2026-08-04
### Ajuste
- Logo do município (`pesquisa.html`) aumentada: 52px → 72px de altura no desktop, 30px → 42px no mobile (≤480px) — estava pequena demais no header

---

## [1.0.7] — 2026-08-04
### Alterado
- `assets/municipios/caucaia.png` substituído pela logo oficial da Prefeitura de Caucaia, enviada pelo setor de marketing (a versão anterior era placeholder)

---

## [1.0.6] — 2026-08-03
### Corrigido
- `pesquisa.html`: rodapé fixo (`position:fixed; bottom:10px`) sobrepunha a borda inferior do card em telas sem espaço sobrando, já que o card podia crescer até quase 100dvh (`max-height: calc(100dvh - 24px)`) — reservado espaço no layout (`padding-bottom` no body + `max-height` do card ajustado) em vez de flutuar por cima

---

## [1.0.5] — 2026-08-03
### Corrigido
- Auto-atualização do PWA nos tablets: como o kiosque nunca recarrega a página sozinho, o navegador podia levar até 24h para notar uma nova versão do `sw.js` — e mesmo aí, a página já aberta continuava rodando a versão antiga, exigindo que o TI limpasse o cache manualmente
- `pesquisa.html` e `dashboard.html` agora chamam `registration.update()` a cada 5 minutos, acelerando a detecção de nova versão
- `pesquisa.html`: reload automático ao ativar novo Service Worker, mas **só na tela inicial (NPS)** — nunca interrompe um paciente no meio da resposta; se a atualização chega durante o preenchimento, o reload é adiado e aplicado ao voltar para a tela de espera
- `dashboard.html`: mantido o reload automático já existente (desde v0.3.2), agora com detecção mais rápida

---

## [1.0.4] — 2026-06-26
### Alterado
- Padronização da estrutura de pastas (padrão internacional):
  - pasta local `shared/` renomeada → `assets/` (imagens) + `css/` (estilos)
  - PDF comparativo movido para `docs/`
  - versão antiga do Apps Script movida para `docs/codigo-apps-script-LEGADO.gs`
- Referências de assets/estilos atualizadas em HTMLs, manifests e `sw.js`
- `appscript/deploy.log` removido do versionamento (agora no `.gitignore`)
- Adicionados `README.md` e `.gitignore`
- Entrypoints, `sw.js`, manifests e `.clasp.json` mantidos na raiz

> Sem mudança funcional — apenas reorganização. SW bumped para forçar atualização do cache nos tablets.

---

## [1.0.3] — 2026-06-17
### Corrigido
- Dashboard não carregava: overlay de login estava com `display:none` fixo no HTML, impedindo a tela de senha de aparecer e `iniciar()` de ser chamado

---

## [1.0.2] — 2026-06-12
### Ajuste
- Ícones PWA corrigidos: 3 tamanhos (72×72, 192×192, 512×512) com proporções corretas
- Manifests atualizados para referenciar todos os tamanhos (paridade com Formulários de Visita Técnica)

---

## [1.0.1] — 2026-06-12
### Ajuste
- Emoji 👋 da tela inicial animado com aceno periódico (CSS `@keyframes`, sem JavaScript)

---

## [1.0.0] — 2026-06-12 🚀 Primeiro deploy em produção
### Segurança
- Login do dashboard reativado — overlay de senha obrigatório para acessar dados
- Hint `"Senha padrão: hospital123"` removido do HTML público
- Versão do dashboard.html corrigida e sincronizada com os demais arquivos

---

## [0.4.1] — 2026-06-12
### Corrigido
- Página travada em `100dvh` (body `overflow: hidden`) — sem scroll externo em nenhum dispositivo
- Card com `max-height` e scroll interno invisível (sem barra) como fallback
- Media query mobile com espaçamentos e fontes mais compactos para caber na tela sem rolar

---

## [0.4.0] — 2026-06-12
### Adicionado
- Botão "← Voltar" em todas as perguntas (steps 2–7), permitindo corrigir respostas anteriores
- `prevStep()` — navegação regressiva preservando seleções já feitas
### Corrigido
- "Prefiro não avaliar" agora zera visualmente as estrelas ao ser clicado (estado consistente com o dado enviado)
### Ajuste
- Estilo do botão "← Voltar" padronizado com "Prefiro não avaliar" (borda, altura e fonte iguais)

---

## [0.3.12] — 2026-06-12
### Ajuste
- Botão flutuante ⚙ (canto inferior direito) removido — redundante com o botão "Configurar unidade"
- Rodapé de versão adicionado à tela de pesquisa (fixo, discreto, igual ao da tela principal)

---

## [0.3.11] — 2026-06-12
### Ajuste
- Media query `@media (max-width: 480px)` para responsividade mobile: logos menores, padding do card reduzido, fonte do título ajustada

---

## [0.3.10] — 2026-06-12
### Ajuste
- Header do formulário migrado de `flex` para `grid` (3 colunas `1fr auto 1fr`) para título sempre centralizado
- Logo ISV: `height: 60px`, `max-width: 200px` (corrigido `max-width` que impedia altura real de renderizar)
- Logo município: `margin-right: 12px` para simetria visual com a logo ISV

---

## [0.3.9] — 2026-06-12
### Ajuste
- Logo ISV levemente maior (`height: 64px`) para destaque visual em relação à logo do município (`52px`)

---

## [0.3.8] — 2026-06-12
### Ajuste
- Logos ISV e município com altura proporcional igual (`52px`) para equilíbrio visual no header

---

## [0.3.7] — 2026-06-12
### Ajuste
- Título principal "PESQUISA DE SATISFAÇÃO" restaurado com ícone 🏥 e formatação original

---

## [0.3.6] — 2026-06-12
### Adicionado
- Logo ISV vetorial (`Logo-isv.svg`) integrada ao header do formulário (substituindo ícone placeholder)
- Logo de Caucaia (`shared/assets/municipios/caucaia.png`) adicionada e cacheada no SW

---

## [0.3.5] — 2026-06-12
### Adicionado
- Header do formulário com logos bilaterais: ISV (esquerda, fixo) + município (direita, dinâmico)
- `MUNICIPIO_LOGOS` — mapeamento municipio → arquivo de logo em `shared/assets/municipios/`
- `aplicarConfig()` atualiza logo do município automaticamente ao configurar o tablet
- Pasta `shared/assets/municipios/` criada para logos municipais (adicionar `caucaia.png` manualmente)

---

## [0.3.4] — 2026-06-10
### Adicionado
- `manifest-dashboard.json` — manifest separado para o dashboard, `start_url` aponta para `dashboard.html`
- `dashboard.html` referencia `manifest-dashboard.json` — instalável como PWA independente ("Dashboard")
- SW atualizado para cachear `manifest-dashboard.json`

---

## [0.3.3] — 2026-06-10
### Corrigido
- `html` e `body` com `overflow-x: hidden; max-width: 100vw` — impede zoom-out do browser por overflow horizontal
- `canvas { max-width: 100% }` e `.chart-wrap { overflow: hidden }` — contém canvas do Chart.js dentro do viewport
- `renderizarGraficos()` envolto em `requestAnimationFrame` — garante que o layout está pronto antes dos gráficos renderizarem

---

## [0.3.2] — 2026-06-10
### Corrigido
- Dashboard: adiciona listener `controllerchange` — página recarrega automaticamente quando novo Service Worker ativa, eliminando a necessidade de refresh manual para ver CSS atualizado

---

## [0.3.1] — 2026-06-10
### Corrigido
- Header do dashboard em coluna (empilhado) em portrait ≤900px — elimina overflow que quebrava o layout
- Remove `.filters label { display: none }` que escondia rótulos dos filtros em portrait
- Selects menores em ≤700px para caber melhor em telas pequenas

---

## [0.3.0] — 2026-06-10
### Corrigido
- Dashboard: filtros reestruturados em 2 linhas (linha 1: seletores, linha 2: contagem + timestamp) — elimina overflow horizontal em landscape que causava zoom-out do browser
- `overflow-x: hidden` adicionado ao body como proteção contra overflow residual
- Breakpoint dos gráficos ampliado para 1400px — tablet em landscape sempre usa coluna única
- Botão "← Início" removido do dashboard — equipe assistencial não deve navegar para fora
- `white-space:nowrap` removido do timestamp de atualização

---

## [0.2.9] — 2026-06-10
### Corrigido
- Dashboard responsivo em modo paisagem: gráficos em coluna única até 1100px (cobre tablet portrait e landscape)
- Header do dashboard compacto em telas ≤ 1024px (botões menores, título reduzido)
- Cards de métricas em 2 colunas em telas ≤ 700px; value e padding reduzidos
- `manifest.json`: `orientation` alterado de `"portrait"` para `"any"` — permite uso do PWA em paisagem

---

## [0.2.8] — 2026-06-10
### Alterado
- Botão "← Início" removido do `pesquisa.html` — tablet do kiosque não deve navegar para fora do formulário
- `start_url` do `manifest.json` corrigido para `/pesquisa-satisfacao/pesquisa.html` — PWA instalado abre direto no formulário

---

## [0.2.7] — 2026-06-09
### Removido
- Campo `tipo_paciente` removido do escopo do projeto (formulário, payload, planilha e dashboard)
- CSS e função `selectTipo` removidos do `pesquisa.html`
- Coluna `TipoPaciente` removida do `HEADERS` do Apps Script (novas planilhas não terão a coluna)

---

## [0.2.6] — 2026-06-09
### Adicionado
- Banner laranja fixo no topo da tela quando o tablet fica sem conexão
- Contador de respostas pendentes (`📦 X pendente(s)`) no canto inferior esquerdo
- Toast de feedback durante sincronização (`🔄 Sincronizando 1 de 3...`)
- Resultado ao final do sync: sucesso (`✅`) ou pendências restantes (`⚠`)
- `updateOnlineStatus()` centraliza detecção online/offline e disparo do sync
- `refreshQueueInfo()` atualiza o contador sempre que a fila é modificada
- Contador carregado no init — se houver pendentes ao reabrir o app, aparece imediatamente

---

## [0.2.5] — 2026-06-09
### Adicionado
- Senha do overlay de configuração (`pesquisa.html`) carregada da aba **Configuracao** da planilha
- Fetch da senha iniciado no carregamento da página (`configSenhaPromise`) para evitar atraso no login
- `autenticarConfig()` aguarda o fetch antes de validar (`await configSenhaPromise`)

### Corrigido
- Case-sensitivity: chave `Senha` normalizada para lowercase em `getConfiguracao()` no Apps Script
- Timing: senha buscada assincronamente antes da primeira interação do usuário

---

## [0.2.4] — 2026-06-09
### Adicionado
- Overlay de configuração do tablet com dropdowns **Município → Unidade** (cascateado)
- Municípios e unidades carregados da aba **Equipamentos** da planilha Google Sheets
- Cache local dos equipamentos em `localStorage` para funcionamento offline
- Aba **Equipamentos** auto-criada no Apps Script (`getOrCreateEquipamentosSheet`)
- Aba **Configuracao** auto-criada com linha padrão `Senha | hospital123`
- Endpoint `?action=config` retorna equipamentos ativos
- Endpoint `?action=configuracao` retorna configurações chave/valor (keys em lowercase)
- Botão Salvar habilitado somente quando município e unidade estão selecionados

---

## [0.2.3] — 2026-06-09
### Adicionado
- Dashboard: auto-refresh a cada 30 segundos sem recarregar a página
- Botão manual de atualização no cabeçalho do dashboard
- Timestamp "Última atualização" exibido na linha de filtros
- `recarregarDados()` preserva os filtros de município/unidade selecionados durante o refresh

---

## [0.2.2] — 2026-06-08
### Corrigido
- Filtros município/unidade no dashboard migrados para `addEventListener` (compatibilidade Chrome + SW)
- Bump do Service Worker para invalidar cache

---

## [0.2.1] — 2026-06-08
### Alterado
- Tipo de paciente fixado em **ambulatorial** (tipo Internação removido temporariamente)
- Tela de obrigado exibida imediatamente após resposta; envio ao Sheets ocorre em background

---

## [0.2.0] — 2026-06-08
### Adicionado
- Estrutura de municípios e unidades de saúde (configurável por tablet)
- Overlay de configuração protegido por senha
- Campo tipo de paciente (Internação / Ambulatorial)
- Fila offline completa: `QUEUE_KEY`, `trySyncQueue()`, auto-sync ao reconectar
- Apps Script migrado para standalone (`openById`)

---

## [0.1.2] — 2026-06-07
### Corrigido
- Senha do dashboard removida temporariamente para testes internos

---

## [0.1.1] — 2026-06-07
### Adicionado
- Página inicial (`index.html`) com acesso ao formulário e ao dashboard
- Service Worker v0.1.1 (cache-first)

### Corrigido
- Versão corrigida para padrão semântico pré-produção (0.x.x)

---

## [0.1.0] — 2026-06-06
### Adicionado
- Setup inicial da PWA Pesquisa de Satisfação
- Formulário de 5 perguntas (NPS + 4 avaliações por estrelas + comentário)
- Envio para Google Sheets via Apps Script (`doPost`)
- Service Worker com cache-first para funcionamento offline
- Manifest PWA (instalável em Android/iOS)
- Dashboard com gráficos (Chart.js), filtros e indicadores NPS
