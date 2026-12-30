# Lab do Campo — anotações para o Claude

Usuário: Pedro, professor de física em Jaguaretama (CE). Responder sempre em português, de forma curta. Economizar tokens: não reler arquivos grandes inteiros, usar python/grep para editar trechos.

## O app
- Site: https://labdocampo.com.br (GitHub Pages deste repo `pedrogoncalve-cpu/campo-online-pjara`).
- `index.html` = página inicial (landing). `app.html` = o app (arquivo único, ~3,5 MB, HTML/JS/CSS). PWA com `sw.js`.
- 356 experimentos em `SIMS` dentro de `app.html`, formato `{id:'...',d:'Disciplina',t:'Título',enem:'Conteúdo',ctx:'...',con:'...',c:[controles],run:v=>{...}}`; cenas desenhadas em SVG por funções `WRD('id',(v,r,t)=>...)`.
- Conteúdo extra em `aprofunda/`:
  - `livro-<disc>.js` = texto "Entenda" estilo livro didático.
  - `<disc>.js` = questões e aprofundamento.
  - `enem.js` = questões oficiais do Enem (`ENQD` dados por chave, `ENQM` sim → chaves).
  - `trilha.js` = sequência didática: `TRILHA` (disciplina → unidades → ids em ordem), `PRE` (pré-requisitos de cada experimento: id de outro experimento ou `c:chave`), `CONC` (resumos de conteúdos sem experimento próprio).
- `tex.js` = formatação de fórmulas (KaTeX, estilo LaTeX); `FR()` no app formata texto com fórmulas.
- Tema claro/escuro via `light-dark()`; cenas (`.scene`, `.lvf`) sempre em tema claro.

## Publicar
1. Editar arquivos (python com substituição de string exata; conferir `count==1`).
2. Subir o número em `sw.js`: `const CACHE='campo-online-vNNN'`.
3. Se criar arquivo novo, incluir na lista de cache do `sw.js`.
4. Testar: `python3 -m http.server 8765` e playwright (sem erros de JS, sem NaN, sem estouro de tela a 360px).
5. `git add -A; git -c user.name="Lab do Campo" -c user.email="lab@labdocampo.com.br" commit -qm "..."; git push -q origin HEAD`

## Preferências do Pedro
- Qualidade de livro didático; fórmulas bem escritas; nada de erro.
- Cores vermelho, dourado e preto nos designs.
- Contexto do campo só onde for pertinente; seguir a sequência didática tradicional e mostrar os pré-requisitos.
- Não precisa ficar perguntando; deixar reserva de uso para a semana dele.

## Pendências
- Experimentos novos (cenário de laboratório/dia a dia) para conteúdos que só têm resumo em `CONC`:
  - Física: vetores; 1ª e 3ª Leis de Newton; corrente e 1ª Lei de Ohm; campo elétrico.
  - Química: reação química e balanceamento; mol; gases.
  - Matemática: conceito de função; equações do 1º e 2º grau.
  - Biologia: moléculas da vida (biomoléculas).
  - Ao criar, incluir em `TRILHA` na posição certa e trocar o `c:chave` correspondente em `PRE` pelo id novo.
- Aguardando o Pedro: URL e chave "anon public" do Supabase (preencher `const SB={url:'',key:''}` em app.html; nunca senha) e verificação no Google Search Console.
