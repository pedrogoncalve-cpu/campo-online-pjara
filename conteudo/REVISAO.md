# Registro de revisão do livro

Estados: **rascunho**, **revisado por IA**, **revisado por professor** (só o Pedro marca o último).
O estado de cada capítulo fica em `conteudo/fonte/estado.json`; depois de mudar, rode `node conteudo/fonte/gerar.js`.

## Física: Termologia (6 capítulos, revisados por IA em 30/12/2026)

**Como foi revisado**: contas de todas as questões numéricas e dos exemplos refeitas por script a partir do enunciado; questões conceituais relidas uma a uma; todo desafio testado por programa (tem solução e não começa cumprido); páginas testadas por programa a 360 e 1200 px e conferidas a olho por amostra.

**Fontes abertas e lidas**: OpenStax, *University Physics* v. 2 (caps. 1 a 4 e tabelas); NIST (constantes CODATA); BIPM (kelvin); Universidade de Uppsala (escala Celsius); Inmet (nota de nov./2023 e balanço da primavera); Ministério da Saúde (mercúrio); NOAA (CO₂); Royal Institution (garrafa de Dewar); Lei 9.605/1998 (cópia do ICMBio); provas e gabaritos do Inep.

**Gabaritos conferidos nos PDFs oficiais (caderno azul)**: 2009-39 B, 2014-46 A, 2016-84 A, 2018-118 B, 2019-117 C, 2020-109 E, 2021-99 A, 2021-134 C.

### 1. Temperatura e escalas
- **Corrigido**: faixa de temperatura normal do bezerro (era 38,5 a 39,2 °C; os trabalhos da Embrapa usam cerca de 38 a 39,5 °C); cuidados com termômetro de mercúrio quebrado, agora iguais aos do Ministério da Saúde.
- **Pendência**: a faixa do bezerro foi vista em trechos de busca de trabalhos da Embrapa, sem abrir o documento inteiro.

### 2. Dilatação térmica
- **Corrigido**: coeficiente do alumínio na tabela (25, com aviso de que os experimentos usam 23).
- **Pendência**: o experimento considera uma junta por tabuleiro; não foi consultada norma de pontes.

### 3. Calor e mudanças de estado
- **Corrigido**: a amostra foi ampliada (5 exemplos, 12 questões, erros comuns, capacidade térmica); o engenho de rapadura ganhou aviso de que a garapa não é água pura.

### 4. Propagação do calor
- **Avisado no texto**: o experimento do telhado exagera o fluxo, sobretudo no zinco; as perdas da garrafa térmica são ilustrativas; o modelo de efeito estufa tem uma camada só.
- **Pendência**: valor de CO₂ antes da indústria não confirmado e, por isso, não citado.

### 5. Gases
- **Corrigido no app**: a panela de pressão dizia que a água fervia a cerca de 129 °C a 2 atm; o certo é cerca de 120 °C.
- **Avisado no texto**: o experimento da panela só trata o ar preso; na panela real, a pressão vem sobretudo do vapor.

### 6. Termodinâmica
- **Avisado no texto**: os consumos da geladeira são ilustrativos; os eixos do ciclo de Carnot são comprimidos.
- **Pendência**: o rendimento típico do motor a diesel (30% a 40%) é valor de uso corrente, sem fonte aberta.

### No app
- Enem 2009, questão 38: expoentes do coeficiente estavam escritos como números comuns.
- Leitor: número e unidade não se separam mais no fim da linha.

## Sumário
- **Conferido por script**: os 396 experimentos aparecem uma vez cada; todo pré-requisito existe e nenhum depende de capítulo posterior da mesma disciplina; os códigos da BNCC existem na lista do app.
- **Conferido em fonte**: habilidades H1 a H30 e anexo de conteúdos, com a Matriz de Referência do Enem (Inep, consultada em 30/12/2026). Foram corrigidos os códigos de 26 capítulos e anotados 28 conteúdos que os títulos não mostravam.
- **Pendência**: comparar com o Documento Curricular Referencial do Ceará (site da Seduc com certificado vencido).
