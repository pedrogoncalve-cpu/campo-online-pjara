# Registro de revisão do livro

Estados: **rascunho**, **revisado por IA**, **revisado por professor** (só o Pedro marca o último).
O estado de cada capítulo fica em `conteudo/fonte/estado.json`; depois de mudar, rode `node conteudo/fonte/gerar.js`.

## Conferência geral dos gabaritos do Enem (janeiro de 2027)
- **Gabaritos**: as respostas das 809 questões do Enem usadas nos capítulos foram comparadas com os arquivos oficiais do Inep: a tabela `ITENS_PROVA` dos microdados de 2009 a 2025 (caderno azul; amarelo do 2º dia em 2024 e 2025) e os gabaritos da prova amarela de 2004, 2005 e 2008. **Nenhuma divergência.** Ficam resolvidas todas as pendências de gabarito anotadas abaixo nas unidades.
- **Textos**: as questões de 2018 e 2021, antes só do banco público, foram comparadas com os cadernos dos microdados. Corrigidos 2018-12 ("wi-fi", "filmes"), 2018-29 ("fotografia") e 2018-31 ("à alegria"). Trechos do caderno de 2021 com fonte sem texto legível por máquina foram conferidos só em parte.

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

## Física: Cinemática (7 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: OpenStax, *University Physics*, v. 1, caps. 1 a 4 e 10; Soares e Borges, *O plano inclinado de Galileu* (RBEF, 2010, resumo e trechos); provas e gabaritos do Enem (Inep).
- **Contas**: 58 resultados de questões e os dos exemplos recalculados por script. As questões só de texto foram relidas uma a uma.
- **Enem**: gabaritos de 2011-77, 2011-139, 2012-74, 2016-66, 2017-164, 2019-145, 2020-99, 2020-113, 2020-154, 2021-100, 2022-100, 2023-100 e 2023-124 conferidos nos PDFs do Inep.
- **Experimentos novos**: paquímetro, dois carros, área do gráfico, lançamento vertical, componentes, duas esferas, roda girando.
- **Corrigido na revisão**: a definição do quilograma mudou em 2019 (o rascunho dizia 2018); “quatro vezes mais” virou “quatro vezes o espaço”; instrução do ângulo complementar na baladeira; figura da freada e reta das posições cortadas na borda.
- **Avisado no texto**: carros do experimento sem arrancada nem freada; correnteza igual em toda a largura do rio; lançamentos sem ar; setas da roda fora de escala.
- **Pendências**: tempo de reação “cerca de 1 s” e som a “uns 340 m/s” são valores de uso corrente; Galileu e Aristóteles sem consulta às obras originais; os capítulos 3, 5 e 6 têm só duas questões do Enem cada.

### No app
- Fórmulas com “ · ” seguido de número eram partidas em duas linhas sem o sinal de vezes (moto, polias e outras): corrigido em `tex.js`.
- “Do átomo ao Sistema Solar”: potências com expoente de verdade e escala legível no celular.

## Física: Dinâmica (4 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: OpenStax, *University Physics*, v. 1, caps. 5 e 6; anexo I da Resolução Contran 965/2022 (rampa de até 8,33%); provas e gabaritos do Enem (Inep).
- **Contas**: resultados numéricos das questões e dos exemplos recalculados por script; questões só de texto relidas uma a uma; todo desafio tem solução nos controles e nenhum começa cumprido.
- **Enem**: gabaritos de 2009-27, 2012-78, 2013-76, 2013-87, 2014-67, 2016-82, 2017-99, 2017-115, 2019-106, 2023-109 e 2023-114 conferidos nos PDFs do Inep. Na 2023-114, a alternativa C do banco de dados estava errada e foi copiada da prova.
- **Experimentos novos**: balança no elevador, vai escorregar, balde de cabeça para baixo.
- **Avisado no texto**: carroça com o mesmo atrito parada e andando; patins sem atrito; polias ideais; balde com rapidez constante e giro mais lento que o real; limite de derrapagem não considera tombamento.
- **Pendências**: tempos de colisão do exemplo do cinto são valores ilustrativos (avisado); Aristóteles, Galileu e Newton sem consulta às obras originais; os capítulos 1, 3 e 4 têm só duas ou três questões do Enem; a 2022-112 (balanço) ficou para Energia, porque usa conservação.

### No app
- No celular, textos ampliados não cobrem mais barras e quadros vizinhos (`estudar.js`): trilho de ar e saca arrastada, entre outros.

## Física: Trabalho, energia e potência (4 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: MME, *Resenha Energética Brasileira 2025* (dados do BEN 2025/EPE e da AIE, ano-base 2024); OpenStax, *University Physics*, v. 1, caps. 7 e 8; provas e gabaritos do Enem (Inep).
- **Contas**: questões numéricas e exemplos recalculados por script; questões só de texto relidas; matriz elétrica somando 100,0% e 88,2% renovável, como na fonte; todo desafio tem solução nos controles e nenhum começa cumprido.
- **Enem**: gabaritos de 2009-20, 2011-86, 2012-50, 2012-71, 2014-66, 2015-49, 2015-64, 2016-47, 2017-105, 2018-131, 2019-121, 2021-107, 2022-93 e 2022-112 conferidos nos PDFs do Inep. Na 2019-121, o banco de dados tinha perdido a fração 1/3, recolocada pela prova.
- **Experimentos novos**: a área do gráfico é o trabalho; a mola que lança.
- **Avisado no texto**: bate-estaca sem perdas; mola sem massa e bola sem girar; bomba com 20% de perdas e sem atrito no cano; matriz simplificada, sem energia nuclear; tarifa de R$ 1,00 por kWh só para a conta.
- **Pendências**: potências de aparelhos e do carro popular são valores típicos, sem fonte específica; o capítulo 1 tem só uma questão do Enem e o 3, três; atualizar os dados quando o MME publicar a resenha de 2026.

### No app
- Barras comparativas de 43 cenas antigas: o nome agora fica dentro da barra, quase duas vezes maior. Na matriz energética, as fontes viraram legenda abaixo da barra.

## Física: Impulso e quantidade de movimento (2 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: OpenStax, *University Physics*, v. 1, cap. 9; provas e gabaritos do Enem (Inep), inclusive a 2ª aplicação de 2014.
- **Contas**: questões numéricas e exemplos recalculados por script; questões só de texto relidas; todo desafio tem solução nos controles e nenhum começa cumprido.
- **Enem**: gabaritos de 2014-64, 2014-79 (2ª aplicação), 2016-77, 2019-111 e 2022-105 conferidos nos PDFs do Inep.
- **Experimentos novos**: a mesma parada, forças diferentes; recuo.
- **Avisado no texto**: pulso de força triangular; limite de 25 N e tempos de parada do ovo são valores de modelo; ovo sem quique e sem peso durante a batida; carrinhos sem atrito e só nos dois casos extremos de colisão.
- **Pendências**: o capítulo 1 tem só duas questões do Enem, porque o tema aparece pouco nas provas.

### No app
- “O ovo que cai no capim”: nomes dos pisos maiores no gráfico. “Colisão de carrinhos”: a legenda agora diz que é a energia cinética que não se conserva.

## Física: Gravitação e Universo (3 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: OpenStax, *Astronomy 2e* (datas, leis de Kepler, marés, vida das estrelas, expansão, composição do Universo); provas e gabaritos do Enem (Inep), inclusive as 2ªs aplicações de 2015, 2018 e 2019. Conferência cruzada de datas e da faixa de valores da constante de Hubble em verbetes da Wikipédia em português.
- **Contas**: questões numéricas e exemplos recalculados por script; questões só de texto relidas; todo desafio tem solução nos controles e nenhum começa cumprido.
- **Corrigido na revisão**: tempo de observação de Tycho Brahe (cerca de vinte anos); efeito do Sol nas marés (um pouco menos da metade do da Lua); figuras com rótulos sobrepostos.
- **Enem**: gabaritos de 2009-5, 2012-74, 2015-80 (2ª aplicação), 2018-146 (2ª aplicação), 2019-91 e 2019-107 (2ª aplicação) e 2022-123 conferidos nos PDFs do Inep.
- **Experimentos novos**: a órbita e as áreas de Kepler; o mapa das estrelas; o Universo em expansão.
- **Avisado no texto**: órbitas e distâncias fora de escala; planeta esférico e sem rotação; regiões do diagrama aproximadas; expansão plana e exagerada; constante de Hubble ainda em discussão.
- **Pendências**: obras originais de Copérnico, Galileu, Kepler e Newton não consultadas; o capítulo 3 tem só uma questão do Enem.

### No leitor
- As questões oficiais do Enem agora mostram fórmulas montadas, no enunciado e nas alternativas; o teste acusa fórmula que apareça como código.

## Física: Estática (2 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: OpenStax, *University Physics*, v. 1, caps. 9, 10 e 12; provas e gabaritos do Enem (Inep).
- **Contas**: questões numéricas e exemplos recalculados por script; questões só de texto relidas; todo desafio tem solução nos controles e nenhum começa cumprido.
- **Enem**: gabaritos de 2012-55, 2015-82, 2018-104, 2018-122 e 2022-103 conferidos nos PDFs do Inep. Nas questões de 2012 e 2022, as figuras das alternativas foram reunidas em uma só imagem.
- **Experimentos novos**: encontre o centro de gravidade (enxada); o caminhão na pista inclinada; a tábua sobre o riacho.
- **Avisado no texto**: lâmina tratada como ponto; caminhão sem molas e sem carga solta, com aviso de que o real tomba antes; apoios que só empurram; alavanca e roldanas sem peso próprio e sem atrito.
- **Pendências**: medidas do antebraço são valores típicos, sem fonte específica.

### No app
- “Alavanca” e “Roldanas”: quadro de contas com letras maiores e fora da frente da pessoa.

## Física: Hidrostática e fluidos (4 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: OpenStax, *University Physics*, v. 1, cap. 14; provas e gabaritos do Enem (Inep).
- **Contas**: 79 resultados (exemplos, questões, desafios e questões do Enem) recalculados por script; questões só de texto relidas; todo desafio tem solução nos controles e nenhum começa cumprido (o da irrigação começava e foi trocado).
- **Enem**: gabaritos de 2011-73, 2012-47, 2012-67, 2013-57, 2014-55, 2020-106, 2020-107 e, da 2ª aplicação, 2015-58 e 2020-98, e 2016-46 (3ª aplicação) conferidos nos PDFs do Inep. A questão 2012-77 ficou de fora: a fração submersa do enunciado não combina com a densidade dada. Em 2013-57, a resolução avisa que a figura da prova é esquemática (o jato de baixo é o mais veloz, mas não o de maior alcance).
- **Experimentos novos**: força e área; a pressão no mergulho; o êmbolo e os três medidores; o peso aparente; o cano que estreita; o furo na caixa-d’água; o vento no telhado.
- **Avisado no texto**: limite do solo ilustrativo; êmbolo leve e sem atrito; canoa só com peso e empuxo; telhado com vento uniforme e telhas soltas; Bernoulli só sem atrito e sem turbulência forte; vazão real do furo menor que a calculada.
- **Pendências**: massas por área das coberturas, densidade do gelo e do óleo de prensa e medidas de freio e elevador são valores típicos, sem fonte específica; o tratado de Pascal e a obra de Bernoulli não foram consultados no original; só uma questão do Enem sobre o princípio de Pascal.

### No app
- “O macaco hidráulico da oficina”: o quadro de contas não estoura mais no celular. “Gotejamento e a caixa d’água”: letreiro fora das plantas.

## Física: Óptica geométrica (6 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: OpenStax, *University Physics*, v. 3, caps. 1 e 2; *Astronomy 2e* (eclipses e diâmetro do Sol); *College Physics* (astigmatismo e correção da visão); provas e gabaritos do Enem (Inep).
- **Contas**: 65 resultados (exemplos, questões, desafios e questão do Enem) recalculados por script; questões só de texto relidas; todo desafio tem solução nos controles e nenhum começa cumprido.
- **Enem**: gabaritos conferidos nos PDFs do Inep, menos os de 2011-58 e 2011-62 (2ª aplicação), cujo gabarito oficial não foi localizado; a resolução avisa. A questão 2019-107 (2ª aplicação) também aparece em Gravitação.
- **Experimentos novos**: sombra e penumbra; o espelho que gira; dois espelhos em ângulo; imagem no espelho curvo; reflexão total; imagem na lente; o olho que focaliza.
- **Avisado no texto**: raios próximos do eixo e lentes delgadas; fórmula dos dois espelhos e sua condição; perdas simplificadas no fogão solar; intensidade da luz refletida não calculada; olho reduzido, com desvio ampliado no desenho; distância entre óculos e olho desprezada.
- **Pendências**: só uma questão do Enem nos capítulos de espelhos planos e de lentes; índices da fibra de plástico e raio do retrovisor são valores típicos, sem fonte específica.

### No app
- “O arco-íris depois da chuva”: o caminho da luz na gota foi recalculado, pois o vermelho saía menos inclinado que o violeta. Letreiro do Sol sem sobreposição. “A lupa”: letra F e medidas separadas.
- Unidade 7: a questão 46 de 2016 estava como 2ª aplicação; é da 3ª.

## Física: Ondulatória e acústica (6 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: OpenStax, *University Physics*, v. 1, caps. 15 a 17, e v. 3, cap. 1; *Astronomy 2e* (efeito Doppler e expansão do Universo); NR 15, anexo 1 (Ministério do Trabalho); provas e gabaritos do Enem (Inep).
- **Contas**: 101 resultados (exemplos, questões, desafios e Enem) recalculados por script; questões só de texto relidas; todo desafio tem solução nos controles e nenhum começa cumprido.
- **Enem**: gabaritos de 1ª, 2ª e 3ª aplicação conferidos nos PDFs do Inep. A ilustração da questão 65 de 2013 foi omitida, com aviso.
- **Experimentos novos**: pêndulo; massa e mola; a onda que passa; pulso na corda; a onda chega ao raso; soma de duas ondas; a receita do timbre; as frentes de onda (Doppler e onda de choque).
- **Corrigido**: rótulos sobrepostos em seis figuras; duas fórmulas largas divididas; exemplo da estrela refeito com outra linha do hidrogênio; na questão 87 de 2013, a resolução avisa que a explicação do micro-ondas no enunciado é simplificada.
- **Avisado no texto**: pêndulo só até cerca de 15°; mola sem massa e sem atrito; v = √(gh) só em água rasa para a onda; reflexão parcial não desenhada; som em campo aberto; ventre na ponta do tubo; frentes exageradas no carro de som; som sempre a 340 m/s no cone de choque.
- **Pendências**: só uma questão do Enem em Efeito Doppler, sobre a lei de Hubble (a busca por palavras nas provas não achou outra); intervalo de 0,1 s do eco e níveis das máquinas são valores usuais, sem fonte específica.

### No app
- Questão 135 de 2023: ponto a mais no enunciado retirado.

## Física: Ondas eletromagnéticas (2 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: University Physics v. 2 (cap. 16) e v. 3 (caps. 1, 3 e 4), da OpenStax; NIST (velocidade da luz e constante de Planck); página "Exposição solar" do Inca; escala do índice UV na Wikipédia.
- **Contas**: exemplos, questões, desafios e resultados dos experimentos recalculados por script. Todos os desafios têm solução e nenhum começa cumprido.
- **Enem**: gabaritos de 2012-88, 2014-76, 2014-84, 2015-50, 2017-107 e 2023-112 e, da 2ª aplicação, 2015-90, 2019-132, 2020-120 e 2023-102, e 2016-54 (3ª aplicação) conferidos nos PDFs do Inep.
- **Experimentos novos**: a régua do espectro; a dupla fenda de Young; as cores da bolha de sabão; o reflexo que o filtro apaga.
- **Corrigido**: rótulo cortado na figura da onda; fórmula larga dividida; frase ambígua no exemplo da película (“e e”).
- **Avisado no texto**: fronteiras do espectro aproximadas; franjas de mesmo brilho; cores de tela aproximadas; filtros ideais; superfície lisa; índice UV do experimento é um modelo simples.
- **Pendências**: a escala do índice UV foi conferida só na Wikipédia; falta abrir o documento da OMS. As datas de Newton e Huygens foram evitadas por falta de fonte aberta.

### No app
- O sol na roça: o índice UV do mostrador aparecia com muitas casas decimais; agora é arredondado.

## Física: Eletrostática (4 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: University Physics v. 2 (caps. 5, 7 e 8), da OpenStax; NIST (carga elementar e constante de Coulomb); Inpe (raios no Brasil, 2026, e efeitos do raio no corpo, 2024); Agência Espacial Brasileira/Elat (proteção, 2015); Wikipédia (raio, para-raios e gota de óleo).
- **Contas**: exemplos, questões, desafios e resultados dos experimentos recalculados por script. Todos os desafios têm solução e nenhum começa cumprido.
- **Enem**: gabaritos de 2020-91, 2020-133, 2023-121, 2024-100 e 2025-104 e, da 2ª aplicação, 2010-57 e 2022-125, e 2016-62 (3ª aplicação) conferidos nos PDFs do Inep. O de 2010-78 foi conferido na prova azul com respostas marcadas.
- **Experimentos novos**: o eletroscópio de folhas; eletrizar sem encostar; duas esferas se encostam; a balança elétrica de Coulomb; cabo de guerra entre cargas; o desenho do campo elétrico; a gota que flutua; gaiola de Faraday; o capacitor que guarda energia.
- **Corrigido**: rótulos cortados ou encostados em três figuras; “cargas em equilíbrio” trocado por “em igual quantidade”; retirada a frase sobre tocar a vítima de raio, sem fonte oficial aberta.
- **Avisado no texto**: eletroscópio qualitativo; ângulo da balança e setas fora de escala; empuxo do ar desprezado na gota; tela tratada como metal contínuo; efeito de borda desprezado no capacitor; nuvem simplificada.
- **Pendências**: não achei questão do Enem que cobre diretamente a lei de Coulomb; a usada (2023-121) trata da atração entre íons e pede eletronegatividade, o que está avisado. Questões das provas de 2024 e 2025 ainda não foram distribuídas nas Unidades 1 a 11 (exemplo: 2025-105, sobre ressonância). A tensão média do raio no exemplo 2 é só um valor de estimativa.

## Física: Eletrodinâmica (5 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: University Physics v. 2 (caps. 9 e 10), da OpenStax; Ministério de Minas e Energia (tarifas, 1º semestre de 2026); Aneel (bandeira tarifária, 2026); memorial de instalações elétricas da Receita Federal (2022, capacidade dos fios); apresentação da Canpat 2022, Ministério do Trabalho (DR e aterramento, segundo a NBR 5410); guia de primeiros socorros da Secretaria Nacional dos Direitos da Criança e do Adolescente (2020); Ibama (pilhas, 2025); Wikipédia (ponte de Wheatstone).
- **Contas**: exemplos, questões, desafios e resultados dos experimentos recalculados por script. Todos os desafios têm solução e nenhum começa cumprido.
- **Enem**: gabaritos de 2009-45, 2013-75, 2013-79, 2017-93, 2017-129, 2021-109, 2021-128, 2022-116, 2022-119, 2023-120 e 2025-135 e, da 2ª aplicação, 2015-46, 2015-52, 2018-130, 2022-123, 2022-127, 2022-131 e 2023-98, e 2016-65 (3ª aplicação) conferidos nos PDFs do Inep.
- **Experimentos novos**: a passeata dos elétrons; monte o circuito; pilhas em série, em paralelo e trocadas; o quadro de disjuntores da casa; a geladeira que dá choque.
- **Corrigido**: elétrons desenhados sobre os íons; rótulos encostados em três figuras; limite de tensão errado no comentário do exemplo das duas baterias (era 10 V; o certo é 8,7 V); acrescentadas a ponte de Wheatstone e as leis de Kirchhoff, que faltavam.
- **Avisado no texto**: velocidade dos elétrons exagerada no desenho; resistência da lâmpada por modelo simples; corrente da extensão calculada com 220 V; resistências constantes; bateria ideal; disjuntor que abre no limite exato; corpo como resistor simples; 1 Ω no caminho do terra é valor de exemplo.
- **Pendências**: a NBR 5410 não foi aberta (é paga), só citada pelas fontes acima; os 60 W da lâmpada incandescente equivalente à LED de 9 W são suposição declarada no exemplo.

## Física: Eletromagnetismo (4 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: University Physics v. 2 (caps. 11, 12, 13 e 15), da OpenStax; Resenha Energética Brasileira 2025, do Ministério de Minas e Energia (matriz elétrica, linhas de transmissão e perdas em 2024); Wikipédia (campo magnético terrestre, temperatura de Curie, corrente contínua em alta tensão).
- **Contas**: exemplos, questões, desafios e resultados dos experimentos recalculados por script. Todos os desafios têm solução e nenhum começa cumprido.
- **Enem**: gabaritos de 2011-56, 2013-85, 2014-72, 2017-133, 2018-97, 2019-92, 2020-98, 2021-105, 2022-95, 2023-108 e 2025-120 e, da 2ª aplicação, 2010-70 e 2010-81 conferidos nos PDFs do Inep.
- **Experimentos novos**: limalha de ferro; a bobina que vira ímã; a partícula faz a curva; o fio que flutua; o ímã entra na bobina; da usina à cidade.
- **Corrigido**: figura das linhas do ímã sem as linhas do lado do polo sul; rótulos sobre a curva no gráfico da tensão alternada; texto do rio Madeira trocado pelo dado oficial das linhas em corrente contínua.
- **Avisado no texto**: ímã como dois polos pontuais; bobina longa e sem ferro; só a força magnética na partícula; valor de exemplo do fluxo no ímã e da resistência da linha; dínamo com um só par de polos; transformador ideal.
- **Pendências**: intensidade do campo da Terra conferida só na Wikipédia (páginas do Observatório Nacional pedem senha); na questão 85 de 2013, a resolução iguala a força da mola à magnética, como a prova pressupõe.

### No app
- Farol de dínamo: a frequência mostrada era o dobro da que corresponde à rotação usada na conta da tensão; corrigida.
- Enem 2017, questão 133: marcadores e maiúsculas do enunciado corrigidos.

## Física: Física moderna (4 capítulos, revisados por IA em 30/12/2026)
- **Fontes abertas**: University Physics v. 3 (caps. 5, 6, 7, 9 e 10), da OpenStax; constantes e massas atômicas do NIST; Resenha Energética Brasileira 2025, do Ministério de Minas e Energia; notícia do Ibama sobre o Projeto Santa Quitéria (fev. 2025); Wikipédia (eclipse de 1919, GPS, Einstein, interpretações da mecânica quântica, acidentes de Goiânia e de Fukushima, usinas de Angra, ITER, Sol, LED, célula solar, transístor).
- **Contas**: 80 valores de exemplos, questões, desafios e experimentos recalculados por script. Todos os desafios têm solução e nenhum começa cumprido.
- **Enem**: gabaritos de 2012-84, 2015-73, 2017-97, 2019-105, 2020-126, 2022-123 e 2023-93; da 2ª aplicação, 2022-115, 2023-102, 2023-103, 2023-123 e 2024-127; da 3ª aplicação de 2016, 84 e 87. Conferidos nos PDFs do Inep.
- **Experimentos novos**: o relógio de luz; fóton a fóton; a curva que explica as estrelas e as usinas; a cor do LED; o painel ao sol.
- **Corrigido**: frase sobre a pastilha de urânio e o carvão, sem fonte, trocada por comparação calculada com gasolina; fusão na Terra (mais de 100 milhões de graus, reator ITER); causa do acidente de Fukushima; exemplos de sensores; texto cortado na figura da reação em cadeia.
- **Tema controverso**: energia nuclear e mineração em Santa Quitéria, com argumentos dos dois lados; interpretações da mecânica quântica, separadas do que a teoria prevê.
- **Avisado no texto**: viagem dos gêmeos sem freada; níveis do hidrogênio nos fogos; barras de controle em modelo simples; LED que acende em um valor exato de tensão; painel sem aquecimento.
- **Pendências**: só uma questão do Enem encontrada sobre relatividade; temperatura do centro do Sol e fatos históricos conferidos só na Wikipédia; situação atual da licença de Santa Quitéria não confirmada (o texto cita só as audiências de 2025).

