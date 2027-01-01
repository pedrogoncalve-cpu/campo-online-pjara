# Lab do Campo — anotações para o Claude

Usuário: Pedro, professor de física em Jaguaretama (CE). Responder sempre em português, de forma curta. Economizar tokens: não reler arquivos grandes inteiros, usar python/grep para editar trechos.

## O app
- Site: https://labdocampo.com.br (GitHub Pages deste repo `pedrogoncalve-cpu/campo-online-pjara`).
- `index.html` = página inicial (landing). `app.html` = o app (arquivo único, ~3,5 MB, HTML/JS/CSS). PWA com `sw.js`.
- 396 experimentos em `SIMS` dentro de `app.html`, formato `{id:'...',d:'Disciplina',t:'Título',enem:'Conteúdo',ctx:'...',con:'...',c:[controles],run:v=>{...}}`; cenas desenhadas em SVG por funções `WRD('id',(v,r,t)=>...)`.
- Conteúdo extra em `aprofunda/`:
  - `livro-<disc>.js` = texto "Entenda" estilo livro didático.
  - `<disc>.js` = questões e aprofundamento.
  - `enem.js` = questões oficiais do Enem (`ENQD` dados por chave, `ENQM` sim → chaves, `ENQA` sims cuja questão é só de assunto próximo; figuras em `enem-img/`). Todo experimento deve ter pelo menos uma.
  - `trilha.js` = sequência didática: `TRILHA` (disciplina → unidades → ids em ordem), `PRE` (pré-requisitos de cada experimento: id de outro experimento ou `c:chave`), `CONC` (resumos de conteúdos sem experimento próprio).
- `tex.js` = formatação de fórmulas (KaTeX, estilo LaTeX); `FR()` no app formata texto com fórmulas.
- Tema claro/escuro via `light-dark()`; cenas (`.scene`, `.lvf`) sempre em tema claro.

