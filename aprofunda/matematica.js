window.TEO=window.TEO||{};window.QN=window.QN||{};var TEO=window.TEO,QN=window.QN;
Object.assign(TEO,{
'cerca-do-rocado':{c:[
`O <b>perímetro</b> é o comprimento do contorno de uma figura: para um retângulo de lados a e b, <b>P = 2·(a + b)</b>. É o que interessa para calcular arame, cerca ou rodapé. A <b>área</b> mede a superfície: no retângulo, <b>A = a·b</b>. É o que interessa para plantio, adubo e preço da terra. Unidades: metros (m) para perímetro, metros quadrados (m²) para área; <b>1 hectare = 10 000 m²</b> (um quadrado de 100 m de lado).`,
`Perímetro e área não andam juntos: dois terrenos com o mesmo perímetro podem ter áreas bem diferentes. Entre todos os retângulos de mesmo perímetro, o <b>quadrado</b> é o de maior área. Por exemplo, com 200 m de cerca: 90 × 10 dá 900 m²; 60 × 40 dá 2 400 m²; 50 × 50 dá 2 500 m². Se um dos lados já está fechado (um muro, um rio), a melhor forma muda: com x nos lados e (C − 2x) na frente, a área A(x) = x·(C − 2x) é máxima quando x = C/4.`,
`Ao ampliar uma figura multiplicando todos os lados por k, o perímetro é multiplicado por <b>k</b> e a área por <b>k²</b>. Dobrar as medidas de um roçado dobra a cerca, mas quadruplica a área plantada. Para calcular o arame, multiplica-se o perímetro pelo número de fios e se arredonda <b>para cima</b> o número de rolos, porque não se compra “meio rolo”.`],
k:`P = 2(a + b); A = a·b; 1 ha = 10 000 m². Mesmo perímetro: o quadrado tem a maior área. Lados × k → perímetro × k, área × k².`,
x:[`Um roçado retangular tem 80 m por 50 m e será cercado com 4 fios de arame. Quantos rolos de 500 m são necessários? Qual a área em hectares? Com o mesmo arame, qual a área de um roçado quadrado?`,
`Perímetro: 2 · (80 + 50) = 260 m.`,
`Arame: 260 · 4 = 1 040 m, ou seja, 1 040/500 = 2,08 rolos: comprar 3 rolos.`,
`Área: 80 · 50 = 4 000 m² = 0,4 ha.`,
`Quadrado de mesmo perímetro: lado 260/4 = 65 m e área 65² = 4 225 m², 225 m² a mais com o mesmo arame.`],
d:`Na hora de cercar um roçado, o agricultor equilibra a área que quer plantar e o custo do arame e dos mourões. Aproveitar uma cerca já existente, um açude ou uma estrada como um dos lados economiza arame. O hectare e a tarefa (no Ceará, cerca de 3 025 m²) são as unidades usadas para medir terra.`,
r:[`Confundir área com perímetro.`,
`Esquecer de multiplicar pelo número de fios de arame.`,
`Arredondar para baixo o número de rolos.`,
`Achar que dobrar os lados dobra a área (ela quadruplica).`],
v:`O Enem cobra área e perímetro em terrenos, pisos, cercas e plantas de casas, conversão de unidades (m², ha, km²) e otimização (maior área com perímetro fixo). Vestibulares pedem também problemas de máximo com função quadrática.`}
});
Object.assign(QN,{
'cerca-do-rocado':[
[`<span class="tb">Um roçado retangular mede 80 m por 50 m e será cercado com 4 fios de arame. O arame é vendido em rolos de 500 m.</span>O número mínimo de rolos que o agricultor deve comprar é`,
[`3`,`2`,`1`,`4`,`9`],
`Perímetro: 2 · (80 + 50) = 260 m. Com 4 fios: 1 040 m. 1 040/500 = 2,08: são necessários 3 rolos, pois 2 rolos (1 000 m) não bastam.`],
[`<span class="tb">Um terreno retangular mede 80 m por 50 m. Lembre que 1 hectare equivale a 10 000 m².</span>A área desse terreno, em hectares, é`,
[`0,4 ha`,`4 ha`,`40 ha`,`0,04 ha`,`0,026 ha`],
`A = 80 · 50 = 4 000 m² = 4 000/10 000 = 0,4 ha. 0,026 ha viria de confundir com o perímetro (260 m).`],
[`<span class="tb">Com 260 m de cerca, um agricultor pode fazer um roçado retangular de 80 m por 50 m ou um roçado quadrado.</span>Em relação ao retangular, o roçado quadrado terá`,
[`225 m² a mais de área`,`a mesma área`,`225 m² a menos de área`,`30 m² a mais de área`,`o dobro da área`],
`Quadrado: lado 260/4 = 65 m, área 4 225 m². Retângulo: 4 000 m². Com o mesmo perímetro, o quadrado tem a maior área.`],
[`<span class="tb">Um agricultor resolveu dobrar o comprimento e a largura do seu roçado retangular.</span>Em relação ao roçado original, o perímetro e a área ficam, respectivamente,`,
[`2 vezes e 4 vezes maiores`,`2 vezes e 2 vezes maiores`,`4 vezes e 2 vezes maiores`,`4 vezes e 4 vezes maiores`,`iguais e 4 vezes maiores`],
`Multiplicando as dimensões por 2, o perímetro (soma de lados) fica 2 vezes maior e a área (produto de lados) fica 2² = 4 vezes maior.`],
[`<span class="tb">Um agricultor tem 100 m de tela para cercar um canteiro retangular encostado num muro. O muro forma um dos lados, que não precisa de tela.</span>A maior área possível para o canteiro é`,
[`1 250 m²`,`625 m²`,`2 500 m²`,`1 000 m²`,`833 m²`],
`Com x nos dois lados perpendiculares ao muro e 100 − 2x na frente: A(x) = x·(100 − 2x). O máximo ocorre em x = 25 m, frente 50 m: A = 1 250 m². Um quadrado de 25 m (625 m²) desperdiçaria tela.`]]
});
Object.assign(TEO,{
'agua-do-rebanho':{c:[
`Duas grandezas são <b>inversamente proporcionais</b> quando, multiplicando uma por um número, a outra fica dividida pelo mesmo número; o <b>produto</b> delas é constante. Com uma quantidade fixa de água, o consumo diário (C) e o número de dias (D) que ela dura obedecem a <b>C · D = Volume</b>: dobrando o consumo, a água dura metade do tempo.`,
`Para calcular a duração, soma-se o consumo de todos: pessoas (cerca de 20 L por dia para beber e cozinhar), cabras e ovelhas (cerca de 5 L), vacas (cerca de 50 L) e outros usos. Depois, <b>D = V/C</b>. Numa regra de três inversa, as setas apontam em sentidos opostos: se 5 pessoas consomem uma cisterna em 120 dias, 8 pessoas a consomem em 120 · 5/8 = 75 dias.`,
`O gráfico de dias em função do consumo é uma <b>hipérbole</b>: cai rápido no início e depois mais devagar. Reduzir o consumo em uma porcentagem não aumenta os dias na mesma porcentagem: com 20% a menos de consumo (fator 0,8), os dias são multiplicados por 1/0,8 = 1,25, ou seja, 25% a mais.`],
k:`Inversamente proporcionais: produto constante (consumo × dias = volume). D = V/C. Regra de três inversa. Consumo × 0,8 → dias × 1,25.`,
x:[`Uma cisterna de 16 000 L abastece 4 pessoas (20 L/dia cada) e 10 cabras (5 L/dia cada). Quantos dias a água dura?`,
`Consumo das pessoas: 4 · 20 = 80 L/dia.`,
`Consumo das cabras: 10 · 5 = 50 L/dia.`,
`Total: 130 L/dia.`,
`Duração: 16 000/130 ≈ 123 dias, cerca de 4 meses. Só com as pessoas, seriam 200 dias.`],
d:`A cisterna de 16 mil litros, do programa Um Milhão de Cisternas, foi pensada para garantir água de beber e cozinhar a uma família de cerca de 5 pessoas durante os 8 meses de estiagem. Usar essa água para os animais ou para lavar roupa encurta muito a duração; por isso existem as cisternas de produção (de 52 mil litros) e os barreiros.`,
r:[`Fazer regra de três direta em uma situação inversa.`,
`Esquecer de somar o consumo dos animais.`,
`Achar que reduzir o consumo em 20% aumenta os dias em 20%.`,
`Misturar litros por dia com litros por mês.`],
v:`O Enem cobra grandezas proporcionais em situações de consumo de água, ração e combustível, regra de três simples e composta e leitura de gráficos de proporcionalidade inversa. É um dos temas mais frequentes de Matemática.`}
});
Object.assign(QN,{
'agua-do-rebanho':[
[`<span class="tb">Uma família de 4 pessoas tem uma cisterna com 16 000 L de água, usada só para beber e cozinhar. Cada pessoa consome 20 L por dia.</span>A água da cisterna dura`,
[`200 dias`,`800 dias`,`50 dias`,`320 dias`,`4 000 dias`],
`Consumo diário: 4 · 20 = 80 L. Duração: 16 000/80 = 200 dias. Esquecer de multiplicar pelo número de pessoas daria 800 dias.`],
[`<span class="tb">A mesma cisterna de 16 000 L passa a abastecer também 10 cabras, que bebem 5 L por dia cada, além das 4 pessoas (20 L por dia cada).</span>A água passa a durar aproximadamente`,
[`123 dias`,`200 dias`,`320 dias`,`178 dias`,`64 dias`],
`Consumo: 80 + 50 = 130 L/dia. 16 000/130 ≈ 123 dias. As cabras reduziram a duração em cerca de 77 dias.`],
[`<span class="tb">Num assentamento, a água de um reservatório abastece 5 famílias por 120 dias. Outras 3 famílias, com o mesmo consumo, passam a usar o reservatório.</span>Mantido o consumo por família, a água durará`,
[`75 dias`,`192 dias`,`72 dias`,`200 dias`,`117 dias`],
`Número de famílias e dias são inversamente proporcionais: 5 · 120 = 8 · D, então D = 600/8 = 75 dias. Usar regra de três direta daria 192 dias.`],
[`<span class="tb">Considere uma cisterna com volume fixo de água. Um gráfico relaciona o consumo diário (eixo horizontal) com o número de dias que a água dura (eixo vertical).</span>A forma do gráfico é`,
[`um ramo de hipérbole, decrescente, pois o produto entre consumo e dias é constante`,`uma reta crescente que passa pela origem`,`uma reta horizontal`,`uma parábola com concavidade para cima`,`uma reta decrescente que corta os dois eixos`],
`D = V/C é uma relação de proporcionalidade inversa: o gráfico é uma hipérbole. Não corta os eixos, pois nem o consumo nem os dias podem ser zero.`],
[`<span class="tb">Uma família resolve reduzir em 20% o consumo diário de água da cisterna.</span>Com essa medida, o número de dias que a água dura aumenta`,
[`25%`,`20%`,`80%`,`120%`,`40%`],
`Novo consumo: 0,8·C. Novos dias: V/(0,8·C) = 1,25·(V/C). O aumento é de 25%, e não de 20%, porque as grandezas são inversamente proporcionais.`]]
});
Object.assign(TEO,{
'feira-ou-atravessador':{c:[
`<b>Porcentagem</b> é uma razão com denominador 100: 40% = 40/100 = 0,40. Calcular x% de um valor é multiplicá-lo por x/100. Um <b>aumento de x%</b> equivale a multiplicar por <b>(1 + x/100)</b>; um <b>desconto de x%</b>, a multiplicar por <b>(1 − x/100)</b>. Se o atravessador paga 40% a menos que a feira, ele paga 60% do preço da feira: fator 0,60.`,
`A <b>variação percentual</b> entre dois valores é (novo − antigo)/antigo × 100. A referência importa: de R$ 5 para R$ 6 é um aumento de 20% (1/5), mas de R$ 6 para R$ 5 é uma queda de cerca de 16,7% (1/6). Ao comparar duas opções de venda, calcula-se o resultado líquido de cada uma (receita menos custos) e depois a diferença.`,
`Variações percentuais <b>sucessivas</b> se multiplicam, não se somam. Um aumento de 25% seguido de um desconto de 20% dá 1,25 · 0,80 = 1,00: volta ao preço original. Dois descontos seguidos de 10% dão 0,9 · 0,9 = 0,81, ou seja, 19% de desconto, e não 20%.`],
k:`Aumento de x%: × (1 + x/100). Desconto de x%: × (1 − x/100). Variação percentual = (novo − antigo)/antigo. Percentuais sucessivos se multiplicam.`,
x:[`Uma agricultora tem 500 kg de feijão. Na feira, vende a R$ 8/kg, com R$ 300 de custo (frete, banca). O atravessador paga 40% a menos, sem custo. Qual a melhor opção e quanto a mais ela ganha?`,
`Feira: 500 · 8 = R$ 4 000; líquido: 4 000 − 300 = R$ 3 700.`,
`Atravessador: preço 8 · 0,60 = R$ 4,80/kg; receita 500 · 4,80 = R$ 2 400.`,
`Diferença: 3 700 − 2 400 = R$ 1 300.`,
`Em porcentagem: 1 300/2 400 ≈ 54% a mais vendendo na feira.`],
d:`As feiras da agricultura familiar, as cooperativas e programas públicos de compra (como o PAA e a merenda escolar, o PNAE) existem para que o produtor venda com preço melhor, sem depender só do atravessador. Fazer as contas, incluindo frete e tempo, ajuda a decidir onde vender.`,
r:[`Somar porcentagens sucessivas em vez de multiplicar os fatores.`,
`Usar a referência errada na variação percentual.`,
`Esquecer os custos ao comparar as opções.`,
`Confundir “40% a menos” com “40% do preço”.`],
v:`Porcentagem é o conteúdo mais cobrado do Enem: aumentos e descontos, juros, impostos, gráficos com porcentagens, variações relativas e absolutas. Vestibulares pedem aumentos e descontos sucessivos e problemas de lucro.`}
});
Object.assign(QN,{
'feira-ou-atravessador':[
[`<span class="tb">Uma agricultora tem 500 kg de feijão. Na feira, vende a R$ 8,00 o quilo, mas gasta R$ 300,00 com frete e banca. Um atravessador compra tudo na roça, pagando 40% a menos que o preço da feira, sem custos para ela.</span>Vendendo na feira, ela obtém, em relação à venda ao atravessador, um valor líquido maior em aproximadamente`,
[`54%`,`40%`,`67%`,`35%`,`13%`],
`Feira: 4 000 − 300 = R$ 3 700. Atravessador: 500 · 4,80 = R$ 2 400. Diferença: R$ 1 300, que é 1 300/2 400 ≈ 54% de R$ 2 400.`],
[`<span class="tb">Na alta da safra, o preço do quilo do queijo subiu 25%. Semanas depois, caiu 20%.</span>Em relação ao preço inicial, o preço final ficou`,
[`igual`,`5% maior`,`5% menor`,`45% maior`,`2,5% menor`],
`Fatores: 1,25 · 0,80 = 1,00. As variações percentuais se multiplicam, e o preço voltou ao valor inicial.`],
[`<span class="tb">O preço do quilo do milho passou de R$ 5,00 para R$ 6,00 e, no mês seguinte, voltou para R$ 5,00.</span>As variações percentuais foram, respectivamente,`,
[`aumento de 20% e redução de cerca de 16,7%`,`aumento de 20% e redução de 20%`,`aumento de 16,7% e redução de 20%`,`aumento de 1% e redução de 1%`,`aumento de 10% e redução de 10%`],
`Aumento: 1/5 = 20%. Redução: 1/6 ≈ 16,7%, porque a base de comparação passou a ser R$ 6,00.`],
[`<span class="tb">Uma loja de produtos agropecuários dá 10% de desconto à vista e, numa promoção, mais 10% sobre o preço já descontado.</span>O desconto total em relação ao preço original é`,
[`19%`,`20%`,`11%`,`10%`,`21%`],
`0,90 · 0,90 = 0,81: paga-se 81% do preço, um desconto de 19%. O segundo desconto incide sobre um valor já menor.`],
[`<span class="tb">Uma cooperativa compra mel a R$ 20,00 o litro e revende a R$ 26,00.</span>O lucro, em porcentagem sobre o preço de compra, é`,
[`30%`,`23%`,`6%`,`26%`,`130%`],
`Lucro: 26 − 20 = R$ 6,00. Sobre o custo: 6/20 = 30%. Sobre o preço de venda seria 6/26 ≈ 23%, outra referência.`]]
});
Object.assign(TEO,{
'financiamento':{c:[
`<b>Juros</b> são a remuneração pelo uso do dinheiro ao longo do tempo. O valor inicial é o <b>capital</b> (C), a <b>taxa</b> (i) é a porcentagem por período e o <b>montante</b> (M) é o valor final. Nos <b>juros simples</b>, os juros de cada período são calculados sempre sobre o capital inicial: J = C·i·n e <b>M = C·(1 + i·n)</b>. O montante cresce de forma <b>linear</b> (uma reta).`,
`Nos <b>juros compostos</b>, os juros de cada período são somados ao saldo e passam a render juros também (“juros sobre juros”): <b>M = C·(1 + i)ⁿ</b>. O montante cresce de forma <b>exponencial</b>. No primeiro período, simples e compostos dão o mesmo valor; depois, o composto fica cada vez maior. É o regime usado por bancos, financiamentos, cartões de crédito e poupança.`,
`A taxa e o tempo precisam estar na <b>mesma unidade</b> (taxa ao ano com tempo em anos). Para descobrir a taxa composta, isola-se: (1 + i)ⁿ = M/C. Para saber em quanto tempo uma dívida dobra, procura-se n com (1 + i)ⁿ = 2 (com logaritmos, ou testando valores): a 10% ao ano, entre 7 e 8 anos.`],
k:`Simples: M = C(1 + i·n), linear. Compostos: M = C(1 + i)ⁿ, exponencial, “juros sobre juros”. Taxa e tempo na mesma unidade.`,
x:[`Um agricultor financia R$ 10 000 para comprar uma bomba, a 10% ao ano, para pagar tudo em 3 anos. Quanto pagaria em juros simples e em juros compostos?`,
`Simples: M = 10 000 · (1 + 0,10 · 3) = 10 000 · 1,3 = R$ 13 000.`,
`Compostos: M = 10 000 · 1,1³ = 10 000 · 1,331 = R$ 13 310.`,
`Diferença: R$ 310. No 1º ano os dois dão R$ 11 000; a diferença nasce dos juros sobre juros.`,
`Em 10 anos, a diferença seria bem maior: simples R$ 20 000; compostos cerca de R$ 25 937.`],
d:`Linhas de crédito rural como o Pronaf têm juros bem menores que os de bancos comuns e do cartão de crédito. Antes de financiar uma bomba, um trator ou uma cisterna, vale comparar a taxa, o prazo e o valor total pago, e não só o valor da parcela.`,
r:[`Usar a fórmula de juros simples quando o banco cobra compostos.`,
`Usar taxa anual com tempo em meses.`,
`Escrever a taxa 10% como 10 em vez de 0,10 na fórmula.`,
`Achar que, em juros compostos, a dívida dobra em 10 anos a 10% ao ano (dobra em cerca de 7 anos).`],
v:`O Enem cobra juros simples e compostos, comparação de planos de pagamento, crescimento linear × exponencial e gráficos. Vestibulares pedem cálculo de taxa, de tempo (com logaritmos) e de montante.`}
});
Object.assign(QN,{
'financiamento':[
[`<span class="tb">Um agricultor pega emprestados R$ 10 000,00 para comprar uma bomba d’água, a uma taxa de 10% ao ano, e vai pagar tudo de uma vez ao fim de 3 anos.</span>Os montantes a pagar no regime de juros simples e no de juros compostos são, respectivamente,`,
[`R$ 13 000,00 e R$ 13 310,00`,`R$ 13 310,00 e R$ 13 000,00`,`R$ 13 000,00 e R$ 13 000,00`,`R$ 3 000,00 e R$ 3 310,00`,`R$ 10 300,00 e R$ 10 331,00`],
`Simples: 10 000 · (1 + 0,3) = 13 000. Compostos: 10 000 · 1,1³ = 13 310. Os valores R$ 3 000 e R$ 3 310 são só os juros, e não o montante.`],
[`<span class="tb">Dois empréstimos de mesmo valor e mesma taxa anual são comparados ao longo do tempo: um em juros simples e outro em juros compostos.</span>Sobre os montantes, é correto afirmar que`,
[`são iguais ao fim do primeiro ano, e depois o de juros compostos fica cada vez maior que o de juros simples`,`o de juros simples é sempre maior`,`são sempre iguais`,`o de juros compostos é menor nos primeiros anos`,`a diferença entre eles diminui com o tempo`],
`No primeiro período, os juros incidem sobre o mesmo capital. A partir do segundo, nos compostos os juros incidem também sobre os juros anteriores, e a diferença cresce exponencialmente.`],
[`<span class="tb">Um gráfico mostra a evolução do montante de uma dívida em dois regimes: num deles, a curva é uma reta; no outro, uma curva que fica cada vez mais inclinada.</span>A reta e a curva correspondem, respectivamente, aos regimes de`,
[`juros simples (crescimento linear) e juros compostos (crescimento exponencial)`,`juros compostos e juros simples`,`desconto e juros simples`,`juros simples e desconto`,`inflação e juros simples`],
`M = C(1 + i·n) é função afim de n (reta). M = C(1 + i)ⁿ é função exponencial de n (curva cada vez mais inclinada para i > 0).`],
[`<span class="tb">Uma dívida de R$ 2 000,00, em juros compostos, chegou a R$ 2 420,00 em 2 anos, sem nenhum pagamento.</span>A taxa anual de juros foi de`,
[`10%`,`21%`,`10,5%`,`11%`,`5%`],
`(1 + i)² = 2 420/2 000 = 1,21, então 1 + i = 1,1 e i = 10% ao ano. Dividir os 21% de aumento por 2 (10,5%) seria raciocinar como juros simples.`],
[`<span class="tb">Uma dívida cresce a 10% ao ano, em juros compostos, sem pagamentos. Considere 1,1⁷ ≈ 1,95 e 1,1⁸ ≈ 2,14.</span>A dívida dobra de valor`,
[`entre o 7º e o 8º ano`,`no 10º ano`,`no 5º ano`,`no 20º ano`,`no 2º ano`],
`Procura-se n com 1,1ⁿ = 2. Como 1,1⁷ ≈ 1,95 < 2 < 2,14 ≈ 1,1⁸, a dívida dobra entre o 7º e o 8º ano. Em juros simples, dobraria no 10º ano.`]]
});
Object.assign(TEO,{
'chuvas':{c:[
`As <b>medidas de tendência central</b> resumem um conjunto de dados num único valor. A <b>média aritmética</b> é a soma dos valores dividida pela quantidade. A <b>mediana</b> é o valor central quando os dados estão em ordem crescente; com uma quantidade par de dados (como 12 meses), é a média dos dois valores centrais. A <b>moda</b> é o valor que mais se repete.`,
`A média é sensível a valores extremos (<b>outliers</b>): uma única chuvarada de 300 mm num mês puxa a média para cima, mas quase não muda a mediana. Num ano do semiárido, com vários meses sem chuva e poucos meses muito chuvosos, a média mensal pode ser bem maior que a mediana, e nenhum mês ter chovido “a média”.`,
`As <b>medidas de dispersão</b> mostram o quanto os dados se espalham. A <b>amplitude</b> é maior valor − menor valor. O <b>desvio padrão</b> mede a distância típica dos valores em relação à média: calcula-se a média dos quadrados dos desvios (a <b>variância</b>) e tira-se a raiz. Dois anos com a mesma chuva total (mesma média) podem ter desvios padrões muito diferentes: o ano com chuva concentrada em poucos meses tem desvio maior e é pior para a lavoura.`],
k:`Média = soma/quantidade. Mediana = valor do meio (dados em ordem). Moda = mais frequente. A média é afetada por extremos; a mediana não. Desvio padrão mede a dispersão.`,
x:[`As chuvas de um ano, em mm, de janeiro a dezembro, foram: 150, 180, 200, 155, 80, 40, 20, 10, 5, 0, 0, 0. Calcule a média, a mediana e a moda.`,
`Soma: 150 + 180 + 200 + 155 + 80 + 40 + 20 + 10 + 5 + 0 + 0 + 0 = 840 mm. Média: 840/12 = 70 mm.`,
`Em ordem: 0, 0, 0, 5, 10, 20, 40, 80, 150, 155, 180, 200.`,
`Mediana: média dos 6º e 7º valores, (20 + 40)/2 = 30 mm.`,
`Moda: 0 mm (aparece três vezes). Se março tivesse 300 mm a mais, a média subiria 25 mm, mas a mediana continuaria 30 mm.`],
d:`No sertão, a chuva se concentra de fevereiro a maio (a quadra chuvosa). A Funceme divulga a média histórica de cada município e classifica os anos como secos, normais ou chuvosos. Para o agricultor, importa tanto o total quanto a distribuição: veranicos (semanas sem chuva no meio da quadra) podem perder a safra mesmo num ano “na média”.`,
r:[`Calcular a mediana sem colocar os dados em ordem.`,
`Esquecer os meses com zero de chuva no cálculo da média.`,
`Achar que a média representa sempre um valor típico, mesmo com extremos.`,
`Confundir moda (mais frequente) com mediana (do meio).`],
v:`O Enem cobra muito média, mediana e moda em tabelas e gráficos (notas, salários, chuvas, produção), além de escolher a medida mais adequada e interpretar o desvio padrão. Vestibulares pedem cálculos de variância e desvio padrão.`}
});
Object.assign(QN,{
'chuvas':[
[`<span class="tb">Num município do sertão, as chuvas mensais de um ano, em milímetros, foram: 150, 180, 200, 155, 80, 40, 20, 10, 5, 0, 0, 0.</span>A média mensal de chuva nesse ano foi de`,
[`70 mm`,`93 mm`,`84 mm`,`30 mm`,`105 mm`],
`Soma: 840 mm. Média: 840/12 = 70 mm. Dividir só pelos 9 meses com chuva daria cerca de 93 mm, um erro comum.`],
[`<span class="tb">Considere as mesmas chuvas mensais: 150, 180, 200, 155, 80, 40, 20, 10, 5, 0, 0, 0 (em mm).</span>A mediana desses dados é`,
[`30 mm`,`70 mm`,`20 mm`,`40 mm`,`10 mm`],
`Em ordem: 0, 0, 0, 5, 10, 20, 40, 80, 150, 155, 180, 200. Com 12 valores, a mediana é a média do 6º e do 7º: (20 + 40)/2 = 30 mm.`],
[`<span class="tb">Num ano, uma chuva excepcional de 300 mm caiu num único dia de março, além das chuvas normais. As demais chuvas mensais não mudaram.</span>Em relação ao ano sem essa chuvarada, é correto afirmar que`,
[`a média mensal aumentou 25 mm, e a mediana praticamente não mudou`,`a média e a mediana aumentaram 25 mm`,`a mediana aumentou 300 mm`,`a média não mudou`,`a média e a mediana diminuíram`],
`A média aumenta 300/12 = 25 mm. A mediana depende da posição central dos dados: março já estava entre os maiores valores e continua lá, então o valor central não muda.`],
[`<span class="tb">Dois municípios tiveram a mesma chuva total no ano. No município A, choveu entre 60 e 80 mm em todos os meses da quadra chuvosa; no B, quase toda a chuva caiu em duas semanas.</span>Comparando os dados mensais da quadra chuvosa,`,
[`os dois têm a mesma média, mas o desvio padrão de B é maior`,`A tem média maior que B`,`B tem desvio padrão menor que A`,`as médias e os desvios padrões são iguais`,`não é possível comparar a dispersão`],
`Com o mesmo total e o mesmo número de meses, as médias são iguais. Em B, os valores se afastam muito da média (alguns muito altos, outros perto de zero): maior desvio padrão.`],
[`<span class="tb">Nas chuvas mensais 150, 180, 200, 155, 80, 40, 20, 10, 5, 0, 0, 0 (em mm),</span>a moda e a amplitude são, respectivamente,`,
[`0 mm e 200 mm`,`200 mm e 0 mm`,`70 mm e 200 mm`,`0 mm e 70 mm`,`30 mm e 195 mm`],
`O valor que mais se repete é 0 (três vezes). Amplitude: 200 − 0 = 200 mm.`]]
});
Object.assign(TEO,{
'volume-cisterna':{c:[
`O <b>volume</b> mede o espaço ocupado por um sólido. Para prismas e cilindros, <b>volume = área da base × altura</b>. A cisterna de placas tem forma de <b>cilindro</b>, com base circular de raio r: área da base π·r², então <b>V = π·r²·h</b>. Atenção ao <b>raio</b>, que é metade do diâmetro.`,
`Conversões: <b>1 m³ = 1 000 L</b> e 1 L = 1 dm³. Como o volume depende do quadrado do raio, dobrar o diâmetro multiplica o volume por 4, enquanto dobrar a altura só multiplica por 2. Por isso cisternas são mais largas do que altas: aumentar a largura rende mais água e a parede fica mais baixa e resistente.`,
`A chuva é medida em <b>milímetros</b>: 1 mm de chuva sobre 1 m² de área corresponde a <b>1 litro</b> de água (1 m² × 0,001 m = 0,001 m³). Assim, a água captada por um telhado é <b>litros = chuva (mm) × área (m²)</b>, multiplicada por um coeficiente de aproveitamento (perdas na calha e no primeiro descarte, em geral 80 a 90%). Para encher uma cisterna, a chuva necessária é <b>mm = litros ÷ área do telhado</b>.`],
k:`Cilindro: V = π·r²·h (r = diâmetro/2). 1 m³ = 1 000 L. 1 mm de chuva em 1 m² = 1 L. Chuva necessária = litros ÷ área.`,
x:[`Uma cisterna tem 3,4 m de diâmetro e 1,8 m de altura. Quantos litros cabem? Com um telhado de 50 m², quantos mm de chuva enchem a cisterna? (π ≈ 3,14)`,
`Raio: 3,4/2 = 1,7 m.`,
`V = 3,14 · 1,7² · 1,8 = 3,14 · 2,89 · 1,8 ≈ 16,3 m³ ≈ 16 300 L.`,
`Chuva necessária: 16 300/50 = 326 mm (sem perdas).`,
`Com 85% de aproveitamento: 326/0,85 ≈ 384 mm, valor alcançado em boa parte dos anos no sertão.`],
d:`A cisterna de placas de 16 mil litros, construída com a própria comunidade, transformou a vida no semiárido. Para enchê-la, além da chuva, importa a área do telhado e as calhas em bom estado. O primeiro descarte (as primeiras águas, que lavam o telhado) evita sujeira na água guardada.`,
r:[`Usar o diâmetro no lugar do raio.`,
`Esquecer de converter m³ em litros.`,
`Achar que 1 mm de chuva é pouca água: em 50 m², são 50 litros.`,
`Achar que dobrar o diâmetro dobra o volume.`],
v:`O Enem cobra volumes de cilindros, prismas e cones (caixas d’água, silos, latas), conversões de unidades (m³, L, mm de chuva) e a relação entre dimensões e volume. Vestibulares pedem também área lateral e semelhança de sólidos.`}
});
Object.assign(QN,{
'volume-cisterna':[
[`<span class="tb">Uma cisterna cilíndrica de placas tem 3 m de diâmetro interno e 2 m de altura útil. Use π = 3.</span>A capacidade da cisterna, em litros, é`,
[`13 500 L`,`54 000 L`,`18 000 L`,`9 000 L`,`13,5 L`],
`r = 1,5 m. V = 3 · 1,5² · 2 = 3 · 2,25 · 2 = 13,5 m³ = 13 500 L. Usar o diâmetro como raio daria 54 000 L.`],
[`<span class="tb">Uma família quer encher uma cisterna de 16 000 L só com a água de um telhado de 64 m². Considere que 1 mm de chuva sobre 1 m² fornece 1 L e despreze perdas.</span>A chuva mínima necessária no período é de`,
[`250 mm`,`1 024 mm`,`16 mm`,`25 mm`,`4 000 mm`],
`Chuva (mm) = litros/área = 16 000/64 = 250 mm.`],
[`<span class="tb">Um pedreiro pode aumentar a capacidade de uma cisterna cilíndrica dobrando o diâmetro ou dobrando a altura.</span>Comparando as duas opções, o volume fica`,
[`4 vezes maior dobrando o diâmetro e 2 vezes maior dobrando a altura`,`2 vezes maior nas duas opções`,`4 vezes maior nas duas opções`,`2 vezes maior dobrando o diâmetro e 4 vezes maior dobrando a altura`,`8 vezes maior dobrando o diâmetro`],
`V = π·r²·h. O raio aparece ao quadrado: dobrá-lo multiplica o volume por 4. A altura aparece com expoente 1: dobrá-la multiplica por 2.`],
[`<span class="tb">Num ano, choveu 500 mm num sítio. O telhado da casa tem 80 m², e 80% da água que cai sobre ele chega à cisterna.</span>O volume de água captado no ano foi de`,
[`32 000 L`,`40 000 L`,`320 L`,`50 000 L`,`3 200 L`],
`Água sobre o telhado: 500 · 80 = 40 000 L. Aproveitamento de 80%: 0,8 · 40 000 = 32 000 L.`],
[`<span class="tb">Num pluviômetro, a medida de 1 mm de chuva significa que, numa superfície plana e sem escoamento, a água acumulada teria 1 mm de altura.</span>Sobre 1 m² de terreno, 1 mm de chuva corresponde a`,
[`1 litro`,`1 mililitro`,`10 litros`,`100 litros`,`1 000 litros`],
`Volume = 1 m² · 0,001 m = 0,001 m³ = 1 dm³ = 1 litro.`]]
});
Object.assign(TEO,{
'aluguel-trator':{c:[
`Uma <b>função afim</b> (ou do 1º grau) tem a forma <b>f(x) = a·x + b</b>. O número <b>b</b> é o <b>valor inicial</b> (o valor quando x = 0, uma taxa fixa) e <b>a</b> é a <b>taxa de variação</b> (quanto f aumenta a cada unidade de x, como o preço por hora). Seu gráfico é uma <b>reta</b>: b é onde ela corta o eixo vertical e a é a sua inclinação (coeficiente angular).`,
`Se a > 0, a função é crescente; se a < 0, decrescente; se a = 0, constante. Dados dois pontos (x₁, y₁) e (x₂, y₂) da reta, <b>a = (y₂ − y₁)/(x₂ − x₁)</b>, e b se obtém substituindo um dos pontos. A <b>raiz</b> (ou zero) é o valor de x em que f(x) = 0.`,
`Para comparar duas propostas, como dois tratores com preços diferentes, escreve-se uma função para cada uma. O <b>ponto de empate</b> é onde as retas se cruzam: basta igualar as funções e resolver. Antes do cruzamento, é mais barata a proposta com menor valor inicial; depois, a de menor preço por hora (menor inclinação).`],
k:`f(x) = a·x + b: b = valor fixo (corta o eixo y), a = taxa por unidade (inclinação). a = Δy/Δx. Empate entre propostas: igualar as funções.`,
x:[`O trator A cobra R$ 200 de deslocamento mais R$ 100 por hora. O trator B não cobra deslocamento, mas cobra R$ 140 por hora. A partir de quantas horas o A compensa?`,
`Funções: A(x) = 100x + 200; B(x) = 140x.`,
`Empate: 100x + 200 = 140x, então 40x = 200 e x = 5 horas (R$ 700 nos dois).`,
`Para 3 horas: A = R$ 500; B = R$ 420 (B é mais barato).`,
`Para 8 horas: A = R$ 1 000; B = R$ 1 120 (A é mais barato). O A compensa acima de 5 horas.`],
d:`Aluguel de trator, frete de caminhão, corrida de mototáxi, conta de água com taxa mínima e plano de celular são funções afins: uma parte fixa e uma parte que depende do uso. Fazer a conta evita escolher a proposta que parece barata, mas sai cara para o serviço que se precisa.`,
r:[`Trocar os papéis de a (taxa) e b (valor fixo).`,
`Achar que a proposta com menor preço por hora é sempre a melhor.`,
`Confundir o valor de x no empate com o valor da conta no empate.`,
`Calcular a inclinação dividindo Δx por Δy.`],
v:`O Enem cobra muito a função afim em tarifas, planos, aluguéis, comparação de propostas e leitura de gráficos com retas. Vestibulares pedem determinar a função a partir de pontos e resolver inequações do 1º grau.`}
});
Object.assign(QN,{
'aluguel-trator':[
[`<span class="tb">Para arar um roçado, o trator A cobra R$ 200,00 de deslocamento mais R$ 100,00 por hora; o trator B não cobra deslocamento, mas cobra R$ 140,00 por hora.</span>O número de horas de serviço para o qual os dois custam o mesmo valor é`,
[`5 horas`,`2 horas`,`1,4 hora`,`7 horas`,`10 horas`],
`100x + 200 = 140x, então 40x = 200 e x = 5 horas. Nesse ponto, os dois custam R$ 700,00.`],
[`<span class="tb">Com os mesmos preços (A: R$ 200 + R$ 100 por hora; B: R$ 140 por hora), um agricultor precisa de 8 horas de serviço.</span>A opção mais barata e a economia obtida são`,
[`trator A, com economia de R$ 120,00`,`trator B, com economia de R$ 120,00`,`trator A, com economia de R$ 40,00`,`os dois custam o mesmo`,`trator B, com economia de R$ 320,00`],
`A: 200 + 800 = R$ 1 000. B: 1 120. Acima de 5 horas, o trator A, com hora mais barata, compensa a taxa fixa.`],
[`<span class="tb">O custo do aluguel de uma máquina, em reais, é dado por C(x) = 80x + 150, em que x é o número de horas.</span>Nessa função, os números 80 e 150 representam, respectivamente,`,
[`o preço por hora e o valor fixo cobrado`,`o valor fixo e o preço por hora`,`o número de horas e o custo total`,`o custo total e o preço por hora`,`a raiz da função e o valor máximo`],
`Na função afim f(x) = ax + b, a (80) é a taxa de variação: cada hora acrescenta R$ 80. b (150) é o valor quando x = 0: a parte fixa.`],
[`<span class="tb">Num gráfico do custo em função das horas de serviço, a reta de um trator corta o eixo vertical no ponto (0; 120) e passa pelo ponto (4; 520).</span>A função que representa esse custo é`,
[`C(x) = 100x + 120`,`C(x) = 120x + 100`,`C(x) = 130x`,`C(x) = 520x + 120`,`C(x) = 100x + 520`],
`b = 120 (valor em x = 0). a = (520 − 120)/(4 − 0) = 100. Logo, C(x) = 100x + 120.`],
[`<span class="tb">Uma tabela mostra o valor cobrado por um carro de frete: 2 km, R$ 320; 5 km, R$ 620. O valor varia de forma afim com a distância.</span>O valor cobrado por um frete de 10 km é`,
[`R$ 1 120,00`,`R$ 1 240,00`,`R$ 1 600,00`,`R$ 1 000,00`,`R$ 920,00`],
`a = (620 − 320)/(5 − 2) = 100 por km. b = 320 − 2·100 = 120. f(10) = 100·10 + 120 = R$ 1 120. Supor proporcionalidade direta (2 · 620) daria R$ 1 240.`]]
});
Object.assign(TEO,{
'preco-do-queijo':{c:[
`Uma <b>função quadrática</b> tem a forma <b>f(x) = a·x² + b·x + c</b>, com a ≠ 0. Seu gráfico é uma <b>parábola</b>: com <b>a < 0</b>, a concavidade é para baixo e a função tem um <b>valor máximo</b>; com a > 0, para cima, com valor mínimo. Os pontos em que a parábola corta o eixo x são as <b>raízes</b>, obtidas pela fórmula de Bhaskara ou por fatoração.`,
`O ponto mais alto (ou mais baixo) é o <b>vértice</b>: <b>x<sub>v</sub> = −b/(2a)</b> e <b>y<sub>v</sub> = f(x<sub>v</sub>)</b> (ou −Δ/(4a)). Como a parábola é simétrica, o vértice fica <b>exatamente no meio das duas raízes</b>: x<sub>v</sub> = (x₁ + x₂)/2.`,
`Em problemas de lucro: quanto maior o preço p, mais se ganha por quilo, mas menos se vende. Se a queijeira vende 120 − 2p quilos por semana e o custo é c por quilo, o lucro é <b>L(p) = (p − c)·(120 − 2p)</b>. As raízes são p = c (lucro zero por quilo) e p = 60 (ninguém compra). O lucro máximo está no meio: <b>p = (c + 60)/2</b>. Preço baixo demais ou alto demais dá menos lucro.`],
k:`Parábola com a < 0: máximo no vértice. x<sub>v</sub> = −b/(2a) = média das raízes. Lucro = (preço − custo) × quantidade vendida.`,
x:[`Com custo de R$ 20 por quilo e vendas de 120 − 2p quilos por semana, qual preço dá o maior lucro? Quanto é esse lucro?`,
`L(p) = (p − 20)·(120 − 2p). Raízes: p = 20 e p = 60.`,
`Vértice: p = (20 + 60)/2 = R$ 40 por quilo.`,
`Quantidade vendida: 120 − 2·40 = 40 kg por semana.`,
`Lucro máximo: (40 − 20) · 40 = R$ 800 por semana. A R$ 30, seria (10)·(60) = R$ 600; a R$ 50, (30)·(20) = R$ 600.`],
d:`Quem vende queijo, doce ou mel na feira percebe que preço alto espanta o freguês e preço baixo não paga o trabalho. O modelo quadrático ajuda a pensar no preço que equilibra margem e volume de vendas. Na prática, a relação entre preço e vendas se estima observando a clientela.`,
r:[`Achar que o maior preço dá o maior lucro.`,
`Confundir as raízes com o ponto de máximo.`,
`Errar o sinal em x<sub>v</sub> = −b/(2a).`,
`Esquecer que o lucro é a margem por unidade vezes a quantidade, e não só o preço vezes a quantidade.`],
v:`O Enem cobra função quadrática em problemas de máximo e mínimo (lucro, área, altura de lançamentos), leitura de parábolas e vértice. Vestibulares pedem Bhaskara, estudo de sinal e inequações do 2º grau.`}
});
Object.assign(QN,{
'preco-do-queijo':[
[`<span class="tb">Uma queijeira vende, por semana, 120 − 2p quilos de queijo quando cobra p reais por quilo. O custo de produção é de R$ 20,00 por quilo. O lucro semanal é L(p) = (p − 20)·(120 − 2p).</span>O preço que dá o maior lucro e o valor desse lucro são`,
[`R$ 40,00 e R$ 800,00`,`R$ 60,00 e R$ 0,00`,`R$ 30,00 e R$ 600,00`,`R$ 20,00 e R$ 1 600,00`,`R$ 40,00 e R$ 1 600,00`],
`As raízes são 20 e 60; o vértice fica no meio: p = 40. Vendas: 40 kg. Lucro: (40 − 20) · 40 = R$ 800,00. R$ 1 600,00 seria a receita, e não o lucro.`],
[`<span class="tb">Na função lucro L(p) = (p − 20)·(120 − 2p), os valores p = 20 e p = 60 anulam o lucro.</span>No contexto do problema, esses valores significam que`,
[`a R$ 20,00 o preço só cobre o custo, e a R$ 60,00 ninguém compra o queijo`,`a R$ 20,00 e a R$ 60,00 o lucro é máximo`,`a R$ 20,00 ninguém compra e a R$ 60,00 o preço cobre o custo`,`entre 20 e 60 o lucro é negativo`,`fora desse intervalo o lucro é sempre positivo`],
`Com p = 20, a margem por quilo é zero. Com p = 60, a quantidade vendida 120 − 2·60 é zero. Entre os dois, o lucro é positivo, com máximo no meio.`],
[`<span class="tb">Pelo modelo, a queijeira vende 120 − 2p quilos por semana ao preço p.</span>Ao preço de lucro máximo, R$ 40,00 por quilo, ela vende por semana`,
[`40 kg`,`80 kg`,`120 kg`,`20 kg`,`60 kg`],
`120 − 2·40 = 40 kg. Esse é o equilíbrio entre margem (R$ 20 por quilo) e quantidade vendida.`],
[`<span class="tb">A área, em m², de um canteiro retangular que pode ser feito com uma tela é dada por A(x) = −x² + 10x, em que x é a medida de um dos lados, em metros.</span>A maior área possível e o valor de x correspondente são`,
[`25 m², com x = 5 m`,`100 m², com x = 10 m`,`10 m², com x = 5 m`,`25 m², com x = 10 m`,`50 m², com x = 5 m`],
`x<sub>v</sub> = −b/(2a) = −10/(−2) = 5. A(5) = −25 + 50 = 25 m². As raízes são 0 e 10, e o vértice está no meio.`],
[`<span class="tb">O gráfico de uma função quadrática f(x) = ax² + bx + c é uma parábola com concavidade voltada para baixo, que corta o eixo x em x = 2 e x = 8.</span>Sobre essa função, é correto afirmar que`,
[`a < 0 e o valor máximo ocorre em x = 5`,`a > 0 e o valor mínimo ocorre em x = 5`,`a < 0 e o valor máximo ocorre em x = 8`,`a > 0 e o valor máximo ocorre em x = 10`,`a = 0 e o gráfico é uma reta`],
`Concavidade para baixo indica a < 0 e um máximo. O vértice fica no meio das raízes: (2 + 8)/2 = 5.`]]
});
Object.assign(TEO,{
'germinacao':{c:[
`A <b>probabilidade</b> de um evento vai de 0 (impossível) a 1 (certo). Dois eventos são <b>independentes</b> quando o resultado de um não interfere no outro, como a germinação de sementes diferentes. Para eventos independentes, a probabilidade de acontecerem <b>todos</b> é o <b>produto</b> das probabilidades (regra do “e”).`,
`O <b>evento complementar</b> de A é “A não acontece”, e <b>P(não A) = 1 − P(A)</b>. Isso facilita perguntas do tipo “pelo menos um”. Se cada semente germina com probabilidade p, a chance de uma falhar é (1 − p); de todas as k falharem, (1 − p)<sup>k</sup>. Então a chance de <b>pelo menos uma</b> germinar é <b>P = 1 − (1 − p)<sup>k</sup></b>.`,
`Para “exatamente uma” entre duas sementes, somam-se as maneiras: a primeira germina e a segunda não, ou o contrário: 2·p·(1 − p). Em muitas covas, a probabilidade vira uma <b>frequência esperada</b>: com 100 covas e 16% de chance de falha, esperam-se cerca de 16 covas vazias. Cada semente a mais por cova aumenta a chance de germinar, mas cada vez menos, e gasta mais semente.`],
k:`Independentes: P(todos) = produto. P(pelo menos um) = 1 − P(nenhum) = 1 − (1 − p)<sup>k</sup>. Frequência esperada = probabilidade × número de tentativas.`,
x:[`As sementes de milho germinam com probabilidade 0,6. Colocando 2 sementes por cova, qual a chance de a cova ficar vazia? E de nascer pelo menos uma planta? E com 3 sementes?`,
`Cova vazia com 2 sementes: as duas falham: 0,4 · 0,4 = 0,16 (16%).`,
`Pelo menos uma com 2 sementes: 1 − 0,16 = 0,84 (84%).`,
`Com 3 sementes: vazia 0,4³ = 0,064; pelo menos uma: 0,936 (93,6%).`,
`A terceira semente aumentou a chance em só 9,6 pontos, e o gasto de semente subiu 50%.`],
d:`O agricultor decide quantas sementes jogar na cova conforme a qualidade da semente e o preço. Sementes guardadas mal ou velhas germinam menos. Um teste de germinação simples (100 sementes num pano úmido) estima p antes do plantio, ajudando a calcular a quantidade certa.`,
r:[`Somar as probabilidades das sementes (0,6 + 0,6 = 1,2) em vez de usar o complementar.`,
`Achar que duas sementes dobram a chance de germinar.`,
`Esquecer as duas ordens possíveis no cálculo de “exatamente uma”.`,
`Esperar que a frequência observada seja exatamente igual à esperada em poucas covas.`],
v:`O Enem cobra probabilidade com eventos independentes, complementar (“pelo menos um”), frequência esperada e interpretação de chances em contextos práticos. Vestibulares pedem probabilidade binomial e condicional.`}
});
Object.assign(QN,{
'germinacao':[
[`<span class="tb">As sementes de milho de um agricultor germinam com probabilidade de 60%, de forma independente. Ele coloca 2 sementes em cada cova.</span>A probabilidade de nascer pelo menos uma planta numa cova é`,
[`84%`,`120%`,`60%`,`36%`,`16%`],
`P(nenhuma) = 0,4 · 0,4 = 0,16. P(pelo menos uma) = 1 − 0,16 = 0,84. Somar 60% + 60% dá 120%, valor impossível para uma probabilidade.`],
[`<span class="tb">Com sementes que germinam com probabilidade 0,6 (independentes), o agricultor passa a colocar 3 sementes por cova.</span>A probabilidade de a cova ficar vazia é`,
[`0,064`,`0,16`,`0,4`,`0,216`,`0,936`],
`Todas falham: 0,4³ = 0,064. O valor 0,216 = 0,6³ seria a chance de as três germinarem.`],
[`<span class="tb">Um agricultor fez 100 covas, cada uma com 2 sementes que germinam com probabilidade 0,6 (independentes).</span>O número esperado de covas sem nenhuma planta é`,
[`16`,`40`,`36`,`84`,`64`],
`P(cova vazia) = 0,4² = 0,16. Em 100 covas, esperam-se 0,16 · 100 = 16 covas vazias. Na prática, o número observado varia em torno disso.`],
[`<span class="tb">Numa cova há 2 sementes, cada uma germinando com probabilidade 0,6, de forma independente.</span>A probabilidade de germinar exatamente uma semente é`,
[`0,48`,`0,24`,`0,36`,`0,60`,`0,84`],
`Primeira germina e segunda não: 0,6 · 0,4 = 0,24. Ou o contrário: 0,24. Total: 0,48. Esquecer uma das ordens dá 0,24.`],
[`<span class="tb">Uma semente de baixa qualidade germina com probabilidade 0,5. Deseja-se que a chance de pelo menos uma germinar na cova seja de, no mínimo, 95%.</span>O menor número de sementes por cova que atende a esse objetivo é`,
[`5`,`2`,`3`,`4`,`10`],
`P = 1 − 0,5<sup>k</sup> ≥ 0,95, ou seja, 0,5<sup>k</sup> ≤ 0,05. Com k = 4: 0,0625 (não basta). Com k = 5: 0,03125. Então k = 5.`]]
});
Object.assign(TEO,{
'sombra-do-cajueiro':{c:[
`Dois triângulos são <b>semelhantes</b> quando têm os mesmos ângulos; então seus lados correspondentes são <b>proporcionais</b>. A razão entre lados correspondentes é a <b>razão de semelhança</b> k. Basta verificar dois ângulos iguais (caso AA) para garantir a semelhança.`,
`Como o Sol está muito longe, seus raios chegam praticamente <b>paralelos</b>. Num mesmo instante, uma vara vertical e uma árvore vertical formam, com suas sombras e os raios do Sol, dois triângulos retângulos com o mesmo ângulo de inclinação dos raios: são semelhantes. Daí <b>H<sub>árvore</sub>/sombra<sub>árvore</sub> = h<sub>vara</sub>/sombra<sub>vara</sub></b>. Diz a tradição que Tales de Mileto mediu assim a altura de uma pirâmide do Egito.`,
`O <b>teorema de Tales</b> generaliza a ideia: retas paralelas cortadas por duas transversais determinam segmentos proporcionais. Em figuras semelhantes com razão k, os comprimentos (lados, perímetros, alturas) ficam multiplicados por k, as <b>áreas por k²</b> e os volumes por k³.`],
k:`Raios de sol paralelos → triângulos semelhantes. H/sombra = h/sombra (mesmo instante). Razão de semelhança k: comprimentos × k, áreas × k².`,
x:[`Uma vara de 1,5 m faz sombra de 1,2 m. No mesmo instante, a sombra de um cajueiro mede 6 m. Qual a altura do cajueiro?`,
`Triângulos semelhantes: H/6 = 1,5/1,2.`,
`1,5/1,2 = 1,25.`,
`H = 6 · 1,25 = 7,5 m.`,
`Conferindo: a razão altura/sombra é a mesma para os dois objetos (1,25), porque os raios do sol têm a mesma inclinação.`],
d:`Com uma vara e uma trena, dá para medir a altura de árvores, postes, caixas d’água e da torre da igreja sem subir em nada. A mesma ideia aparece em mapas (escalas), plantas de casas e ampliação de fotos.`,
r:[`Montar a proporção trocando altura com sombra em um dos lados.`,
`Usar medidas tomadas em horários diferentes (a inclinação do sol muda).`,
`Achar que, numa ampliação de razão 3, a área triplica (ela fica 9 vezes maior).`,
`Esquecer que a vara deve estar na vertical.`],
v:`O Enem cobra semelhança de triângulos (sombras, rampas, escadas, mapas), teorema de Tales e razão entre áreas de figuras semelhantes. Vestibulares pedem semelhança em problemas mais elaborados, com relações métricas.`}
});
Object.assign(QN,{
'sombra-do-cajueiro':[
[`<span class="tb">Para descobrir a altura de um cajueiro, um estudante fincou verticalmente uma vara de 1,5 m. No mesmo instante, a sombra da vara media 1,2 m e a do cajueiro, 6,0 m.</span>A altura do cajueiro é`,
[`7,5 m`,`4,8 m`,`7,2 m`,`9,0 m`,`5,0 m`],
`H/6,0 = 1,5/1,2, então H = 6 · 1,25 = 7,5 m. Inverter a razão (6 · 1,2/1,5) dá 4,8 m.`],
[`<span class="tb">O método de medir alturas pela sombra exige que as medidas da vara e do objeto sejam feitas no mesmo instante.</span>Isso é necessário porque`,
[`os raios solares, praticamente paralelos, têm a mesma inclinação para os dois objetos apenas no mesmo momento, garantindo triângulos semelhantes`,`a sombra da vara sempre tem o mesmo tamanho ao longo do dia`,`a altura dos objetos muda durante o dia`,`o Sol fica parado durante o dia`,`as sombras só existem ao meio-dia`],
`Ao longo do dia, a altura do Sol muda e as sombras mudam de tamanho. No mesmo instante, a inclinação dos raios é a mesma, e os triângulos têm os mesmos ângulos.`],
[`<span class="tb">Três cercas paralelas cortam duas estradas retas. Numa estrada, os trechos entre as cercas medem 30 m e 40 m. Na outra estrada, o trecho correspondente ao de 40 m mede 80 m.</span>O trecho da segunda estrada correspondente ao de 30 m mede`,
[`60 m`,`40 m`,`70 m`,`22,5 m`,`110 m`],
`Pelo teorema de Tales, os segmentos são proporcionais: 30/x = 40/80, então x = 60 m.`],
[`<span class="tb">A planta de uma casa é ampliada de modo que todas as medidas fiquem 3 vezes maiores.</span>A área do desenho da sala, na ampliação, fica`,
[`9 vezes maior`,`3 vezes maior`,`6 vezes maior`,`27 vezes maior`,`igual`],
`Numa semelhança de razão 3, cada dimensão é multiplicada por 3, e a área (produto de duas dimensões) por 3² = 9.`],
[`<span class="tb">Às 15h, uma pessoa de 1,80 m de altura projeta uma sombra de 2,40 m. No mesmo instante, a sombra de um poste mede 8,00 m.</span>A altura do poste é`,
[`6,0 m`,`10,7 m`,`5,4 m`,`7,2 m`,`4,8 m`],
`H/8 = 1,8/2,4 = 0,75, então H = 6,0 m. Usar 2,4/1,8 inverteria a relação e daria cerca de 10,7 m.`]]
});
Object.assign(TEO,{
'diagrama-de-venn':{c:[
`Um <b>conjunto</b> é uma coleção de elementos (pessoas, números, plantas). A <b>interseção</b> A ∩ B reúne os elementos que pertencem a A <b>e</b> a B; a <b>união</b> A ∪ B, os que pertencem a A <b>ou</b> a B (ou aos dois). O <b>complementar</b> de A (dentro de um universo U) são os elementos de U que não estão em A. A <b>diferença</b> A − B são os que estão em A mas não em B (“só A”).`,
`Ao somar n(A) + n(B), os elementos da interseção são contados duas vezes. Por isso, <b>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</b> (princípio da inclusão-exclusão). Quem está fora dos dois conjuntos: n(U) − n(A ∪ B).`,
`O <b>diagrama de Venn</b> representa os conjuntos por círculos. A estratégia segura é <b>começar pela interseção</b>, depois calcular “só A” = n(A) − n(A ∩ B) e “só B” = n(B) − n(A ∩ B), e por fim quem está fora. Com três conjuntos, a fórmula ganha mais termos: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).`],
k:`n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Comece pela interseção; depois “só A”, “só B” e “nenhum”.`,
x:[`Numa pesquisa com 100 agricultores, 60 plantam milho, 50 plantam feijão e 30 plantam os dois. Quantos plantam só milho, só feijão, pelo menos um, e nenhum dos dois?`,
`Interseção: 30.`,
`Só milho: 60 − 30 = 30. Só feijão: 50 − 30 = 20.`,
`Pelo menos um (união): 60 + 50 − 30 = 80 (ou 30 + 30 + 20).`,
`Nenhum: 100 − 80 = 20 agricultores.`],
d:`Pesquisas na comunidade (quem planta o quê, quem cria quais animais, quem participa de quais programas) usam a lógica dos conjuntos. Ao organizar a feira ou a merenda escolar, saber quantos produtores fornecem cada alimento, sem contar ninguém duas vezes, ajuda no planejamento.`,
r:[`Somar n(A) + n(B) sem subtrair a interseção.`,
`Confundir “plantam milho” com “plantam só milho”.`,
`Esquecer quem não pertence a nenhum dos conjuntos.`,
`Confundir interseção (“e”) com união (“ou”).`],
v:`O Enem e os vestibulares cobram problemas de pesquisas com diagramas de Venn, inclusão-exclusão com dois e três conjuntos e probabilidade associada a conjuntos.`}
});
Object.assign(QN,{
'diagrama-de-venn':[
[`<span class="tb">Numa pesquisa com 100 agricultores de uma comunidade, 60 disseram plantar milho, 50 plantar feijão e 30 plantar os dois.</span>O número de agricultores que não plantam nem milho nem feijão é`,
[`20`,`0`,`10`,`50`,`40`],
`n(milho ∪ feijão) = 60 + 50 − 30 = 80. Fora dos dois: 100 − 80 = 20. Somar 60 + 50 = 110 e concluir que todos plantam algo é o erro clássico.`],
[`<span class="tb">Na mesma pesquisa (60 plantam milho, 50 feijão e 30 os dois),</span>o número de agricultores que plantam apenas milho é`,
[`30`,`60`,`10`,`20`,`90`],
`Só milho = plantam milho − plantam os dois = 60 − 30 = 30.`],
[`<span class="tb">Numa associação, 90 sócios criam cabras ou ovelhas (ou ambas). Sabe-se que 70 criam cabras e 45 criam ovelhas.</span>O número de sócios que criam os dois animais é`,
[`25`,`115`,`20`,`45`,`35`],
`n(A ∪ B) = n(A) + n(B) − n(A ∩ B): 90 = 70 + 45 − x, então x = 25.`],
[`<span class="tb">Na pesquisa com 100 agricultores (60 milho, 50 feijão, 30 ambos), escolhe-se um deles ao acaso.</span>A probabilidade de ele plantar apenas feijão é`,
[`20%`,`50%`,`30%`,`25%`,`80%`],
`Só feijão: 50 − 30 = 20 agricultores. Probabilidade: 20/100 = 20%.`],
[`<span class="tb">Num grupo, A é o conjunto dos que plantam milho e B, o dos que plantam feijão.</span>O conjunto A ∩ B representa os que`,
[`plantam milho e feijão`,`plantam milho ou feijão`,`plantam só milho`,`não plantam nenhum dos dois`,`plantam só feijão`],
`A interseção reúne os elementos comuns aos dois conjuntos (“e”). A união (A ∪ B) reúne os que estão em pelo menos um (“ou”).`]]
});
Object.assign(TEO,{
'galinhas-exponencial':{c:[
`Na <b>função exponencial</b> <b>f(t) = a·bᵗ</b> (com b > 0 e b ≠ 1), o valor é <b>multiplicado</b> pelo mesmo fator b a cada unidade de tempo; a é o valor inicial, f(0). Crescer 50% ao ano significa multiplicar por 1,5 todo ano; diminuir 30% ao ano, multiplicar por 0,7. Se b > 1, a função é crescente; se 0 < b < 1, decrescente (decaimento).`,
`A diferença para a <b>função afim</b> é fundamental: a afim <b>soma</b> sempre a mesma quantidade (crescimento linear, gráfico em reta); a exponencial <b>multiplica</b> sempre pelo mesmo fator (gráfico em curva). No início, a exponencial pode crescer menos que uma afim, mas depois a ultrapassa e dispara. Numa tabela, reconhece-se a exponencial porque a <b>razão</b> entre valores consecutivos é constante (4, 8, 16, 32: razão 2).`,
`O modelo exponencial aparece em populações sem limitação (galinhas, bactérias), juros compostos, radioatividade (meia-vida) e propagação de doenças no início de uma epidemia. Na prática, o crescimento sempre esbarra em limites (alimento, espaço, dinheiro), e a curva vira logística.`],
k:`f(t) = a·bᵗ: multiplica por b a cada período. Crescer x%: b = 1 + x/100; diminuir x%: b = 1 − x/100. Exponencial multiplica; afim soma.`,
x:[`Um galinheiro começa com 10 galinhas e o plantel cresce 50% ao ano. Quantas galinhas haverá após 3 anos? Compare com um aumento fixo de 5 galinhas por ano.`,
`Fator anual: 1 + 0,5 = 1,5. f(t) = 10 · 1,5ᵗ.`,
`f(3) = 10 · 1,5³ = 10 · 3,375 ≈ 33 galinhas.`,
`Com aumento fixo de 5 por ano (afim): 10 + 5·3 = 25 galinhas.`,
`Em 6 anos: exponencial 10 · 1,5⁶ ≈ 113; afim 40. A diferença dispara com o tempo.`],
d:`Uma criação de galinhas caipiras pode crescer rápido se os ovos forem chocados, mas logo esbarra no espaço, na ração e nas doenças. O modelo exponencial também explica por que juros do cartão ou uma praga não controlada fogem do controle tão depressa.`,
r:[`Somar a porcentagem todo ano sobre o valor inicial (isso é crescimento linear).`,
`Escrever o fator como 0,5 para um crescimento de 50% (o certo é 1,5).`,
`Confundir crescimento exponencial com qualquer crescimento rápido.`,
`Achar que decrescer 30% ao ano por 2 anos dá 60% de queda (dá 51%).`],
v:`O Enem cobra função exponencial em populações, juros, medicamentos no sangue, meia-vida e epidemias, e a comparação entre crescimento linear e exponencial em gráficos e tabelas. Vestibulares pedem equações exponenciais e logaritmos.`}
});
Object.assign(QN,{
'galinhas-exponencial':[
[`<span class="tb">Um galinheiro começa com 10 galinhas, e o número de aves cresce 50% a cada ano.</span>Após 3 anos, o número aproximado de galinhas é`,
[`33`,`25`,`15`,`40`,`45`],
`f(3) = 10 · 1,5³ = 33,75 ≈ 33. Somar 50% de 10 a cada ano (crescimento linear) daria 25.`],
[`<span class="tb">Dois galinheiros começam com 10 galinhas. No A, o plantel aumenta 5 galinhas por ano. No B, ele cresce 50% ao ano.</span>Ao longo de muitos anos, é correto afirmar que`,
[`o A cresce de forma linear e o B, exponencial, e o B acaba ficando muito maior`,`os dois crescem de forma linear`,`o A sempre terá mais galinhas`,`o B cresce de forma linear`,`os dois terão sempre o mesmo número de galinhas`],
`A: 10 + 5t (reta). B: 10 · 1,5ᵗ (exponencial). No 1º ano os dois têm 15; depois o B passa à frente e a diferença cresce rapidamente.`],
[`<span class="tb">Por causa de uma doença, um plantel de 100 galinhas diminui 30% a cada ano.</span>Após 2 anos, restam`,
[`49 galinhas`,`40 galinhas`,`60 galinhas`,`70 galinhas`,`9 galinhas`],
`Fator 0,7: 100 · 0,7² = 49. Subtrair 30% duas vezes do valor inicial (100 − 60) daria 40, raciocínio linear.`],
[`<span class="tb">Uma tabela mostra o número de pintinhos de uma criação: ano 0, 4; ano 1, 8; ano 2, 16; ano 3, 32.</span>A função que descreve esses dados é`,
[`f(t) = 4·2ᵗ`,`f(t) = 4t + 4`,`f(t) = 2·4ᵗ`,`f(t) = 8t`,`f(t) = t² + 4`],
`A razão entre valores consecutivos é constante (2) e o valor inicial é 4: f(t) = 4·2ᵗ. Uma função afim teria diferenças constantes.`],
[`<span class="tb">Uma criação começa com 10 animais e o número dobra a cada ano.</span>O plantel passa de 100 animais pela primeira vez no ano`,
[`4`,`10`,`5`,`3`,`9`],
`10 · 2ᵗ > 100 ⇒ 2ᵗ > 10. 2³ = 8 (80 animais) e 2⁴ = 16 (160 animais). Passa de 100 no 4º ano.`]]
});
Object.assign(TEO,{
'tempo-para-dobrar':{c:[
`O <b>logaritmo</b> responde à pergunta: “a que expoente devo elevar a base para obter este número?”. <b>log<sub>b</sub> x = y ⇔ bʸ = x</b> (com b > 0, b ≠ 1 e x > 0). Exemplos: log₂ 8 = 3, porque 2³ = 8; log 100 = 2, porque 10² = 100 (quando a base não aparece, ela é 10).`,
`Propriedades: <b>log(a·b) = log a + log b</b>; <b>log(a/b) = log a − log b</b>; <b>log(aⁿ) = n·log a</b>. Com log 2 ≈ 0,301 e log 3 ≈ 0,477, calcula-se, por exemplo, log 6 = log 2 + log 3 ≈ 0,778 e log 8 = 3·log 2 ≈ 0,903. A mudança de base é log<sub>b</sub> x = log x/log b.`,
`O logaritmo resolve equações em que a incógnita está no <b>expoente</b>. Se um valor cresce a uma taxa i por período e queremos multiplicá-lo por k: (1 + i)ⁿ = k. Aplicando log dos dois lados: n·log(1 + i) = log k, então <b>n = log k/log(1 + i)</b>. Uma aproximação útil é a “regra do 70”: o tempo para dobrar é cerca de 70 dividido pela taxa percentual (a 1% ao mês, cerca de 70 meses; a 10% ao ano, cerca de 7 anos).`],
k:`log<sub>b</sub> x = y ⇔ bʸ = x. log(ab) = log a + log b; log(aⁿ) = n·log a. Tempo para multiplicar por k: n = log k/log(1 + i). log 2 ≈ 0,301.`,
x:[`Um fundo rende 1% ao mês, com juros compostos. Em quantos meses o dinheiro dobra? (log 2 ≈ 0,301; log 1,01 ≈ 0,0043)`,
`Equação: 1,01ⁿ = 2.`,
`Aplicando log: n·log 1,01 = log 2.`,
`n = 0,301/0,0043 ≈ 70 meses.`,
`Cerca de 5 anos e 10 meses. A regra do 70 confirma: 70/1 = 70 meses.`],
d:`Saber em quanto tempo uma aplicação dobra ou uma dívida triplica ajuda a decidir entre poupar, investir no sítio ou evitar empréstimos caros. No cartão de crédito, com juros de 10% ao mês, uma dívida dobra em pouco mais de 7 meses.`,
r:[`Achar que log(a + b) = log a + log b (a propriedade vale para o produto).`,
`Dividir k pela taxa em vez de usar logaritmos.`,
`Usar a taxa em porcentagem (1) em vez de 1 + i (1,01).`,
`Esquecer que o logaritmo só existe para números positivos.`],
v:`O Enem cobra logaritmos em escalas (pH, decibéis, Richter), tempo de duplicação, meia-vida e crescimento populacional, geralmente fornecendo os valores de log. Vestibulares pedem propriedades, equações exponenciais e logarítmicas e gráficos.`}
});
Object.assign(QN,{
'tempo-para-dobrar':[
[`<span class="tb">Um fundo de uma cooperativa rende 1% ao mês, em juros compostos. Use log 2 ≈ 0,301 e log 1,01 ≈ 0,0043.</span>O tempo necessário para o valor aplicado dobrar é aproximadamente`,
[`70 meses`,`100 meses`,`50 meses`,`200 meses`,`30 meses`],
`1,01ⁿ = 2 ⇒ n = log 2/log 1,01 ≈ 0,301/0,0043 ≈ 70 meses. Em juros simples, a 1% ao mês, dobraria em 100 meses.`],
[`<span class="tb">Considere log 2 ≈ 0,301.</span>O valor de log 8 é aproximadamente`,
[`0,903`,`2,408`,`0,301`,`0,602`,`8,000`],
`log 8 = log 2³ = 3·log 2 ≈ 0,903. Multiplicar 0,301 por 8 confunde a propriedade da potência.`],
[`<span class="tb">Resolva as equações exponenciais 2ˣ = 32 e 3ʸ = 81.</span>Os valores de x e y são, respectivamente,`,
[`5 e 4`,`16 e 27`,`4 e 5`,`6 e 3`,`5 e 3`],
`32 = 2⁵, logo x = 5. 81 = 3⁴, logo y = 4. Ou seja, log₂ 32 = 5 e log₃ 81 = 4.`],
[`<span class="tb">Uma aplicação rende 10% ao ano, em juros compostos. Use log 3 ≈ 0,477 e log 1,1 ≈ 0,041.</span>O tempo para o valor triplicar é aproximadamente`,
[`11,6 anos`,`30 anos`,`20 anos`,`7,3 anos`,`3 anos`],
`1,1ⁿ = 3 ⇒ n = 0,477/0,041 ≈ 11,6 anos. Em juros simples, seriam 20 anos.`],
[`<span class="tb">Considere log 2 ≈ 0,301 e log 3 ≈ 0,477.</span>O valor de log 6 é aproximadamente`,
[`0,778`,`0,144`,`1,431`,`0,176`,`0,903`],
`6 = 2·3, então log 6 = log 2 + log 3 ≈ 0,778. Multiplicar os logaritmos (0,144) não é uma propriedade válida.`]]
});
Object.assign(TEO,{
'covas-em-pa':{c:[
`Uma <b>progressão aritmética (PA)</b> é uma sequência em que cada termo é o anterior <b>somado a uma constante</b>, a <b>razão r</b>. Exemplos: 10, 12, 14, 16... (r = 2); 50, 45, 40... (r = −5). Se r > 0, a PA é crescente; se r < 0, decrescente; se r = 0, constante.`,
`O <b>termo geral</b> é <b>aₙ = a₁ + (n − 1)·r</b>: para chegar ao termo n, partimos do primeiro e somamos a razão (n − 1) vezes. Conhecendo dois termos, acha-se a razão: com a₁ = 5 e a₈ = 33, temos 33 = 5 + 7r e r = 4.`,
`A <b>soma dos n primeiros termos</b> é <b>Sₙ = (a₁ + aₙ)·n/2</b>. Diz-se que o menino Gauss somou 1 + 2 + ... + 100 juntando o primeiro com o último (1 + 100 = 101), o segundo com o penúltimo (2 + 99 = 101) e assim por diante: 50 pares de 101, ou seja, 5 050. A PA é a versão “em degraus” de uma função afim: os termos crescem de forma linear.`],
k:`PA: soma-se a razão r. aₙ = a₁ + (n − 1)r. Sₙ = (a₁ + aₙ)·n/2.`,
x:[`Num roçado em forma de trapézio, a 1ª fileira tem 10 covas e cada fileira seguinte tem 2 covas a mais. Com 15 fileiras e 3 sementes por cova, quantas sementes são necessárias?`,
`Última fileira: a₁₅ = 10 + 14·2 = 38 covas.`,
`Total de covas: S₁₅ = (10 + 38)·15/2 = 48·7,5 = 360 covas.`,
`Sementes: 360 · 3 = 1 080.`,
`Conferindo pela média: em média, cada fileira tem (10 + 38)/2 = 24 covas, vezes 15 fileiras = 360.`],
d:`Terrenos que se alargam ou estreitam, pilhas de tijolos e telhas em degraus, poupança com depósitos que aumentam um valor fixo por mês e o plano de treino que aumenta a distância a cada semana são exemplos de PA.`,
r:[`Usar aₙ = a₁ + n·r (sem o −1).`,
`Somar só o primeiro e o último termo, esquecendo de multiplicar por n/2.`,
`Confundir PA (soma constante) com PG (multiplicação constante).`,
`Contar errado o número de termos.`],
v:`O Enem cobra PA em problemas de contagem (fileiras, pilhas, padrões de figuras), economias e prazos. Vestibulares pedem termo geral, soma, interpolação de termos e relação com a função afim.`}
});
Object.assign(QN,{
'covas-em-pa':[
[`<span class="tb">Num roçado, a primeira fileira tem 10 covas, e cada fileira seguinte tem 2 covas a mais que a anterior. São 15 fileiras ao todo.</span>O número total de covas do roçado é`,
[`360`,`150`,`38`,`720`,`330`],
`a₁₅ = 10 + 14·2 = 38. S = (10 + 38)·15/2 = 360. Multiplicar 10 por 15 (150) ignora o aumento das fileiras.`],
[`<span class="tb">Conta-se que o matemático Gauss, ainda criança, calculou rapidamente a soma 1 + 2 + 3 + ... + 100.</span>O resultado dessa soma é`,
[`5 050`,`10 100`,`5 000`,`101`,`10 000`],
`São 100 termos de uma PA com a₁ = 1 e a₁₀₀ = 100: S = (1 + 100)·100/2 = 5 050.`],
[`<span class="tb">Numa PA, o primeiro termo é 5 e o oitavo termo é 33.</span>A razão dessa progressão é`,
[`4`,`3,5`,`28`,`7`,`4,7`],
`a₈ = a₁ + 7r ⇒ 33 = 5 + 7r ⇒ r = 4. Dividir 28 por 8 (3,5) usa o número de termos em vez do número de intervalos.`],
[`<span class="tb">Um agricultor guarda dinheiro todo mês: R$ 50 no primeiro mês, R$ 60 no segundo, R$ 70 no terceiro, e assim por diante.</span>Ao fim de 12 meses, o total guardado é`,
[`R$ 1 260,00`,`R$ 600,00`,`R$ 1 320,00`,`R$ 160,00`,`R$ 1 200,00`],
`PA com a₁ = 50 e r = 10: a₁₂ = 50 + 11·10 = 160. S₁₂ = (50 + 160)·12/2 = 1 260.`],
[`<span class="tb">Considere as sequências: I. 3, 7, 11, 15; II. 2, 6, 18, 54; III. 20, 17, 14, 11.</span>São progressões aritméticas`,
[`I e III, apenas`,`I, apenas`,`II, apenas`,`II e III, apenas`,`I, II e III`],
`Em I, soma-se 4; em III, soma-se −3: são PA. Em II, multiplica-se por 3: é uma PG.`]]
});
Object.assign(TEO,{
'palma-em-pg':{c:[
`Uma <b>progressão geométrica (PG)</b> é uma sequência em que cada termo é o anterior <b>multiplicado por uma constante</b>, a <b>razão q</b>. Exemplos: 10, 30, 90, 270... (q = 3); 80, 40, 20, 10... (q = 1/2). Reconhece-se uma PG porque a divisão de um termo pelo anterior é sempre a mesma.`,
`O <b>termo geral</b> é <b>aₙ = a₁·qⁿ⁻¹</b>. A <b>soma dos n primeiros termos</b> é <b>Sₙ = a₁·(qⁿ − 1)/(q − 1)</b>, para q ≠ 1. Quando <b>0 < q < 1</b>, os termos ficam cada vez menores e a soma infinita se aproxima de um valor finito: <b>S = a₁/(1 − q)</b> (1 + 1/2 + 1/4 + ... = 2).`,
`A PG é a versão “em degraus” da <b>função exponencial</b>: cresce devagar no início e depois dispara (se q > 1). Ela aparece na multiplicação de mudas, em populações, juros compostos e no decaimento radioativo. A palma forrageira, por exemplo, se multiplica por raquetes: se cada raquete plantada gera 3 novas por ano, o número de raquetes triplica a cada ano.`],
k:`PG: multiplica-se pela razão q. aₙ = a₁·qⁿ⁻¹. Sₙ = a₁(qⁿ − 1)/(q − 1). Soma infinita (0 < q < 1): a₁/(1 − q).`,
x:[`Um agricultor planta 10 raquetes de palma. A cada ano, cada raquete rende 3 novas, que são plantadas. Quantas raquetes são plantadas no 4º ano? E quantas no total nos 4 anos?`,
`Sequência: 10, 30, 90, 270 (q = 3).`,
`a₄ = 10·3³ = 270 raquetes.`,
`Soma: S₄ = 10·(3⁴ − 1)/(3 − 1) = 10·80/2 = 400 raquetes.`,
`No 6º ano, seriam 10·3⁵ = 2 430 raquetes: em poucos anos, o palmal ocupa uma área grande.`],
d:`A palma forrageira é base da alimentação do rebanho no semiárido, e os bancos de raquetes multiplicam as variedades resistentes à cochonilha. A multiplicação de mudas de mandioca, de cana e de abelhas (divisão de colmeias) também segue, nos primeiros anos, um crescimento geométrico.`,
r:[`Usar aₙ = a₁·qⁿ (o expoente é n − 1).`,
`Confundir PG com PA.`,
`Usar a soma infinita quando q ≥ 1 (ela não converge).`,
`Somar a razão em vez de multiplicar.`],
v:`O Enem cobra PG em situações de crescimento (populações, juros, padrões de figuras) e o reconhecimento de sequências. Vestibulares pedem termo geral, soma finita e infinita e relação com a função exponencial.`}
});
Object.assign(QN,{
'palma-em-pg':[
[`<span class="tb">Um agricultor planta 10 raquetes de palma no primeiro ano. A cada ano, ele planta o triplo de raquetes do ano anterior.</span>O número de raquetes plantadas no 4º ano é`,
[`270`,`120`,`90`,`810`,`40`],
`a₄ = 10·3³ = 270. Usar o expoente 4 (10·3⁴ = 810) erra o termo geral; 90 é o terceiro termo, e não o quarto.`],
[`<span class="tb">Na situação anterior (10, 30, 90, 270 raquetes em 4 anos),</span>o total de raquetes plantadas nos 4 anos é`,
[`400`,`270`,`360`,`1 200`,`130`],
`S₄ = 10·(3⁴ − 1)/(3 − 1) = 10·80/2 = 400. Conferindo: 10 + 30 + 90 + 270 = 400.`],
[`<span class="tb">Num experimento, uma planta cresce 40 cm na primeira semana, 20 cm na segunda, 10 cm na terceira, e assim por diante, sempre metade do crescimento anterior.</span>Mantido esse padrão indefinidamente, a altura total que a planta ganharia se aproxima de`,
[`80 cm`,`70 cm`,`infinito`,`40 cm`,`160 cm`],
`É uma PG com a₁ = 40 e q = 1/2. A soma infinita é a₁/(1 − q) = 40/(1/2) = 80 cm.`],
[`<span class="tb">Considere as sequências: I. 5, 15, 45, 135; II. 5, 10, 15, 20; III. 64, 16, 4, 1.</span>São progressões geométricas`,
[`I e III, apenas`,`I, apenas`,`II, apenas`,`II e III, apenas`,`I, II e III`],
`Em I, multiplica-se por 3; em III, por 1/4: são PG. Em II, soma-se 5: é uma PA.`],
[`<span class="tb">Numa PG, o primeiro termo é 5 e o terceiro termo é 45. Todos os termos são positivos.</span>A razão dessa PG é`,
[`3`,`9`,`20`,`40`,`4,5`],
`a₃ = a₁·q² ⇒ 45 = 5q² ⇒ q² = 9 ⇒ q = 3. A razão 9 seria q², e 20 seria a razão de uma PA.`]]
});
Object.assign(TEO,{
'tesoura-do-telhado':{c:[
`Num <b>triângulo retângulo</b>, o lado oposto ao ângulo reto é a <b>hipotenusa</b> (o maior lado); os outros dois são os <b>catetos</b>. Para um ângulo agudo θ, o cateto <b>oposto</b> fica em frente a ele e o <b>adjacente</b> fica junto a ele. As razões trigonométricas são: <b>sen θ = oposto/hipotenusa</b>, <b>cos θ = adjacente/hipotenusa</b> e <b>tg θ = oposto/adjacente</b>.`,
`Ângulos notáveis: sen 30° = 1/2, cos 30° = √3/2 ≈ 0,87, tg 30° = √3/3 ≈ 0,58; sen 45° = cos 45° = √2/2 ≈ 0,71, tg 45° = 1; sen 60° ≈ 0,87, cos 60° = 1/2, tg 60° = √3 ≈ 1,73. Vale sempre sen²θ + cos²θ = 1, e o seno de um ângulo é o cosseno do seu complementar (sen 30° = cos 60°).`,
`Na <b>tesoura do telhado</b>, metade do vão é o cateto adjacente, a altura da cumeeira é o cateto oposto e a perna (caibro) é a hipotenusa. Pedreiros e carpinteiros falam em <b>inclinação em porcentagem</b>: 30% significa que o telhado sobe 30 cm a cada 100 cm na horizontal, ou seja, tg θ = 0,30. Rampas de acessibilidade usam a mesma ideia (até cerca de 8,33%).`],
k:`sen = oposto/hipotenusa; cos = adjacente/hipotenusa; tg = oposto/adjacente. Inclinação de x% ⇒ tg θ = x/100.`,
x:[`Um galpão tem 8 m de vão e telhado de duas águas com inclinação de 30°. Qual a altura da cumeeira e o comprimento de cada perna da tesoura? (tg 30° ≈ 0,58; cos 30° ≈ 0,87)`,
`Metade do vão (cateto adjacente): 4 m.`,
`Altura (cateto oposto): h = 4 · tg 30° ≈ 4 · 0,58 ≈ 2,3 m.`,
`Perna (hipotenusa): L = 4/cos 30° ≈ 4/0,87 ≈ 4,6 m.`,
`Conferindo por Pitágoras: 4² + 2,3² ≈ 16 + 5,3 = 21,3 e √21,3 ≈ 4,6 m.`],
d:`Telhados de telha colonial precisam de inclinação de cerca de 30% a 35% para a água escorrer bem; telhas de fibrocimento aceitam menos. Carpinteiros calculam a altura da cumeeira e o tamanho das peças pela inclinação desejada. Rampas, escadas e encostas de roçado também são medidas em porcentagem de inclinação.`,
r:[`Trocar o cateto oposto com o adjacente.`,
`Usar o vão inteiro em vez da metade na tesoura de duas águas.`,
`Confundir inclinação de 30% com ângulo de 30°.`,
`Achar que sen θ pode ser maior que 1.`],
v:`O Enem cobra trigonometria no triângulo retângulo em rampas, telhados, escadas, alturas inacessíveis e distâncias, com valores de seno, cosseno e tangente fornecidos. Vestibulares pedem também lei dos senos e dos cossenos.`}
});
Object.assign(QN,{
'tesoura-do-telhado':[
[`<span class="tb">Um galpão tem 8 m de vão e telhado de duas águas, com inclinação de 30° em relação à horizontal. Use tg 30° ≈ 0,58.</span>A altura da cumeeira em relação à base do telhado é aproximadamente`,
[`2,3 m`,`4,6 m`,`4,0 m`,`1,2 m`,`6,9 m`],
`Cada lado cobre metade do vão: 4 m. h = 4 · tg 30° ≈ 2,3 m. Usar o vão inteiro (8 · 0,58) daria 4,6 m.`],
[`<span class="tb">Um carpinteiro faz um telhado com inclinação de 30% sobre um vão de 8 m, com duas águas.</span>A altura da cumeeira é`,
[`1,2 m`,`2,4 m`,`2,3 m`,`3,0 m`,`0,3 m`],
`Inclinação de 30%: o telhado sobe 0,30 m por metro horizontal. Em 4 m (meio vão): 0,30 · 4 = 1,2 m. Confundir 30% com 30° leva a 2,3 m.`],
[`<span class="tb">Uma rampa de acesso ao galpão deve vencer um desnível de 0,5 m com inclinação de 10%.</span>O comprimento horizontal da rampa é`,
[`5 m`,`0,05 m`,`50 m`,`10 m`,`2 m`],
`tg θ = 0,10 = 0,5/x ⇒ x = 5 m. Quanto menor a inclinação, mais longa a rampa.`],
[`<span class="tb">Num triângulo retângulo, um dos ângulos agudos mede 30° e a hipotenusa mede 10 m.</span>O cateto oposto ao ângulo de 30° mede`,
[`5 m`,`8,7 m`,`10 m`,`20 m`,`5,8 m`],
`sen 30° = oposto/hipotenusa ⇒ oposto = 10 · 0,5 = 5 m. O cateto adjacente seria 10 · cos 30° ≈ 8,7 m.`],
[`<span class="tb">Uma escada de 5 m está encostada numa parede, formando um ângulo de 60° com o chão. Use sen 60° ≈ 0,87.</span>A altura que a escada alcança na parede é aproximadamente`,
[`4,35 m`,`2,5 m`,`5 m`,`8,7 m`,`2,9 m`],
`A altura é o cateto oposto ao ângulo de 60°: h = 5 · sen 60° ≈ 4,35 m. Usar o cosseno (5 · 0,5 = 2,5 m) daria a distância da base à parede.`]]
});
Object.assign(TEO,{
'roda-dagua-seno':{c:[
`Muitos fenômenos se <b>repetem</b> em intervalos regulares: a volta de uma roda d’água, as marés, a temperatura ao longo do dia, a corrente alternada. Eles são <b>periódicos</b> e podem ser descritos por funções trigonométricas como o <b>seno</b> e o cosseno, que se repetem a cada 2π radianos (360°).`,
`A altura de um ponto da borda de uma roda que gira com velocidade constante pode ser escrita como <b>h(t) = c + R·sen(2π·t/T)</b>. O número <b>c</b> é a <b>linha média</b> (altura do eixo); <b>R</b> é a <b>amplitude</b> (o raio da roda), quanto a função sobe e desce em torno da média; <b>T</b> é o <b>período</b>, o tempo de uma volta completa. A frequência é f = 1/T.`,
`Como o seno varia entre −1 e 1, a <b>imagem</b> da função vai de <b>c − R</b> (mínimo) a <b>c + R</b> (máximo). Num gráfico, a amplitude é metade da diferença entre o máximo e o mínimo, e a linha média é a média entre eles. Partindo da linha média e subindo, o ponto atinge o máximo em T/4, volta à média em T/2, chega ao mínimo em 3T/4 e completa a volta em T.`],
k:`h(t) = c + R·sen(2πt/T). c = linha média; R = amplitude; T = período. Máximo c + R; mínimo c − R. Máximo em T/4.`,
x:[`Uma roda d’água tem raio de 1,5 m e eixo a 2 m de altura, e dá uma volta a cada 8 s. Escreva a função da altura de um balde e determine as alturas máxima e mínima e quando o balde está no topo.`,
`h(t) = 2 + 1,5·sen(2πt/8).`,
`Máxima: 2 + 1,5 = 3,5 m. Mínima: 2 − 1,5 = 0,5 m.`,
`O seno vale 1 quando 2πt/8 = π/2, ou seja, t = 2 s (um quarto do período).`,
`O balde volta ao topo a cada 8 s: t = 2, 10, 18 s...`],
d:`Rodas d’água movem moinhos e bombas em riachos; a roda-gigante da festa da cidade, as marés no litoral do Ceará e a temperatura que sobe e desce entre o dia e a noite seguem padrões periódicos parecidos. A energia elétrica de casa é alternada, com tensão que varia como um seno 60 vezes por segundo.`,
r:[`Confundir amplitude (R) com a altura máxima (c + R).`,
`Confundir período (tempo de uma volta) com frequência (voltas por segundo).`,
`Achar que o máximo ocorre no meio do período (é em T/4, partindo da linha média e subindo).`,
`Esquecer de somar a linha média c.`],
v:`O Enem cobra funções periódicas em contextos como marés, rodas-gigantes, batimentos cardíacos e temperatura, pedindo máximo, mínimo, período e amplitude a partir de gráficos ou fórmulas. Vestibulares pedem o estudo completo das funções seno e cosseno.`}
});
Object.assign(QN,{
'roda-dagua-seno':[
[`<span class="tb">A altura, em metros, de um balde preso a uma roda d’água é dada por h(t) = 2 + 1,5·sen(2πt/8), com t em segundos.</span>As alturas máxima e mínima do balde são, respectivamente,`,
[`3,5 m e 0,5 m`,`1,5 m e −1,5 m`,`2 m e 1,5 m`,`3,5 m e 2 m`,`8 m e 2 m`],
`O seno varia de −1 a 1. Máxima: 2 + 1,5 = 3,5 m. Mínima: 2 − 1,5 = 0,5 m.`],
[`<span class="tb">Na função h(t) = 2 + 1,5·sen(2πt/8), com t em segundos,</span>o período e a frequência do movimento da roda são`,
[`8 s e 0,125 volta por segundo`,`2π s e 1 volta por segundo`,`1,5 s e 8 voltas por segundo`,`2 s e 0,5 volta por segundo`,`8 s e 8 voltas por segundo`],
`O argumento 2πt/T com T = 8 indica período de 8 s. Frequência: f = 1/8 = 0,125 volta por segundo.`],
[`<span class="tb">Para h(t) = 2 + 1,5·sen(2πt/8), com t em segundos,</span>o balde atinge a altura máxima pela primeira vez no instante`,
[`t = 2 s`,`t = 4 s`,`t = 8 s`,`t = 0 s`,`t = 6 s`],
`O seno vale 1 quando o argumento é π/2: 2πt/8 = π/2 ⇒ t = 2 s, um quarto do período.`],
[`<span class="tb">A altura da maré num porto, em metros, é modelada por H(t) = 1,5 + 1,2·sen(πt/6), com t em horas.</span>A altura máxima da maré e o período são`,
[`2,7 m e 12 horas`,`1,2 m e 6 horas`,`2,7 m e 6 horas`,`1,5 m e 12 horas`,`0,3 m e 24 horas`],
`Máximo: 1,5 + 1,2 = 2,7 m. Período: πT/6 = 2π ⇒ T = 12 h, próximo do intervalo real entre marés altas.`],
[`<span class="tb">O gráfico de uma função periódica do tipo f(t) = c + R·sen(kt) oscila entre o valor máximo 6 e o valor mínimo 2.</span>A linha média c e a amplitude R são, respectivamente,`,
[`4 e 2`,`2 e 4`,`6 e 2`,`4 e 4`,`8 e 4`],
`Linha média: (6 + 2)/2 = 4. Amplitude: (6 − 2)/2 = 2.`]]
});
Object.assign(TEO,{
'matriz-da-feira':{c:[
`Uma <b>matriz</b> é uma tabela de números organizada em linhas e colunas. Uma matriz com m linhas e n colunas é de <b>ordem m × n</b>. O elemento <b>a<sub>ij</sub></b> fica na linha i e na coluna j. Matrizes organizam dados: barracas nas linhas e produtos nas colunas, por exemplo.`,
`<b>Somar</b> matrizes de mesma ordem é somar os elementos correspondentes (vendas de sábado + vendas de domingo, barraca por barraca, produto por produto). Multiplicar uma matriz por um número multiplica todos os elementos. A <b>transposta</b> troca linhas por colunas.`,
`O <b>produto</b> A·B só existe se o <b>número de colunas de A for igual ao número de linhas de B</b>; se A é m × n e B é n × p, o produto é m × p. Cada elemento do produto é a soma dos produtos dos elementos da <b>linha</b> de A pelos da <b>coluna</b> de B. Assim, a matriz de quantidades (barracas × produtos) vezes a matriz coluna de preços (produtos × 1) dá a matriz coluna do <b>faturamento</b> de cada barraca. Em geral, A·B ≠ B·A.`],
k:`Ordem m × n. A·B existe se colunas de A = linhas de B; resultado m × p. Elemento = linha de A · coluna de B (soma de produtos).`,
x:[`Na feira, a barraca 1 vendeu 5 kg de queijo, 2 L de mel e 10 rapaduras; a barraca 2, 3 kg, 4 L e 20 rapaduras. Os preços são R$ 40/kg, R$ 50/L e R$ 6/rapadura. Qual o faturamento de cada barraca?`,
`Matriz de quantidades (2 × 3): linha 1 = (5, 2, 10); linha 2 = (3, 4, 20). Matriz de preços (3 × 1): (40, 50, 6).`,
`Barraca 1: 5·40 + 2·50 + 10·6 = 200 + 100 + 60 = R$ 360.`,
`Barraca 2: 3·40 + 4·50 + 20·6 = 120 + 200 + 120 = R$ 440.`,
`O produto é uma matriz 2 × 1: (360, 440).`],
d:`Cooperativas e associações usam tabelas (matrizes) para controlar vendas por feirante e por produto, calcular faturamento, dividir sobras e planejar a produção. Planilhas eletrônicas fazem exatamente essas operações com matrizes.`,
r:[`Multiplicar elemento por elemento, em vez de linha por coluna.`,
`Tentar multiplicar matrizes de ordens incompatíveis.`,
`Achar que A·B = B·A sempre.`,
`Confundir a ordem: m × n significa m linhas e n colunas.`],
v:`O Enem cobra matrizes como tabelas de dados, com interpretação de elementos e operações (soma, produto) em contextos de vendas, notas e distâncias. Vestibulares pedem determinantes, matriz inversa e sistemas lineares na forma matricial.`}
});
Object.assign(QN,{
'matriz-da-feira':[
[`<span class="tb">A matriz Q (3 × 3) informa as quantidades vendidas de 3 produtos por 3 barracas (barracas nas linhas, produtos nas colunas). A matriz P (3 × 1) informa o preço de cada produto.</span>O produto Q·P é uma matriz de ordem`,
[`3 × 1, que informa o faturamento de cada barraca`,`1 × 3, que informa o preço de cada produto`,`3 × 3, que informa as quantidades`,`1 × 1, que informa o total de produtos`,`que não existe, pois as ordens são incompatíveis`],
`Q tem 3 colunas e P tem 3 linhas: o produto existe e tem ordem 3 × 1. Cada linha do resultado é a soma de quantidade × preço de uma barraca.`],
[`<span class="tb">Uma barraca vendeu 5 kg de queijo, 2 L de mel e 10 rapaduras. Os preços são R$ 40,00 o quilo de queijo, R$ 50,00 o litro de mel e R$ 6,00 a rapadura.</span>O faturamento da barraca, obtido multiplicando a linha das quantidades pela coluna dos preços, é`,
[`R$ 360,00`,`R$ 96,00`,`R$ 1 700,00`,`R$ 17,00`,`R$ 260,00`],
`5·40 + 2·50 + 10·6 = 200 + 100 + 60 = R$ 360,00. Somar os preços e multiplicar pelo total de itens não faz sentido.`],
[`<span class="tb">Numa matriz V de vendas, as linhas representam as barracas e as colunas representam os produtos. O elemento v₂₃ vale 20.</span>Esse elemento significa que`,
[`a barraca 2 vendeu 20 unidades do produto 3`,`a barraca 3 vendeu 20 unidades do produto 2`,`20 barracas venderam o produto 2`,`o produto 23 custa R$ 20`,`a matriz tem 20 linhas`],
`Em a<sub>ij</sub>, i indica a linha (barraca) e j a coluna (produto). v₂₃: linha 2, coluna 3.`],
[`<span class="tb">Considere uma matriz A de ordem 2 × 3 e uma matriz B de ordem 2 × 3.</span>Sobre as operações entre elas, é correto afirmar que`,
[`A + B existe e é 2 × 3, mas o produto A·B não existe`,`A·B existe e é 2 × 3`,`A + B não existe`,`A·B existe e é 2 × 2`,`A·B existe e é 3 × 3`],
`Para somar, as ordens devem ser iguais (ok). Para multiplicar, as colunas de A (3) devem ser iguais às linhas de B (2): não são, então o produto não existe.`],
[`<span class="tb">As vendas de sábado e de domingo de duas barracas, em três produtos, estão nas matrizes S = [[5, 2, 10], [3, 4, 20]] e D = [[4, 1, 8], [2, 3, 15]], com barracas nas linhas e produtos nas colunas.</span>A matriz das vendas totais do fim de semana é`,
[`[[9, 3, 18], [5, 7, 35]]`,`[[1, 1, 2], [1, 1, 5]]`,`[[20, 2, 80], [6, 12, 300]]`,`[[9, 5], [3, 7], [18, 35]]`,`[[14, 5, 28], [20, 2, 80]]`],
`Soma-se elemento a elemento: 5 + 4 = 9, 2 + 1 = 3, 10 + 8 = 18; 3 + 2 = 5, 4 + 3 = 7, 20 + 15 = 35.`]]
});
Object.assign(TEO,{
'galinhas-e-porcos':{c:[
`Um <b>sistema linear</b> é um conjunto de equações do 1º grau que devem ser satisfeitas ao mesmo tempo. No problema clássico, contam-se as cabeças e os pés de galinhas (g) e porcos (p): <b>g + p = cabeças</b> e <b>2g + 4p = pés</b>. A solução é o par (g, p) que satisfaz as duas equações.`,
`Métodos de resolução: na <b>substituição</b>, isola-se uma incógnita numa equação e substitui-se na outra (g = cabeças − p). Na <b>adição</b> (ou eliminação), multiplica-se uma equação para que, somando-as, uma incógnita desapareça: multiplicando a primeira por −2 e somando com a segunda, sobra 2p = pés − 2·cabeças. Um truque mental: se todos fossem galinhas, haveria 2·cabeças pés; cada porco acrescenta 2 pés.`,
`Geometricamente, cada equação com duas incógnitas é uma <b>reta</b>, e a solução é o <b>ponto de encontro</b>. Há três casos: retas concorrentes, uma única solução (sistema <b>possível e determinado</b>); retas coincidentes, infinitas soluções (<b>possível e indeterminado</b>); retas paralelas distintas, nenhuma solução (<b>impossível</b>). No problema dos bichos, a solução também precisa ter números inteiros e não negativos para fazer sentido.`],
k:`Substituição ou adição. Galinhas e porcos: p = (pés − 2·cabeças)/2. Cada equação é uma reta; solução = interseção. Determinado, indeterminado ou impossível.`,
x:[`No terreiro há 20 cabeças e 56 pés entre galinhas e porcos. Quantos são de cada?`,
`Sistema: g + p = 20 e 2g + 4p = 56.`,
`Da primeira: g = 20 − p. Substituindo: 2(20 − p) + 4p = 56 ⇒ 40 + 2p = 56.`,
`2p = 16 ⇒ p = 8 porcos; g = 12 galinhas.`,
`Conferindo: 12 + 8 = 20 cabeças; 24 + 32 = 56 pés.`],
d:`Problemas desse tipo aparecem na feira (quanto custa cada produto, sabendo o total de duas compras diferentes), na mistura de rações e adubos (quanto de cada ingrediente para atingir uma quantidade de proteína ou de nitrogênio) e na divisão de despesas da associação.`,
r:[`Esquecer que cada galinha tem 2 pés e cada porco 4.`,
`Errar o sinal ao usar o método da adição.`,
`Aceitar soluções negativas ou fracionárias em problemas de contagem.`,
`Achar que todo sistema tem exatamente uma solução.`],
v:`O Enem cobra sistemas lineares em problemas do cotidiano (preços, misturas, idades, contagens) e a interpretação gráfica de retas. Vestibulares pedem a discussão de sistemas (determinado, indeterminado, impossível), escalonamento e regra de Cramer.`}
});
Object.assign(QN,{
'galinhas-e-porcos':[
[`<span class="tb">Num terreiro há apenas galinhas e porcos. Ao todo, contam-se 20 cabeças e 56 pés.</span>O número de porcos é`,
[`8`,`12`,`14`,`6`,`10`],
`g + p = 20 e 2g + 4p = 56. Substituindo g = 20 − p: 40 + 2p = 56 ⇒ p = 8. As galinhas são 12, valor que pode ser confundido com a resposta.`],
[`<span class="tb">Um menino contou os animais de um terreiro com galinhas e porcos e disse ter encontrado 15 cabeças e 35 pés.</span>Sobre essa contagem, é correto afirmar que`,
[`ela está errada, pois o número de pés de galinhas e porcos é sempre par`,`há 5 porcos e 10 galinhas`,`há 2,5 porcos`,`há 10 porcos e 5 galinhas`,`há 7 porcos e 8 galinhas`],
`2g + 4p é sempre par, e 35 é ímpar. Resolvendo, p = (35 − 30)/2 = 2,5, número sem sentido. O sistema não tem solução inteira: a contagem está errada.`],
[`<span class="tb">Num plano cartesiano, cada equação de um sistema linear com duas incógnitas é representada por uma reta.</span>Se as duas retas forem paralelas e distintas, o sistema é`,
[`impossível, sem nenhuma solução`,`possível e determinado, com uma solução`,`possível e indeterminado, com infinitas soluções`,`possível, com duas soluções`,`impossível, com infinitas soluções`],
`Retas paralelas distintas não se cruzam: não há par (x, y) que satisfaça as duas equações. Retas coincidentes dariam infinitas soluções.`],
[`<span class="tb">Na feira, 3 kg de queijo e 2 L de mel custam R$ 220,00. Já 1 kg de queijo e 1 L de mel custam R$ 90,00.</span>O preço do quilo de queijo é`,
[`R$ 40,00`,`R$ 50,00`,`R$ 45,00`,`R$ 30,00`,`R$ 60,00`],
`3q + 2m = 220 e q + m = 90. Multiplicando a segunda por 2: 2q + 2m = 180. Subtraindo: q = 40. Então m = 50 (o preço do mel).`],
[`<span class="tb">Considere o sistema formado pelas equações x + y = 5 e 2x + 2y = 10.</span>Esse sistema é`,
[`possível e indeterminado, pois as equações representam a mesma reta`,`possível e determinado, com x = 2,5 e y = 2,5`,`impossível, pois as retas são paralelas`,`impossível, pois há duas equações iguais`,`possível e determinado, com x = 5 e y = 0`],
`A segunda equação é a primeira multiplicada por 2: as retas coincidem e todo ponto da reta é solução. (2,5; 2,5) e (5; 0) são apenas algumas das infinitas soluções.`]]
});
Object.assign(TEO,{
'consorcio-combinatoria':{c:[
`O <b>princípio fundamental da contagem</b> (ou princípio multiplicativo) diz que, se uma decisão pode ser tomada de m maneiras e outra, independente, de n maneiras, as duas juntas podem ser tomadas de <b>m·n</b> maneiras. Com 3 variedades de milho, 4 de feijão e 2 de abóbora, há 3·4·2 = 24 consórcios de uma variedade de cada.`,
`O <b>fatorial</b> de n é n! = n·(n − 1)·...·2·1 (0! = 1). A <b>permutação</b> de n elementos (todas as ordens possíveis de organizar n itens distintos) é <b>Pₙ = n!</b>: 5 culturas em 5 canteiros podem ser arrumadas de 5! = 120 formas.`,
`Ao escolher k itens entre n, a pergunta-chave é: <b>a ordem importa?</b> Se importa (fileiras numeradas, cargos diferentes, senhas), é <b>arranjo</b>: <b>A(n, k) = n!/(n − k)!</b>. Se não importa (um grupo, um consórcio, uma comissão), é <b>combinação</b>: <b>C(n, k) = n!/(k!·(n − k)!)</b>. Como cada grupo de k aparece em k! ordens diferentes, C(n, k) = A(n, k)/k!.`],
k:`Princípio multiplicativo: m·n. Permutação: n!. Ordem importa: A(n, k) = n!/(n − k)!. Ordem não importa: C(n, k) = n!/(k!(n − k)!).`,
x:[`Um agricultor tem sementes de 6 espécies e quer montar um consórcio com 3 delas. Quantos consórcios diferentes são possíveis? E se ele quiser plantar as 3 em fileiras numeradas (1ª, 2ª e 3ª)?`,
`Consórcio (grupo): a ordem não importa: C(6, 3) = 6!/(3!·3!) = 720/(6·6) = 20.`,
`Fileiras numeradas: a ordem importa: A(6, 3) = 6!/3! = 6·5·4 = 120.`,
`Relação: cada consórcio pode ser arrumado de 3! = 6 formas nas fileiras: 20 · 6 = 120.`,
`Com 8 espécies, os consórcios de 3 seriam C(8, 3) = 56.`],
d:`Consórcios como milho, feijão e abóbora, ou mandioca, feijão e gergelim, são práticas tradicionais da agricultura familiar e da agroecologia. A análise combinatória ajuda a planejar experimentos (quantas combinações testar), escalas de trabalho no mutirão e até senhas e placas.`,
r:[`Usar arranjo quando a ordem não importa (e vice-versa).`,
`Somar em vez de multiplicar no princípio fundamental da contagem.`,
`Esquecer de dividir por k! na combinação.`,
`Calcular n! errado esquecendo fatores.`],
v:`O Enem cobra muito o princípio multiplicativo, combinações e arranjos em situações como senhas, placas, cardápios, comissões e campeonatos, e problemas que misturam combinatória e probabilidade. Vestibulares pedem permutações com repetição e combinações complementares.`}
});
Object.assign(QN,{
'consorcio-combinatoria':[
[`<span class="tb">Um agricultor tem sementes de 6 espécies diferentes e quer formar um consórcio plantando 3 delas juntas na mesma área.</span>O número de consórcios diferentes possíveis é`,
[`20`,`120`,`18`,`216`,`720`],
`A ordem das espécies no consórcio não importa: C(6, 3) = 6!/(3!·3!) = 20. Calcular 6·5·4 = 120 conta ordens diferentes do mesmo grupo.`],
[`<span class="tb">O mesmo agricultor vai plantar 3 das 6 espécies em três fileiras numeradas (1ª, 2ª e 3ª), uma espécie por fileira, sem repetir.</span>O número de maneiras diferentes de fazer isso é`,
[`120`,`20`,`18`,`216`,`6`],
`Agora a ordem importa: A(6, 3) = 6·5·4 = 120. Repetições não são permitidas, por isso não é 6³ = 216.`],
[`<span class="tb">Para um consórcio, há 3 variedades de milho, 4 de feijão e 2 de abóbora. O agricultor vai escolher uma variedade de cada cultura.</span>O número de consórcios possíveis é`,
[`24`,`9`,`84`,`12`,`36`],
`Pelo princípio multiplicativo: 3 · 4 · 2 = 24. Somar 3 + 4 + 2 = 9 é o erro mais comum.`],
[`<span class="tb">Cinco culturas diferentes devem ser distribuídas em 5 canteiros, uma por canteiro.</span>O número de distribuições possíveis é`,
[`120`,`25`,`5`,`3 125`,`60`],
`É uma permutação de 5 elementos: 5! = 5·4·3·2·1 = 120. 5⁵ = 3 125 permitiria repetir culturas.`],
[`<span class="tb">Numa reunião da associação, 10 agricultores se cumprimentam, cada um apertando a mão de todos os outros uma única vez.</span>O número de apertos de mão é`,
[`45`,`90`,`100`,`20`,`10`],
`Cada aperto envolve um par de pessoas, sem ordem: C(10, 2) = 10·9/2 = 45. Contar 10·9 = 90 conta cada aperto duas vezes.`]]
});
Object.assign(TEO,{
'dados-da-quermesse':{c:[
`Num experimento aleatório com resultados <b>igualmente prováveis</b>, a probabilidade de um evento é <b>P = casos favoráveis/casos possíveis</b>. O conjunto de todos os resultados é o <b>espaço amostral</b>. Com dois dados, cada um com 6 faces, há <b>6 × 6 = 36</b> resultados igualmente prováveis (pares ordenados como (1, 6) e (6, 1), que são diferentes).`,
`As somas não são igualmente prováveis: a <b>soma 7</b> aparece de 6 jeitos — (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) —, então P(7) = 6/36 = 1/6, a soma mais provável. A <b>soma 2</b> só aparece com (1,1): P = 1/36; a soma 12, só com (6,6). Para “pelo menos um 6”, use o complementar: P(nenhum 6) = (5/6)² = 25/36, logo P(pelo menos um 6) = 11/36.`,
`A <b>lei dos grandes números</b> diz que, repetindo o experimento muitas vezes, a <b>frequência relativa</b> observada tende a se aproximar da probabilidade teórica. Em poucas jogadas, os resultados podem fugir bastante do esperado. O <b>valor esperado</b> de ocorrências é n·P: em 600 jogadas, esperam-se cerca de 100 somas 7.`],
k:`P = favoráveis/possíveis (casos equiprováveis). Dois dados: 36 resultados. P(soma 7) = 1/6; P(soma 2) = 1/36. Complementar para “pelo menos um”. Frequência → probabilidade com muitas repetições.`,
x:[`Na barraca da quermesse, quem acerta a soma de dois dados ganha um prêmio. Qual soma escolher? Qual a chance de acertar? Em 360 jogadas, quantas vezes se espera essa soma?`,
`Somas possíveis vão de 2 a 12, mas não têm a mesma chance.`,
`A soma 7 tem 6 combinações de 36: P = 1/6 ≈ 16,7%, a maior.`,
`A soma 12 tem 1 combinação: P = 1/36 ≈ 2,8%.`,
`Em 360 jogadas, esperam-se cerca de 360 · 1/6 = 60 somas 7, e cerca de 10 somas 12.`],
d:`Jogos de quermesse, rifas e loterias são exemplos de probabilidade no dia a dia. Entender que nem todos os resultados têm a mesma chance ajuda a não cair em armadilhas. Nas loterias, a chance de ganhar o prêmio máximo é minúscula: na Mega-Sena, com uma aposta simples, cerca de 1 em 50 milhões.`,
r:[`Achar que todas as somas de dois dados têm a mesma chance.`,
`Contar (1, 6) e (6, 1) como um só resultado.`,
`Achar que, depois de muitas jogadas sem 7, o 7 fica “mais provável” (os dados não têm memória).`,
`Somar probabilidades em vez de usar o complementar em “pelo menos um”.`],
v:`O Enem cobra probabilidade com dados, moedas, sorteios, cartas, urnas e jogos, além da relação entre frequência e probabilidade. Vestibulares pedem probabilidade condicional, eventos independentes e distribuição binomial.`}
});
Object.assign(QN,{
'dados-da-quermesse':[
[`<span class="tb">Na quermesse, um jogo consiste em lançar dois dados comuns e somar os pontos.</span>A probabilidade de a soma ser 7 é`,
[`1/6`,`1/11`,`7/36`,`1/12`,`1/36`],
`Há 36 resultados igualmente prováveis e 6 dão soma 7. P = 6/36 = 1/6. Achar que as 11 somas possíveis (2 a 12) são igualmente prováveis leva a 1/11.`],
[`<span class="tb">No mesmo jogo, com dois dados comuns,</span>a probabilidade de a soma ser 2 é`,
[`1/36`,`1/18`,`1/11`,`1/6`,`2/36`],
`A soma 2 só ocorre com (1, 1): 1 caso em 36.`],
[`<span class="tb">Lançam-se dois dados comuns.</span>A probabilidade de a soma ser maior ou igual a 10 é`,
[`1/6`,`1/12`,`1/4`,`3/11`,`1/36`],
`Soma 10: (4,6), (5,5), (6,4); soma 11: (5,6), (6,5); soma 12: (6,6). Total: 6 casos em 36 = 1/6.`],
[`<span class="tb">O dono da barraca lançou dois dados 600 vezes e anotou as somas.</span>O número de vezes que se espera obter a soma 7 é aproximadamente`,
[`100`,`7`,`55`,`300`,`600`],
`Valor esperado: n·P = 600 · 1/6 = 100. Pela lei dos grandes números, a frequência observada deve ficar próxima disso.`],
[`<span class="tb">Lançam-se dois dados comuns.</span>A probabilidade de sair pelo menos um 6 é`,
[`11/36`,`1/3`,`1/6`,`12/36`,`25/36`],
`P(nenhum 6) = (5/6)·(5/6) = 25/36. Complementar: 1 − 25/36 = 11/36. Somar 1/6 + 1/6 = 1/3 conta duas vezes o caso (6, 6).`]]
});
Object.assign(TEO,{
'producao-media-mediana':{c:[
`Para resumir dados de produção, usam-se medidas de tendência central. A <b>média aritmética</b> é a soma dos valores dividida pela quantidade. A <b>mediana</b> é o valor do meio com os dados em ordem (com quantidade par, a média dos dois centrais). A <b>moda</b> é o valor mais frequente (pode haver mais de uma, ou nenhuma).`,
`A média usa todos os valores e, por isso, é <b>sensível a valores extremos</b> (outliers). Num rebanho de vacas que produzem entre 8 e 14 litros por dia, uma única vaca de raça com 30 litros puxa a média para cima, enquanto a mediana quase não muda. Quando há valores muito fora do padrão, a <b>mediana</b> costuma representar melhor o valor “típico”.`,
`As <b>medidas de dispersão</b> indicam o quanto os dados variam. A <b>amplitude</b> é a diferença entre o maior e o menor valor. A <b>variância</b> é a média dos quadrados dos desvios em relação à média, e o <b>desvio padrão</b> é a raiz quadrada da variância, na mesma unidade dos dados. Dois rebanhos com a mesma média podem ter desvios padrões bem diferentes: o de menor desvio é mais homogêneo e previsível.`],
k:`Média = soma/quantidade (sensível a extremos). Mediana = valor central (resistente). Moda = mais frequente. Amplitude = máx − mín. Desvio padrão = dispersão em torno da média.`,
x:[`A produção diária (L) de 8 vacas é: 8, 10, 10, 12, 12, 12, 14 e 30 (vaca de raça). Calcule média, mediana, moda e amplitude. E sem a vaca de raça?`,
`Soma: 108 L. Média: 108/8 = 13,5 L.`,
`Mediana (dados já em ordem, 8 valores): (12 + 12)/2 = 12 L. Moda: 12 L. Amplitude: 30 − 8 = 22 L.`,
`Sem a vaca de raça (7 vacas): soma 78, média ≈ 11,1 L; mediana 12 L.`,
`A vaca de 30 L aumentou a média em mais de 2 litros, mas não mudou a mediana.`],
d:`O controle leiteiro (anotar quanto cada vaca produz) ajuda a decidir quais animais manter, quais descartar e como alimentar o rebanho. Nas cooperativas de leite, médias e medianas da produção por produtor ajudam a planejar a coleta e a remuneração.`,
r:[`Calcular a mediana sem ordenar os dados.`,
`Usar a média como valor típico quando há um valor muito fora do padrão.`,
`Confundir moda com mediana.`,
`Achar que desvio padrão alto significa produção alta.`],
v:`O Enem cobra média, mediana e moda em tabelas e gráficos, a escolha da medida mais representativa, médias ponderadas e a interpretação do desvio padrão. Vestibulares pedem cálculo de variância e desvio padrão.`}
});
Object.assign(QN,{
'producao-media-mediana':[
[`<span class="tb">A produção diária de leite, em litros, de 8 vacas de um sítio foi registrada: 8, 10, 10, 12, 12, 12, 14 e 30.</span>A média, a mediana e a moda desses dados são, respectivamente,`,
[`13,5 L, 12 L e 12 L`,`12 L, 13,5 L e 12 L`,`13,5 L, 12 L e 30 L`,`12 L, 12 L e 10 L`,`15 L, 12 L e 12 L`],
`Média: 108/8 = 13,5. Mediana: média do 4º e do 5º valores, (12 + 12)/2 = 12. Moda: 12 (aparece três vezes).`],
[`<span class="tb">No rebanho anterior, a vaca que produz 30 L por dia é de raça, enquanto as outras são mestiças.</span>Retirando essa vaca dos dados, é correto afirmar que`,
[`a média diminui bastante e a mediana permanece 12 L`,`a média e a mediana permanecem iguais`,`a média aumenta e a mediana diminui`,`a mediana diminui bastante e a média não muda`,`a moda passa a ser 30 L`],
`Sem o 30: média 78/7 ≈ 11,1 L (cai mais de 2 L). Mediana dos 7 valores (8, 10, 10, 12, 12, 12, 14): o 4º valor, 12 L. A mediana resiste a valores extremos.`],
[`<span class="tb">Um técnico quer informar, num relatório, a produção “típica” das vacas mestiças de uma comunidade, sabendo que há algumas poucas vacas de raça com produção muito alta.</span>A medida mais adequada para isso é`,
[`a mediana, por ser pouco afetada por valores extremos`,`a média, por usar todos os valores`,`a amplitude`,`o maior valor`,`a soma das produções`],
`Poucas vacas de produção muito alta puxariam a média para cima, distorcendo o valor típico. A mediana não é influenciada pela magnitude dos extremos.`],
[`<span class="tb">As produções diárias de leite de um rebanho variam de 8 L (menor valor) a 30 L (maior valor).</span>A amplitude desses dados é`,
[`22 L`,`38 L`,`19 L`,`30 L`,`3,75 L`],
`Amplitude = maior − menor = 30 − 8 = 22 L. Ela indica a dispersão de forma simples, mas depende só dos extremos.`],
[`<span class="tb">Dois rebanhos têm a mesma média de produção, 12 L por vaca por dia. No rebanho A, o desvio padrão é 1 L; no B, 5 L.</span>Pode-se concluir que`,
[`as produções do rebanho A são mais homogêneas, mais próximas da média, que as do B`,`o rebanho B produz mais leite no total`,`o rebanho A tem vacas que produzem mais`,`os dois rebanhos são igualmente homogêneos`,`o rebanho B não tem nenhuma vaca abaixo de 12 L`],
`O desvio padrão mede a dispersão em torno da média. Com 1 L, as vacas de A produzem perto de 12 L; com 5 L, as de B variam muito mais.`]]
});
Object.assign(TEO,{
'area-do-terreno':{c:[
`As áreas das principais figuras planas: <b>retângulo</b>, A = b·h; <b>quadrado</b>, A = ℓ²; <b>triângulo</b>, A = b·h/2 (metade do retângulo de mesma base e altura); <b>paralelogramo</b>, A = b·h; <b>trapézio</b>, <b>A = (B + b)·h/2</b>, a média das bases vezes a altura; <b>círculo</b>, A = π·r².`,
`Terrenos irregulares podem ser <b>decompostos</b> em figuras conhecidas (retângulos, triângulos, trapézios), somando-se as áreas. As unidades de área são quadradas: 1 m² é um quadrado de 1 m de lado; <b>1 hectare = 10 000 m²</b> (100 m × 100 m); 1 km² = 1 000 000 m² = 100 ha. No Nordeste também se usam unidades tradicionais, como a tarefa (no Ceará, cerca de 3 025 m²).`,
`Se todas as medidas de uma figura forem multiplicadas por k, a área fica multiplicada por <b>k²</b>. Um mapa ou planta em escala 1 : n representa áreas reduzidas n² vezes. Por isso, um terreno com o dobro das medidas tem quatro vezes a área.`],
k:`Retângulo b·h; triângulo b·h/2; trapézio (B + b)·h/2; círculo π·r². 1 ha = 10 000 m². Medidas × k → área × k².`,
x:[`Um terreno em forma de trapézio tem fundo de 120 m, frente de 80 m e comprimento (distância entre frente e fundo) de 100 m. Qual sua área em hectares?`,
`Fórmula do trapézio: A = (B + b)·h/2.`,
`A = (120 + 80) · 100/2 = 200 · 50.`,
`A = 10 000 m².`,
`Em hectares: 10 000/10 000 = 1 ha.`],
d:`Saber calcular a área do terreno é essencial para comprar ou vender terra, calcular a quantidade de sementes e adubo e fazer o cadastro rural. Pivôs de irrigação formam áreas circulares visíveis em imagens de satélite.`,
r:[`Esquecer de dividir por 2 no triângulo e no trapézio.`,
`Somar as bases do trapézio e multiplicar pela altura sem dividir por 2.`,
`Confundir hectare com metro quadrado.`,
`Achar que dobrar as medidas dobra a área.`],
v:`O Enem cobra áreas de terrenos, pisos, paredes, regiões em mapas e plantas, decomposição de figuras e conversão de unidades. Vestibulares pedem áreas de polígonos regulares, setores circulares e relações com semelhança.`}
});
Object.assign(QN,{
'area-do-terreno':[
[`<span class="tb">Um terreno tem forma de trapézio: o fundo mede 120 m, a frente mede 80 m e a distância entre a frente e o fundo é de 100 m.</span>A área do terreno é`,
[`1 hectare`,`2 hectares`,`0,5 hectare`,`10 hectares`,`0,1 hectare`],
`A = (120 + 80)·100/2 = 10 000 m² = 1 ha. Esquecer de dividir por 2 dá 2 ha.`],
[`<span class="tb">Um canteiro triangular tem base de 60 m e altura de 40 m.</span>Sua área é`,
[`1 200 m²`,`2 400 m²`,`100 m²`,`50 m²`,`4 800 m²`],
`A = b·h/2 = 60·40/2 = 1 200 m². Sem dividir por 2, seria a área do retângulo, 2 400 m².`],
[`<span class="tb">Um pivô central de irrigação gira em torno de um ponto, molhando um círculo de 100 m de raio. Use π = 3,14.</span>A área irrigada é de aproximadamente`,
[`3,14 ha`,`314 ha`,`0,0314 ha`,`6,28 ha`,`31,4 ha`],
`A = π·r² = 3,14 · 100² = 31 400 m² = 3,14 ha. Usar 2πr (628 m) confundiria área com comprimento da circunferência.`],
[`<span class="tb">Um agricultor compra um terreno retangular com o dobro do comprimento e o dobro da largura do terreno que já tinha.</span>A área do novo terreno, em relação à do antigo, é`,
[`4 vezes maior`,`2 vezes maior`,`8 vezes maior`,`igual`,`3 vezes maior`],
`Multiplicando as duas dimensões por 2, a área é multiplicada por 2 · 2 = 4.`],
[`<span class="tb">Um terreno é formado por um retângulo de 50 m por 30 m, ao lado do qual há um triângulo retângulo com catetos de 30 m e 20 m.</span>A área total do terreno é`,
[`1 800 m²`,`2 100 m²`,`1 500 m²`,`600 m²`,`130 m²`],
`Retângulo: 50·30 = 1 500 m². Triângulo: 30·20/2 = 300 m². Total: 1 800 m². Sem dividir a área do triângulo por 2, daria 2 100 m².`]]
});
Object.assign(TEO,{
'silo-de-milho':{c:[
`O <b>volume</b> de prismas e cilindros é <b>área da base × altura</b>. No <b>cilindro</b>, a base é um círculo: <b>V = π·r²·h</b>. Pirâmides e cones de mesma base e mesma altura que um prisma ou cilindro têm <b>um terço</b> do volume: no <b>cone</b>, <b>V = π·r²·h/3</b>. A <b>esfera</b> tem V = 4·π·r³/3.`,
`Um <b>silo</b> costuma ter um corpo cilíndrico e uma cobertura cônica: o volume total é a soma dos dois. Unidades: 1 m³ = 1 000 L. Para saber quanto grão cabe, multiplica-se o volume pela <b>densidade aparente</b> do grão (milho, cerca de 750 kg/m³): 1 m³ de milho tem cerca de 750 kg, ou 12,5 sacas de 60 kg.`,
`Como o raio aparece ao quadrado, <b>dobrar o raio quadruplica</b> o volume, enquanto dobrar a altura apenas o dobra. Em sólidos semelhantes, com todas as medidas multiplicadas por k, o volume é multiplicado por <b>k³</b>: um silo com o dobro de todas as medidas guarda 8 vezes mais.`],
k:`Cilindro: V = π·r²·h. Cone: V = π·r²·h/3. Esfera: 4πr³/3. 1 m³ = 1 000 L. Raio × 2 → volume × 4; todas as medidas × k → volume × k³.`,
x:[`Um silo tem corpo cilíndrico de raio 2 m e altura 6 m, com teto cônico de 1,5 m de altura. Qual o volume total? Quantas toneladas de milho cabem? (π = 3; milho: 750 kg/m³)`,
`Cilindro: 3 · 2² · 6 = 72 m³.`,
`Cone: 3 · 2² · 1,5/3 = 6 m³.`,
`Total: 78 m³.`,
`Milho: 78 · 750 = 58 500 kg ≈ 58,5 t, ou 975 sacas de 60 kg (enchendo também o cone).`],
d:`Silos, paióis, caixas d’água e tambores guardam a produção e a água do sítio. Silos de superfície e silos “bolsa” guardam o milho para o rebanho na seca. Calcular o volume ajuda a dimensionar a estrutura e a saber quantos animais se consegue alimentar.`,
r:[`Esquecer de dividir por 3 no volume do cone.`,
`Usar o diâmetro em vez do raio.`,
`Achar que dobrar o raio dobra o volume.`,
`Confundir massa (kg) com volume (m³).`],
v:`O Enem cobra volumes de cilindros, cones, prismas, pirâmides e esferas em embalagens, reservatórios, silos e construções, e a relação entre escala e volume. Vestibulares pedem troncos de cone, áreas de superfície e inscrição de sólidos.`}
});
Object.assign(QN,{
'silo-de-milho':[
[`<span class="tb">Um silo de grãos tem corpo cilíndrico com 2 m de raio e 6 m de altura, coberto por um cone com mesmo raio e 1,5 m de altura. Use π = 3.</span>O volume total do silo é`,
[`78 m³`,`90 m³`,`72 m³`,`84 m³`,`26 m³`],
`Cilindro: 3·4·6 = 72 m³. Cone: 3·4·1,5/3 = 6 m³. Total: 78 m³. Esquecer o 1/3 do cone dá 90 m³.`],
[`<span class="tb">Um cone e um cilindro têm a mesma base e a mesma altura.</span>O volume do cone, em relação ao do cilindro, é`,
[`um terço`,`a metade`,`igual`,`o dobro`,`um quarto`],
`V<sub>cone</sub> = π·r²·h/3 e V<sub>cilindro</sub> = π·r²·h. A mesma relação vale entre pirâmide e prisma.`],
[`<span class="tb">Um agricultor quer aumentar a capacidade de seu silo cilíndrico e pode escolher entre dobrar o raio ou dobrar a altura.</span>Comparando as opções, o volume fica`,
[`4 vezes maior com o raio dobrado e 2 vezes maior com a altura dobrada`,`2 vezes maior nos dois casos`,`4 vezes maior nos dois casos`,`2 vezes maior com o raio e 4 vezes maior com a altura`,`8 vezes maior com o raio dobrado`],
`V = π·r²·h: o raio entra ao quadrado (fator 4) e a altura, com expoente 1 (fator 2).`],
[`<span class="tb">Um silo cilíndrico tem 72 m³ de capacidade. A densidade aparente do milho é de 750 kg/m³.</span>A massa de milho que o silo pode armazenar é`,
[`54 t`,`96 t`,`5,4 t`,`0,1 t`,`540 t`],
`m = 72 · 750 = 54 000 kg = 54 t. Dividir 72 000 por 750 daria 96, um erro de operação.`],
[`<span class="tb">Uma caixa d’água esférica tem raio interno de 1 m. Use π ≈ 3,14 e V = 4·π·r³/3.</span>Sua capacidade é aproximadamente`,
[`4 190 L`,`3 140 L`,`12 560 L`,`1 000 L`,`419 L`],
`V = 4 · 3,14 · 1/3 ≈ 4,19 m³ ≈ 4 190 L.`]]
});
Object.assign(TEO,{
'mapa-do-sitio':{c:[
`No <b>plano cartesiano</b>, cada ponto é um par ordenado (x, y): x é a abscissa (posição horizontal) e y é a ordenada (vertical). Colocando a casa na origem (0, 0) e usando metros, é possível descrever o sítio inteiro: o poço em (60, 80), o curral em (−30, 40) e assim por diante.`,
`A <b>distância</b> entre A(x₁, y₁) e B(x₂, y₂) vem do teorema de Pitágoras: as diferenças Δx e Δy são os catetos e a distância é a hipotenusa: <b>d = √((x₂ − x₁)² + (y₂ − y₁)²)</b>. O <b>ponto médio</b> do segmento AB é <b>((x₁ + x₂)/2, (y₁ + y₂)/2)</b>.`,
`A <b>reta</b> que passa por dois pontos tem <b>coeficiente angular</b> <b>m = (y₂ − y₁)/(x₂ − x₁)</b>, que mede sua inclinação, e equação <b>y − y₁ = m·(x − x₁)</b>. Retas <b>paralelas</b> têm o mesmo m; retas <b>perpendiculares</b> têm coeficientes que obedecem a <b>m₁·m₂ = −1</b> (por exemplo, 2 e −1/2).`],
k:`d = √(Δx² + Δy²). Ponto médio = média das coordenadas. m = Δy/Δx. Paralelas: mesmo m. Perpendiculares: m₁·m₂ = −1.`,
x:[`Num mapa do sítio com a casa na origem (0, 0), o poço está em (60, 80), em metros. Qual a distância da casa ao poço? Qual o ponto médio, onde se pode pôr uma caixa d’água? Qual a equação da reta da mangueira?`,
`Distância: √(60² + 80²) = √(3 600 + 6 400) = √10 000 = 100 m.`,
`Ponto médio: (30, 40).`,
`Coeficiente angular: m = 80/60 = 4/3.`,
`Reta passando pela origem: y = (4/3)·x. O ponto (30, 40) satisfaz: 40 = (4/3)·30.`],
d:`Mapas de propriedades, croquis para o Cadastro Ambiental Rural (CAR) e o GPS do celular usam coordenadas. Com elas, calculam-se distâncias para cercas, encanamentos e linhas de energia sem precisar medir tudo no chão.`,
r:[`Somar as coordenadas em vez de subtrair no cálculo da distância.`,
`Esquecer de elevar ao quadrado as diferenças.`,
`Inverter Δx e Δy no coeficiente angular.`,
`Achar que retas perpendiculares têm coeficientes opostos (são “inversos e opostos”).`],
v:`O Enem cobra coordenadas em mapas e GPS, distância entre pontos, ponto médio e retas em gráficos. Vestibulares pedem equações da reta e da circunferência, posições relativas e distância de ponto a reta.`}
});
Object.assign(QN,{
'mapa-do-sitio':[
[`<span class="tb">Num mapa do sítio, com unidades em metros, a casa está na origem (0, 0) e o poço, no ponto (60, 80).</span>A distância em linha reta entre a casa e o poço é`,
[`100 m`,`140 m`,`20 m`,`70 m`,`10 000 m`],
`d = √(60² + 80²) = √10 000 = 100 m. Somar 60 + 80 = 140 m daria o caminho “em L”, e não a distância em linha reta.`],
[`<span class="tb">Um agricultor quer instalar uma caixa d’água exatamente no meio do caminho entre o curral, em (20, 10), e a casa de farinha, em (60, 50), com coordenadas em metros.</span>A caixa deve ficar no ponto`,
[`(40, 30)`,`(80, 60)`,`(20, 20)`,`(40, 40)`,`(30, 40)`],
`Ponto médio: ((20 + 60)/2, (10 + 50)/2) = (40, 30).`],
[`<span class="tb">Uma mangueira vai em linha reta da casa, em (0, 0), até o poço, em (60, 80).</span>A equação da reta que representa a mangueira é`,
[`y = (4/3)·x`,`y = (3/4)·x`,`y = x + 20`,`y = 60x + 80`,`y = −(4/3)·x`],
`m = (80 − 0)/(60 − 0) = 4/3, e a reta passa pela origem: y = (4/3)x. Inverter a razão dá 3/4.`],
[`<span class="tb">Uma cerca segue a reta y = 2x + 1. Outra cerca deve ser perpendicular a ela.</span>O coeficiente angular da segunda cerca é`,
[`−1/2`,`2`,`−2`,`1/2`,`1`],
`Para retas perpendiculares, m₁·m₂ = −1. Com m₁ = 2, m₂ = −1/2. A reta com m = 2 seria paralela.`],
[`<span class="tb">No mapa do sítio, com a casa na origem, o curral está no ponto (−30, 40), em metros.</span>A distância entre a casa e o curral é`,
[`50 m`,`10 m`,`70 m`,`35 m`,`2 500 m`],
`d = √((−30)² + 40²) = √(900 + 1 600) = √2 500 = 50 m. Coordenadas negativas indicam direção, mas ao quadrado ficam positivas.`]]
});
Object.assign(TEO,{
'esquadro-do-pedreiro':{c:[
`O <b>teorema de Pitágoras</b>: em todo triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos: <b>a² = b² + c²</b>. A hipotenusa é o maior lado, oposto ao ângulo reto. Com dois lados conhecidos, calcula-se o terceiro: hipotenusa a = √(b² + c²); cateto b = √(a² − c²).`,
`A <b>recíproca</b> também vale: se num triângulo a² = b² + c², então o ângulo oposto ao lado a é reto. Se a² > b² + c², o ângulo é <b>obtuso</b> (maior que 90°); se a² < b² + c², é <b>agudo</b>. É assim que se confere se um canto está “no esquadro”.`,
`Os <b>ternos pitagóricos</b> são números inteiros que satisfazem o teorema: <b>3-4-5</b> (9 + 16 = 25), 5-12-13, 8-15-17, e todos os múltiplos (6-8-10, 30-40-50). Pedreiros marcam 3 m numa linha, 4 m na outra e conferem se a diagonal dá 5 m: se der, o canto tem 90°. A mesma ideia calcula a diagonal de um terreno, o tamanho de uma escada ou de uma rampa.`],
k:`a² = b² + c² (a = hipotenusa). Recíproca: se vale, o ângulo é reto. Diagonal maior → obtuso; menor → agudo. 3-4-5 e múltiplos.`,
x:[`Um pedreiro marca 1,2 m numa parede e 1,6 m na outra, a partir do canto. Que diagonal ele deve medir para o canto estar no esquadro? Se medir 2,1 m, o ângulo é maior ou menor que 90°?`,
`Para ângulo reto: d² = 1,2² + 1,6² = 1,44 + 2,56 = 4,00.`,
`d = 2,0 m (é o terno 3-4-5 multiplicado por 0,4).`,
`Se a diagonal medir 2,1 m: 2,1² = 4,41 > 4,00.`,
`Então o ângulo é obtuso (maior que 90°): as paredes estão “abertas” e precisam ser ajustadas.`],
d:`Na construção de casas, galpões, currais e cisternas, o método 3-4-5 com trena ou cordas garante cantos retos sem esquadro grande. Também se usa para conferir se um terreno retangular está bem demarcado (as duas diagonais devem ter o mesmo tamanho).`,
r:[`Somar os lados sem elevar ao quadrado.`,
`Usar a hipotenusa como cateto.`,
`Achar que qualquer triângulo obedece a Pitágoras (só o retângulo).`,
`Esquecer de tirar a raiz quadrada no final.`],
v:`O Enem cobra Pitágoras em escadas, rampas, telas de TV (polegadas), terrenos, cabos e distâncias. Vestibulares pedem relações métricas no triângulo retângulo e aplicações em geometria espacial (diagonal do cubo e do bloco).`}
});
Object.assign(QN,{
'esquadro-do-pedreiro':[
[`<span class="tb">Para tirar o esquadro de uma parede, um pedreiro marca 1,2 m numa direção e 1,6 m na outra, a partir do canto.</span>Para o ângulo ser reto, a distância entre as duas marcas deve ser`,
[`2,0 m`,`2,8 m`,`0,4 m`,`4,0 m`,`1,4 m`],
`d² = 1,2² + 1,6² = 1,44 + 2,56 = 4,00 ⇒ d = 2,0 m. 4,0 é o valor de d², antes da raiz; 2,8 seria a soma dos lados.`],
[`<span class="tb">Ao conferir o canto de um curral, um pedreiro marcou 6 m e 8 m a partir do canto e mediu 9 m entre as marcas.</span>Pode-se concluir que o ângulo do canto é`,
[`agudo, menor que 90°`,`reto, igual a 90°`,`obtuso, maior que 90°`,`raso, igual a 180°`,`impossível de determinar`],
`Para 90°, a diagonal seria √(36 + 64) = 10 m. Como 9² = 81 < 100, o ângulo é menor que 90° (agudo).`],
[`<span class="tb">Os números 3, 4 e 5 formam um terno pitagórico.</span>Também formam os lados de um triângulo retângulo os números`,
[`9, 12 e 15`,`4, 5 e 6`,`3, 5 e 7`,`6, 9 e 12`,`5, 6 e 7`],
`9-12-15 é o terno 3-4-5 multiplicado por 3: 81 + 144 = 225 = 15². Nos outros, a igualdade não vale (por exemplo, 16 + 25 ≠ 36).`],
[`<span class="tb">Uma escada de 5 m está apoiada numa parede vertical, com o pé a 3 m da parede, num chão plano.</span>A altura em que a escada toca a parede é`,
[`4 m`,`2 m`,`8 m`,`5,8 m`,`16 m`],
`5² = 3² + h² ⇒ h² = 25 − 9 = 16 ⇒ h = 4 m. Somar 3² + 5² (resultado ≈ 5,8 m) trataria a escada como cateto.`],
[`<span class="tb">Um terreno retangular mede 30 m por 40 m. O dono quer passar uma cerca em diagonal, de um canto ao canto oposto.</span>O comprimento dessa cerca é`,
[`50 m`,`70 m`,`35 m`,`2 500 m`,`10 m`],
`d = √(30² + 40²) = √2 500 = 50 m (terno 3-4-5 multiplicado por 10).`]]
});
Object.assign(TEO,{
'escala-do-mapa':{c:[
`A <b>escala</b> é a razão entre uma medida no desenho e a medida real correspondente, <b>na mesma unidade</b>: <b>E = d<sub>mapa</sub>/d<sub>real</sub></b>. A escala 1 : 100 000 significa que 1 cm no mapa representa 100 000 cm na realidade, isto é, 1 km. Para converter: 1 km = 1 000 m = 100 000 cm.`,
`Uma <b>escala grande</b> (como 1 : 50 000) mostra uma área pequena com muitos detalhes; uma <b>escala pequena</b> (como 1 : 1 000 000) mostra uma área grande com poucos detalhes. Quanto <b>maior o denominador</b>, <b>menor</b> a escala. Mapas de municípios costumam usar escalas como 1 : 100 000; plantas de casas, 1 : 50 ou 1 : 100.`,
`Para <b>áreas</b>, a razão fica elevada ao quadrado: numa escala 1 : n, 1 cm² no mapa representa n² cm² na realidade. Na escala 1 : 100 000, 1 cm² no mapa vale 1 km² (1 km × 1 km). Para volumes (maquetes), a razão fica ao cubo.`],
k:`Escala = mapa/real (mesma unidade). 1 : 100 000 → 1 cm = 1 km. Denominador maior = escala menor. Áreas: razão ao quadrado.`,
x:[`Num mapa do município na escala 1 : 100 000, a estrada do sítio até a sede mede 4,5 cm. Qual a distância real? E numa planta em escala 1 : 50, que tamanho tem uma parede de 10 m?`,
`Mapa: 4,5 cm × 100 000 = 450 000 cm.`,
`Em km: 450 000 cm = 4 500 m = 4,5 km.`,
`Planta: 10 m = 1 000 cm; dividindo por 50: 20 cm no desenho.`,
`Uma área de 2 cm × 3 cm no mapa (6 cm²) corresponde a 6 km² na realidade.`],
d:`Mapas do IBGE, da prefeitura e do Google Maps têm escala (uma barrinha ou uma razão). Com eles, estima-se a distância até a escola, o posto de saúde ou a feira. Engenheiros e técnicos usam plantas em escala para construir cisternas, casas e açudes.`,
r:[`Esquecer de converter centímetros em quilômetros.`,
`Achar que 1 : 1 000 000 é uma escala maior que 1 : 50 000.`,
`Usar a mesma razão para áreas, sem elevar ao quadrado.`,
`Dividir pela escala quando se deveria multiplicar, ou vice-versa.`],
v:`O Enem cobra muito escalas em mapas, plantas e maquetes, conversões de unidades e escala de áreas. Vestibulares pedem também escala gráfica e razão entre volumes.`}
});
Object.assign(QN,{
'escala-do-mapa':[
[`<span class="tb">Num mapa do município na escala 1 : 100 000, a distância entre o sítio e a sede da cidade, medida com régua, é de 4,5 cm.</span>A distância real é`,
[`4,5 km`,`45 km`,`450 m`,`0,45 km`,`450 km`],
`4,5 cm · 100 000 = 450 000 cm = 4 500 m = 4,5 km. Errar a conversão de cm para km é o erro mais comum.`],
[`<span class="tb">Um açude fica a 2 km de uma escola. Um estudante quer representar essa distância num mapa na escala 1 : 50 000.</span>No mapa, a distância deve medir`,
[`4 cm`,`40 cm`,`0,4 cm`,`2 cm`,`25 cm`],
`2 km = 200 000 cm. Dividindo por 50 000: 4 cm.`],
[`<span class="tb">Num mapa na escala 1 : 100 000, uma área de preservação é representada por um retângulo de 2 cm por 3 cm.</span>A área real dessa reserva é`,
[`6 km²`,`600 km²`,`0,6 km²`,`60 km²`,`5 km²`],
`Cada cm no mapa vale 1 km: o retângulo real mede 2 km por 3 km, ou seja, 6 km². Equivalente: 6 cm² · (100 000)² = 6 km².`],
[`<span class="tb">Um técnico precisa de um mapa com mais detalhes das estradas vicinais de um município e pode escolher entre as escalas 1 : 50 000 e 1 : 1 000 000.</span>Ele deve escolher`,
[`1 : 50 000, por ser uma escala maior, que mostra mais detalhes`,`1 : 1 000 000, por ser uma escala maior`,`1 : 1 000 000, por mostrar mais detalhes`,`qualquer uma, pois as duas mostram os mesmos detalhes`,`1 : 50 000, por ser uma escala menor`],
`Quanto menor o denominador, maior a escala e mais detalhes: em 1 : 50 000, 1 cm representa 500 m; em 1 : 1 000 000, 1 cm representa 10 km.`],
[`<span class="tb">Uma maquete de uma casa de taipa foi feita na escala 1 : 50.</span>Uma parede de 10 m de comprimento aparece na maquete com`,
[`20 cm`,`2 cm`,`50 cm`,`5 cm`,`500 cm`],
`10 m = 1 000 cm. 1 000/50 = 20 cm.`]]
});
Object.assign(TEO,{
'juros-simples-compostos':{c:[
`Nos <b>juros simples</b>, a cada período os juros são calculados sobre o capital inicial: <b>J = C·i·t</b> e <b>M = C·(1 + i·t)</b>. Nos <b>juros compostos</b>, os juros de cada período se somam ao saldo e rendem juros no período seguinte: <b>M = C·(1 + i)ᵗ</b>. A taxa i e o tempo t devem estar na <b>mesma unidade</b> (taxa mensal com tempo em meses).`,
`Em juros compostos, as taxas não se convertem por simples multiplicação: 1% ao mês não é 12% ao ano, mas (1,01)¹² − 1 ≈ 12,7% ao ano. Isso se chama <b>taxa equivalente</b>. Por isso, uma taxa mensal aparentemente pequena pode virar um custo anual alto.`,
`Linhas de crédito rural, como as do Pronaf, têm taxas subsidiadas, bem menores que as do mercado. Já o <b>rotativo do cartão de crédito</b> e o cheque especial cobram juros compostos muito altos (às vezes acima de 10% ao mês): uma dívida de R$ 1 000 a 15% ao mês vira cerca de R$ 1 521 em só 3 meses. Comparar o <b>valor total pago</b>, e não só a parcela, é a forma segura de escolher.`],
k:`Simples: M = C(1 + i·t). Compostos: M = C(1 + i)ᵗ. Mesma unidade para i e t. Taxa equivalente: (1 + i<sub>mês</sub>)¹² − 1 ao ano.`,
x:[`Um agricultor pega R$ 5 000 a 2% ao mês por 12 meses. Quanto deve em juros simples e em juros compostos? (1,02¹² ≈ 1,268)`,
`Simples: M = 5 000 · (1 + 0,02 · 12) = 5 000 · 1,24 = R$ 6 200.`,
`Compostos: M = 5 000 · 1,02¹² ≈ 5 000 · 1,268 = R$ 6 340.`,
`Diferença: R$ 140, causada pelos juros sobre juros.`,
`A taxa anual equivalente aos 2% ao mês compostos é cerca de 26,8%, e não 24%.`],
d:`Antes de financiar sementes, adubo ou uma máquina, vale procurar as linhas de crédito para a agricultura familiar no banco ou na assistência técnica, que costumam ter juros bem menores. Evitar o rotativo do cartão e o empréstimo com agiota protege a renda da família.`,
r:[`Multiplicar a taxa mensal por 12 para obter a anual em juros compostos.`,
`Usar taxa ao mês com tempo em anos.`,
`Comparar empréstimos só pelo valor da parcela.`,
`Esquecer que os juros compostos crescem mais rápido com o tempo.`],
v:`O Enem cobra juros simples e compostos, taxas equivalentes, comparação de planos de financiamento e o perigo do rotativo do cartão. Vestibulares pedem cálculos de montante, taxa e tempo (com logaritmos) e sistemas de amortização.`}
});
Object.assign(QN,{
'juros-simples-compostos':[
[`<span class="tb">Um agricultor pega emprestados R$ 5 000,00 a 2% ao mês, para pagar de uma só vez após 12 meses. Use 1,02¹² ≈ 1,268.</span>O valor a pagar em juros compostos é, aproximadamente,`,
[`R$ 6 340,00`,`R$ 6 200,00`,`R$ 5 120,00`,`R$ 1 340,00`,`R$ 17 000,00`],
`M = 5 000 · 1,02¹² ≈ 5 000 · 1,268 = R$ 6 340. Em juros simples seria R$ 6 200; R$ 1 340 são só os juros.`],
[`<span class="tb">Uma pessoa deixa de pagar a fatura de R$ 1 000,00 do cartão e entra no rotativo, com juros compostos de 15% ao mês. Use 1,15³ ≈ 1,521.</span>Após 3 meses sem pagar nada, a dívida será aproximadamente`,
[`R$ 1 521,00`,`R$ 1 450,00`,`R$ 1 150,00`,`R$ 1 045,00`,`R$ 4 500,00`],
`M = 1 000 · 1,15³ ≈ R$ 1 521. Em juros simples seria R$ 1 450. Em apenas 3 meses, a dívida cresceu mais de 50%.`],
[`<span class="tb">Um banco anuncia juros compostos de 1% ao mês. Use 1,01¹² ≈ 1,127.</span>A taxa anual equivalente é aproximadamente`,
[`12,7%`,`12%`,`1%`,`10%`,`127%`],
`(1,01)¹² − 1 ≈ 0,127 = 12,7% ao ano. Multiplicar 1% por 12 só vale em juros simples.`],
[`<span class="tb">Um empréstimo em juros simples tem taxa de 3% ao mês e prazo de 2 anos.</span>Para aplicar a fórmula M = C·(1 + i·t), devem ser usados`,
[`i = 0,03 e t = 24`,`i = 0,03 e t = 2`,`i = 3 e t = 24`,`i = 0,36 e t = 24`,`i = 3 e t = 2`],
`A taxa é mensal, então o tempo deve estar em meses: 2 anos = 24 meses. A taxa entra na forma decimal: 3% = 0,03.`],
[`<span class="tb">Um agricultor pode tomar o mesmo valor emprestado, pela mesma taxa mensal e pelo mesmo prazo de vários meses, em juros simples ou em juros compostos.</span>Para quem toma o empréstimo, é mais vantajoso`,
[`juros simples, pois o montante a pagar é menor quando o prazo é maior que um período`,`juros compostos, pois os juros são menores`,`os dois, pois sempre dão o mesmo valor`,`juros compostos, pois a taxa é aplicada só uma vez`,`juros simples, só se o prazo for de um único mês`],
`Para mais de um período, os juros compostos geram juros sobre juros e o montante fica maior. Num único período, os dois regimes dão o mesmo valor.`]]
});
Object.assign(TEO,{
'doce-de-leite-lucro':{c:[
`Num pequeno negócio, o <b>custo total</b> tem uma parte fixa (aluguel, energia, embalagens de base, que não dependem da produção) e uma parte variável (leite, açúcar e pote de cada unidade): <b>C(x) = custo fixo + custo unitário·x</b>. A <b>receita</b> é <b>R(x) = preço·x</b>. O <b>lucro</b> é <b>L(x) = R(x) − C(x) = (preço − custo unitário)·x − custo fixo</b>. Todas são funções afins.`,
`O <b>ponto de equilíbrio</b> (ou de nivelamento) é a quantidade em que a receita iguala o custo e o lucro é zero: <b>x = custo fixo/(preço − custo unitário)</b>. Abaixo dele há prejuízo; acima, lucro. A diferença (preço − custo unitário) é a <b>margem de contribuição</b> de cada unidade: quanto cada pote vendido ajuda a pagar o custo fixo.`,
`No gráfico, as retas da receita e do custo se cruzam no ponto de equilíbrio. A reta da receita começa na origem (sem vendas, sem receita); a do custo começa no custo fixo. Aumentar o preço ou reduzir o custo unitário aumenta a margem e <b>diminui</b> o ponto de equilíbrio.`],
k:`C(x) = fixo + unitário·x; R(x) = preço·x; L(x) = R − C. Equilíbrio: x = fixo/(preço − unitário). Abaixo: prejuízo; acima: lucro.`,
x:[`Uma fábrica de doce de leite tem custo fixo de R$ 1 200 por mês e custo de R$ 6 por pote; vende cada pote a R$ 14. Quantos potes precisa vender para não ter prejuízo? Qual o lucro vendendo 300?`,
`Margem por pote: 14 − 6 = R$ 8.`,
`Equilíbrio: 1 200/8 = 150 potes por mês.`,
`Lucro com 300 potes: L = 8 · 300 − 1 200 = R$ 1 200.`,
`Com 100 potes: L = 800 − 1 200 = −R$ 400 (prejuízo).`],
d:`Agroindústrias familiares de doce, queijo, polpa de fruta e mel precisam saber quanto vender para cobrir os custos. Programas como o PNAE (merenda escolar) e o PAA garantem compras e ajudam a passar do ponto de equilíbrio. Anotar custos fixos e variáveis é o primeiro passo da gestão.`,
r:[`Confundir receita (o que entra) com lucro (o que sobra).`,
`Esquecer o custo fixo ao calcular o lucro.`,
`Calcular o equilíbrio dividindo o custo fixo pelo preço, sem descontar o custo unitário.`,
`Achar que vender mais sempre dá lucro, mesmo com preço abaixo do custo unitário.`],
v:`O Enem cobra funções afins de custo, receita e lucro, ponto de equilíbrio e leitura de gráficos com retas que se cruzam. Vestibulares pedem também funções quadráticas de lucro com preço variável.`}
});
Object.assign(QN,{
'doce-de-leite-lucro':[
[`<span class="tb">Uma agroindústria de doce de leite tem custo fixo mensal de R$ 1 200,00 e custo de R$ 6,00 por pote produzido. Cada pote é vendido por R$ 14,00.</span>O número mínimo de potes que precisa ser vendido no mês para não haver prejuízo é`,
[`150`,`86`,`200`,`100`,`8`],
`Equilíbrio: 1 200/(14 − 6) = 150 potes. Dividir pelo preço de venda (1 200/14 ≈ 86) esquece o custo de cada pote.`],
[`<span class="tb">Na mesma agroindústria (custo fixo de R$ 1 200,00, custo de R$ 6,00 por pote, preço de R$ 14,00), foram vendidos 300 potes no mês.</span>O lucro do mês foi de`,
[`R$ 1 200,00`,`R$ 4 200,00`,`R$ 2 400,00`,`R$ 3 000,00`,`R$ 600,00`],
`L = (14 − 6)·300 − 1 200 = 2 400 − 1 200 = R$ 1 200. R$ 4 200 é a receita; R$ 2 400 é a margem total antes de descontar o custo fixo.`],
[`<span class="tb">Num gráfico, a reta da receita R(x) e a reta do custo total C(x) de uma fábrica de doces se cruzam no ponto em que x = 150 potes.</span>Esse ponto representa`,
[`a quantidade em que o lucro é zero; acima dela há lucro`,`o lucro máximo da fábrica`,`o custo fixo da fábrica`,`o preço de venda de cada pote`,`a quantidade em que o prejuízo é máximo`],
`No cruzamento, receita e custo são iguais: lucro nulo. Para quantidades maiores, a receita supera o custo.`],
[`<span class="tb">A agroindústria (custo fixo de R$ 1 200,00 e custo de R$ 6,00 por pote) aumentou o preço do pote de R$ 14,00 para R$ 16,00, sem perder vendas.</span>O novo ponto de equilíbrio é`,
[`120 potes`,`150 potes`,`75 potes`,`200 potes`,`100 potes`],
`Nova margem: 16 − 6 = R$ 10. Equilíbrio: 1 200/10 = 120 potes. Com margem maior, é preciso vender menos para cobrir o custo fixo.`],
[`<span class="tb">O lucro de uma fábrica é dado por L(x) = 8x − 1 200, em que x é o número de potes vendidos no mês.</span>É correto afirmar que`,
[`para x < 150 há prejuízo e para x > 150 há lucro`,`há lucro para qualquer quantidade vendida`,`o lucro é máximo em x = 150`,`para x > 150 há prejuízo`,`o custo fixo é R$ 8,00`],
`L(x) = 0 quando x = 150. Como a função é crescente (a = 8 > 0), ela é negativa antes e positiva depois. O custo fixo é R$ 1 200.`]]
});
Object.assign(TEO,{
'regra-de-tres-colheita':{c:[
`Duas grandezas são <b>diretamente proporcionais</b> quando, multiplicando uma por um número, a outra fica multiplicada pelo mesmo número (a razão entre elas é constante): área a colher e dias de trabalho, por exemplo. São <b>inversamente proporcionais</b> quando, multiplicando uma, a outra fica dividida (o produto é constante): número de trabalhadores e dias, ou horas por dia e dias.`,
`Na <b>regra de três simples</b>, há duas grandezas. Na <b>composta</b>, há três ou mais. O método: coloque a grandeza que tem a incógnita em destaque e compare <b>cada outra grandeza com ela, separadamente</b>, perguntando “se esta aumenta, a incógnita aumenta ou diminui?”. Se aumenta, a relação é direta; se diminui, inversa. Depois, monte a proporção invertendo as razões inversas.`,
`Uma forma prática é pensar no “trabalho total”: dias = (área × esforço por área)/(trabalhadores × horas por dia). Tudo isso supõe que todos trabalham no mesmo ritmo e que o serviço pode ser dividido igualmente, o que nem sempre é verdade (há tarefas em que trabalhadores a mais atrapalham).`],
k:`Direta: aumenta junto (razão constante). Inversa: uma aumenta, a outra diminui (produto constante). Composta: compare cada grandeza com a incógnita separadamente.`,
x:[`Num mutirão, 4 pessoas colhem 2 ha de feijão em 3 dias, trabalhando 8 h por dia. Quantos dias 6 pessoas levariam para colher 3 ha, no mesmo ritmo e jornada?`,
`Área: mais área, mais dias (direta). Fator 3/2.`,
`Pessoas: mais pessoas, menos dias (inversa). Fator 4/6.`,
`Dias = 3 · (3/2) · (4/6) = 3 · 1,5 · 0,667 = 3 dias.`,
`Ou seja, aumentar a área em 50% e o grupo em 50% mantém o prazo.`],
d:`Mutirões de colheita, de construção de cisternas e de limpeza de açudes são tradição no interior. Planejar quantas pessoas chamar e quantos dias reservar é um problema de regra de três composta. O mesmo raciocínio serve para ração do rebanho (animais × dias) e combustível (hectares × horas de trator).`,
r:[`Tratar como direta uma relação inversa (mais trabalhadores, mais dias).`,
`Comparar duas grandezas entre si, e não cada uma com a incógnita.`,
`Esquecer uma das grandezas na regra de três composta.`,
`Aplicar a proporcionalidade fora de condições razoáveis (100 pessoas num roçado pequeno).`],
v:`A regra de três simples e composta é um dos temas mais frequentes do Enem, em situações de produção, consumo, obras, mutirões, receitas e velocidades. Vestibulares pedem também divisão proporcional.`}
});
Object.assign(QN,{
'regra-de-tres-colheita':[
[`<span class="tb">Num mutirão, 4 agricultores colhem 2 hectares de feijão em 3 dias, trabalhando 8 horas por dia.</span>Mantidos o ritmo e a jornada, 6 agricultores colheriam 3 hectares em`,
[`3 dias`,`4,5 dias`,`2 dias`,`6,75 dias`,`1,33 dia`],
`Área (direta): × 3/2. Pessoas (inversa): × 4/6. Dias = 3 · 3/2 · 4/6 = 3. Tratar as pessoas como direta daria 6,75 dias.`],
[`<span class="tb">Oito trabalhadores fazem uma cerca em 6 dias.</span>Doze trabalhadores, no mesmo ritmo, fariam a mesma cerca em`,
[`4 dias`,`9 dias`,`2 dias`,`3 dias`,`6 dias`],
`Mais trabalhadores, menos dias: inversa. 8 · 6 = 12 · d ⇒ d = 4 dias.`],
[`<span class="tb">Cinco pessoas, trabalhando 8 horas por dia, constroem uma cisterna em 6 dias.</span>Quatro pessoas, trabalhando 6 horas por dia, no mesmo ritmo, construiriam a mesma cisterna em`,
[`10 dias`,`3,6 dias`,`6 dias`,`8 dias`,`4,8 dias`],
`Pessoas (inversa): × 5/4. Horas por dia (inversa): × 8/6. Dias = 6 · 5/4 · 8/6 = 10. Considerar as duas relações diretas leva a 3,6 dias.`],
[`<span class="tb">Uma equipe colhe 2 hectares em 3 dias.</span>No mesmo ritmo, a mesma equipe colheria 5 hectares em`,
[`7,5 dias`,`1,2 dia`,`6 dias`,`10 dias`,`5 dias`],
`Área e dias são diretamente proporcionais: 3 · 5/2 = 7,5 dias.`],
[`<span class="tb">Num problema de colheita, analisam-se as grandezas: área a colher, número de trabalhadores, horas trabalhadas por dia e dias necessários.</span>Em relação ao número de dias necessários, são diretamente proporcionais`,
[`apenas a área a colher`,`o número de trabalhadores e as horas por dia`,`a área e o número de trabalhadores`,`todas as grandezas`,`apenas as horas por dia`],
`Mais área exige mais dias (direta). Mais trabalhadores ou mais horas por dia reduzem os dias (inversas).`]]
});