### No app
- Efeito fotoelétrico e fogos de São João: a cor da luz não batia com o comprimento de onda (600 nm aparecia verde); corrigida. O painel de energia do fóton foi redesenhado.
- Gêmeos: boneco cobria o nome. Usina nuclear: legenda escondida e barras chamadas de cinzas.

## Matemática: Números, equações e proporcionalidade (6 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *Contemporary Mathematics* (caps. 3, 5 e 6), *Prealgebra 2e* e *College Algebra 2e* (“Modeling Using Variation”), só para consulta; Wikipédia (raiz quadrada de dois, número irracional, hemácia, Lua, Everest, prefixos do SI, escala cartográfica, Jaguaretama, Ceará, regra de três, engrenagem, porcentagem, papiro de Rhind, Alcuarismi); provas e gabaritos do Inep.
- **Contas**: 187 conferidas por script (exemplos, questões, experimentos e Enem), sem erro.
- **Enem**: 28 questões, com gabarito conferido no Inep. Cinco figuras recortadas das provas oficiais (2009-144, 2012-143, 2018-157, 2021-153, 2024-178).
- **Experimentos novos (11)**: reta com lupa, frações na barra, papel dobrado, cerco da raiz, suco na proporção, área e volume em escala, engrenagens, aumentos e descontos, secagem do capim, truque do número e cercado. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Ampliação**: na primeira versão, os capítulos 3 a 6 tinham de 987 a 1 127 palavras, abaixo do menor capítulo de Física (1 152). Ganharam teoria (média de razões, soma de razões iguais, grandezas proporcionais a várias ou ao quadrado, porcentagem de porcentagem, lucro sobre custo e sobre venda, expressões algébricas, duas quantidades com uma incógnita), figuras e experimentos, e passaram por nova revisão.
- **Corrigido**: habilidades da BNCC trocadas no sumário (MAT301 e MAT101 não tratam desses temas nos caps. 1, 3 e 5); fórmulas e escalas que cortavam ou quebravam no celular; rótulos sobre linhas nas figuras.
- **Avisado no texto**: dobrar papel dezenas de vezes é imaginário; trabalhadores sempre no mesmo ritmo; consumos de água fixos; na secagem, só a água sai; custo fixo na feira.
- **Pendências**: habilidades do ensino fundamental (EF) não citadas, porque o texto oficial não pôde ser aberto (gov.br recusou os pedidos); livro do Iezzi não consultado.

### No app

- `agua-do-rebanho`: as barras usavam 14 L por pessoa e 4 L por cabra, e a conta, 20 L e 5 L. Agora são iguais, e o dia não passa do total.
- `escala-do-mapa`: a etiqueta da escala cobria a régua; mudou de lugar, e o quadro de contas ficou maior.
- Leitor: fórmulas curtas não quebram no meio, e a pontuação fica junto da fórmula.

## Matemática: Conjuntos, lógica e algoritmos (2 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *Contemporary Mathematics* (caps. 1, “Sets”, e 2, “Logic”), só para consulta; Wikipédia (diagrama de Venn, contraposição, algoritmo, fluxograma, algoritmo de Euclides, pesquisa binária, sistema binário); provas do Inep de 2004, 2005, 2008, 2013, 2020 e 2021.
- **Contas**: 62 conferidas por script (conjuntos por enumeração, laços e buscas executados de verdade), sem erro.
- **Enem**: 7 questões. Gabarito conferido no Inep em 2013-150, 2020-169 e 2021-177. O Inep publica só as provas de 2004, 2005 e 2008: as respostas de 2004-9, 2004-16, 2005-55 e 2008-55 foram resolvidas aqui, e o texto avisa. A figura do fluxograma de 2004 foi dividida em duas para caber no celular.
- **Experimentos novos (5)**: subconjuntos com tapiocas, comparação de regiões (De Morgan), fluxograma da bomba, ladrilhos de Euclides e busca binária. Todos os desafios têm solução e não começam cumpridos.
- **Corrigido**: três fórmulas que cortavam a 360 px; números apertados na busca binária; texto cortado nos ladrilhos; rótulos sobre linhas em quatro figuras.
- **Avisado no texto**: A ⊂ B vale também para conjuntos iguais; o tamanho dos círculos não mede a quantidade; a caixa-d'água só tem dois estados; os símbolos de fluxograma variam.
- **BNCC**: não há habilidade do ensino médio só de conjuntos. O capítulo 1 cita a MAT311, pela contagem de possibilidades (subconjuntos e regiões).
- **Pendências**: livro do Iezzi não consultado; gabaritos oficiais do Enem de 2004, 2005 e 2008 não localizados.

### No app (Unidade 2)

- `diagrama-de-venn`: rótulos de 10 a 14 px passaram a 20 a 24 px, e o título saiu de cima da borda.
- Referência da OpenStax com ponto dobrado (“et al..”), corrigida nos seis capítulos da Unidade 1.

## Matemática: Funções (6 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *College Algebra 2e* (seções de funções, retas, quadráticas, inequações, módulo, exponenciais e logaritmos), só para consulta; Wikipédia (função, função inversa, equação quadrática, Bhaskara II, parábola, função exponencial, datação por radiocarbono, logaritmo, John Napier, escalas de Richter e de magnitude de momento, potencial de hidrogénio); provas e gabaritos do Inep.
- **Contas**: 78 conferidas por script (exemplos, questões, desafios e Enem), sem erro.
- **Enem**: 23 questões com texto e gabarito conferidos no Inep, e uma (2022-162) que já estava no banco do app. Figuras recortadas das provas oficiais de 11 questões. A questão 176 de 2016 aparece duas vezes: são questões diferentes, da aplicação regular (vazão) e da 2ª aplicação (eucalipto).
- **Experimentos novos (12)**: recipientes e gráficos, taxa média do açude, reta por dois pontos, coeficientes da parábola, conta por faixas, sinal da função, dois planos, base da exponencial, meia-vida, espelho do logaritmo, terremotos e pH. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Corrigido**: habilidades da BNCC no sumário; doce de leite levado para Função afim; fórmula por partes que cortava a 360 px; restos de outros gráficos nas figuras de 2023-178; rótulos sobre linhas em quatro figuras; duas questões com alternativa errada que coincidia com a certa ou sem erro plausível; tilápias trocadas por aguapé, que dobra de área de modo mais realista.
- **Avisado no texto**: tarifa de água, tabela de imposto, planos, relação entre preço e venda e volume do açude são valores inventados; galinhas em número quebrado; uma dose só de remédio; a magnitude de momento é a usada hoje em terremotos grandes; pH usa atividade, e não concentração, em trabalhos precisos.
- **História**: o nome “fórmula de Bhaskara” é costume brasileiro; o texto diz que o método é anterior a ele (Sridhara) e que os babilônios já resolviam esses problemas.
- **Pendências**: livro do Iezzi não consultado; fatos históricos conferidos só na Wikipédia; tarifa real da Cagece não acessível.

### No app (Unidade 3)

- Gráficos do trator, doce de leite, preço do queijo, tempo de dobrar, galinhas e pistão dos gases: as marcas dos eixos eram números quebrados (2.520, 1.512) em letra de 9 px. Agora são redondas, com letra de 15 a 22 px. A curva não sai mais do quadro, e os quadros laterais cresceram.
- Teste do livro: a busca de solução dos desafios varre todas as mudanças em até dois controles antes de sortear. O desafio do doce de leite aparecia como impossível só por falta de sorte no sorteio.

## Matemática: Sequências (2 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *College Algebra 2e* (seções de sequências, PA, PG e somas), só para consulta; Wikipédia (progressão aritmética, progressão geométrica, Gauss, número triangular, Fibonacci, xadrez, paradoxos de Zenão, Zenão de Eleia); provas e gabaritos do Enem (Inep).
- **Contas**: 86 conferidas por script (exemplos, questões, desafios e Enem).
- **Enem**: 10 questões com gabarito conferido no Inep; duas (2018-141 e 2018-162) já estavam no banco do app. Figuras recortadas das provas oficiais em quatro delas.
- **Experimentos novos (5)**: estacas da cerca, duas escadas, trigo no tabuleiro, duas propostas de pagamento e bola que quica. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Corrigido**: o desafio das covas pedia 450 covas e aceitava 13 fileiras, que dão 442; agora pede 330, com 11 fileiras. A história de Gauss passou a ser dita de veracidade duvidosa. O termo geral e a soma da PA só são do 1º e do 2º grau quando a razão não é zero.
- **Avisado no texto**: 25 grãos de trigo por grama é aproximação; a palma supõe que todas as mudas pegam; a bola real não recupera sempre a mesma fração; a notícia que triplica perde força na vida real.
- **Pendências**: livro do Iezzi não consultado; fatos históricos conferidos só na Wikipédia.

### No app (Unidade 4)

- `covas-em-pa` e `palma-em-pg`: letras de 9,5 a 12 px passaram a 17 a 21 px. Na palma com razão 1, a fórmula mostrada dividia por zero; agora mostra n vezes o primeiro termo.
- Enem 2018, questão 162: “2_n_ competidores” corrigido para 2n.

## Matemática: Matemática financeira (2 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *Contemporary Mathematics* (juros simples, juros compostos, orçamento, poupança, empréstimos), só para consulta; Código de Defesa do Consumidor, art. 52 (Ministério da Justiça); boletim do IPCA de 9/1/2026 (Ministério do Planejamento, dados do IBGE); nota da Secom de 3/1/2024 sobre o teto do rotativo; Wikipédia (juro, Tabela Price, SAC, custo efetivo total); provas e gabaritos do Enem (Inep).
- **Contas**: 87 conferidas por script (exemplos, tabela, questões, desafios e Enem).
- **Enem**: 9 questões com gabarito conferido no Inep; duas (2019-150 e 2023-161) já estavam no banco do app.
- **Experimentos novos (5)**: boleto atrasado, taxa mensal e anual, à vista ou parcelado, por dentro da parcela (Price e SAC) e orçamento com inflação. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Dados com ano**: IPCA de 4,83% (2024) e 4,26% (2025), com a variação por grupo em 2025. O teto de 100% para juros do rotativo vale para dívidas feitas desde 3/1/2024.
- **Avisado no texto**: taxas de juros e rendimentos dos exemplos são inventadas; mês de 30 dias; eixo do boleto não começa no zero; a primeira parcela vence em 30 dias; a família do experimento gasta todo o salário e não troca produtos. A questão 178 de 2009 soma valores de datas diferentes, e a resolução diz isso.
- **Pendências**: livro do Iezzi não consultado; série do IPCA anterior a 2024 não localizada em fonte oficial acessível, por isso não aparece.

### No app (Unidade 5)

- `juros-simples-compostos` e `financiamento`: letras de 10 a 14 px passaram a 21 a 25 px; o gráfico ganhou marcas nos eixos, e os quadros não se cobrem mais.
- Enem 2023, questão 161: “aproximação para 28” corrigido para √28.
- Em todo o livro: a pontuação depois de uma fórmula longa não cai mais sozinha na linha seguinte.

## Matemática: Geometria plana (6 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *Contemporary Mathematics* (ângulos, triângulos, polígonos, ladrilhamento, áreas, triângulo retângulo), só para consulta; Wikipédia (Tales de Mileto, teorema de Pitágoras, Plimpton 322, pi, ângulo inscrito, tesselação, isometria, homotetia, simetria, hectare, alqueire); provas e gabaritos do Enem (Inep).
- **Contas**: 113 conferidas por script (exemplos, questões, desafios e Enem).
- **Enem**: 25 questões com gabarito conferido no Inep; uma (2013-179) já estava no banco do app.
- **Experimentos novos (13)**: paralelas e transversal, três varas, feixe de Tales, ampliar figura, escada na parede, altura da hipotenusa, mesma base e mesma altura, desenrole a roda, fatias do círculo, setor e coroa, ângulo inscrito, refletir-girar-ampliar e dois espelhos. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Corrigido**: o desafio do triângulo de menor perímetro só aceitava o paralelogramo; dez fórmulas saíam da tela a 360 px; rótulos do feixe de Tales e da homotetia se cobriam.
- **Avisado no texto**: relatos sobre Tales foram escritos séculos depois; a sombra pede chão plano e medidas na mesma hora; o experimento da escada trata só da geometria; a simetria na natureza é aproximada.
- **Pendências**: livro do Iezzi não consultado; fatos históricos conferidos só na Wikipédia.

### No app (Unidade 6)

- Cenas refeitas: ângulos e polígonos, sombra do cajueiro, esquadro do pedreiro, cerca do roçado, área do terreno e simetria radial. Na simetria, as pétalas de cores alternadas quebravam os eixos anunciados.
- Biotecnologia: “milhãoões” corrigido para “milhões”.
- No livro, os milhares dentro das cenas aparecem com espaço.

## Matemática: Trigonometria (3 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *Algebra and Trigonometry 2e* (ângulos, triângulo retângulo, ciclo, gráficos, soma de ângulos, leis dos senos e dos cossenos) e *Contemporary Mathematics* (triângulo retângulo), só para consulta; Wikipédia (trigonometria, teodolito, leis dos senos e dos cossenos, radiano, maré); provas e gabaritos do Enem (Inep).
- **Contas**: 139 conferidas por script (exemplos, questões, desafios e Enem).
- **Enem**: 14 questões com gabarito conferido no Inep; três (2010-160, 2018-149 e 2023-177) já estavam no banco do app.
- **Experimentos novos (7)**: razões do ângulo, altura da carnaúba, outra margem, triângulo no círculo, ângulo entre duas varas, ciclo trigonométrico e ajuste da onda. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Corrigido**: três fórmulas saíam da tela a 360 px; rótulos do eixo eram cobertos pelas curvas; na figura dos dois triângulos, o ângulo de 40° se confundia com o vizinho.
- **Avisado no texto**: o telhado ignora beiral e espessura, e a inclinação depende da telha; a maré do exemplo é inventada e não serve para navegar; o Enem de 2021 chama de frequência a frequência angular; com dois lados e um ângulo que não está entre eles, pode haver dois triângulos.
- **Pendências**: livro do Iezzi não consultado; as fórmulas de soma de ângulos são enunciadas sem demonstração.

### No app (Unidade 7)

- Tesoura do telhado e roda d’água: cenas refeitas com letras de 21 a 29 px. Na roda, a curva saía do quadro quando o balde mergulhava.
- “Caibra” corrigido para “caibro” na tesoura do telhado.

## Matemática: Geometria espacial (4 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *Contemporary Mathematics* e *Prealgebra 2e* (volume e área de superfície), só para consulta; Wikipédia (poliedro, cubo, característica de Euler, princípio de Cavalieri, esfera, teorema egrégio, projeções cartográficas, bandeira da ONU, Groenlândia, África, Islândia e Minas Gerais); contornos dos continentes da Natural Earth, em domínio público; provas e gabaritos do Enem (Inep).
- **Contas**: 158 conferidas por script (exemplos, questões, desafios e Enem). Os 11 moldes do cubo foram contados por programa.
- **Enem**: 19 questões. Em 2010-139, o banco usado para achar as questões marcava 5 cm; a conta dá 6 cm, e a prova com respostas confirma a letra B.
- **Experimentos novos (9)**: molde que se dobra, cortes do cubo, diagonal da caixa, pilha inclinada, três cones, meia taça, corte da esfera, mapa que deforma e caminho no mapa. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Avisado no texto**: a pilha aparece em degraus; o silo é tratado como cheio até a ponta, com 750 kg/m³; a Terra é tratada como esfera; os mapas do experimento não mostram a Antártida. No debate entre Mercator e Peters, os números ficam separados da interpretação.
- **Pendências**: livro do Iezzi não consultado; a área da esfera é enunciada sem demonstração.

### No app (Unidade 8)

- Cinco cenas refeitas, com letras maiores: vistas e planificações, sólidos geométricos, cisterna, silo e projeção de Mercator.
- Vistas e planificações: a casinha tem 10 vértices, 15 arestas e 7 faces (estava 10, 17 e 9), e a vista superior do prisma triangular foi corrigida.
- Projeção de Mercator: a comparação da Groenlândia com o Brasil estava errada. No mapa, ela aparenta 36 milhões de km², mais que a África; na realidade tem 2,2 milhões.

## Matemática: Matrizes e sistemas lineares (2 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *College Algebra 2e* (operações com matrizes, sistemas de duas e três variáveis, eliminação de Gauss, inversa e regra de Cramer), só para consulta; Wikipédia (matriz, produto de matrizes, pixel, rotação, sistema de equações lineares, eliminação de Gauss, determinante, regras de Sarrus e de Cramer); provas e gabaritos do Enem (Inep).
- **Contas**: 59 conferidas por script (exemplos, questões, desafios e Enem).
- **Enem**: 10 questões, duas da 2ª aplicação (2022-146 e 2023-176), com gabarito conferido no Inep. As matrizes foram lidas nas provas originais. Em 2023-176, as tabelas estão escritas em linhas de texto.
- **Experimentos novos (6)**: imagem como matriz, ordem do produto, matriz que move figuras, encontro de retas, escalonamento e determinante como área. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Avisado no texto**: os tons da imagem param em 0 e 255; a regra de Sarrus só vale para ordem 3; a solução de um sistema pode não servir ao problema (número negativo de bichos).
- **Pendências**: livro do Iezzi não consultado; fatos históricos (Sylvester, Cayley, Gauss, *Os nove capítulos*) só na Wikipédia.

### No app (Unidade 9)

- Matriz da feira e galinhas e porcos: cenas refeitas com letras de 22 a 36 px. No terreiro, a cena antiga desenhava no máximo 24 galinhas e 12 porcos; agora mostra todos.

## Matemática: Geometria analítica (2 capítulos, revisados por IA em 31/12/2026)

- **Fontes abertas**: OpenStax, *College Algebra 2e* (plano cartesiano, equações da reta, elipse, hipérbole e parábola), só para consulta; Wikipédia (geometria analítica, René Descartes, circunferência, elipse, parábola, hipérbole, antena parabólica); provas e gabaritos do Enem (Inep).
- **Contas**: 88 conferidas por script (exemplos, questões, propriedades das cônicas e Enem).
- **Enem**: 10 questões, uma da 2ª aplicação (2024-147), com enunciado e figuras conferidos nas provas originais e gabarito conferido no Inep. Em 2017-162, a tabela de tipos de curva virou lista.
- **Corrigido na revisão**: a reta vermelha da figura das perpendiculares não passava pelo vértice; o texto dizia que Descartes e Fermat trabalharam “em separado”, o que a fonte não garante; a elipse do corte no cone ficava aberta em cortes muito inclinados.
- **Experimentos novos (7)**: reta por dois pontos, posição de duas retas, distância de ponto a reta, circunferência por três pontos, cortes do cone, elipse do jardineiro e antena parabólica. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Avisado no texto**: a fórmula da distância supõe terreno plano e não serve para latitude e longitude; o alcance da torre e o ponto do raio são simplificações.
- **Pendências**: livro do Iezzi não consultado; fatos históricos (Descartes, Fermat, Apolônio) só na Wikipédia.

### No app (Unidade 10)

- Mapa do sítio: cena refeita com letras de 21 a 34 px, conta dos quadrados, ponto médio e inclinação.

### Matemática, Unidade 11: Estatística (4 capítulos)

Estado: revisado por IA.

- **Contas**: 169 conferências por script (exemplos, 48 questões, 18 do Enem e gabaritos oficiais), sem erro no fim.
- **Corrigido na revisão**: média real das 40 cabras (36,4 kg, não 35,75); reta cinza do experimento "Um ponto muda a reta" refeita com a regressão certa; quadrados do experimento dos desvios, que eram cortados e viravam retângulos, agora cabem inteiros; no gráfico antigo da chuva com eixo em 60, valores abaixo do eixo apareciam como 60; fórmulas largas quebradas a 360 px.
- **Cenas antigas refeitas com letra maior**: leitura de gráficos, produção de leite, média ponderada e chuvas (agora com o desvio padrão no desenho).
- **Enem 2010, questão 170**: o quadro impresso traz desvio padrão 0,32 para Marco; com as notas dadas, o valor é 0,82. O quadro foi mantido como na prova, com aviso na resolução. A resposta não muda.
- **Fontes**: Inmet, Normais Climatológicas 1991-2020 (chuva mensal, temperatura, altitude); NOAA/GML (CO₂ em Mauna Loa); OpenStax, Contemporary Mathematics; Wikipédia (correlação, desvio padrão, mediana, diagrama de caixa, quarteto de Anscombe); provas do Inep.
- **Convenções adotadas**: desvio padrão com divisão por n, avisando do n − 1 para amostras; quartis pela mediana de cada metade, avisando que há outras regras; correlação forte a partir de 0,7, avisando que não há limite oficial.
- **Simplificações avisadas**: anos de chuva do experimento antigo, cidade das cisternas, cabras e canteiros são dados imaginários.
- **Pendências**: as datas de Galton e Pearson vêm só da Wikipédia; Iezzi não consultado.

### Matemática, Unidade 12: Combinatória e probabilidade (4 capítulos)

Estado: revisado por IA.

- **Contas**: 197 conferências por script (exemplos, 48 questões, 18 do Enem e gabaritos oficiais), quase todas por contagem direta dos casos, sem erro no fim.
- **Corrigido na revisão**: a roda em volta da mesa era definida só por "quem está ao lado de quem", o que juntaria rodas espelhadas; na árvore do teste, os sinais + e − pareciam sinais de número; uma questão dependia do enunciado da anterior; fórmulas largas divididas a 360 px; rótulos que encostavam na borda.
- **Experimentos novos (9)**: árvore das escolhas, senhas, bandeira de faixas, anagramas, caminhos e triângulo de Pascal, um evento ou outro, moeda e grandes números, teste positivo e distribuição binomial. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Cenas antigas refeitas com letra maior**: consórcio de plantas, dados da quermesse e germinação.
- **Fontes**: OpenStax, Contemporary Mathematics e College Algebra 2e; Wikipédia (placas de veículos, casa dos pombos, triângulo de Pascal, probabilidade, lei dos grandes números, Bayes, binomial); provas do Inep.
- **Simplificações avisadas**: sementes tratadas como independentes; total de placas é o máximo teórico; a doença do gado e os números do teste são imaginários.
- **Enem 2021, questão 142**: conferida na página original (dardos), porque o texto do banco tinha erros de leitura.
- **Pendências**: formato das placas e fatos históricos (Bayes, Bernoulli, triângulo na China) só na Wikipédia; Iezzi não consultado.