## O livro (aba "Estudar")
- Objetivo: livro didático completo, com os experimentos dentro da explicação. Um arquivo por capítulo em `conteudo/<disciplina>/<unidade>/<capitulo>.html`; experimentos novos da unidade em `experimentos.js` na mesma pasta (formato: ver `conteudo/fisica/termologia/`).
- `estudar.js` + `estudar.css`: leitor. Rotas `#estudar`, `#estudar?d=<disc>`, `#ler?c=<disc>/<unid>/<cap>`. O script do `app.html` roda em bloco; a ponte é `window.ESTUDAR(LAB)`.
- Tela inicial (`#inicio`, aprovada pelo Pedro em 1/1/2027): só os três botões `TRIB` (Estudar `#estudar`, Experimentos `#experimentos`, Modo aula `#aulas`) e os demais em dois grupos (`XGRP`), sem Campina e sem lista de experimentos. `#aulas` é o sumário que abre o capítulo em slides (`#ler?c=…&aula=1`).
- **Modo aula** = apresentação de slides nativa: `aula.js` + `aula.css`, carregados só ao tocar no botão `#aula`. Os slides são montados do próprio capítulo (capa, perguntas, roteiro, conceitos, figuras, experimentos vivos, exemplos por passos, erros, resumo, 3 questões + 2 do Enem, fechamento). O texto do slide é a frase mais importante de cada parágrafo (preferência para a que tem termo em `<strong>`); o parágrafo inteiro vai para as notas do professor. Para mandar no slide: `<p data-slide="frase curta">` troca o texto; `data-slide=""` deixa só nas notas. **Usar `data-slide` nos capítulos novos quando a frase escolhida ficar solta.** Teste: `node testes/testar.js slides`.
- O leitor só mostra o que está dentro de `<section>`: erros comuns e resumo vão em `<section data-t="Resumo">` (o `medir.js` acusa se ficar fora).
- `CENA.uid` (ids únicos nos SVG) e `CENA.fit` (textos maiores no celular) valem para todas as cenas.
- Sumário: editar só `conteudo/fonte/sumario-1.txt` (F, M, Q, B), `-2` (H, G, I, S), `-3` (P, N, E, A, X) e `estado.json`; depois `node conteudo/fonte/gerar.js` valida e gera `conteudo/indice.js` e `conteudo/SUMARIO.md`.
- Capítulo: `<script data-j="meta">` (capa, pré, bncc, enem, ref), `<header>` de abertura, `<section data-t="rótulo">`, `<div data-exp="id" data-nome data-v="a=1" data-desafio data-ok="expressão com v e r">`, `data-fig` para figura sem controles, classes `.ex .at .sintese .erros .onde .tab`, `<script data-j="questoes">[{n,p,o,a,r}]`. Não usar `data-t/q/o/f/k/ar` em elementos novos fora disso: têm tratadores antigos.
- Estados: "rascunho", "revisado por IA", "revisado por professor" (só o Pedro marca o último). Registrar cada revisão em `conteudo/REVISAO.md`. Citar só fonte consultada de verdade.
- Cada capítulo: abertura, teoria completa, experimentos com desafio, figuras, 3 a 5 exemplos resolvidos, erros comuns, resumo, 10 a 15 questões em 3 níveis comentadas, Enem oficial, BNCC, pré-requisitos, referências. Revisão em passada separada da escrita (conceitos, contas por script, exemplos, questões, texto, modelo dos experimentos, temas controversos).
- Ordem: Física, Matemática, **Português** (adiantado a pedido do Pedro), Química, Biologia, História, Geografia, Filosofia, Sociologia, Inglês, Espanhol, Artes, Educação Física. Um commit por unidade.
- **Padrão de capítulo (piloto)**: abertura com situação; 5 a 7 seções; 2 a 5 experimentos com desafio; 1 ou 2 figuras SVG (viewBox 480, fonte 15 a 18); 4 ou 5 exemplos resolvidos; erros comuns e resumo; 12 questões (4+5+3) com gabaritos espalhados; 3 a 5 do Enem conferidas no gabarito do Inep; referências só do que foi aberto. Fórmula larga vira duas linhas; tabela com no máximo 3 colunas no celular. Simplificação do experimento avisada em `.at`. **Mesmo rigor em todas as disciplinas** (pedido do Pedro): faixa dos capítulos de Física, 1 300 a 1 700 palavras de texto, 3 experimentos, 2 figuras e 5 exemplos; medir antes de publicar com `node testes/medir.js <disciplina>/<unidade>` e completar o que faltar. Em Humanas e Linguagens, o mesmo rigor com o que cabe à disciplina: documentos, mapas, linhas do tempo, dados com ano e fonte, leitura de textos; exemplos resolvidos viram análises comentadas; datas e autores conferidos em fonte confiável.
- **Onde parou**: Etapas 1 a 3 aprovadas pelo Pedro (Termologia é o padrão de qualidade). Etapa 4 em andamento, sem perguntar, uma unidade por vez, na ordem de `conteudo/SUMARIO.md`: Física, Unidades 1 (Cinemática), 2 (Dinâmica), 3 (Energia), 4 (Impulso), 5 (Gravitação), 6 (Estática), 7 (Hidrostática e fluidos), 8 (Termologia), 9 (Óptica geométrica), 10 (Ondulatória e acústica), 11 (Ondas eletromagnéticas), 12 (Eletrostática), 13 (Eletrodinâmica), 14 (Eletromagnetismo) e 15 (Física moderna) prontas: **Física concluída**. Matemática: Unidades 1 (Números, equações e proporcionalidade), 2 (Conjuntos, lógica e algoritmos), 3 (Funções), 4 (Sequências), 5 (Matemática financeira), 6 (Geometria plana), 7 (Trigonometria), 8 (Geometria espacial), 9 (Matrizes e sistemas lineares), 10 (Geometria analítica), 11 (Estatística), 12 (Combinatória e probabilidade) e 13 (Complementos) prontas: **Matemática concluída**. Português e Literatura (exemplos viram "Análise comentada"; textos citados em `<blockquote class="txt">`; literatura inteira só em domínio público): Unidades 1 (Comunicação e língua), 2 (Leitura e sentido), 3 (Gêneros e textos), 4 (Gramática e norma-padrão), 5 (Coesão e argumentação), 6 (Redação do Enem), 7 (O texto literário) e 8 (Literatura brasileira e portuguesa) prontas: **Português concluído**. Química: Unidades 1 a 16 (Matéria a Química orgânica) prontas: **Química concluída**. Biologia: Unidades 1 a 10 (Moléculas da vida a Ecologia) prontas: **Biologia concluída**. História (análises comentadas; mapas do Natural Earth, domínio público): Unidades 1 (Introdução à História), 2 (Antiguidade), 3 (Idade Média), 4 (África antes da colonização), 5 (Idade Moderna), 6 (Brasil colonial), 7 (Era das Revoluções), 8 (Brasil Império), 9 (Imperialismo), 10 (Primeira República), 11 (Século XX no mundo) e 12 (Brasil República) prontas: **História concluída**. Geografia (mapas do Natural Earth): Unidades 1 (Cartografia) e 2 (Geologia e relevo) prontas. Próxima: Geografia, Unidade 3 (`clima`). Fotos reais: no máximo 1 ou 2 por capítulo, só quando necessárias, com licença livre para uso comercial e crédito na legenda (`conteudo/<disciplina>/<unidade>/fotos/`; ver "Fotos reais" em `conteudo/REVISAO.md`). Os capítulos anteriores à Geografia ainda não têm fotos. Mapa dos biomas do IBGE: ver figura em `conteudo/biologia/ecologia/`. Na resolução (`r`) das questões do Enem não usar TeX: fica cru. "Continue" = retomar daqui.