### Matemática, Unidade 13: Complementos do ensino médio (2 capítulos)

Estado: revisado por IA.

- **Contas**: 98 conferências por script (exemplos, 24 questões, 4 do Enem e gabaritos oficiais), sem erro no fim.
- **Corrigido na revisão**: três fórmulas cortadas a 360 px; relações de Girard com frações encostadas; rótulo do módulo sobre a seta; no experimento das raízes, a curva sumia entre as raízes quando o mínimo era fundo; sinal solto no desenho do dispositivo de Briot-Ruffini.
- **Experimentos novos (7)**: soma no plano, número que gira, multiplicação que gira e estica, raízes em roda, Briot-Ruffini, raízes no gráfico e raízes que saem do eixo real. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Fora da BNCC e da matriz do Enem**: a unidade é complementar, e os dois capítulos avisam isso. As 4 questões oficiais tratam de ideias vizinhas (movimento circular, ciclos, produto e diferença de cubos).
- **Fontes**: OpenStax, College Algebra 2e e Algebra and Trigonometry 2e; Wikipédia (número complexo, Bombelli, Tartaglia, equação cúbica, teorema fundamental da álgebra, Abel-Ruffini, fórmulas de Viète); provas do Inep.
- **Pendências**: a história das equações do 3º grau vem só da Wikipédia; Iezzi não consultado.

**Matemática concluída: 13 unidades, 45 capítulos.**

## Português: Comunicação e língua (3 capítulos, revisados por IA em 31/12/2026)

Capítulos: linguagem, língua e funções da linguagem; variação linguística e preconceito; oralidade e escrita.

- **Adaptação do padrão**: os exemplos resolvidos viraram análises comentadas de textos. Textos literários só em domínio público (Gonçalves Dias e Machado de Assis).
- **Corrigido na revisão**: faltava a palavra "fiada" no texto da questão 110 do Enem 2014; frase do cartaz que saía da moldura; rótulos cortados na capa do capítulo 3; exemplo impreciso sobre "chicletes"; origem tupi atribuída sem base à palavra "macaxeira"; no experimento antigo de variação, o "tu" com verbo na 3ª pessoa era dado como marca só do Nordeste.
- **Corrigido no banco do site**: Enem 2009, questão 120. O gabarito oficial do Inep é C, e o site dizia D. A resolução foi refeita.
- **Questões oficiais (9)**: gabaritos conferidos com os do Inep e textos comparados com as provas originais, por script ou, em 2011, 2018 e 2021, pela imagem da página.
- **Experimentos novos (6)**: ruído no canal, função que predomina no cartaz, mapa dos nomes da macaxeira, tom e situação, contínuo entre fala e escrita, retextualização de um relato. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Simplificações avisadas**: o ruído apaga letras em ordem fixa; o cartaz conta frases; as faixas de formalidade e as posições no contínuo são convenção didática; o mapa pinta cada estado com o nome mais citado.
- **Fontes**: Romano (Porto das Letras, 2020, dados do ALiB); Wikipédia (funções da linguagem, Jakobson, Saussure, signo, variação, preconceito linguístico, Libras, português brasileiro, mandioca, você, oralidade, Marcuschi); Dom Casmurro e Canção do exílio; provas do Inep.
- **Pendências**: Cereja e Magalhães não consultado; livro de Marcuschi não consultado, só o trecho da prova de 2016; os dados por estado do ALiB existem aqui só para a Região Norte.

## Português: Leitura e sentido (4 capítulos, revisados por IA em 31/12/2026)

Capítulos: estratégias de leitura; denotação, conotação e figuras de linguagem; ironia, humor e ambiguidade; intertextualidade.

- **Corrigido na revisão**: quatro erros de transcrição no texto da questão 10 do Enem 2021 (nome do ator, "seja com um close", título do filme, palavra repetida); contagem de palavras na abertura do capítulo 1; textos que encostavam na borda de figuras; títulos de duas análises que não batiam com o conteúdo.
- **Corrigido no leitor**: no celular, o balão de fala com texto longo ficava vazio na cena. Agora o balão some e o texto aparece na legenda.
- **Questões oficiais (9)**: gabaritos conferidos com os do Inep e textos comparados com as provas originais, por script ou, em 2011 e 2021, pela imagem da página.
- **Textos literários**: Machado de Assis, Camões, Augusto dos Anjos, Gonçalves Dias, Casimiro de Abreu, Hino Nacional e Oswald de Andrade (em domínio público desde 1/1/2025), conferidos por script com edições digitais. Só a grafia foi atualizada.
- **Experimentos novos (8)**: título que cabe no texto, veredito sobre a conclusão, força e autoria da afirmação, traço emprestado pela metáfora, eufemismo e hipérbole, contexto da ironia, frase com duas cenas e palavras retomadas de um poema. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Simplificações avisadas**: os minutos que tornam a frase irônica são inventados; a contagem de palavras é pista, não medida de semelhança.
- **Divergências indicadas**: sinédoque como figura própria ou tipo de metonímia; falta de definição única de ironia.
- **Fontes**: Wikipédia (implicatura, inferência, conotação, metáfora, metonímia, catacrese, antítese, ironia, ambiguidade, humor, Jonathan Swift, intertextualidade, paródia, Canção do Exílio, Hino Nacional, Oswald de Andrade); Wikisource; Projeto Gutenberg; provas do Inep.
- **Pendências**: Cereja e Magalhães não consultado; o conteúdo de "Uma modesta proposta" foi resumido de conhecimento geral, e só a data e o caráter satírico foram conferidos; o trecho de Oswald foi conferido apenas na Wikipédia.

## Português: Gêneros e textos (6 capítulos, revisados por IA em 31/12/2026)

Capítulos: gêneros e tipos textuais; narrativa e tipos de discurso; notícia, reportagem e checagem; textos multimodais e publicidade; gêneros digitais; divulgação científica e texto instrucional.

- **Corrigido na revisão**: valores iniciais dos experimentos com separador errado, que deixavam as cenas vazias (o medidor `testes/medir.js` agora barra esse erro em todos os capítulos); erros de transcrição em questões do Enem (2013-102, 2017-7, 2017-14, 2018-38 e 2020-31), inclusive nome de autor e endereço da fonte; textos que passavam da borda em duas figuras e em três cenas.
- **Questões oficiais (15)**: gabaritos conferidos com os do Inep e textos comparados com as provas, por script ou pela imagem da página (2011, 2017 e 2018).
- **Texto literário**: dois trechos de *Vidas secas* (Graciliano Ramos, morto em 1953; domínio público desde 1/1/2024), conferidos por script com a 1ª edição, de 1938, no Wikisource. Só a grafia foi atualizada.
- **Contas conferidas por script**: parcelas com juros (tabela Price), custo por dia e soma das rodadas do boato.
- **Experimentos novos (12)**: gênero por propósito e lugar, tipos frase a frase, quatro narradores, passagem para o indireto, corte do editor, boato no grupo, plano e ângulo, letra miúda, bolha, foto publicada, do artigo à manchete e instrução. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Simplificações avisadas**: boato sem repetição de pessoas e com todos na média; regra da bolha com números inventados; pontuação da checagem e porcentagem de compreensão só ilustrativas; pesquisa sobre sono inventada; efeitos de plano e ângulo são tendências.
- **Divergências indicadas**: publicidade e propaganda como sinônimos ou não; tamanho do efeito das bolhas; limites do termo *fake news*.
- **Fontes**: Código de Defesa do Consumidor (edição do Ministério da Justiça, 2013), nota da Senacon (18/6/2025), Wikipédia (verbetes citados em cada capítulo), Wikisource e provas do Inep.
- **Pendências**: Cereja e Magalhães e Bakhtin não consultados diretamente; o estudo da *Science* (2018) foi conferido só em resumos da busca, sem ler o artigo; a origem da pirâmide invertida varia entre as fontes; efeito de bolha e resultados de inteligência artificial sem artigo de referência; o texto do Código do Consumidor é de edição de 2013.

## Português: Gramática e norma-padrão (10 capítulos, revisados por IA em 31/12/2026)

Capítulos: fonética, ortografia e acentuação; formação de palavras; classes de palavras; verbo; termos da oração; período composto; concordância; regência e crase; colocação pronominal; pontuação.

- **Corrigido na revisão**: resolução do Enem 2013-105, que não explicava a alternativa certa; questão de pontuação com duas leituras possíveis (vírgula do verbo omitido); desafio da vírgula, que pedia o contrário do que o experimento mostra; afirmações de que certas palavras "não existem", trocadas por "ninguém usa"; etimologias duvidosas retiradas; erros de transcrição em questões do Enem (2013-98, 2017-44, 2019-34, 2021-30, 2021-39 e 2022-17); textos encostados em três figuras. No leitor, balões de fala não ficam mais vazios quando o texto desce para a legenda.
- **Questões oficiais (22)**: gabaritos conferidos com os do Inep e textos comparados com as provas, por script ou pela imagem da página (2017 e 2021).
- **Textos literários**: trechos de *Dom Casmurro* e *Memórias póstumas de Brás Cubas* (domínio público), conferidos por script com a edição digital do Projeto Gutenberg. Só a grafia foi atualizada.
- **Dados próprios**: a posição dos pronomes me, te, lhe e lhes nos dois romances foi contada por programa na edição digital; pode haver pequenas falhas, e o capítulo avisa.
- **Experimentos novos (20)**: letras e sons, hífen, montagem de palavras, teste dos cortes, classe conforme a frase, demonstrativos, tempos, modos, termos da oração, vozes, conectivos, vírgula da adjetiva, núcleo, placa, crase, regência, colocação, Machado, vírgulas e bilhete. Todos os desafios têm solução nos controles e não começam cumpridos.
- **Simplificações avisadas**: porcentagens de certeza do verbo só ilustrativas; sons com letras comuns, numa pronúncia brasileira frequente; teste dos cortes pelo uso atual.
- **Divergências indicadas**: norma tradicional e uso brasileiro em *assistir*, *chegar em*, *aluga-se quartos*, próclise no início da frase, *este* e *esse*; acento em *à vista* e *à mão*; *posto que*; visão sobre estrangeirismos.
- **Fontes**: Acordo Ortográfico de 1990 (Wikisource), material do Inep para avaliadores da redação (Competência I, 2020), Wikipédia (verbetes citados em cada capítulo), Projeto Gutenberg e provas do Inep.
- **Pendências**: Cereja e Magalhães, Bechara e Cunha e Cintra não consultados; Manual de Redação da Presidência inacessível; origem tupi, árabe ou africana das palavras citadas (caju, açúcar, quiabo e outras) sem dicionário etimológico de apoio.

## Português: Coesão e argumentação (3 capítulos, revisados por IA em 31/12/2026)

- **Conceitos**: coesão referencial e sequencial, operadores argumentativos, projeto de texto e desenvolvimento conferidos na cartilha *A redação do Enem 2025* e nos materiais do Inep para avaliadores (Competências III e IV, 2020). Falácias conferidas no verbete *Falácia*. Técnicas de linguagem simples conferidas no texto da Lei 15.263/2025 (Diário Oficial, 17 nov. 2025).
- **Textos citados**: “Um apólogo”, de Machado de Assis, e *O abolicionismo* (cap. X), de Joaquim Nabuco, em domínio público, comparados por script com o Wikisource.
- **Contas**: índice de legibilidade recalculado nas seis versões do aviso (1,0; 18,1; 34,5; 52,5; 69,8; 80,5), com palavras e sílabas contadas por script e conferidas à mão. A constante 248,835 foi conferida na documentação do NILC-Metrix (USP).
- **Experimento “Quem você ouviu?”**: a escola e os 40% são inventados, e o texto avisa. O sorteio é pseudoaleatório fixo, com dispersão próxima da teórica para cada tamanho de amostra.
- **Corrigido na revisão**: “16 palavras” para 17 e “31 palavras” para 32 na contagem de duas frases; enunciado da vacina, que não dizia qual; exemplo do recreio, sem o tempo atual; figuras com texto cortado na borda; transcrições do Enem 2013-121, 2015-123, 2018-17, 2018-18 e 2018-43 (espaços, quebras de linha e crase).
- **Enem**: 10 questões oficiais (2009, 2011, 2013, 2014, 2015 e 2018), com gabarito conferido; as que o script não lê (2011 e 2018) foram conferidas por imagem.
- **Pendências**: as faixas do índice de Flesch (25, 50 e 75 pontos) não foram conferidas no trabalho original de Martins e outros (1996), que não abriu na rede liberada; o capítulo diz que são aproximadas. A cartilha da redação do Enem 2026 já saiu, mas o arquivo não foi localizado no endereço do Inep; foi usada a de 2025.

## Português: Redação do Enem (Unidade 6)

Estado: revisado por IA. Três capítulos, 6 experimentos novos (`dentro-do-tema`, `dois-avaliadores`, `o-livro-e-o-uso`, `monte-o-projeto-de-texto`, `como-se-propoe`, `a-proposta-responde`) e 2 antigos (`nota-da-redacao`, `proposta-de-intervencao`).

- **Fontes conferidas:** cartilha do participante de 2025 (Inep), lida por imagem onde o texto do PDF sai cifrado: critérios, discrepância (mais de 100 no total ou mais de 80 numa competência), motivos de nota zero, repertório de bolso e direitos humanos; materiais do Inep para avaliadores, competências I a V (2020); notícia do Inep de 8/11/2026 com o tema da redação; provas de 2016 e de 2019 a 2023 e cartilha de 2025 (tema de 2024) para a tabela de temas; ANA (Lei 9.433/1997: prioridade do consumo humano e dos animais na escassez); MDS (Programa Cisternas); *Utopia*, livro II (cisternas para a chuva), em tradução inglesa em domínio público; verbete *O Quinze*.
- **Texto-modelo:** escrito para o livro, sobre tema inventado, e identificado assim na página (298 palavras). Não simula redação oficial nem nota.
- **Corrigido na revisão:** questão 16 de 2021 estava, no banco, sem dois versos citados da canção e com a primeira fala trocada (restaurados pelo PDF do Inep); questão 45 de 2021 com “saz” e “Aberl” (sax, Abel); questão 107 de 2009 com “outra substâncias”; quebra indevida na questão 6 de 2018; repertório sobre cinema que já vinha nos textos motivadores de 2019 trocado e explicado; contagem de desvios da análise 4 (cap. 1); textos no limite da borda em duas figuras e três experimentos.
- **Conferido por imagem do PDF:** 2011 (109 e 126), 2018 (6), 2021 (16 e 45). As demais, por script.
- **Simplificações avisadas:** os simuladores usam as grades de 2020, e o texto diz que as regras citadas são da cartilha de 2025 e devem ser conferidas na do ano.
- **Pendências:** cartilha de 2026 não localizada no portal do Inep; tema de 2025 confirmado só pela reprodução da nota do Inep em buscadores (a página não abre nesta rede); texto integral da Lei 9.433 e da Constituição não lido no Planalto (fora da rede liberada).

## Português: O texto literário (Unidade 7)

Estado: revisado por IA. Três capítulos, 8 experimentos novos (`da-noticia-ao-poema`, `um-enredo-em-tres-generos`, `conte-as-silabas`, `a-batida-do-verso`, `que-rima-e-essa`, `feche-a-sextilha`, `da-folha-ao-folheto`, `patativa-a-voz-do-sertao`) e 3 antigos (`metrica-do-cordel`, `rimas-do-cordel`, `xilogravura-espelhada`).

- **Fontes conferidas:** dossiê de registro e página do cordel no Iphan (registro de 19/9/2018, forma, história, Leandro, Silvino Pirauá, José Bernardo, xilogravura, Maria das Neves Pimentel); dissertação de M. S. Pinheiro (UFC, 2006) e Pesquisa Fapesp (Patativa do Assaré); textos em domínio público lidos em edição digital: Gonçalves Dias, Camões, Machado de Assis, Camilo Castelo Branco e Leandro Gomes de Barros. Os trechos citados foram comparados por script com essas edições; só a ortografia e a pontuação mudaram, e isso está avisado. De Patativa (não está em domínio público) há só uma estrofe, para estudo.
- **Corrigido na revisão:** quatro explicações que dependiam da ordem das alternativas; escansão de duas opções; figura da quadra com texto fora da caixa; linha do tempo cortada na borda; versos quebrados no celular agora têm recuo; erro de cópia na questão 6 de 2020 (“num a autor”). No `app.html`: `metrica-do-cordel` chamava de redondilha maior verso de qualquer medida, e o texto contava o paraibano Leandro entre os poetas cearenses.
- **Divergências avisadas no texto:** se Patativa deve ser chamado de cordelista; a marcação das batidas segue uma leitura habitual, e outra é possível.
- **Simplificações avisadas:** folheto com capa e contracapa sem versos.
- **Pendências:** as fontes discordam sobre onde Luiz Gonzaga ouviu “A triste partida”; o detalhe ficou fora do texto.

## Português: Literatura brasileira e portuguesa (Unidade 8)

Estado: revisado por IA. Doze capítulos, 22 experimentos novos (`cantigas-medievais`, `a-cantiga-que-quase-nao-anda`, `a-antitese-em-gregorio`, `o-campo-ideal-e-o-campo-real`, `que-lema-e-esse`, `tres-geracoes-de-poetas`, `iracema-e-a-fundacao-do-ceara`, `dom-casmurro-e-o-narrador`, `uma-cena-tres-lentes`, `forma-ou-musica`, `o-sertanejo-de-euclides`, `de-quem-e-a-culpa-do-jeca`, `um-pote-cinco-vanguardas`, `solte-o-verso`, `a-frase-seca`, `secas-e-livros`, `invente-palavras`, `da-porta-para-dentro`, `quem-conta-a-historia`, `monte-um-poema-concreto`, `autores-e-paises`, `da-colonia-a-voz-propria`) e 4 antigos (`escolas-literarias`, `poesia-modernista`, `literatura-do-sertao`, `literatura-contemporanea`).

- **Textos literários:** só em domínio público, comparados por script com edições digitais (D. Dinis, Gil Vicente, Camões, Gregório de Matos, Vieira, Gonzaga, Álvares de Azevedo, Castro Alves, Alencar, Machado, Aluísio Azevedo, Bilac, Cruz e Sousa, Alphonsus, Euclides, Lima Barreto, Augusto dos Anjos, Graciliano). Mudaram só a ortografia e a pontuação, e isso está avisado. De autores protegidos (Rosa, Clarice, Cabral, Rachel, Drummond, Mia Couto e outros) não há trecho além do que está nas questões oficiais do Enem e de uma frase-lema de Riobaldo. Os exemplos “à maneira de” foram escritos para o livro e avisam.
- **Fatos conferidos em página aberta:** Pesquisa Fapesp (campos de concentração de 1915 e 1932 no Ceará); verbetes da Wikipédia citados em cada capítulo; provas e gabaritos do Inep.
- **Fatos confirmados em busca, sem abrir a obra:** prêmio e perseguição a *Luuanda* (1965); vencedores africanos do Prêmio Camões até 2025; data das obras africanas; queima de livros em Salvador (1937); pesquisa de Regina Dalcastagnè (79,8%, 7,9% e 6,1%); eleição de Ailton Krenak (2023); primeiro slam (2008); Exposição de Arte Concreta (1956); conferência de Mário de Andrade (1942); verde-amarelismo; Padaria Espiritual (30/5/1892) e *Dona Guidinha do Poço* (livro em 1952).
- **Corrigido na revisão:** gabarito da questão 100 de 2016, marcado errado na primeira montagem; três diferenças entre o banco e a prova em 2022-21 e uma em 2020-40; poema de 2016-100 refeito pelo PDF; desafio de `uma-cena-tres-lentes`, que nunca se cumpria; rimas do soneto XIII de *Via Láctea*; verso-exemplo com 11 sílabas anunciado como decassílabo; contagem de repetições no texto de slam; textos cortados na borda de sete figuras; explicação sobre *Macunaíma* com termo que não foi possível confirmar (retirado).
- **Divergências avisadas no texto:** data da cantiga mais antiga; autoria dos poemas de Gregório de Matos; leitura de *Dom Casmurro*; peso da Semana de 22; como tratar as passagens racistas de Lobato; nome “Pré-Modernismo” e “geração de 45”.
- **Figuras do Enem:** o Eckhout de 2009 aparece recortado da cintura para cima, com aviso.
- **Pendências:** “Pronominais” e “Erro de português” (Oswald, domínio público) foram transcritos sem uma edição impressa ou digital aberta para comparar; a data do segundo varia nas fontes (1925 ou 1927). Datas sem página aberta que as confirme: *Os ratos* (1935), *Vestido de noiva* (1943), *A normalista* (1893; uma fonte dá 1891) e *Metade cara, metade máscara* (2004). Verbetes não lidos por limite de acesso foram retirados das referências.

## Química: Matéria e separação de misturas (Unidade 1)

Estado: revisado por IA. Três capítulos, 5 experimentos novos (`que-metal-e-esse`, `quantas-fases`, `curva-de-aquecimento-pura-ou-mistura`, `qual-separacao-usar`, `destilacao-fracionada`) e 3 antigos (`ovo-que-boia`, `agua-barrenta-moringa`, `dessalinizador`).

- **Fontes conferidas em página aberta:** OpenStax *Chemistry 2e* (densidades, classificação da matéria, coloides, sal: 801 e 1 413 °C); Guia do Ministério da Saúde de 2024 (5 uT, 0,2 mg/L de cloro livre, 500 mg/L de sólidos dissolvidos, etapas do tratamento); Paterniani e outros, 2009, SciELO (moringa: 90% de redução média da turbidez por sedimentação); Programa Água Doce (936 dessalinizadores, 225 mil pessoas); Wikipédia (azeótropo de etanol e água, 78,2 °C).
- **Confirmado só em busca:** azeótropo com 95,6% de etanol em massa; toxicidade da manipueira; verbete “mixture” da IUPAC.
- **Corrigido na revisão:** a questão 54 de 2011 usa média de densidades com porcentagem em massa, o que é uma aproximação, e a resolução avisa; o copo da abertura só pesa um quinto a menos com álcool quase puro; processos que funcionam mas não compensam deixaram de aparecer como “não serve”; rótulos sobrepostos em quatro figuras; tabela de coloides que passava da largura do celular.
- **Enem:** 2019 (2ª aplicação) 98, 2020 122 e 123, 2020 digital 105, 2011 54 e 2025 96, lidas na prova e no gabarito do Inep; 2022 126 e 2013 81 já estavam no site.
- **Simplificações avisadas:** curva de aquecimento sem escala de tempo; coluna com etapas ideais e refluxo total; dose de moringa como tendência; gelo contado antes de derreter.
- **Pendências:** os dados de equilíbrio entre etanol e água usados em `destilacao-fracionada` (tabela clássica a 1 atm) não foram comparados linha a linha com uma fonte aberta. Só o ponto final, perto de 96%, foi confirmado. A queda diária da densidade do ovo, no experimento antigo, também é aproximada.

## Química: Estrutura atômica (Unidade 2)

Estado: revisado por IA. Três capítulos, 3 experimentos novos (`espalhamento-de-rutherford`, `a-massa-atomica-e-uma-media`, `distribua-os-eletrons-nas-camadas`) e 2 antigos (`fogos-de-sao-joao`, `monte-o-atomo`).

- **Fontes conferidas em página aberta:** OpenStax *Chemistry 2e*, seções 2.1 a 2.3 e 6.2 a 6.4 (Dalton, Thomson, Rutherford, Chadwick, Bohr, massas das partículas, ordem dos subníveis, exceções do cromo e do cobre, perda do 4s antes do 3d); NIST (massas e abundâncias dos isótopos de H, B, Mg, Cl, K, Cu e Br).
- **Confirmado só em busca:** “uma em cada poucos milhares” de partículas alfa com desvio maior que 90° (American Physical Society; outras fontes dão números diferentes, por isso não há valor exato no texto); regra de Madelung e o nome “diagrama de Linus Pauling” no Brasil.
- **Corrigido na revisão:** definição do femtômetro (é a milionésima parte do nanômetro); rótulos sobrepostos na figura dos níveis do hidrogênio e no símbolo do cloro; resolução da questão do rádio-226, que explicava mal uma das alternativas; frase da abertura do capítulo 1 sobre as datas.
- **Contas:** refeitas por script (saltos do hidrogênio, médias de massa atômica, distribuições eletrônicas, distância limite de 22,75 fm para desvio de 90° com 5 MeV e desvio máximo de 0,025° no modelo de Thomson).
- **Enem:** 2020 digital 132, 2020 (2ª aplicação) 130, 2022 97 e 2019 108, lidas na prova do Inep; 2019 105 já estava no site.
- **Simplificações avisadas:** núcleo de ouro parado e pontual, sem elétrons; círculos como esquema de contagem; massa atômica com 100 átomos; modelo de Bohr só para o hidrogênio.
- **Pendências:** a densidade da água pesada (cerca de 11% maior) é valor conhecido, sem página aberta citada.

## Química: Tabela periódica (Unidade 3)

Estado: revisado por IA. Um capítulo, 2 experimentos novos (`adivinhe-o-elemento-do-meio`, `o-sobe-e-desce-das-propriedades`) e 1 antigo (`tabela-periodica`).

- **Fontes conferidas em página ou arquivo aberto:** OpenStax *Chemistry 2e*, seções 2.5 e 6.5 (Mendeleiev, gálio em 1875, germânio em 1886, tendências, exceções do boro e do oxigênio, energias sucessivas do cálcio, raios de Al, Al³⁺, S e S²⁻); NIST (energias de ionização de H a Kr); Cordero e outros, 2008, lido na biblioteca aberta periodictable (raios covalentes); base aberta mendeleev (eletronegatividade de Pauling e energias sucessivas do alumínio); Sumário Mineral Brasileiro 2026, da ANM (nióbio: 94,0% da produção mundial em 2025 e 66,4% das reservas).
- **Confirmado só em busca:** massas e densidades previstas por Mendeleiev para o gálio (68 e 5,9) e o germânio (72 e 5,5).
- **Corrigido na revisão:** “63 elementos conhecidos em 1869” virou “cerca de 60”, por falta de fonte aberta; equação que passava da largura do celular; rótulos sobre a grade da tabela.
- **Contas:** a conversão de eV para kJ/mol usa 96,485; a média dos trios foi comparada com as massas da IUPAC.
- **Enem:** 2018 105 e 2023 121, que já estavam no site.
- **Avisos no texto:** os dois experimentos usam definições diferentes de raio; o limite dos semimetais varia entre os livros; os raios dos gases nobres leves são estimativas.

## Química: Ligações e interações (Unidade 4)