## Publicar
1. Editar arquivos (python com substituição de string exata; conferir `count==1`).
2. Subir o número em `sw.js`: `const CACHE='campo-online-vNNN'`.
3. Se criar arquivo novo, incluir na lista de cache do `sw.js` (menos os capítulos: `conteudo/` tem cache próprio, automático).
4. Testar: `python3 -m http.server 8765` e `node testes/testar.js` (partes: `livro`, `slides`, `cenas`, `paginas`, `offline`; `livro`, `slides` e `paginas` aceitam `PARTE=1/3`…; rodar em paralelo). Sem erros de JS, sem NaN, sem estouro a 360px.
5. `git add -A; git -c user.name="Lab do Campo" -c user.email="lab@labdocampo.com.br" commit -qm "..."; git push -q origin HEAD`

## Preferências do Pedro
- Qualidade de livro didático; fórmulas bem escritas; nada de erro.
- Cores vermelho, dourado e preto nos designs. Manter o visual atual: o redesign (bento etc.) foi testado e recusado.
- Textos justificados com hifenização (regras em `estudar.css` e em `.lv` no `app.html`); contas passo a passo, alternativas e controles ficam à esquerda.
- Contexto do campo só onde for pertinente; seguir a sequência didática tradicional e mostrar os pré-requisitos.
- Não precisa ficar perguntando; deixar reserva de uso para a semana dele. **Parar quando o limite semanal chegar a 80%** (pedido de 1/1/2027): conferir a cada unidade em `list_events` com `kinds:["rate_limit_event"]`, campo `seven_day.utilization`; fechar e publicar o capítulo em andamento antes de parar.

## Pendências
- Aguardando o Pedro: URL e chave "anon public" do Supabase (preencher `const SB={url:'',key:''}` em app.html; nunca senha) e verificação no Google Search Console.

## Navegação
Barra fixa `#navb` (Voltar e Início) em todas as telas, menos a inicial e os capítulos, que têm a `.cbar` própria. O objeto `NAV` do `app.html` numera as telas no histórico: os links de subir (`a.back`, `.cbar a`, Início) voltam até a tela já aberta em vez de empilhar outra. O Modo aula aberto pelo capítulo ganha uma entrada no histórico, para o Voltar do celular fechar só os slides.