Estado: revisado por IA. Três capítulos, 4 experimentos novos (`de-quem-e-o-par`, `monte-o-sal`, `moleculas-em-3d`, `a-agua-fora-da-linha`) e 2 antigos (`ligacoes-quimicas`, `forcas-intermoleculares`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, seções 7.1 a 7.3, 7.5, 7.6, 10.1 e 10.5 (energia de rede do LiF e do MgO, octeto e exceções, formas e ângulos, forças intermoleculares, 5% a 10% da ligação covalente, fusão do diamante e do quartzo); CRC Handbook e Yaws (pontos de ebulição) e CCCBDB/NIST e Poling (momentos de dipolo), lidos na biblioteca aberta *chemicals*; eletronegatividades de Pauling na biblioteca *mendeleev*.
- **Corrigido na revisão:** o fio de água que entorta perto de um pente eletrizado saiu da abertura e virou aviso. Ziaei-Moayyed e outros (*J. Chem. Educ.*, 2000; leitura parcial) atribuem o desvio à carga induzida, e não à polaridade da molécula. Desafio do par de elétrons que aceitava metal com carbono; momento de dipolo do etanol (1,7 D); ligações desenhadas por cima dos átomos.
- **Contas por script:** soma de cargas de todas as combinações, momento da ligação O–H (1,51 D), diferenças de eletronegatividade, número de elétrons dos halogênios, conversão de kelvin para °C.
- **Enem:** 2011 58, 2015 80, 2016 (3ª aplicação) 60, 2017 102, 2021 (2ª) 123, 2022 (2ª) 116 e 128, 2024 (2ª) 114. O de 2016 foi conferido no gabarito do Inep, e o de 2011, na base enem.dev.
- **Avisos no texto:** limites aproximados entre os tipos de ligação; octeto não é lei; o óleo não ferve a 300 °C; a conta do etanol na gasolina é uma estimativa.
- **Pendência:** confirmar a fórmula de correção do ensaio oficial da ANP (NBR 13992) para o teor de etanol.

## Química: Reações químicas (Unidade 5)

Estado: revisado por IA. Dois capítulos, 2 experimentos novos (`a-receita-fixa`, `misture-e-observe`) e 1 antigo (`balanca-de-lavoisier`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, seções 1.3, 2.1, 4.1 e 4.2 (leis das massas, balanceamento, precipitação, regras de solubilidade, íons espectadores); verbetes “Antoine Lavoisier” (1774, sistema fechado, flogisto) e “Lei de Proust” (1797) da Wikipédia.
- **Corrigido na revisão:** equação destacada com marcação sem estilo; partículas do precipitado alinhadas em fileiras; mistura turva que perdia a cor azul do cobre; exemplo dos três frascos passou a dizer que os testes dois a dois não bastam.
- **Contas por script:** balanço de todas as equações do capítulo, sobras do experimento de Proust e todos os 64 pares de frascos.
- **Enem:** 2015 81 e 2016 (3ª aplicação) 51, com gabaritos conferidos nos PDFs do Inep.
- **Avisos no texto:** massas arredondadas; tipos de reação são modelos; não repetir as misturas em casa; perigo de juntar água sanitária com ácido ou amoníaco.

## Química: Funções inorgânicas (Unidade 6)

Estado: revisado por IA. Três capítulos, 3 experimentos novos (`forte-ou-fraco`, `o-teste-dos-oxidos`, `o-escudo-de-ozonio`) e 4 antigos (`repolho-roxo`, `calagem`, `chuva-acida`, `aquecimento-global`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, seções 4.2, 12.7, 14.1 a 14.4, 18.9 e apêndices H e I; Ministério da Agricultura/Ceplac, Boletim Técnico 221, 2021 (pH, alumínio, PRNT e dose de calcário); IPCC, sumário do Grupo I de 2021 em português; NOAA (CO₂ em Mauna Loa, 2025: 427,35 ppm); ANP, boletim n. 3 de 2024 (S10 e S500); Wikipédia (Arrhenius, chuva ácida, ozônio, unidade Dobson, índice ultravioleta, Cubatão, CO₂).
- **Corrigido na revisão:** duas equações cortadas a 360 px; tabelas largas; aviso de que diluir 10 vezes só muda 1 unidade de pH em ácidos e bases fortes; limite da chuva ácida apresentado como variável (5,6 é a água com CO₂, e não o limite).
- **Contas por script:** pH e ionização do ácido acético (Ka = 1,8 × 10⁻⁵), índice UV, doses de calcário, ppm, enxofre do diesel e balanço das equações.
- **Enem:** 2013 69; 2018 121; 2022 117; 2020 (2ª aplicação) 100; 2022 (2ª aplicação) 96 e 132; 2023 (2ª aplicação) 99, conferidos com os gabaritos do Inep.
- **Avisos no texto:** modelos lineares da calagem e da chuva ácida; fórmula aproximada do índice UV; lâmpada ilustrativa.
- **Pendências:** o artigo original da fórmula do índice UV (Madronich, 2007) não pôde ser aberto; a fórmula foi conferida em programas públicos que a citam. Falta uma fonte de solos do Ceará para a calagem (Embrapa e Funceme estão fora da rede liberada).

## Química: Oxirredução (Unidade 7)

Estado: revisado por IA. Um capítulo, 1 experimento novo (`metais-em-fila`) e 1 antigo (`ferrugem`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, seções 4.2, 17.1 e 17.6 e apêndice L (potenciais padrão que dão a ordem dos metais).
- **Corrigido na revisão:** figura da gota com rótulos sobrepostos; enunciado que chamava de fermentação do suco de uva a passagem do vinho a vinagre.
- **Contas por script:** Nox, balanço das equações redox e os 30 pares de lâmina e solução do experimento, conferidos com os potenciais padrão.
- **Enem:** 2015 58, 2021 113 e 2022 113, conferidos com os gabaritos do Inep. A figura da 2021 113 foi passada para texto, etapa por etapa.
- **Avisos no texto:** Nox é convenção; a fila diz a tendência, não a rapidez; porcentagens da ferrugem são ilustrativas.

## Química: Estequiometria (Unidade 8)

Estado: revisado por IA. Dois capítulos, 1 experimento novo (`reagente-limitante`) e 3 antigos (`bancada-do-mol`, `ureia-no-milho`, `botijao-e-co2`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, seções 3.1, 3.2, 4.3 e 4.4 (mol, valor exato de Avogadro, fórmula mínima, limitante, rendimento e o caso do ibuprofeno).
- **Corrigido na revisão:** `ureia-no-milho` passou para o capítulo de massa molar, onde está a porcentagem em massa; equação do rendimento cortada a 360 px; moléculas de CO₂ encostadas no experimento novo.
- **Contas por script:** massas molares, exemplos, 24 questões e os 432 casos do experimento (conservação de átomos).
- **Enem:** 2012 59 e 90, 2013 47, 2014 88, 2017 122, 2021 (2ª aplicação) 99 e 2023 (2ª aplicação) 121. Na 2017 122, as fórmulas estruturais foram trocadas pelos nomes, com aviso.
- **Avisos no texto:** gás de botijão tratado como butano puro; porcentagens comerciais dos adubos; reação completa no experimento.

## Química: Gases (Unidade 9)

Estado: revisado por IA. Um capítulo, 1 experimento novo (`pressao-parcial`) e 1 antigo (`pistao-dos-gases`, também usado em Física).

- **Fontes abertas:** OpenStax *Chemistry 2e*, capítulo 9; Wikipédia, verbetes “Condições normais de temperatura e pressão” (CNTP de 1 atm e padrão da IUPAC de 1 bar) e “Atmosfera terrestre” (composição do ar seco).
- **Corrigido na revisão:** questões 5 a 9 não apareciam na página, porque uma variável repetida trocou o nível delas; o gerador e `testes/medir.js` agora recusam nível desconhecido. A mesma falha escondia questões em 7 capítulos já publicados (Peso, normal, tração e atrito; Plano inclinado; Projeções cartográficas; Circunferência e círculo; Perímetros e áreas; Triângulo retângulo; Configuração eletrônica). Todas voltaram a aparecer. Rótulos cortados na figura da altitude.
- **Contas por script:** exemplos, questões e modelo do experimento.
- **Enem:** 2022 (2ª aplicação) 105, 2023 119 e 2023 (2ª aplicação) 105, conferidas na prova oficial.
- **Avisos no texto:** 22,4 L só a 0 °C e 1 atm; gases ideais; o experimento não é receita de mistura para mergulho.

## Química: Soluções (Unidade 10)

Estado: revisado por IA. Três capítulos, 1 experimento novo (`curva-de-solubilidade`) e 6 antigos (`soro-caseiro`, `salinizacao`, `diluicao-de-solucoes`, `agrotoxico-na-agua`, `charque-na-salmoura`, `celula-no-sal`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, seções 3.3, 3.4, 11.1, 11.3 e 11.4; Ministério da Saúde, guia da norma de qualidade da água (2024) e Caderneta de Saúde da Criança (5ª ed.); Jornal de Pediatria (SciELO), sobre soro de reidratação.
- **Corrigido na revisão:** duas tabelas quebradas; conta e rótulo que passavam da margem; “sal na estrada” trocado para países frios; “quatro vezes o limite” no lugar de “quatro vezes acima”; decimais com ponto em duas cenas antigas (`salinizacao` e `charque-na-salmoura`).
- **Contas por script:** exemplos, questões e soluções dos sete desafios.
- **Enem:** 2010 60 e 83; 2012 86; 2016 68; 2017 120 e 132; 2019 (2ª aplicação) 131; 2020 (2ª aplicação) 101; 2022 (2ª aplicação) 113.
- **Avisos no texto:** curvas de solubilidade lidas de gráfico; o experimento do soro não é orientação médica e a primeira escolha é o envelope de sais; simulação de agrotóxico não libera água para beber; fórmulas coligativas só para soluções diluídas.
- **Pendências:** a dose de 3,5 g de sal e 20 g de açúcar por litro, usada na cena antiga, não foi achada em documento atual do Ministério; aparece só como referência do experimento.

## Química: Termoquímica (Unidade 11)

Estado: revisado por IA. Dois capítulos, 1 experimento novo (`lei-de-hess`) e 3 antigos (`cal-virgem-caiacao`, `lenha-ou-gas`, `biodigestor`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, seções 5.1, 5.2, 5.3 e 7.5 e apêndice G (entalpias de formação e de combustão, energias de ligação); Wikipédia, verbete “Lei de Hess” (data de 1840).
- **Corrigido na revisão:** duas equações que passavam da largura do celular; pergunta “quantas vezes mais” trocada por “quantas vezes a do etanol”, que não é ambígua.
- **Contas por script:** exemplos, questões, gráfico de combustíveis e desafios. A hidratação da cal, pelas entalpias de formação, dá −64,5 kJ/mol; o experimento usa −65.
- **Enem:** 2015 84; 2016 50; 2017 124; 2019 (2ª aplicação) 120 e 122; 2022 (2ª aplicação) 121, conferidas na prova oficial.
- **Avisos no texto:** cal virgem queima a pele e os olhos; energia de ligação é estimativa; poder calorífico e rendimento são valores típicos; biogás em m³.

## Química: Cinética (Unidade 12)

Estado: revisado por IA. Um capítulo, 1 experimento novo (`caminho-do-catalisador`) e 2 antigos (`comprimido-efervescente`, `leite-azedo`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, capítulo 12 (dados da decomposição da água oxigenada a 40 °C, fatores, leis de velocidade, colisões, mecanismos e catálise).
- **Corrigido na revisão:** figura dos choques refeita, porque as setas se confundiam entre os pares; rótulo de controle que passava da margem; conta que estourava no celular.
- **Contas por script:** exemplos, questões e os três desafios (relação de Arrhenius com R = 8,314 J/(mol·K)).
- **Enem:** 2020 96, 2020 (2ª aplicação) 114 e 2019 122, conferidas na prova oficial.
- **Avisos no texto:** a regra dos 10 °C é estimativa; a queda de 30% na energia de ativação e o número de bolinhas são ilustrativos; leite cru deve ser fervido.

## Química: Equilíbrio (Unidade 13)

Estado: revisado por IA. Dois capítulos, 2 experimentos novos (`equilibrio-dinamico`, `titulacao`) e 2 antigos (`refrigerante-e-gas`, `hidrolise-de-sais`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, capítulos 13 (equilíbrio, constantes, Le Chatelier, cálculos) e 14 (ácidos e bases, pH, hidrólise, tampões, titulação).
- **Corrigido na revisão:** rótulos sobrepostos na figura dos balões; legenda do experimento cortada na margem; nome do indicador sobre a curva de titulação; equações que estouravam no celular; gabaritos numéricos sem as letras A e E.
- **Contas por script:** exemplos, questões, desafios e a curva de titulação (balanço de cargas, Ka = 1,8 × 10⁻⁵, 25 °C; ácido fraco a 0,10 mol/L tem pH 2,88 e equivalência em 8,7).
- **Enem:** 2015 71, 2017 119, 2019 129, 2023 104 e 2023 (2ª aplicação) 99, conferidas na prova oficial.
- **Avisos no texto:** equilíbrio exige sistema fechado; pressão e temperatura do refrigerante são ajustadas em separado; pH dos sais são valores típicos; H⁺ é abreviação de H₃O⁺.

## Química: Eletroquímica (Unidade 14)

Estado: revisado por IA. Dois capítulos, 2 experimentos novos (`pilha-de-daniell`, `eletrolise-da-agua`) e 2 antigos (`pilha-de-limao`, `galvanizacao`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, capítulo 17 (células galvânicas, potenciais, baterias, corrosão, eletrólise); Wikipédia (pilha de Daniell, 1836; logística reversa; hidrogênio verde no Ceará).
- **Corrigido na revisão:** legenda da régua de potenciais, que confundia "esquerda" da régua com a do experimento; rótulos do experimento encostados no eletrodo; tensões com duas casas decimais; imagem do Enem 2017 95 sem a linha de fonte repetida.
- **Contas por script:** exemplos, questões e desafios (F = 96 500 C/mol; 24,8 L/mol a 25 °C e 1 bar).
- **Enem:** 2010 74, 2013 74, 2016 64, 2017 95, 2019 118 e 2020 (2ª aplicação) 133, conferidas na prova oficial.
- **Avisos no texto:** pilha de limão é estimativa, pois no cobre quem reduz é o H⁺; arame de cerca costuma ser galvanizado a quente; cloro é tóxico e hidrogênio explode; duração do bloco de magnésio é um máximo.
- **Pendente:** ler o art. 33 da Lei 12.305/2010 no Planalto (fora da rede); foi conferido em fontes secundárias.

## Química: Radioatividade (Unidade 15)

Estado: revisado por IA. Um capítulo, 1 experimento novo (`papel-aluminio-chumbo`) e 1 antigo (`meia-vida`). A fissão e a usina nuclear ficam em Física (`nucleo-radiacao-e-energia-nuclear`), sem repetição.

- **Fontes abertas:** OpenStax *Chemistry 2e*, capítulo 21 (equações nucleares, decaimento, usos, efeitos); NIST (coeficientes de atenuação do alumínio e do chumbo); Wikipédia (Becquerel, Goiânia, irradiação de alimentos).
- **Corrigido na revisão:** a história da gaveta de Becquerel, não confirmada nas fontes, saiu do texto; legenda cortada na figura da família do urânio; pontos da figura do carbono-14 refeitos.
- **Contas por script:** exemplos, questões, desafios, série do urânio (8 alfas e 6 betas) e atenuação (18,5 mm de chumbo deixam passar 9,9% da gama de 662 keV).
- **Enem:** 2013 49, 2017 104 e 2023 117, conferidas na prova oficial.
- **Avisos no texto:** espessuras valem para as fontes do modelo; gama nunca chega a zero; carbono-14 só data o que foi vivo, até cerca de 50 mil anos; o que fazer ao achar uma fonte.

## Química: Química orgânica (Unidade 16)

Estado: revisado por IA. Seis capítulos, 1 experimento novo (`monte-a-cadeia-de-carbono`, usado também em Isomeria) e 7 antigos (`moleculas-do-campo`, `isomeria`, `reacoes-organicas`, `fermentacao-da-garapa`, `sabao-e-detergente`, `refinaria-de-petroleo`, `plastico-no-rocado`).

- **Fontes abertas:** OpenStax *Chemistry 2e*, capítulo 20 (hidrocarbonetos, álcoois, carbonila, aminas e amidas; pontos de ebulição) e seção 5.3 (entalpia de combustão); Anvisa (gordura trans, RDC 632/2022; alisantes com formol); Inca (formol); Presidência e Secom (E30 e B15 em agosto de 2025; E32 temporário em agosto de 2026); Pesquisa Fapesp n. 281 (dados de plástico); Química Nova (microplásticos); Wikipédia (Wöhler, talidomida, petróleo, octanagem, biodiesel, biogás, saponificação, polímero).
- **Corrigido na revisão:** a abertura de Funções dizia que cachaça vira vinagre (só o vinho vira); "a carvona"; equações que estouravam no celular; texto literal da questão de 2023; imagens do Enem ilegíveis no celular refeitas (2019 124) ou trocadas por texto (2014 54).
- **Contas por script:** número de alcanos por fórmula (2, 3, 5, 18, 75), exemplos, questões e desafios de esterificação, sabão, fermentação, biodiesel, PET e a razão de energia etanol/gasolina (0,70).
- **Enem:** 2011 72, 2012 49 e 58, 2013 58 e 90, 2014 54, 2016 52 e 76, 2017 114, 2019 112 e 124, 2020 92, 2021 117, 130 e 135, 2023 118 e 123, conferidas na prova oficial; e 2014 49 e 52, 2018 124 e 2021 97, já no app.
- **Avisos no texto:** zigue-zague no plano; tempo de decomposição de plástico é estimativa grosseira; garapa tratada como glicose; método oficial da proveta tem correção; talidomida se interconverte no corpo; soda cáustica; não queimar plástico.
- **Pendências:** o teor de etanol na gasolina (E32) vence no início de 2027 e pode mudar: conferir. Pontos de ebulição dos álcoois de 4 carbonos e de fusão dos ácidos oleico e elaídico são valores de tabela usuais, não conferidos em fonte aberta nesta sessão.

## Biologia: Moléculas da vida (Unidade 1)

Estado: revisado por IA. Três capítulos, 2 experimentos novos (`planeje-um-experimento`, `a-proteina-que-se-dobra`) e 2 antigos (`laboratorio-dos-alimentos`, `coalho-do-queijo`).

- **Fontes abertas:** OpenStax *Biology 2e*, seções 1.1, 1.2, 2.2, 3.2 a 3.4 e 6.5; Lei 14.874/2024 (texto no Portal Gov.br); Anvisa (iodo no sal, RDC 604/2022); Ministério da Agricultura (arroz e feijão); Wikipédia (James Lind, escorbuto, ensaio clínico, vitaminas, quimosina, intolerância à lactose, aminoácidos essenciais, anemia falciforme).
- **Corrigido na revisão:** a abertura dizia que o escorbuto matava mais que as batalhas, sem fonte (agora usa a estimativa de até metade da tripulação); rótulo da ligação peptídica encoberto; valores iniciais do coalho; na questão 2018 96, já no app, "natureza apoiar" virou "natureza apolar".
- **Contas por script:** suor, iodo, amido, rótulo, energia do leite, glicogênio, peptídeo, enzima e sequências possíveis; e as 12 repetições do experimento controlado para 5 tamanhos de grupo (com o pó sem efeito, 2 alarmes falsos em 12 com 2 plantas e nenhum a partir de 4).
- **Enem:** 2012 75 e 79, 2014 47 e 75, 2016 53, 2020 129 e 2023 92, conferidas na prova oficial; e 2014 78, 2018 96, 2022 120 e 2024 102, já no app.
- **Temas com discussão:** se o vírus é um ser vivo aparece como questão de definição, com as duas posições.
- **Avisos no texto:** plantas sorteadas pelo programa; proteína de 16 aminoácidos com números inventados; curvas de pH esquemáticas; reagentes de laboratório; suplementos só com orientação.
- **Pendência:** os detalhes do teste de Lind (12 marinheiros, 6 duplas, 6 dias) vêm da Wikipédia; conferir no tratado de 1753.

## Biologia: Citologia e metabolismo (Unidade 2)

Estado: revisado por IA. Cinco capítulos, 1 experimento novo (`siga-a-proteina`) e 4 antigos (`microscopio-da-escola`, `celula-no-sal`, `respiracao-no-rocado`, `fotossintese`).

- **Fontes abertas:** OpenStax *Biology 2e*, seções 4.1 a 4.6, 5.1 a 5.4, 6.4, 7.1 a 7.6 e 8.1 a 8.3; NOAA (CO₂ do ar); Wikipédia (Hooke, Leeuwenhoek, teoria celular, mitocôndria, respiração celular, fotossíntese, plantas CAM, mandacaru, mandioca, silagem, fibrose cística).
- **Erro antigo corrigido no experimento `celula-no-sal`:** a cena mostrava a água no sentido trocado (em 3% de sal dizia "água entra na célula"). Agora setas e texto seguem o modelo, e a hemácia murcha foi redesenhada.
- **Ideia superada corrigida nos textos antigos:** o ácido lático aparecia como causa da cãibra e da dor. O OpenStax informa que a pesquisa recente contesta isso. Mudado em `app.html`, `aprofunda/biologia.js` e `aprofunda/livro-biologia.js`.
- **Corrigido na revisão:** detalhes do vaso de Van Helmont (anos e quilos) e o ano do experimento de Engelmann saíram, por não estarem nas fontes lidas; "não passa cinco minutos sem oxigênio" virou "poucos minutos já são perigosos"; rótulos encobertos nas figuras.
- **Contas por script:** escalas e campos do microscópio, área e volume, soro, osmose, bomba de Na⁺/K⁺, saldo de ATP (32 e 38), rendimento (35%), CO₂ do pão, balanço de massa da fotossíntese, saldo diário; o modelo do experimento novo comparado com integração numérica (diferença menor que 0,0001); o complexo golgiense lidera de 14 a 28 min.
- **Enem:** 2012 89, 2015 47, 48, 69 e 87, 2016 56, 2017 116, 2018 114 e 117, 2019 116 e 127, 2020 121, 2022 127 e 2023 127, conferidas na prova oficial; e 2009 10, 2012 63, 2013 59, 2014 73, 2017 94, 2019 130 e 2022 114, já no app.
- **Números que variam entre livros:** o rendimento da respiração (30 a 32 hoje; 36 ou 38 em livros antigos e no Enem) é explicado no texto.
- **Avisos no texto:** tempos ilustrativos no caminho da proteína; faixa do meio isotônico; curvas de absorção esquemáticas; modelo de fatores limitantes; objetiva de imersão.
- **Pendência:** os valores 2,5 ATP por NADH e 1,5 por FADH₂ são os usuais dos livros atuais, mas não foram lidos em fonte aberta nesta sessão.

## Biologia: Divisão celular, reprodução e desenvolvimento (Unidade 3)

Estado: revisado por IA. Três capítulos, 2 experimentos novos (`siga-os-cromossomos`, usado em dois capítulos, e `do-zigoto-ao-embriao`) e 2 antigos (`mitose-cicatrizacao`, `meiose-variabilidade`).

- **Fontes abertas:** OpenStax *Biology 2e*, seções 10.1 a 10.4, 11.1, 11.2, 13.2, 14.5, 29.4, 43.1 a 43.3 e 43.5 a 43.7; Inca (o que é e como surge o câncer, quimioterapia); Ministério da Saúde (gravidez, zika); Wikipédia (Henrietta Lacks, HeLa, limite de Hayflick, mitose, meiose, síndrome de Down, gêmeo, célula-tronco, anexos embrionários, placenta, gestação, síndrome alcoólica fetal).
- **Corrigido na revisão:** a relação entre as células HeLa e o HPV ficou restrita ao que a fonte diz (elas carregam DNA do vírus); no experimento, as fibras do fuso prendiam cada homólogo aos dois polos na metáfase I (agora, a um só); "milhões de espermatozoides por dia" virou o dado por mililitro da fonte; rótulos cortados.
- **Contas por script:** duração das fases, contagem de cromossomos e DNA, 2²³ e 2⁴⁶, tamanho do tumor, desafios, diâmetro das células na clivagem, datas da gestação.
- **Enem:** 2015 54, 2018 107, 2020 117 e 2023 134, conferidas na prova oficial; e 2016 83, 2021 98, 2023 107 e 2023 125, já no app. A questão 2020 135 (café tetraploide) foi **anulada** pelo Inep e não entrou.
- **Conferência geral de gabaritos:** todas as questões do Enem de 2019 a 2024 (1ª aplicação) usadas no site e no livro foram comparadas por script com os gabaritos oficiais do Inep: todas batem e nenhuma foi anulada.
- **Avisos no texto:** modelo com 2 pares de cromossomos; toda célula se divide no modelo da cicatrização; células do mesmo tamanho na clivagem; gastrulação esquemática.
- **Temas com discussão:** uso de células de Henrietta Lacks sem consentimento; embriões e células-tronco; vantagem evolutiva do sexo.
- **Pendências:** o número de cromossomos da cabra (60) e da abelha (32) e o diâmetro do ovo de sapo (1,2 mm) são valores de tabela usuais, não conferidos em fonte aberta nesta sessão. Falta comparar os gabaritos de 2009 a 2018 com os oficiais.

## Biologia: Diversidade dos seres vivos (Unidade 4)

Estado: revisado por IA. Cinco capítulos, 5 experimentos novos (`monte-o-cladograma`, `o-virus-invade-a-celula`, `quem-fermenta-e-quem-decompoe`, `cresce-trocando-de-casca`, `o-coracao-dos-vertebrados`) e experimentos antigos nos pontos em que cabem (entre eles `bicho-do-sertao` e `calango-e-cabra`).

- **Fontes abertas:** OpenStax *Biology 2e*, capítulos 20 a 24 e 27 a 29; Ministério da Saúde (Chagas, malária, leishmaniose visceral, toxoplasmose, esquistossomose, escorpiões, acidentes ofídicos, primeiros socorros com animais peçonhentos); Wikipédia (Lineu, cladística, vírus, bactéria, bacteriófago, resistência antibiótica, protozoário, algas, fungo, líquen, Fleming, Chagas, aflatoxina, artrópode, inseto, metamorfose, minhoca, anfíbios, réptil, ornitorrinco, tatu-bola-do-nordeste, vertebrados).
- **Corrigido na revisão:** a parte dos invertebrados era 95% das espécies e passou a 97%, como na fonte; os primeiros socorros seguem agora a página do Ministério da Saúde; saiu a regra de reconhecer serpente pela cabeça, sem fonte lida; "sangue quente" virou "endotérmico"; rótulos encobertos em figuras.
- **Contas por script:** duplicações, seleção de resistentes, ciclos do vírus, CO₂ da levedura, mudas (6 × 1,4ⁿ e 5 × 1,3⁴), mistura de sangue (88% e 84,5%) e horários do lagarto. As diferenças de DNA do cladograma foram contadas à mão.
- **Enem:** 2011 87, 2015 72, 2017 92 e 98, 2018 101 e 119, 2019 114, 2020 104 e 118, 2022 121 e 2023 99, entre as novas e as já no app; e 2012 63 e 87, 2015 83, 2018 133, 2019 93 e 2023 95, já no app. O poema da questão de 2011 está encurtado, com aviso, por ter direitos autorais.
- **Temas com discussão:** se o vírus é vivo; a posição dos eucariontes em relação às arqueias; "protozoário", "alga", "invertebrado", "peixe" e "réptil" aparecem como apelidos, e não como clados.
- **Avisos no texto:** características com o mesmo peso no cladograma; 100 vírus por célula; um só bolor; número de mudas e tempos simplificados; mistura no coração com números ilustrativos (95% e 60%), sem o controle que sapos e lagartos fazem.

## Biologia: Botânica (Unidade 5)

Capítulos: `os-grupos-de-plantas`, `flor-fruto-semente-e-polinizacao`, `transporte-e-transpiracao`, `hormonios-e-movimentos-das-plantas`. Estado: revisado por IA.

- **Corrigido na passada separada**: número de pinhões por araucária retirado (sem fonte) e trocado por comparação; questão da água transpirada refeita com 90%, igual ao texto; enunciado do fruto comido por aves, que era ambíguo ("casca dura" é da semente); rótulos cortados ou sobrepostos na planta que procura a luz, no anel da casca, no vaso tombado e na coluna de água.
- **Contas**: `ρgh`, curva do caju, transpiração do feijão e do mandacaru, anel na casca, ângulos, cromossomos e variação do dia no Ceará (menos de 1 h por ano, por cálculo) refeitas por script.
- **Divergência de fonte**: o OpenStax traz 0,1 MPa por metro para a gravidade; o valor de ρgh é cerca de 0,01 MPa por metro, e foi este o usado.
- **Avisos no texto**: números do caju, da transpiração, do anel na casca e da divisão da auxina são ilustrativos. O gasto da roça de feijão pelo modelo é alto demais, e o exemplo mostra isso ao aluno.
- **Enem**: 2012-57, 2012-85, 2016-75, 2017-123, 2018-107, 2018-111, 2019-107, 2019-125, 2021-123, 2021-129, 2023-103 e 2023-105. Em 2019-107 a resolução avisa que, para animais, o termo preciso é fototaxia.
- **Fontes**: OpenStax Biology 2e (caps. 25, 26, 30, 31 e 32), Wikipédia (páginas citadas em cada capítulo), provas do Inep. O risco do carbureto foi conferido em resumo de busca (Ministério da Saúde da Índia), sem leitura da página.
- **Pendências**: frutos que amadurecem depois de colhidos (banana, manga, mamão, tomate, abacate) e os que não (laranja, uva) sem fonte aberta lida; gabaritos de 2012, 2017 e 2018 a comparar com os oficiais.

## Biologia, Unidade 6: Fisiologia humana (dezembro de 2026)

Estado dos 7 capítulos: **revisado por IA**.

- **Experimentos novos** (4): Que tecido é este?, A troca de gases no pulmão, O caminho do reflexo, Bíceps e tríceps. Modelos simplificados, com aviso no texto.
- **Corrigido na revisão:** números do exemplo do baião de dois, que não mostravam a vantagem da mistura; rótulos sobrepostos em figuras do coração, do neurônio e da reprodução; seção própria para diabetes; frase sobre a febre aftosa, ajustada ao que diz a página do Ministério da Agricultura.
- **Corrigido em experimentos antigos:** no ciclo menstrual, os dias férteis do desenho (11 a 17) não batiam com os do cálculo (10 a 15): agora são 9 a 15 nos dois, e no resumo em `aprofunda/biologia.js`; legenda sobreposta. Na vacina do rebanho, a porcentagem mínima aparecia com muitas casas e sumia da tela.
- **Contas:** 39 resultados refeitos por script.
- **Enem:** 2009-3, 7 e 11; 2010-46; 2011-48, 49, 53 e 69; 2013-55 e 56; 2015-67; 2016-87; 2017-135; 2018-94; 2019-101 e 133; 2020-108; 2021-114 e 131; 2022-104 e 118; 2023-101.
- **Fontes lidas:** OpenStax, Biology 2e (capítulos 33 a 43); Ministério da Saúde (métodos contraceptivos no SUS; IST, sífilis, HIV e PEP; Nota Técnica 376/2023; Calendário Nacional de Vacinação 2026); Ministério da Agricultura (febre aftosa); provas do Inep.
- **Pendências:** o Guia Alimentar para a População Brasileira não abriu em texto, por isso não foi citado; as taxas de falha dos métodos no experimento do ciclo são valores usuais, sem fonte aberta nesta revisão; meta de 95% para o sarampo e caso do estudo de 1998 sobre vacina e autismo, conhecidos, sem documento aberto nesta revisão; o calendário de vacinação deve ser conferido a cada ano.

## Biologia, Unidade 7: Saúde e ambiente (dezembro de 2026)

Estado dos 2 capítulos: **revisado por IA**.

- **Experimentos novos** (2): Quanto uma epidemia cresce (modelo de contágio por rodadas em 10 mil pessoas) e O ciclo da doença de Chagas. Simplificações avisadas no texto.
- **Corrigido na revisão:** desafio do quintal, que não tinha solução; contagem das etapas no ciclo de Chagas; figuras com texto cortado; no capítulo do sistema imunitário, a indicação da unidade em que a resistência a antibióticos é estudada.
- **Contas:** 21 resultados refeitos por script, com a incidência e a letalidade da dengue de 2024 a partir do boletim oficial.
- **Tema em debate:** a origem do SARS-CoV-2 é apresentada como questão ainda aberta.
- **Enem:** 2011-64 e 89; 2012-52 e 87; 2015-72; 2019-114; 2020-122; 2021-121; 2022-132; 2023-99.
- **Fontes lidas:** Ministério da Saúde (Boletim Epidemiológico v. 55, n. 11; páginas de dengue, zika, Chagas, esquistossomose, leishmaniose visceral e malária); Secom, com dados do Censo 2022; provas do Inep.
- **Pendências:** Censo 2022 lido na divulgação do governo, porque o portal do IBGE não abre daqui; a lei do saneamento e o tempo de resistência do ovo seco do Aedes (mais de um ano) não foram conferidos em documento aberto nesta revisão.

## Biologia, Unidade 8: Genética e biotecnologia (dezembro de 2026)

Estado dos 6 capítulos: **revisado por IA**.

- **Experimentos novos** (2): O heredograma (testa as hipóteses recessiva e dominante em três famílias) e O cariótipo (seis amostras). Simplificações avisadas no texto.
- **Erro antigo corrigido no site:** em “Daltonismo e hemofilia”, a chance de filho homem afetado saía 0% com mãe portadora e pai de visão típica. O certo é 50%, como já mostrava o desenho. O cálculo usava, por engano, o X do pai.
- **Corrigido na revisão:** sexo de duas pessoas nos heredogramas; legenda sobreposta na figura de genes ligados; figura da não disjunção; data do fim do uso da insulina animal; retirada uma afirmação sobre grupos sanguíneos de povos indígenas, sem fonte aberta.
- **Contas:** 48 resultados refeitos por script, com o quadro de epistasia por contagem e a tradução das sequências pela tabela do código genético.
- **Temas em debate:** transgênicos, clonagem e edição de embriões, com fato e valor separados; raça e biologia.
- **Enem:** 2009-4, 16 e 41; 2011-61; 2013-62 e 70; 2014-74; 2015-66; 2017-117; 2018-110, 113 e 127; 2019-110; 2020-115 e 125; 2021-96, 112 e 132; 2022-102 e 125.
- **Fontes lidas:** OpenStax Biology 2e (caps. 12 a 17); Ministério da Saúde (doença falciforme, fenilcetonúria, doença hemolítica perinatal, coagulopatias 2023); Lei 11.105/2005; CTNBio; Wikipédia (Mendel, ABO, Franklin, Dolly, CRISPR, daltonismo e síndromes); provas do Inep.
- **Pendências:** gabaritos de 2009, 2014 e 2018 desta unidade conferidos por resolução própria e pela base aberta, sem o arquivo oficial; frequência da síndrome de Down varia entre as fontes (1 em 660 a 1 em 1 000); perfil nacional dos grupos sanguíneos sem fonte única aberta.

## Biologia, Unidade 9: Evolução (janeiro de 2027)

Estado dos 3 capítulos: **revisado por IA**.

- **Experimentos novos** (4): O caldo de Pasteur, A faísca de Miller, Deriva genética (sorteio geração por geração em seis populações) e Uma barreira, duas espécies (modelo inventado, só de tendências). Simplificações avisadas no texto.
- **Corrigido na revisão:** data do oxigênio no calendário da Terra (22 de junho); sorteio da deriva, que travava o navegador, refeito com média, variância e perda de variedade conferidas; desafio da resistência, que não tinha solução com 3 aplicações; explicação do resultado, que aparecia com código; cor da pele (muitos genes, parte mínima do DNA); alternativa da questão 64 do Enem 2010, conferida na prova original.
- **Contas:** 28 resultados refeitos por script, com as datas do calendário.
- **Temas em debate:** origem da vida (hipóteses separadas do que foi medido), ciência e religião, entrada na América, Luzia e a revisão pelo DNA, raça como categoria social.
- **Enem:** 2009-33; 2010-64; 2012-62, 75 e 81; 2014-53; 2016-70; 2020-101; 2022-110.
- **Fontes lidas:** OpenStax Biology 2e (caps. 18, 19, 23 e 29); Wikipédia (abiogênese, Pasteur, Miller e Urey, oxigenação, Darwin, Wallace, Lamarck, deriva, evolução humana, neandertal, Luzia, povoamento da América, mula); provas do Inep.
- **Pendências:** datas de *Homo habilis* e da extinção dos neandertais variam entre as fontes; gabarito das questões de 2012 conferido por resolução própria e pela base aberta.

## Biologia, Unidade 10: Ecologia (janeiro de 2027)

Estado dos 6 capítulos: **revisado por IA**.

- **Experimentos novos** (2): O ciclo do carbono (mar e plantas retiram uma fração fixa do excesso acima de 280 ppm; serve para tendência, não para previsão) e Predador e presa (Lotka-Volterra com limite de alimento, números inventados). Simplificações avisadas no texto.
- **Mapa dos biomas**: limites do IBGE (2019), obtidos da malha simplificada do geobr (Ipea) e redesenhados com menos pontos. As áreas calculadas no mapa foram conferidas com as oficiais.
- **Corrigido na revisão:** chumbo separado da magnificação trófica (o texto agora cita metilmercúrio e DDT); rótulos sobrepostos em figuras; origem da algaroba (Peru, década de 1940).
- **Contas:** 58 resultados refeitos por script.
- **Dados com fonte e ano:** CO₂ de Mauna Loa, 1959 a 2025 (NOAA); desmatamento de 2024/2025 e 2025/2026 (Inpe, Prodes); 788 animais terrestres ameaçados (ICMBio, 2026); 18% do território suscetível à desertificação (Insa/MCTI, 2025).
- **Temas em debate:** ciclos de lince e lebre (mais de uma causa), áreas protegidas com ou sem moradores, clímax como ponto final.
- **Enem:** 2009-28; 2011-62 e 82; 2013-80; 2014-61 e 81; 2015-61; 2016-71 e 80; 2018-98; 2019-96 e 97; 2020-119; 2022-129; 2023-116, além das já publicadas no app.
- **Fontes lidas:** OpenStax Biology 2e (caps. 44 a 47); NOAA; Inpe; ICMBio; MCTI; Lei 9.985/2000 (edição do ICMBio); Wikipédia (biomas, ciclos, Minamata, mexilhão-dourado, algarobeira, camada de ozônio, população mundial).
- **Pendências:** a taxa do Prodes 2026 para a Amazônia é estimativa e pode mudar na consolidação; notícias do ICMBio dão 788 e 798 espécies em trechos diferentes, a conferir na portaria; capacidade de suporte da caatinga (1,2 cabra por hectare) é só número de exemplo; gabaritos de 2009, 2011 e 2018 conferidos por resolução própria e pela base aberta.

## História, Unidade 1: Introdução à História (revisado por IA, janeiro de 2027)

- **O trabalho do historiador**: 3 experimentos (um novo, *Que século é esse?*), 4 figuras, 5 análises, 12 questões e 4 do Enem. Corrigido: afirmação de que “nada de especial” ocorreu em 1453 fora da Europa, trocada por frase precisa; quem declarava as pessoas escravizadas no censo de 1872; rótulos sobrepostos na régua das idades e nos cartões de calendário.
- **Origens humanas e povoamento da América**: 2 experimentos novos (*Mapa: as rotas de povoamento* e *Datando a Serra da Capivara*), 4 figuras, 5 análises, 12 questões e 4 do Enem. Corrigido: temas das pinturas da tradição Nordeste, descrição da tradição Agreste, datas da cultura marajoara (400 a 1400), altura dos sambaquis (até 40 m), número de povos em 1500 (sem cifra, por falta de fonte aberta).
- **Tema controverso**: as datas acima de 20 mil anos na Serra da Capivara aparecem com os argumentos dos dois lados (Guidon e colaboradores; críticos, incêndios naturais, lascas de macacos-prego) e com o que falta para resolver. White Sands está marcada como aceita pela maioria, ainda em debate.
- **Fontes abertas**: Iphan (verbete Arte rupestre, 2026; Icó; Barbalha), Pesquisa FAPESP, Wikipédia, Wikisource (crônica de Machado de Assis de 19/5/1888 e Lei Áurea), provas do Inep. Mapa-base: Natural Earth, domínio público.
- **Simplificações avisadas**: ano islâmico aproximado; setas do mapa; camadas ilustrativas da escavação; carbono-14 sem calibração.
- **Pendências**: gabarito oficial das questões 2010-20 e 2015-111 não localizado no site do Inep (usado o do banco público, resolvido à parte com o mesmo resultado); revisão na SciELO sobre a Serra da Capivara (acesso recusado pelo site); data de abolição no Ceará (1884) a reconferir na Unidade do Império.

## História, Unidade 2: Antiguidade (revisado por IA)
- **Capítulos**: Primeiras cidades: Mesopotâmia e Egito; Grécia Antiga; Roma Antiga. Experimentos novos: O rio, a cheia e a colheita no Nilo; Sorteado para o Conselho; Quem mandava em Roma?; Votar por centúrias; Mapa: a expansão romana.
- **Conferido**: datas e números na Wikipédia em português (lista em cada capítulo); documentos antigos em traduções inglesas da Perseus (Heródoto, Tucídides, Plutarco, Plínio, Tito Lívio, Eurípides, Aristóteles), vertidos para o português por este livro; §§ 196 e 198 de Hamurabi em tese da UFSC; questões do Enem de 2009, 2015, 2016, 2017 e 2020 no PDF do Inep. Contas refeitas por script.
- **Corrigido na revisão**: cheia de 18 côvados no mês da semeadura mostrava campo seco; monoteísmo hebreu descrito como processo; morte de Caio Graco; ajuste de rótulos nos mapas e nas figuras de Roma.
- **Ressalvas no texto**: o Enem 2020 chama o Código de Hamurabi de mais antigo (Ur-Nammu é anterior) e o de 2009 fala em escravização nas pirâmides (a arqueologia indica trabalho obrigatório de egípcios); área do Império em 117: de 5 a 6,5 milhões de km² conforme o autor.
- **Simplificações avisadas**: corte do vale do Nilo sem escala; Conselho sem repetição de membros; largura das faixas em Roma indica importância; porcentagens do voto por cabeça inventadas; fronteiras romanas e de Alexandre aproximadas.
- **Pendências**: gabaritos de 2009 e 2017 conferidos só no banco de questões, sem gabarito oficial aberto; datas de algumas províncias variam entre fontes; população de Atenas é estimativa.

## Correção de 1º/1/2027 (História, Unidade 2)
Nos três capítulos da Antiguidade, "Erros comuns" e "Resumo" estavam fora de uma seção e o leitor não os mostrava. Corrigido; o `medir.js` agora acusa esse erro em qualquer capítulo (varredura dos 237: nenhum outro).

## História, Unidade 3: Idade Média

Estado: revisado por IA. Três capítulos, 9 experimentos no texto (8 novos), 12 figuras, 12 análises comentadas, 36 questões próprias e 16 do Enem.

- **Conferido**: datas de Bizâncio, islã, feudalismo, Cruzadas, Grande Fome, peste e revoltas nas páginas citadas em cada capítulo. Questões do Enem comparadas com os cadernos azuis do Inep (2009, 2011, 2013, 2014, 2015, 2018, 2019, 2021 e 2022); gabarito de 2018 no arquivo oficial do Inep.
- **Contas refeitas**: terra por trabalhador depois da peste, área plantada em dois e três campos, sustento da família servil, conta da semente, dias do ano lunar.
- **Corrigido na revisão**: quarentena de Ragusa (a espera de quarenta dias é posterior a 1377); mortos em Florença (Boccaccio fala em cem mil; a estimativa atual é de 60 a 70 mil); gráfico da população termina com a recuperação por volta de 1550; o que Gregório VII afirmou em 1075; jejum do Ramadã começa ao amanhecer; textos de 2013, 2015 e 2019 do Enem ajustados ao caderno.
- **Simplificações avisadas no texto**: fronteiras e rotas dos mapas aproximadas; índice de salários com números inventados, só para mostrar a direção; rede de senhores e vassalos imaginária; talha e dízimo do modelo são suposições.
- **Temas com mais de uma interpretação**: conceito de feudalismo (Ganshof, Bloch, marxismo, Brown e Reynolds), batalha de Poitiers, motivos das Cruzadas, causas da crise do século XIV.
- **Pendências**: gabaritos oficiais de 2009, 2011 e 2014 ainda não abertos (respostas conferidas pelo texto); grafias árabes em transcrição simplificada.

## História, Unidade 4: África antes da colonização (1 capítulo) — revisado por IA em 1/1/2027
- **Reinos e sociedades africanas**: 12 questões, 4 análises comentadas, 4 figuras, 3 experimentos (2 novos: *Mapa: as rotas do Saara* e *Atravessar o Saara*), 7 questões do Enem.
- Corrigido na revisão: a língua meroítica é que se entende pouco (a escrita já foi lida em parte); duração da queda do ouro no Cairo (cerca de 12 anos, segundo a fonte); faixa do Saara no mapa; rótulo de Songai na linha do tempo; textos do Enem 2013, 2020 e 2021 ajustados ao caderno azul; frase sobre Ibn Battuta e as mulheres do Mali.
- Contas refeitas por script: 4 a 24 t de ouro; caravana de 100 camelos (10,6 t, 71%); 50 camelos com 30% de mantimentos (5 250 kg).
- Tema controverso (escravidão na África e tráfico atlântico): fatos separados das interpretações, com as duas correntes.
- Simplificações avisadas: áreas e rotas aproximadas; carga de 150 kg, 5 L de água e 1 kg de comida por pessoa ao dia.
- Fontes: verbetes da Wikipédia em português listados no capítulo; Natural Earth; cadernos e gabaritos do Inep.
- Pendente: confirmar população do Grande Zimbábue (até 20 mil) e as datas da expansão banta em obra acadêmica.

## História, Unidade 5: Idade Moderna (4 capítulos) — revisado por IA em 1/1/2027
- **Renascimento, imprensa e Reforma**; **Estados nacionais, absolutismo e mercantilismo**; **Grandes navegações e conquista da América**; **Povos da América e a conquista espanhola**: 48 questões, 16 análises comentadas, 16 figuras, 12 experimentos (9 novos).
- Corrigido na revisão: retirado o número de cidades alemãs com prensa até 1470 (sem fonte); altura da Polar é quase igual à latitude, e não idêntica; Malinche chegou a Cortés entre mulheres escravizadas dadas de presente; altitude de Potosí (cerca de quatro mil metros); sobreviventes da volta ao mundo (18, num navio dos cinco); opção C do Enem 2022, questão 89, ajustada ao caderno; rótulos sobrepostos no mapa das rotas.
- Contas refeitas por script: 180 livros (72 anos de um copista, 15 dias de uma prensa); saldos do reino; inflação média de 1,2% ao ano para preços seis vezes maiores em 150 anos; 158 km por dia em 1492; 45 dias no modelo da viagem de Cabral (real: 44); três epidemias de 40% (perda de 78,4%); quipos.
- Temas com mais de uma interpretação: Renascimento como ruptura ou continuidade; Contrarreforma ou Reforma Católica; alcance do absolutismo; acaso ou intenção em 1500; descobrimento, encontro ou conquista; causas do abandono das cidades maias e da queda dos impérios.
- Lendas sinalizadas: “O Estado sou eu”, Escola de Sagres, Terra plana, fechamento total da rota em 1453.
- Simplificações avisadas: religiões dominantes e fronteiras aproximadas; posição da linha de Tordesilhas (46,6° oeste); modelo de preços sem velocidade da moeda; epidemias com mortalidade igual; nós das unidades no quipo; preços da pimenta inventados para o exercício.
- Enem conferido no caderno azul: 2010, 2011, 2012, 2013, 2018, 2019, 2020, 2022 e 2023.
- Fontes: verbetes da Wikipédia em português listados nos capítulos; Natural Earth; cadernos do Inep.
- Pendente: confirmar em obra acadêmica as estimativas de população (América em 1492, Império Inca, Tenochtitlán, Potosí) e os mortos das guerras de religião; gabarito oficial de 2011 (questão 40).

## História, Unidade 6: Brasil colonial (`historia/colonia`)
Capítulos: povos indígenas do Brasil; colonização, açúcar e pacto colonial; escravidão e tráfico atlântico; resistência negra e quilombos; o sertão, o gado e a ocupação do Ceará; mineração e revoltas coloniais. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Enem 2019, questão 81: o texto diz "segunda metade do século XVIII", e a cópia trazia XVII.
- Carta régia de 1701 sobre a distância dos currais: não confirmada, retirada.
- "Inventários registram vaqueiros escravizados" trocado pelo que as pesquisas do Baixo Jaguaribe indicam.
- "Todo o açúcar vinha do Brasil" virou "a maior parte"; "a maioria dos senhores era analfabeta" virou "muitos senhores não sabiam ler"; retirado "com ouro no bolso", sem apoio em Antonil.
- Mapas: rótulos sobrepostos, rota de Moçambique cortada e relevo do corte do Nordeste refeitos.
- Frases dos slides ajustadas nos capítulos 4, 5 e 6.

**Conferido**: contas de exemplos, questões e experimentos refeitas por script; as 10 questões novas do Enem comparadas com o caderno azul do Inep, e os gabaritos com a lista oficial (2013, 2016, 2019 a 2023) ou com o banco de questões (2011, 2012, 2017, 2018).

**Fontes consultadas**: Carta de Caminha, Capistrano de Abreu (*Capítulos de História Colonial*), Machado de Assis ("Pai contra mãe") e Castro Alves ("O navio negreiro") no Wikisource; Wikipédia em português (verbetes citados em cada capítulo); cadernos do Enem (Inep); Natural Earth (mapas, domínio público).

**Pendências**
- Frase de Antonil sobre "as mãos e os pés do senhor do engenho": conferida por citação em artigo, não na edição de 1711.
- Escravizados no Baixo Jaguaribe: dissertação da UFC vista só no resumo.
- Limites das capitanias do norte, localização do quilombo do Ambrósio, número de moradores de Palmares e duração média das travessias: estimativas.
- Livro dos Heróis da Pátria (2011) e feriado de 20 de novembro (lei de dezembro de 2023): conferir no Planalto.
- Censo 2022, quilombolas no Ceará: fontes trazem 23 955 e 23 994; o texto usa "cerca de 24 mil".
- Valor da oitava de ouro em réis: variou; usado só como ordem de grandeza.

## História, Unidade 7: Era das Revoluções (`historia/revolucoes`)
Capítulos: Iluminismo e independência dos Estados Unidos; Revolução Industrial; Revolução Francesa e Napoleão; Independências na América. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Origem de "direita e esquerda": o lugar na sala vem da assembleia de 1789, e não só da Convenção.
- Ordem dos fatos de 1791: a fuga do rei (junho) é anterior ao juramento da Constituição (setembro).
- "Liberalismo nasceu da fábrica" trocado pela disputa entre liberalismo e socialismo; o liberalismo já tinha aparecido com Adam Smith.
- Watt: a precisão dos cilindros veio de quem furava canhões, e não canos.
- Receita anual do Haiti em milhões de francos: sem fonte segura, trocada pela proporção (indenização de pelo menos dez anos de receita).
- Grã-Colômbia: desfeita em 1830.
- Mapas e cenas: rótulos sobrepostos refeitos; no experimento antigo das independências, a legenda ficava sobreposta e o texto sumia no celular.

**Conferido**: contas de exemplos, questões e experimentos refeitas por script; as 4 questões novas do Enem (2009-67, 2010-40, 2019-54, 2009-65) comparadas com o caderno do Inep; gabaritos de 2010 e 2019 com o oficial, e os de 2009 com o banco de questões.

**Fontes consultadas**: Wikipédia em português (verbetes citados em cada capítulo); resumos de busca para preço do pão, leis das fábricas, depoimento de Bentley, censo de São Domingos e dívida do Haiti; cadernos do Enem (Inep); Natural Earth (mapas, domínio público).

**Simplificações avisadas nos capítulos**: fronteiras de 1763 a 1824 desenhadas sobre contornos atuais; consumo de carvão em valores redondos; um só salário por casa no cálculo do pão.

**Pendências**
- Baixas na campanha da Rússia, mortos da Vendeia e população de Manchester: estimativas que variam conforme o autor.
- Salário real inglês entre 1780 e 1850 (cerca de 15%): conferir no artigo original de Feinstein (1998).
- Parte das despesas da França gasta com a dívida em 1788 (cerca de metade) e reconhecimento do Haiti pelos Estados Unidos (1862): confirmar em obra acadêmica.
- Gabarito oficial de 2009 (questões 65 e 67).

## História, Unidade 8: Brasil Império (`historia/imperio`)
Capítulos: Independência e Primeiro Reinado; Regências e Segundo Reinado; Guerra do Paraguai; Abolição e crise do Império. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Regência una: o regente único foi votado pelos eleitores das províncias, e não escolhido pelo Parlamento.
- Licutan: era escravizado, e não liberto.
- A República foi proclamada horas depois da queda do ministério, e não "à noite".
- Revolta do Vintém: virada de 1879 para 1880.
- Experimento antigo da Guerra do Paraguai: mortos "de 50% a 70%" trocados pela faixa das estimativas (7% a 69%); brasileiros mobilizados, cerca de 146 mil.
- Mapas: rótulos cortados ou encostados refeitos; frases soltas dos slides ajustadas.

**Conferido**: Constituição de 1824, voto de Frei Caneca, *O Abolicionismo* (capítulo III) e Lei Áurea lidos no Wikisource; contas de exemplos, questões e experimentos refeitas por script; as 7 questões novas do Enem (2012-17, 2013-32, 2014-32, 2014-44, 2014-45, 2019-55, 2022-54) comparadas com o caderno do Inep; gabaritos de 2013, 2019 e 2022 com o oficial, e os de 2012 e 2014 com o banco de questões e o caderno marcado.

**Fontes consultadas**: Wikisource e Wikipédia em português (verbetes citados em cada capítulo); resumos de busca para série do café, tráfico (Hansard), censo de 1872, população paraguaia, greve dos jangadeiros e Confederação do Equador no Ceará; Natural Earth (mapas, domínio público).

**Pendências**: série do café de Hélio Schlittler Silva vista só em reproduções; dia da morte de Tristão Gonçalves (30 ou 31/10/1824); frase de Aristides Lobo não conferida no jornal; números do Jenipapo e da Cabanagem são estimativas; lugar exato do monumento de Santa Rosa vem da imprensa (Diário do Nordeste).

## História, Unidade 9: Imperialismo (`historia/imperialismo`)
Capítulo: Nacionalismos e imperialismo na África e na Ásia. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Conferência de Berlim: definiu regras, e não o mapa da África. Corrigido também o texto do experimento antigo "A partilha da África".
- Cuba não foi anexada pelos Estados Unidos em 1898: a linha do tempo cita Porto Rico e Filipinas.
- Congo: "76 vezes a Bélgica" trocado por "mais de 70 vezes".
- Linha do tempo: a revolta de 1857 na Índia entra como resposta, e não como conquista.
- Mapas: legenda sobreposta na lista dos somalis e título comprido dos hererós refeitos.

**Conferido**: contas de exemplos, questões e experimentos por script; as 3 questões novas do Enem (2011-39, 2012-8, 2018-46) comparadas com o caderno do Inep; gabarito de 2018 com o oficial, e os de 2011 e 2012 com o banco de questões e o caderno marcado.

**Fontes consultadas**: Wikipédia em português (verbetes citados no capítulo); resumos de busca para o Ato de Berlim, distâncias pelo canal de Suez, estimativas de Bairoch, borracha do Congo, Expo 58 e reconhecimento do genocídio na Namíbia; Natural Earth (mapas, domínio público).

**Pendências**: texto integral do Ato de Berlim e da ordem de von Trotha não lidos no original (tradução nossa a partir de reproduções); mortos do Congo, de Maji Maji e dos hererós são estimativas; áreas dos povos no mapa são aproximadas; fala de Yaa Asantewaa vem da tradição oral.

## História, Unidade 10: Primeira República (`historia/primeira-republica`)
Capítulos: A República oligárquica; Canudos e os conflitos no campo; Cangaço, secas e migrações; Operários, tenentes e modernistas. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Comparecimento eleitoral: 1894 de 2,3% para 2,2% e 1930 de 5,6% para 5,7%. No experimento antigo "Quem podia votar no Brasil?", o rótulo agora separa quem votou (1894 e 1930) de quem tinha título (1945 em diante).
- Degola: o texto apresenta os dados recentes (8,7% dos diplomas, quase tudo em 1900, 1912 e 1915) ao lado da visão clássica.
- Poder de compra de 1914 a 1923: queda de 41% (1,71 ÷ 2,89), e não de dois terços, como aparece em parte das fontes.
- Campos de 1932: retirados detalhes não confirmados (corte de cabelo, disenteria).
- 18 do Forte: número marcado como incerto; mortos de 1924, maioria de civis.
- Frases soltas dos slides ajustadas.

**Conferido**: trechos de *Os sertões* e de "Canção de piratas" lidos no Wikisource; tabelas de comparecimento e de degola lidas nos artigos; contas de exemplos, questões e experimentos por script; as 9 questões novas do Enem (2010-13, 2011-22, 2011-43, 2015-18, 2018-71, 2018-84, 2019-80, 2022-58, 2022-76) comparadas com o caderno do Inep; gabaritos de 2015, 2018, 2019 e 2022 com o oficial, e os de 2010 e 2011 com o banco de questões e o caderno marcado.

**Fontes consultadas**: Ricci e Zulini (2013) e Souza (2020), na Redalyc; *Pesquisa FAPESP*, ed. 287; Wikisource e Wikipédia em português (verbetes citados em cada capítulo); resumos de busca para os campos de 1932, o Caldeirão, a população de Canudos e a historiografia do cangaço; Natural Earth (mapas, domínio público).

**Pendências**: gabarito oficial de 2011 não baixado; frase de Euclides sobre o seringueiro e a de Lobato sobre Anita Malfatti conferidas só em reproduções; mortos de Canudos, do Contestado, do Caldeirão e das secas são estimativas; bombardeio aéreo no Caldeirão é discutido; valores do seringueiro e salário de mulheres e crianças são suposições avisadas.

## História, Unidade 11: Século XX no mundo (`historia/seculo-xx`)
Capítulos: Primeira Guerra Mundial; Revolução Russa; Crise de 1929; Totalitarismos, Segunda Guerra e Holocausto; Guerra Fria; Independências na África e na Ásia e o apartheid; O mundo depois de 1989. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Revolução Russa: retirada a afirmação sobre um livro de 1968 que falaria em "vários milhões" de executados; jornada operária média de dez horas; faixa do Holodomor (3,3 a 7,5 milhões).
- Queima de livros de 1933: lista de autores reduzida.
- Leis de Nuremberg: "casamento com não judeus", e não "com alemães" (os judeus alemães eram alemães).
- Chile: contagem oficial de 2011 (3 065 mortos e desaparecidos).
- Independências: em 1960, 27 dos 54 países de hoje eram independentes, exatamente a metade; o desafio dizia "mais da metade". Sharpeville foi convocado pelo Congresso Pan-Africano.
- Submarino B-59: retirada a temperatura, não confirmada na fonte lida.
- Slides: frases soltas reescritas; o slide sobre Gaza agora traz os dois lados dos dados.

**Conferido**: contas de exemplos, questões e experimentos por script; contagem das independências recalculada com os dados do mapa; questões novas do Enem (2012-6, 2013-21, 2014-41, 2017-75, 2019-76, 2019-83, 2023-51) comparadas com o caderno do Inep; gabaritos de 2013, 2019 e 2023 com o oficial, os de 2012 e 2014 com o caderno marcado e o de 2017 com o banco de questões.

**Fontes consultadas**: Wikipédia em português (verbetes citados em cada capítulo); documentos citados em tradução própria (Wilson, 1918; Mandela, 1964); resumos de busca para arsenais (FAS), ONU, Gaza, terras e censo da África do Sul, desemprego de 1929 a 1935; Natural Earth (mapas, domínio público).

**Temas controversos, com as correntes apresentadas**: culpa pela guerra de 1914; outubro de 1917, golpe ou revolução; Holodomor; causas da crise de 1929; conceito de totalitarismo; bombas atômicas; origem da Guerra Fria; neocolonialismo; Israel e Palestina; guerra na Ucrânia.

**Pendências**: números de mortos são estimativas, com faixas no texto; dados de Gaza e da Ucrânia vão até dezembro de 2026 e precisam de atualização; o modelo da NEP e os pontos do dilema dos arsenais são inventados e avisados; gabarito oficial de 2017 não baixado.

## História, Unidade 12: Brasil República (`historia/republica`)
Capítulos: Era Vargas; A experiência democrática de 1945 a 1964; Ditadura militar; Redemocratização e Constituição de 1988; A luta pela terra e os movimentos do campo. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Era Vargas: domésticas tinham férias pela lei de 1972 (o experimento dizia "em parte"); trabalhador rural com direitos "só no papel" em 1943, e não sem direito algum.
- 1945 a 1964: Jânio proibiu o biquíni em concursos de miss, e não nas praias; trecho da carta-testamento acertado pela versão da Câmara; o Congresso declarou vaga a Presidência em 2 de abril.
- Ditadura: Itaipu retirada das obras de 1968 a 1973; número de mortos pela luta armada não confirmado, retirado.
- Redemocratização: exemplo da URV refeito com os dois valores confirmados (647,50 e 2 750 cruzeiros reais); ressalva sobre o primeiro presidente de 1891 e de 1934; legenda do gráfico das diretas.
- Terra: a Liga foi notícia em Nova York em 1960, seis anos depois da fundação, e não dez.
- Slides: frases soltas reescritas; slides dos governos de 1995 a 2026 com os dois lados.

**Conferido**: contas de análises, questões e experimentos; os 15 desafios testados um a um no navegador; questões novas do Enem (2014-28, 2014-33, 2015-20, 2017-50, 2017-78, 2018-61, 2018-69, 2019-82, 2020-49, 2020-80, 2021-69, 2023-70) comparadas com os cadernos do Inep (o banco de questões tinha vários trechos diferentes do caderno).

**Fontes consultadas**: Wikipédia em português (verbetes citados em cada capítulo); resumos de busca para CLT, AI-5, Constituição, STF, IBGE (Censo Agropecuário 2017 e IPCA), TSE, Ministério do Trabalho, Câmara e imprensa.

**Temas controversos, com as correntes apresentadas**: 1930, revolução ou troca de elites; 1932; doação ou conquista das leis do trabalho; populismo; causas de 1964; origem da desigualdade nos anos 1960; Lei da Anistia; impeachment de 2016; Lava Jato; 8 de janeiro; ocupações de terra.

**Pendências**: leis citadas sem abrir o Planalto (fora da rede); fatos de 2023 a 2026 precisam de atualização; mortos de 1932 são estimativas; gabarito oficial de 2017 não baixado.

## Geografia, Unidade 1: Cartografia (`geografia/cartografia`)
Capítulos: Espaço, lugar, paisagem e território; Localização e coordenadas geográficas; Movimentos da Terra e fusos horários; Mapas: escala, projeções e curvas de nível. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Movimentos da Terra: março e setembro estavam trocados na figura da órbita (a Terra gira em torno do Sol no sentido anti-horário, vista do norte); motivo não confirmado da volta do horário do Acre retirado e trocado pelos dados do referendo de 2010; hora de Lisboa na abertura.
- Coordenadas: o desafio das cidades não tinha solução (nenhuma cidade da lista fica a leste de Greenwich) e foi refeito.
- Fórmulas dos capítulos 2 a 4 passadas para o formato que o leitor reconhece.
- Enem 2018-73 no banco de questões: a alternativa C repetia a B; texto refeito pelo caderno.
- Slides: frases soltas reescritas.

**Conferido**: contas de análises, questões, figuras e experimentos por script (duração do dia, fusos, graus em quilômetros, escalas, declividade, 1/cos² da latitude); os 14 desafios têm solução e nenhum começa cumprido; questões novas do Enem (2012-171, 2013-3, 2018-56, 2021-61, 2022-78) comparadas com os cadernos do Inep.

**Fontes consultadas**: Wikipédia em português (verbetes citados em cada capítulo); resumos de busca para Castanhão, terras indígenas, Milton Santos, horário de verão, linha de data e mapa invertido do IBGE. Contornos: Natural Earth (domínio público).

**Temas controversos, com as posições apresentadas**: definições de espaço geográfico; Mercator e Peters; mapa com o Sul no topo.

**Pendências**: homologação da Terra Indígena Tapeba e horário de verão precisam de atualização; páginas do IBGE e do Inpe não abertas direto (fora da rede).

## Geografia, Unidade 2: Geologia e relevo (`geografia/relevo`)
Capítulos: Estrutura da Terra e placas tectônicas; Rochas, relevo e solos. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Rochas e relevo: a análise que tratava tabuleiro litorâneo como planalto não batia com a classificação de Ross; trocada pela comparação entre a depressão sertaneja e o Pantanal.
- Experimento das placas: água e manto corrigidos perto da fossa; raiz da cordilheira refeita.
- Morte no tremor de Pacajus (1980): retirada a ideia de que a de Itacarambi (2007) foi a primeira do país, porque as fontes divergem.

**Conferido**: contas das análises e questões por script (energia dos terremotos, abertura do Atlântico, massa de solo perdida); os 7 desafios têm solução e nenhum começa cumprido; questões do Enem (2011-6, 2012-29, 2015-30, 2017-86, 2020-59, 2020-84, 2021-71) comparadas com os cadernos do Inep.

**Fontes consultadas**: Wikipédia em português (verbetes citados nos capítulos); resumos de busca para os sismos brasileiros, Haiti e Chile, pico do Cabugi, solos da caatinga (Embrapa), desertificação (Funceme), relevo do Ceará e inselbergs de Quixadá.

**Pendências**: magnitudes dos sismos brasileiros variam entre fontes (Pacajus de 5,2 a 5,5); temperatura do núcleo é estimativa; páginas da Funceme e da Embrapa não abertas direto.

## Geografia, Unidade 3: Clima (`geografia/clima`)
Capítulos: Atmosfera e fatores do clima; Climas do Brasil e do mundo; A chuva no Nordeste e as secas. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Experimento "Por que aqui é mais frio?": a neve no topo aparecia até no Equador a 3 000 m; agora só em latitudes frias.
- Seca de 2012 a 2017: trocado "sem êxodo em massa" por uma redação mais exata, porque estudos registram mudança de famílias para as cidades; acrescentado o volume do Castanhão no fim de 2017 (3,4%).
- Vento Aracati: explicado como brisa do mar mais forte na época seca, com alcance de cerca de 300 km.
- Figuras das chuvas: rótulos sobrepostos separados.

**Conferido**: climogramas das 11 cidades com as tabelas de normais (soma do ano, mês mais frio, meses abaixo de 60 mm); contas da cisterna, da altitude e da evaporação; os 7 desafios têm solução e nenhum começa cumprido; questões do Enem (2011-9, 2012-32, 2014-35, 2017-59, 2017-72, 2018-77, 2019-57, 2021-59) lidas nos cadernos do Inep.

**Fontes consultadas**: Wikipédia em português (verbetes citados nos capítulos); Pesquisa Fapesp de janeiro de 2020, aberta direto; resumos de busca para Sudene e IBGE, Funceme, Fiocruz, cisternas, vento Aracati e seca de 2012 a 2017.

**Pendências**: totais de cisternas divergem entre fontes e não foram citados; número de mortos das secas de 1877 e 1915 não confirmado e não citado; 50 dos 1 477 municípios do semiárido foram mantidos por prazo em 2024, conferir se a lista mudou.

## Geografia, Unidade 4: Hidrografia (`geografia/hidrografia`)
Capítulos: Ciclo da água e bacias hidrográficas; Água no semiárido: açudes, cisternas e transposição. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Número de açudes do Ceará: "cerca de 150" trocado por 144, o total acompanhado pela Cogerh em novembro de 2026.
- Questão 38 do Enem 2012 não foi usada: duas alternativas parecem defensáveis, e o gabarito oficial não estava à mão.
- Figuras: seta de evaporação saía da terra; rótulo do divisor de águas sobre a linha; rio em degraus no mapa da transposição.

**Conferido**: contas das análises e questões (volumes de chuva, evaporação, reserva de aquífero, população atendida); os 5 desafios têm solução e nenhum começa cumprido; questões do Enem (2014-3, 2015-32, 2020-56, 2021-51) lidas nos cadernos do Inep; vazão contínua da transposição (26,4 m³/s) em documentos da ANA.

**Fontes consultadas**: boletim da ANA de novembro de 2026, aberto direto; Wikipédia em português; Natural Earth (rios); resumos de busca para usos da água (ANA), lei nº 9.433, vento e poços do Ceará, transposição e cisternas.

**Pendências**: percentuais da água do planeta variam um pouco entre fontes; dado de poços do Ceará é de 2003; a autorização da transposição estava em renovação em 2025 e 2026, conferir se a vazão mudou.

## Geografia, Unidade 5: Biomas (`geografia/biomas`)
Capítulo: Biomas e domínios do Brasil e do mundo. Estado: revisado por IA.

**Erros corrigidos na revisão**
- "Que vegetação cresce aqui?" fazia nascer taiga com 50 mm de chuva; abaixo de 150 mm, agora é deserto frio.
- "A Amazônia se estende por nove países" trocado por oito países e a Guiana Francesa, que é território da França.
- Mapa dos biomas da Terra: o ajuste do litoral brasileiro atingia também a África e a Austrália.

**Conferido**: contas das análises e questões; os 3 desafios têm solução e nenhum começa cumprido; questões do Enem (2015-1, 2018-72) lidas nos cadernos do Inep; áreas do mapa simplificado dos biomas brasileiros medidas por script (48,4%, 23,1%, 14,4%, 9,5%, 2,2% e 2,1%), próximas das oficiais do IBGE, que são as citadas.

**Fontes consultadas**: Wikipédia em português (também para os percentuais de reserva legal); mapa de climas de Beck e outros (1991–2020, CC BY 4.0), base do mapa de biomas da Terra; IBGE, em resumo de busca.

**Pendências**: o mapa da Terra mostra a vegetação favorecida pelo clima, com ajustes manuais (pampas, pradarias, estepes, sul da China e litoral do Brasil).

## Geografia, Unidade 6: Questões ambientais (`geografia/ambiente`)
Capítulos: Mudanças climáticas; Desmatamento e desertificação; Conferências, leis e gestão ambiental. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Número de lixões do Ceará sem fonte conferida, trocado pelo do IBGE: 99 dos 184 municípios ainda usavam lixão em 2024.
- Causas dos núcleos de desertificação: retirada a salinização como causa em Cabrobó, não confirmada; incluídos o garimpo em Gilbués e a retirada de argila no Seridó.
- Frase de Indira Gandhi em 1972 ajustada: foi uma pergunta sobre a pobreza e a necessidade, e não a afirmação que ficou famosa.
- Linha do tempo das conferências e experimento do lixo: rótulos que se sobrepunham.

**Conferido**: contas das análises e questões por script; os 7 desafios têm solução e nenhum começa cumprido; questões do Enem (2009-1, 2009-23, 2011-4, 2012-26, 2014-20, 2015-45) lidas nos cadernos do Inep.

**Fontes lidas**: IPCC AR6 (sumário do Grupo I, em português); NOAA, série de Mauna Loa; nota do Prodes 2025, do Inpe; boletim da Sudene sobre desertificação; Pesquisa Fapesp; Wikipédia em português. **Em resumo de busca**: Copernicus, OMM, Global Carbon Project, SEEG, MapBiomas, Abrema, IBGE, Câmara, Senado, COP30 e COP31, estudos de Embrapa, Insa e UFC.

**Pendências**: a composição do lixo no experimento (45% orgânico, 34% seco, 21% rejeito) é um valor usual, não confirmado em fonte aberta, e está avisada como suposição; rendimento de lenha da caatinga é dado suposto do enunciado; conferir nas páginas oficiais os números lidos só em resumo de busca; as ações no STF sobre a lei de licenciamento podem ter mudado.

## Geografia, Unidade 7: População (`geografia/populacao`)
Capítulos: Crescimento e transição demográfica; Estrutura da população brasileira; Migrações e refugiados. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Desafio do tamanho do país tinha só duas soluções e excluía, por 1 milhão, a da expectativa de 80 anos; a faixa passou a ser de 193 a 213 milhões, com uma solução para cada expectativa de vida.
- "A maioria dos refugiados não está na Europa" trocado pelo dado do Acnur: dois em cada três estão em um país vizinho.
- Manchete "saída cai 64%" virou análise: o que caiu 64% foi o saldo negativo, e não a saída.

**Conferido**: contas das análises, questões e razões de dependência por script; somas das pirâmides iguais às dos censos de 1980 e 2022; os 6 desafios têm solução e nenhum começa cumprido; questões do Enem (2018-75, 2019-88, 2012-24, 2016-45, 2009-75, 2021-55) lidas nos cadernos do Inep.

**Fontes consultadas**: Pesquisa Fapesp (envelhecimento, fecundidade e população mundial); Wikipédia em português; em resumo de busca: IBGE (Censo 2022, Tábuas de 2024, projeções de 2024), Agência Brasil, Fundaj, ONU (WPP 2024) e Acnur (2026).

**Pendências**: a distribuição por faixa de 5 anos nas pirâmides é aproximada (só as somas por cor são as do IBGE). A projeção do experimento é ilustrativa e não inclui migração. O efeito da imigração sobre salários está descrito em termos gerais, sem estudo específico citado.

## Geografia, Unidade 8: Espaço agrário (`geografia/agrario`)
Capítulos: Estrutura fundiária e conflitos no campo; Agricultura familiar, agronegócio e agroecologia. Estado: revisado por IA.

**Erros corrigidos na revisão**
- Merenda: o mínimo para a agricultura familiar é 45% desde 2026 (Lei 15.226/2025); a questão antiga do experimento "Agricultura familiar" ainda dizia 30% e foi atualizada.
- "70% dos alimentos vêm da agricultura familiar" não entra como dado: não há estudo de origem conhecido (Hoffmann, 2014); o capítulo explica o problema e usa o Censo (23% do valor).
- "A maioria dos agricultores familiares vende a produção" trocado por dado do Censo; a origem do nome "grileiro" passou a ser apresentada como a explicação mais conhecida.
- Referência do artigo sobre o Caldeirão corrigida (Silva e Pinho, 2017); rótulo do gráfico da concentração, que tocava a linha, foi afastado.

**Conferido**: contas das análises e das questões; os 4 desafios têm solução e nenhum começa cumprido; questões do Enem (2009-79, 2013-30, 2018-86, 2022-59) lidas nos cadernos do Inep; foto com licença livre (CC BY 3.0 BR).

**Fontes consultadas**: Wikipédia em português; em resumo de busca: IBGE (Censo Agropecuário 2017), Incra (2025), CPT (2026), STF (ADI 3.865), Conab, Mapa, Anda, MapBiomas (RAD 2025), Hoffmann (2014), Ponisio e outros (2015), Embrapa.

**Pendências**: o mapa dos destaques da agropecuária usa áreas esquemáticas. Os valores do caminho do alimento são ilustrativos. As estimativas de perdas (30% a 45%) têm medição fraca, e o texto avisa.

### Geografia, Unidade 9: Indústria, energia e transportes (revisado por IA, jan. 2027)
- **Industrialização no mundo.** Datas e números da Ford, do Rana Plaza, de Detroit e da fatia dos países na indústria mundial (Unido/IEDI) conferidos em resumo de busca. Corrigido: mapa com círculos sobrepostos no Japão.
- **Industrialização brasileira.** Participação da indústria no PIB, de São Paulo e do Sudeste conferida em resumo de busca. Corrigido: legenda citava um destaque do Sudeste que o mapa não tinha.
- **Energia.** Balanço Energético 2025 (ano 2024); "as demais" (15,6%) obtido por diferença. Corrigidos: valores do gráfico passaram a uma casa decimal (a soma arredondada não fechava); "hidrelétrica quase não emite" trocado por "não queima combustível", pois o próprio texto trata do metano; abertura sem fato local não confirmado.
- **Transportes, comunicação e logística.** Divisão da carga por modal, malha abandonada, andamento da Transnordestina (até dez. 2026), cabos de Fortaleza e domicílios com internet conferidos em resumo de busca. Desafio do frete ganhou a exigência de usar navio, para não aceitar soja por duto.
- Referências corrigidas na revisão: verbetes da Wikipédia citados sem consulta foram retirados (o site passou a recusar os acessos), e os fatos, conferidos em outras fontes, agora citadas.
- Experimentos novos: "Fordismo ou toyotismo?", "Onde instalar a fábrica?", "Um dia no sistema elétrico", "Da fazenda ao porto". São modelos simplificados, com aviso no texto. Desafios testados em todas as combinações.
- Enem: 2020-78, 2019-56, 2017-69, 2021-62, 2013-43, 2017-71, 2013-9 e 2017-56, com texto e gabarito do Inep.
- **Pendências:** situação do pré-sal, da Foz do Amazonas, do hidrogênio verde, da Transnordestina e dos data centers muda rápido: reler a cada ano. Fotos previstas (linha da Ford, CSN, eólica de Paracuru, caminhões de soja) não entraram, porque o Wikimedia recusou o download automático.

### Geografia, Unidade 10: Urbanização (revisado por IA, jan. 2027)
- **Urbanização e rede urbana.** Taxas dos censos de 1940 a 2022, hierarquia da REGIC 2018, megacidades da ONU (2025) e estimativas de 2026 conferidas em resumo de busca. Corrigido: comparação errada da população rural com a da Austrália, trocada pela de Portugal; aviso de que o critério de área urbana mudou em 2022; debate Veiga e Ana Fani Carlos com as duas posições.
- **Problemas urbanos e direito à cidade.** Déficit habitacional (FJP 2024), domicílios vagos, favelas, modo de ir ao trabalho (Censo 2022) e esgoto (Sinisa 2023) conferidos em resumo de busca. Corrigido: usucapião urbano dá a propriedade, e não só a posse.
- Experimentos novos: "Que serviço cabe na cidade?" (públicos mínimos ilustrativos) e "A rua que alaga" (modelo simplificado, com aviso). O experimento antigo "Urbanização do Brasil" ganhou o Censo de 2022. Desafios testados em todas as combinações.
- Enem: 2016-4, 2015-12, 2014-22 e 2016-29, com texto e gabarito do Inep.
- **Pendências:** tarifa zero na Grande Fortaleza e situação dos lixões mudam rápido: reler a cada ano. Sem fotos, pelo mesmo motivo da Unidade 9.

### Geografia, Unidade 11: Regionalização e desenvolvimento (revisado por IA, jan. 2027)
- **Regionalizações do Brasil.** Divisões de 1942, 1970, 1988 e 2017 conferidas na revista Pesquisa Fapesp (lida) e em resumo de busca do IBGE. Geiger (1967; uma fonte data de 1964) e Santos e Silveira (2001) conferidos em resumo de busca. Corrigidos: abertura com data anterior à primeira divisão; aviso sobre estados que não existiam em 1942; rótulos sobrepostos em duas figuras.
- **O Nordeste e o Ceará.** População, PIB, rendimento, energia eólica, Sudene, Banco do Nordeste e regiões de planejamento conferidos em resumo de busca. Retirada a afirmação de que os açudes ficavam em terra de fazendeiro (sem fonte direta). Áreas das regiões calculadas por script sobre a malha municipal.
- **Desenvolvimento e desigualdade no mundo.** IDH de 2026, Gini, pobreza extrema, renda e riqueza mundiais conferidos em resumo de busca. Retirada a frase "poucos países perdem tanto" no IDH ajustado, que não se sustentava. Faixas do PNUD e data de Rostow são de conhecimento geral, sem página consultada.
- Experimentos novos: "Mapa: cinco maneiras de dividir o Brasil", "Mapa: as regiões de planejamento do Ceará" e "A fatia de cada um" (três grupos, com aviso de que o Gini sai menor que o real). Desafios testados em todas as combinações.
- Enem: 2012-36, 2013-37, 2020-51, 2011-12, 2019-90 e 2016-19, com texto e gabarito do Inep.
- **Pendências para o professor:** a lista completa dos municípios de cada região de planejamento do Ceará foi conferida por inteiro em cinco regiões; nas outras, conferi a quantidade e parte dos nomes. Vale comparar com a lei. Dados de renda, IDH e pobreza mudam a cada ano.

### Geografia, Unidade 12: Geopolítica (revisado por IA, jan. 2027)
- **Globalização e blocos econômicos.** Mercosul, União Europeia, euro, Brexit, OMC, tarifas de 2025 e 2026 e acordo Mercosul–União Europeia conferidos em resumo de busca. As três ideias de Milton Santos foram conferidas em resenhas, não no livro. O caso Uruguai–China ficou datado (2021 a 2023).
- **Ordem mundial e conflitos atuais.** Votações da ONU, gasto militar (Sipri), número de conflitos (Prio e Uppsala), deslocados (Acnur), terras raras (ANM) e situação dos conflitos conferidos em resumo de busca. Ucrânia, Gaza e Venezuela separam fatos de interpretações. Corrigidos: opção E da questão 69 de 2022, que estava sem o artigo; explicação da questão 53 de 2019, que confundia energia nuclear com arma nuclear; regra de maioria da Assembleia Geral.
- Experimentos novos: "Por onde a mercadoria entra?" (tarifa comum igual à média, com aviso), "Mapa: quem está em cada organização" e "Aprova ou veta?". Desafios testados em todas as combinações.
- Enem: 2022-62, 2023-85, 2019-53 e 2022-69, com texto e gabarito do Inep.
- **Pendências:** é a unidade que envelhece mais depressa. Reler a cada semestre a tabela de conflitos, os membros dos grupos (a Arábia Saudita no Brics varia conforme a fonte) e a situação do acordo Mercosul–União Europeia.

## Filosofia, Unidade 1: Origem da filosofia (`filosofia/origem`)
- **Textos gregos:** lidos nas versões inglesas do Projeto Perseus (Evelyn-White, Fowler, Tredennick, Rackham, Hicks) e traduzidos por nós. Passagens conferidas: Hesíodo, Teogonia 116–129; Platão, Teeteto 152e, 155d e 174a, Crátilo 402a, Sofista 237a; Aristóteles, Metafísica 982b–986a e Política 1259a; Diógenes Laércio, livros I, II e IX.
- **Conferidos só em resumo de busca:** datas dos pré-socráticos, Chaui, Vernant, Cornford, Noguera e Munduruku.
- **Correções:** o motivo de Anaximandro recusar a água é reconstrução dos estudiosos, e o texto agora avisa; as falas da figura de Mileto são nossas; “quase todas as células foram trocadas” virou “muitas”; rótulos do mapa (Itália, Grécia e Jônia) mudaram de lugar.
- **Contas refeitas:** Aquiles a 10 m/s, 111,1 m; a 8 m/s, 10 s e 80 m; soma 60 ÷ (1 − 1/4) = 80 m; arranjos n elevado a k.
- **Debates apresentados com as correntes:** ruptura ou continuidade entre mito e razão; origem grega, africana ou plural; autenticidade das frases do rio.
- Enem: 2015-34, 2012-28, 2016-23 e 2017-65, com texto e gabarito do Inep.

## Filosofia, Unidade 2: Filosofia antiga (`filosofia/antiga`)
- **Textos gregos** (Projeto Perseus, tradução nossa): Platão, Apologia 21d, 23d, 30e e 38a, Teeteto 149a–152a, República 338c, 473d, 508e, 514a–517c; Aristóteles, Metafísica 1005b, Ética a Nicômaco 1103a–b, 1107a–b e 1109a, Política 1253a, 1254a–1255a, 1279a–b e 1295b; Diógenes Laércio, livros V a X; Epicteto, Manual 1, 5 e 17.
- **Conferidos só em resumo de busca:** reabilitação dos sofistas (Kerferd), crítica de Popper a Platão, tarefa de Wason (as taxas de acerto variam conforme a fonte; o texto só diz que a maioria erra), controvérsia de Valladolid, estoicismo atual.
- **Correções:** o silogismo antigo do app não supõe que os termos tenham exemplos, e o texto agora avisa; figura da caverna refeita, com as sombras na parede; círculo de Epicteto alargado; “democracia” em Aristóteles explicada para não se confundir com a atual.
- **Debates com as correntes:** sofistas vilões ou educadores; causas da condenação de Sócrates; Platão autoritário ou não; escravidão natural; estoicismo e conformismo.
- **Experimentos:** todos os desafios testados por varredura; nenhum começa cumprido. O julgamento dos casos de coragem e a porcentagem de tranquilidade são regras nossas, avisadas no texto.
- Enem: 2015-13, 2017-66, 2012-25, 2021-82, 2016-20, 2022-80, 2017-88, 2020-77, 2014-24 e 2016-28.

## Filosofia, Unidade 3: Filosofia medieval (`filosofia/medieval`)
- **Conferidos só em resumo de busca:** Agostinho, filosofia em terras do Islã, Tomás de Aquino, argumento ontológico (Stanford), Ockham e Hildegarda.
- **Cuidado registrado:** a questão 51 de 2018 atribui a Tomás o argumento que ele expõe para rejeitar; a resolução avisa, sem mudar o gabarito.
- **Debates:** objeções à primeira via, problema do mal, lei natural e positivismo. O capítulo avalia argumentos e não toma partido sobre a fé.
- Enem: 2019-58 e 2018-51.
- **Correção em capítulos já publicados:** um “@” aparecia antes do título do texto em questões do Enem de quatro capítulos (Filosofia 1, Nordeste e Ceará, Ordem mundial). Retirado.

## Filosofia, Unidade 4: Filosofia moderna: conhecimento e ciência (`filosofia/conhecimento`)
- **Lido no original:** Revista Pesquisa Fapesp, “Quando a luz se curvou” (eclipse de Sobral, 1919: 0,87 e 1,75 segundo de arco; a acusação de manipulação dos dados não se sustenta).
- **Conferidos só em resumo de busca:** Bacon e os ídolos, caso Galileu (1633 e 1992), Elisabeth da Boêmia, Hume, Crítica da razão pura, debate Popper, Kuhn, Lakatos e Feyerabend, Netuno e Vulcano, Harding e Longino, mulheres em ensaios clínicos.
- **Contas refeitas por script:** rampa de Galileu (esfera que rola: 5/7 de g vezes o seno; 0,73 m/s² a 6°) e faixa da medida de 1919.
- **Cuidados:** o peru indutivista é versão popular de um exemplo de Russell; “a natureza sob tortura” é citada como no Enem; racismo e sexismo de Kant registrados com fontes.
- **Aviso nos textos:** o desenho da rampa exagera o ângulo; o limite que inicia a crise no experimento dos paradigmas é arbitrário.
- Enem: 2014-29, 2019-75, 2012-30, 2015-16, 2013-36, 2012-2, 2019-64 e 2011-23.

## Filosofia, Unidade 5: Filosofia moderna: política (`filosofia/politica`)
- **Conferidos só em resumo de busca:** virtù, fortuna e leitura republicana de Maquiavel; contratualistas; Pateman e Mills; Locke, colônias e escravidão (as fontes divergem sobre o peso do envolvimento, e o texto diz isso); vontade geral; Berlin; Constituição (art. 2º e art. 5º, II).
- **Pendente:** arts. 60 e 66 da Constituição não foram abertos no site oficial, que recusa nosso acesso.
- **Contas refeitas por script:** dilema dos pescadores (ganhos 8, 6, 3 e 2; multa 3) e a questão da multa mínima.
- **Debates com as correntes:** leituras de Maquiavel; resistência ao tirano; quem ficou fora do contrato; liberais clássicos, igualitários, socialistas e republicanos; papel dos juízes.
- Enem: 2012-31, 2013-10, 2015-26, 2018-52, 2012-7 e 2013-22.

## Filosofia, Unidade 6: Ética moderna (`filosofia/etica`)
Um capítulo: Kant e o utilitarismo. Experimento novo: O dilema do trem.
- **Conferido em resumo de busca** (os artigos não abrem por aqui): Seara Filosófica (UFPel), PUCRS, USP, Unesp e Unicamp. Ideias de Kant, Bentham, Mill, Foot (1967) e Gilligan. Nada localizado sobre Harriet Taylor além do conhecimento geral: **pendência** conferir.
- **Contas refeitas por script:** humilhação (40 × 0,2 − 6 = 2), apelido (30 × 0,3 − 7 = 2), ponte e praça (200 e 180).
- **Debates com as correntes:** deontologia, utilitarismo de atos e de regras, virtudes e cuidado. No caso da alavanca, o experimento avisa que kantianos discordam entre si.
- Enem: 2017-48 e 2017-85.

## Filosofia, Unidade 7: Filosofia contemporânea (`filosofia/contemporanea`)
Seis capítulos. Experimentos novos: Tese, antítese e síntese nos textos; Bom para quem?; Desculpa ou limite?; A torre que ninguém vê por dentro; Um rio, três olhares.
- **Corrigido na revisão:** a fórmula “tese, antítese, síntese” aparece como apoio didático, com a origem em Chalybäus (1837); Habermas com as datas 1929–2026; ano de nascimento de Krenak retirado (as fontes divergem, 1953 ou 1954); ubuntu com a ressalva dos estudiosos à tradução “eu sou porque nós somos”.
- **Temas controversos com as correntes:** marxismo (críticas liberais, históricas e internas), Nietzsche e o uso nazista, retrato de Eichmann (Arendt e Stangneth), papéis de gênero, poder em Foucault e a crítica de Habermas, Paulo Freire e o ensino explícito, etnofilosofia (Hountondji e Ramose).
- **Contas refeitas por script:** taxas de mais-valia (200%, 233%, 350%, 150%, 300%) e meta de vacinação (36 crianças).
- **Pendências:** os textos originais foram conhecidos por estudos e resumos de busca; a frase do prefácio de 1859 é tradução nossa; conferir em edição impressa.
- Enem: 2013-15, 2016-37, 2021-87, 2015-42, 2016-15, 2022-47, 2013-24, 2022-57, 2009-54 e 2023-52.

## Filosofia, Unidade 8: Ética e política hoje (`filosofia/hoje`)
Dois capítulos. Experimentos novos: Antes de nascer; Inteligência artificial: quem decide?
- **Corrigido na revisão:** retirado um dado da vida de Hans Jonas que não foi confirmado; ortotanásia com a norma do Conselho Federal de Medicina (Resolução 1.805/2006).
- **Dados com fonte:** Tuskegee (1932–1972); Gender Shades (2018), erro de até 0,8% e de até 34,7%.
- **Contas refeitas por script:** sociedades de Rawls, imposto do show, acerto por grupo (96,1% e 94,4%) e o maior corte sustentável de lenha (4%).
- **Pendência:** o projeto de lei da inteligência artificial estava em discussão na Câmara em dezembro de 2026; atualizar quando for decidido.
- Enem: 2017-60, 2017-64, 2014-12 e 2016-25.

## Filosofia, Unidade 9: Estética (`filosofia/estetica`)
Um capítulo: O belo, o gosto e a arte. Experimento novo: Isto é arte?
- **Conferido em resumo de busca:** Hume e Kant (UFF, UFMA, USP, UFPR), Duchamp e Danto (UFMG, PUC-Rio, UFRJ). Bell, Tolstói e Bourdieu pelo conhecimento geral: **pendência** conferir em fonte.
- **Debates:** gosto e classe social, arte e artesanato, arte pela arte e arte engajada.
- Enem: 2019-40 e 2022-10.

## Sociologia, Unidade 1: O que é Sociologia (`sociologia/introducao`)
Três capítulos. Experimentos novos: Dez pessoas, quatro vagas; Um dia, cinco papéis; Monte um questionário sem viés.
- **Corrigido na revisão:** barra da figura da eleição de 1936 refeita em escala (2,4 milhões para 50 mil); referência do estudo de Lusinchi; desafio da socialização, que aceitava um dia com zero hora.
- **Mito desfeito:** o caso das “meninas-lobo” aparece como contestado, com sinais de fraude (Aroles, 2007).
- **Tema sensível:** Durkheim e o suicídio sem detalhes, sempre com o aviso do CVV (188).
- **Dados com fonte:** TIC Kids Online Brasil 2025 (92%, 96%, 75% e 91%); experimento de Rugg, 1941 (75% e 54%, em números divulgados pela CBS). **Pendência:** conferir no artigo original de Rugg.
- **Contas refeitas por script:** margens de erro (6,9; 4,9; 2,45; 7), evasão (15% e 70%), partes do dia.
- **Pendências:** Mills, Mead, Goffman, Elias e Bourdieu conferidos em resumo de busca ou pelo conhecimento geral.
- Enem: 2016-32, 2023-75, 2011-27, 2015-43, 2018-89 e 2011-2.

## Sociologia, Unidade 2: Os clássicos (`sociologia/classicos`)
Três capítulos. Experimentos novos: Se um parar, quem sente?; Máquina nova: quem fica com o tempo?
- **Cuidados:** Durkheim deixou de usar “mecânica” e “orgânica” depois de 1893 (Unesp); Weber apontou afinidade, e não causa única, entre protestantismo e capitalismo; “jaula de ferro” com a tradução mais fiel.
- **Críticas apresentadas:** à teoria do valor-trabalho, às duas classes, às revoluções, à visão de coesão e à tese da ética protestante.
- **Contas refeitas por script:** mais-valia (500%, 150%, 433%), taxas de brigas (4 e 10 por mil) e de furtos (3 e 2 por mil), jornada com máquina nova.
- **Pendência:** trechos do Manifesto em tradução nossa; conferir em edição impressa.
- Enem: 2019-51, 2019-71, 2011-30, 2015-40 e 2020-63.

## Sociologia, Unidade 3: Cultura (`sociologia/cultura`)
Três capítulos. Experimentos novos: De onde veio o café da manhã?; Quem é Raimunda?; A bolha: o que o algoritmo mostra.
- **Temas controversos, com as correntes:** relativismo e direitos humanos; apropriação cultural; invenção do Nordeste (tese de Durval Muniz e críticas); política de identidade; regulação das redes.
- **Cuidado principal:** a “bolha de filtro” é apresentada como hipótese. A revisão do Reuters Institute e da Royal Society (2022) encontrou câmaras de eco menos comuns do que se supõe, e outros estudos divergem. O experimento avisa que exagera de propósito.
- **Dados com fonte:** Censo 2022 (391 etnias e 295 línguas indígenas; 305 e 274 em 2010); TIC Kids Online 2025 (65% usaram IA generativa); registros do Iphan (2018 e 2021).
- **Contas refeitas por script:** aumento de 28% nas etnias, anúncios (R$ 262,80 por ano; 1 095 h), partes de 50 e de 40 vídeos.
- **Pendências:** origem das plantas do experimento, obras de 1919 e Congresso de 1926, Canclini, Hobsbawm, Hall (Estudos Culturais), Benjamin e Nancy Fraser pelo conhecimento geral; Montaigne em tradução nossa.
- Enem: 2014-8, 2017-58, 2016-44, 2022-90, 2017-89 e 2023-55.

## Sociologia, Unidade 4: Desigualdades (`sociologia/desigualdade`)
Quatro capítulos. Experimentos novos: Quantas gerações até a média?; Onde passa a linha da pobreza?; Uma barreira em cada porta; A semana de 168 horas.
- **Corrigido na revisão:** duração da escravidão (“mais de três séculos”); decisão do caso General Motors descrita com mais exatidão; desafio da linha da pobreza, com uma só resposta (650 reais).
- **Corrigido no app:** o experimento antigo sobre racismo dizia que a diferença de 40% valia “mesmo com escolaridade semelhante”. Esse número é a média geral; entre pessoas de mesma escolaridade, a diferença diminui e continua.
- **Modelo conferido:** o experimento das gerações reproduz a simulação da OCDE (2018): persistência de 70% dá 9 gerações, e de 20%, 2.
- **Dados com fonte:** SIS 2025 (23,1%, 28,7%, 3,5% e 10,0%), PNAD (Gini de 0,545 em 2018 e 0,506 em 2024; 13,4 vezes), IBGE 2026 (rendimento por hora por cor ou raça), Atlas da Violência 2026 (77% e 2,7 vezes), PNAD 2022 (21,3 h e 11,7 h), Transparência Salarial (20,9% e 73,2%). A PNAD divulgada em 2026 revisou o Gini de 2024 para 0,504, segundo uma tabela lida só em resumo: conferir.
- **Temas controversos, com as correntes:** função da desigualdade, meritocracia, racismo estrutural, cotas, causas da diferença salarial.
- **Contas refeitas por script:** gerações (225 anos), renda por pessoa (660 e 450), média e mediana, 69% e 41%, 0,9 à quarta (66%), horas (499,2) e valor (R$ 11 076).
- **Pendências:** datas de 1951, 1962, 1978, 2013 e 2015 e da Frente Negra (1936 e 1937), Davis e Moore, Sen, Beauvoir e Gonzalez pelo conhecimento geral.
- Enem: 2017-19, 2021-65, 2020-64, 2021-47, 2011-32, 2017-47, 2021-66, 2017-74, 2020-48 e 2023-60.

## Sociologia, Unidade 5: Trabalho e consumo (`sociologia/trabalho`)
Três capítulos. Experimentos novos: Estoque cheio ou na medida?; O dinheiro que fica na vila; Consertar ou trocar?.
- **Corrigido na revisão:** duração da escravidão; retirado o percentual de informalidade nos aplicativos, que não foi possível confirmar; milhar com espaço no experimento das fábricas.
- **Dados com fonte:** PNAD Contínua sobre plataformas (3º trimestre de 2024: 1,7 milhão, R$ 2 996 e R$ 2 875, 44,8 h e 39,3 h, 8,3% a menos por hora), desocupação de 5,6% e informalidade de 38,1% em 2025 (IBGE); Global E-waste Monitor 2024; Peic de maio de 2026 (81,6% e 29,9%); Lei 15.068/2024; Banco Palmas (1998).
- **Contas refeitas por script:** ganho de Davi (R$ 14 por hora, R$ 3 311), preço de empate (R$ 14, R$ 17 e R$ 13), sobras, soma das vendas (R$ 1 875), custo por ano de uso, desconto de 15%.
- **Temas controversos, com as correntes:** vínculo nas plataformas, alcance da economia solidária, responsabilidade do consumidor.
- **Pendências:** datas de Taylor, Ford, CLT, Veblen (1899), Baudrillard (1970) e do cartel das lâmpadas (1924), e a proporção da informalidade no Ceará, pelo conhecimento geral ou só em resumo.
- Enem: 2013-16, 2023-61, 2012-27, 2014-7, 2021-57 e 2021-50.

## Sociologia, Unidade 6: Cidadania e Estado (`sociologia/cidadania`)
Cinco capítulos. Experimentos novos: Do voto à cadeira: como se elegem os deputados; Quem segura quem?; A fila do voto; Quantos precisam começar?; Para todos ou para os mais pobres?; Número ou taxa?.
- **Modelos conferidos:** as cadeiras seguem quociente eleitoral, quociente partidário e maior média, com desempate pela votação. O texto avisa das votações mínimas (10%, 80% e 20%) e da decisão do Supremo de 2024. A mobilização usa limiares em sequência: 9 iniciadores, e não 8, levam os 40 à rua.
- **Dados com fonte:** 20º Anuário de Segurança Pública (2025: 40 775 mortes, 19,1 por 100 mil, 79,7% negros, 90,8% homens, 1 571 feminicídios, 6 602 mortes por policiais); FAO 2025; Bolsa Família (R$ 218, 18,8 milhões de famílias em janeiro de 2026); participação eleitoral em 1881 e 1930 (Jairo Nicolau).
- **Contas refeitas por script:** 5, 2 e 1 cadeiras; benefício de R$ 800; limite de R$ 872; taxas de 20, 30 e 50 por 100 mil.
- **Temas controversos, com as correntes:** natureza do Estado, democracia minimalista e participativa, ocupações e bloqueios, transferência de renda, letalidade policial, universalidade dos direitos humanos.
- **Pendências:** participação em 1945 (13%) e em 1989 (50%), história de Jaguaribara, datas do caso Maria da Penha, Galtung, Bourdieu, Clastres e Wanderley Guilherme dos Santos pelo conhecimento geral. O reajuste do Bolsa Família em setembro de 2026 apareceu só na imprensa: conferir.
- Enem: 2022-71, 2018-48, 2016-24, 2018-78, 2019-66, 2015-25, 2013-106, 2014-30, 2020-73, 2012-3 e 2023-69.

## Sociologia, Unidade 7: Brasil e sociedade contemporânea (`sociologia/brasil`)
Dois capítulos. Experimentos novos: Que óculos serve para esta cena?; Derrube um nó da rede.
- **Corrigido na revisão:** a questão sobre nepotismo tratava de secretarias, caso em que a proibição tem exceções; passou a falar de cargos de confiança.
- **Modelo conferido:** a rede calcula o maior grupo ligado depois da retirada, um a um, dos nós com mais ligações.
- **Dados com fonte:** TIC Domicílios 2025 (85% de usuários; 77% no campo; só pelo celular: 5%, 67% e 87%, conforme a classe).
- **Temas controversos, com as correntes:** Freyre e o mito da democracia racial, patrimonialismo, críticas a Bauman e a Beck.
- **Pendências:** as obras dos intérpretes foram apresentadas pelo conhecimento geral, sem consulta aos livros.
- Enem: 2015-14, 2018-9, 2018-70 e 2022-51.

## Inglês, Unidade 1: Estratégias e vocabulário (`ingles/reading`)
Três capítulos. Experimentos novos: Que palavras carregam a ideia?; Confie no contexto; Monte a palavra.
- **Textos em inglês:** escritos para o livro (cisterna, carta da universitária, oficina de consertos), com trechos marcados em `lang="en"` para o leitor de tela. Os do Enem foram copiados do caderno oficial.
- **Corrigido na revisão:** exemplo de *-ed* como adjetivo (usava *broken*, que é irregular); fonte da questão de 2018 conferida na imagem do caderno; tabela de falsos cognatos que passava da tela do celular.
- **Simplificação avisada:** nem toda combinação de peças existe; o experimento responde "não se usa".
- **Dados com fonte:** origem do vocabulário (Finkenstaedt e Wolff, 1973: 29% latim, 29% francês, 26% germânicas), lido em resumo de busca.
- **Pendências:** dados das cisternas (16 mil litros, 2003) pelo conhecimento geral.
- Enem: 2018-1, 2016-91, 2013-92, 2017-2, 2016-95 e 2022-4.

## Inglês, Unidade 2: Gramática em contexto (7 capítulos, revisado por IA)
- **Conteúdo**: tempos simples; contínuos e perfeitos; pronomes; modais; phrasal verbs e expressões; conectivos e condicionais; passiva e discurso indireto. Textos em inglês escritos para o livro. 7 experimentos novos.
- **Enem**: 2012 (93), 2013 (91), 2014 (91), 2015 (91 e 94), 2017 (1 e 4), 2019 (1, 2 e 4), 2021 (1 e 3, lidas na imagem da prova), 2022 (1 e 2). Textos conferidos no caderno do Inep.
- **Corrigido na revisão**: ampliados os 7 capítulos (perguntas com who/what, used to, have been + -ing, mine/one, modais com passado, conectivo implícito, perguntas indiretas).
- **Pendência**: a gramática foi escrita por conhecimento geral; nenhum livro foi consultado.

## Inglês, Unidade 3: Gêneros textuais (4 capítulos, revisado por IA)
- **Conteúdo**: notícias, anúncios e redes; charges, cartuns e campanhas; rótulos, instruções e infográficos; poemas e canções. 4 experimentos novos. Poema de Emily Dickinson em domínio público, na versão de 1891.
- **Enem**: 2010 (91 e 94), 2012 (92), 2014 (93), 2016 (92), 2018 (2), 2020 (4), 2021 (4). As descrições de cartuns e cartazes, entre colchetes, são nossas e estão avisadas.
- **Pendências**: rótulos e anúncios são fictícios, avisados; o poema foi conferido em resumo de busca; uso mundial da água (70, 19 e 11%) são valores aproximados da FAO, a conferir na Aquastat.

## Inglês, Unidade 4: Inglês e sociedade (2 capítulos, revisado por IA)
- **Conteúdo**: o inglês no mundo (poder, variedades, estrangeirismos) e temas globais (campo lexical, enquadramento, fato e opinião). 2 experimentos novos.
- **Enem**: 2012 (91), 2014 (95), 2018 (3), 2023 (3).
- **Temas controversos**: língua franca como ponte ou imperialismo linguístico; estrangeirismos; nomes dados a migrantes. Apresentadas as posições.
- **Pendências**: número de falantes conferido em resumo de busca; os três círculos de Kachru e a história da expansão, por conhecimento geral.

## Espanhol, Unidades 1 a 4 (14 capítulos, revisado por IA)
- **Conteúdo**: O espanhol no mundo (1); Primeiros passos (7); Português e espanhol: diferenças (2); Leitura em espanhol (4). 6 experimentos novos. Textos em espanhol escritos para o livro; poemas de José Martí (1891) e Rubén Darío (1905) em domínio público.
- **Enem** (texto do banco comparado por script com o caderno do Inep; erros de digitalização corrigidos): 2010 (91, 94), 2011 (92), 2012 (91, 92, 93), 2013 (95), 2014 (93, 94, 95), 2015 (91, 92, 94, 95), 2016 (91, 92, 94), 2017 (1, 2, 3, 5), 2019 (3, 4, 5), 2020 (1, 2), 2022 (2, 3).
- **Corrigido na revisão**: exemplo de vosotros trocado de Sevilha (onde se usa muito ustedes) para Valladolid; lista de heterotônicos refeita (democracia, gaucho, elogio); resoluções do Enem 2017-1, 2020-2 e 2012-93 refeitas depois da leitura do texto completo.
- **Simplificações avisadas**: sons aproximados com o português do Brasil; divisão entre hice e he hecho.
- **Temas controversos**: linguagem inclusiva; causas da desigualdade na América Latina; número de desaparecidos argentinos (com a fonte de cada número).
- **Pendências**: gramática e história literária por conhecimento geral; número de falantes (Instituto Cervantes, 2025) conferido em resumo de busca; pontuação do poema de Martí varia entre edições.

## Artes, Unidades 1 a 5 (19 capítulos, revisado por IA)
- **Conteúdo**: Cor, forma e imagem (4); Técnicas e linguagens (3); Música (3); História da arte (5); Cultura popular, dança e teatro (4). 4 experimentos novos: ponto, linha e plano; a luz de Caravaggio e a de Monet; níveis, direções e tempos do movimento; do teatro grego ao palco de hoje.
- **Enem** (texto do banco comparado por script com o caderno do Inep): 35 questões, de 2009 a 2023. Erros de digitalização corrigidos em 2014-50, 2015-110, 2020-14, 2020-21, 2022-39 e 2022-79. As imagens das provas não são reproduzidas: aparecem descritas entre colchetes. A questão 2014-117 (xilogravura) aparece também em Português, no capítulo de cordel.
- **Corrigido na revisão**: resoluções de 2010-21 (ruínas de Canudos), 2022-79 (tamborete) e 2020-21 reescritas depois de reler o enunciado completo; desafios de patrimônio, cultura popular, dança e teatro ajustados às opções reais dos experimentos; anedota da loja vizinha à exposição de Warhol sem o preço, que varia conforme a fonte.
- **Simplificações avisadas**: datas de estilos são aproximadas; círculo cromático das tintas é o tradicional, diferente do das luzes.
- **Temas controversos**: função da arte rupestre; origem da palavra forró; grafite e pichação; rosto pintado nos reisados; vaquejada; repatriação de peças africanas e indígenas; elogio ou crítica na Pop Art.
- **Pendências**: datas, obras e biografias por conhecimento geral, sem livro consultado; número de etnias e línguas (IBGE, Censo 2022) e leis citadas não conferidos na página de origem nesta etapa.

## Educação Física, Unidades 1 a 5 (15 capítulos, revisado por IA)
- **Conteúdo**: Jogos, danças e lutas (3); Corpo e exercício (4); Saúde (3); Esportes e aventura (3); Corpo, esporte e sociedade (2). 2 experimentos novos: compressões no ritmo certo; três contra dois.
- **Enem** (texto do banco comparado por script com o caderno do Inep): 29 questões, de 2009 a 2023, incluídas as de outras provas que tratam do corpo (2009-176 e 2022-151, Matemática; 2012-96, 2015-78 e 2019-95, Ciências da Natureza). Erros de digitalização corrigidos em 2020-15, 2022-18, 2022-25 e 2023-40; figuras descritas entre colchetes depois de vistas no caderno.
- **Corrigido na revisão**: batida do baião harmonizada com o capítulo de Música (1, 4 e 7); citação da questão 2022-25; estatística sem fonte sobre carreira no futebol retirada; manchetes fictícias identificadas como tais; figuras com texto pequeno ou ambíguo refeitas.
- **Contas** recalculadas por script: frequência cardíaca, débito, gasto por MET, taxa de suor, alavanca da lombar, volume de treino, regra de Naismith, apostas.
- **Fontes**: OMS, Ministério da Saúde/OPAS, American Heart Association (2025) e Agência Gov consultadas por resumo de busca; páginas originais bloqueadas pela rede desta etapa.
- **Simplificações avisadas**: 220 − idade é média; carga no pescoço é modelo de computador; alavanca da lombar só com a carga; índice de cuidados na aventura é ilustrativo.
- **Temas controversos**: paradoxo da atividade física no trabalho; mochila e dor; atletas trans; jogos eletrônicos como esporte; esporte olímpico e liberdade no skate.
- **Pendências**: primeiros socorros e saúde merecem leitura de profissional da área; demais dados por conhecimento geral, sem livro consultado.

## Fotos reais
Regra aprovada pelo professor em janeiro de 2027: no máximo 1 ou 2 por capítulo, só quando a foto ensina o que o desenho não mostra. Só domínio público ou licença que permita uso comercial, com autor, ano, página de origem e licença na legenda. Arquivos em `conteudo/<disciplina>/<unidade>/fotos/`, webp de até 960 px.
Primeiras: Castanhão cheio, meridiano de Greenwich, mapa de Mercator e cultivo em curvas de nível (Cartografia); falha de San Andreas e monólitos de Quixadá (Geologia e relevo).
Biologia, uma foto em cada um de 11 capítulos: mitocôndrias, cloroplastos, hemácias e leucócitos, mitose em raiz de cebola, líquen, tentilhões de Galápagos, cromossomos humanos, estômato, *Aedes aegypti*, barbeiro e *Escherichia coli*.
Artes, acervos do Smithsonian (CC0): jardim de Hassam, vista em perspectiva de c. 1750, pescador de Hokusai, autorretrato de Henry Fitz Jr. (1839), disco de fenacistoscópio, fonógrafo de folha de estanho, autorretrato de Rembrandt (1633), máscara mende e máscara de nô.

## Sumário
- **Conferido por script**: os 396 experimentos aparecem uma vez cada; todo pré-requisito existe e nenhum depende de capítulo posterior da mesma disciplina; os códigos da BNCC existem na lista do app.
- **Conferido em fonte**: habilidades H1 a H30 e anexo de conteúdos, com a Matriz de Referência do Enem (Inep, consultada em 30/12/2026). Foram corrigidos os códigos de 26 capítulos e anotados 28 conteúdos que os títulos não mostravam.
- **Pendência**: comparar com o Documento Curricular Referencial do Ceará (site da Seduc com certificado vencido).
