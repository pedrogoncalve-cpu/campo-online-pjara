var TEO=window.TEO=window.TEO||{};var LV=function(id,h){(TEO[id]=TEO[id]||{c:[]}).L=h};

LV('cerca-do-rocado',`<h3>Quanto arame para cercar o roçado?</h3>
<p>Arame farpado é caro, e cada metro conta. Antes de comprar os rolos, o agricultor precisa saber o tamanho do contorno do roçado. E há uma pergunta mais esperta: com o mesmo arame, qual formato de roçado cerca mais terra? Para responder, usamos duas grandezas diferentes: o <b>perímetro</b> e a <b>área</b>.</p>
[[fig:|Roçado de 120 m por 40 m com 4 fios: 320 m de contorno, 1 280 m de arame e 4 800 m² cercados.]]
<h3>Perímetro e área</h3>
<p>O <b>perímetro</b> é o comprimento do contorno: é ele que diz quanto arame se gasta. A <b>área</b> é o tamanho da superfície cercada: é ela que diz quanto se pode plantar. Para um retângulo de lados a e b:</p>
<div class="lveq">P = 2 · (a + b) &nbsp;&nbsp;·&nbsp;&nbsp; A = a · b &nbsp;&nbsp;·&nbsp;&nbsp; arame = P · número de fios</div>
<h3>Unidades de área no campo</h3>
<p>A área se mede em metros quadrados (m²). Para terrenos maiores, usa-se o <b>hectare</b>: 1 ha = 10 000 m², um quadrado de 100 m de lado. No Ceará também se usa a <b>tarefa</b>, de cerca de 3 025 m².</p>
<h3>O mesmo arame, áreas diferentes</h3>
<p>Retângulos com o mesmo perímetro podem ter áreas bem diferentes. Entre todos eles, o <b>quadrado</b> é o que cerca a maior área. Quanto mais "comprido e estreito" o roçado, mais arame se gasta para a mesma terra:</p>
[[fig:a=80,b=80|Com os mesmos 320 m de contorno, um roçado quadrado de 80 m cerca 6 400 m², um terço a mais.]]
<p>[[exp:a=200,b=10,f=4|Roçado comprido e estreito]] [[exp:a=100,b=100,f=4|Quadrado de 1 hectare]] [[exp:a=120,b=40,f=6|6 fios de arame]]</p>
<div class="lva"><b>⚠ Atenção.</b> Perímetro é medido em metros (m); área, em metros quadrados (m²). Dobrar os lados de um terreno dobra o perímetro, mas <b>quadruplica</b> a área.</div>
<h3>Exemplo resolvido</h3>
<p>Um roçado retangular tem 80 m por 50 m e será cercado com 4 fios de arame. Quantos rolos de 500 m são necessários? Qual a área em hectares? Com o mesmo arame, qual seria a área de um roçado quadrado?</p>
<p><b>Resolução:</b></p>
<ul><li>Perímetro: 2 · (80 + 50) = 260 m.</li><li>Arame: 260 · 4 = 1 040 m; 1 040 ÷ 500 = 2,08 rolos: comprar <b>3 rolos</b>.</li><li>Área: 80 · 50 = 4 000 m² = <b>0,4 ha</b>.</li><li>Quadrado de mesmo perímetro: lado 260 ÷ 4 = 65 m e área 65² = <b>4 225 m²</b>, 225 m² a mais.</li></ul>
<p>[[exp:a=80,b=50,f=4|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Na hora de cercar, o agricultor equilibra a área que quer plantar e o custo do arame e dos mourões. Aproveitar uma cerca já existente, um açude ou uma estrada como um dos lados economiza arame.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se um dos lados do roçado ficar encostado no açude, sem cerca, qual formato de retângulo aproveita melhor o arame?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Perímetro: comprimento do contorno; área: tamanho da superfície.</li><li>Retângulo: P = 2(a + b) e A = a·b; 1 ha = 10 000 m².</li><li>Com o mesmo perímetro, o quadrado tem a maior área.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra perímetro e área em cercas, pisos, terrenos e plantações, quase sempre com conversão de unidades. Os vestibulares pedem problemas de otimização de área.</p>`);

LV('agua-do-rebanho',`<h3>A água vai durar até as chuvas?</h3>
<p>A cisterna encheu no inverno e precisa aguentar os meses de estiagem. Quanto mais gente e mais bicho usando, menos dias ela dura. Para planejar, a família precisa fazer uma conta simples, mas decisiva: dividir o <b>estoque</b> pelo <b>consumo diário</b>.</p>
[[fig:|Cisterna de 16 000 L para 4 pessoas, 10 cabras e 1 vaca: 180 L por dia, e a água dura só uns 89 dias.]]
<h3>Consumo total por dia</h3>
<p>Cada pessoa e cada animal gastam uma quantidade de água por dia. O consumo total é a soma de cada grupo, multiplicando a quantidade de indivíduos pelo gasto de cada um:</p>
<div class="lveq">consumo diário = 20·(pessoas) + 5·(cabras) + 50·(vacas) &nbsp;(L/dia)</div>
<h3>Quantos dias dura</h3>
<p>A duração é o volume guardado dividido pelo consumo diário:</p>
<div class="lveq">dias = volume (L) ÷ consumo (L/dia)</div>
<p>As grandezas consumo e duração são <b>inversamente proporcionais</b>: se o consumo dobra, a duração cai pela metade. Tirar os animais da cisterna de beber muda tudo:</p>
[[fig:c=0,vc=0|Só as 4 pessoas usando: 80 L por dia, e a mesma cisterna dura 200 dias.]]
<p>[[exp:V=52000,p=4,c=10,vc=1|Cisterna de produção de 52 mil litros]] [[exp:V=16000,p=8,c=0,vc=0|Família de 8 pessoas]] [[exp:V=16000,p=4,c=30,vc=3|Rebanho grande]]</p>
<div class="lva"><b>⚠ Atenção.</b> Some <b>todos</b> os consumos antes de dividir: calcular a duração de cada grupo separadamente e somar os dias é um erro comum. E arredonde para baixo: no 124º dia já não haveria água suficiente.</div>
<h3>Exemplo resolvido</h3>
<p>Uma cisterna de 16 000 L abastece 4 pessoas (20 L/dia cada) e 10 cabras (5 L/dia cada). Quantos dias a água dura?</p>
<p><b>Resolução:</b></p>
<ul><li>Pessoas: 4 · 20 = 80 L/dia; cabras: 10 · 5 = 50 L/dia.</li><li>Total: 130 L/dia.</li><li>Duração: 16 000 ÷ 130 ≈ <b>123 dias</b>, cerca de 4 meses. Só com as pessoas, seriam 200 dias.</li></ul>
<p>[[exp:V=16000,p=4,c=10,vc=0|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>A cisterna de 16 mil litros, do programa Um Milhão de Cisternas, foi pensada para garantir água de beber e cozinhar a uma família de cerca de 5 pessoas durante os 8 meses de estiagem. Usar essa água para os animais ou para lavar roupa encurta muito a duração; por isso existem as cisternas de produção, maiores, para a criação e a horta.</p>
<div class="lvq"><b>💭 Para refletir.</b> Quantos litros por dia a família poderia gastar, no máximo, para a cisterna de 16 000 L durar os 240 dias da estiagem?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Consumo total = soma dos consumos de cada grupo.</li><li>Duração = volume ÷ consumo diário.</li><li>Consumo e duração são inversamente proporcionais.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra problemas de consumo de água, proporcionalidade inversa e duração de estoques, muitas vezes com contexto do semiárido. Os vestibulares pedem regra de três inversa e razões.</p>`);

LV('feira-ou-atravessador',`<h3>Vender na feira ou para o atravessador?</h3>
<p>O atravessador busca a produção na porta de casa, mas paga bem menos. Na feira o preço é cheio, mas há custos de frete, banca e o dia de trabalho. Qual compensa? A resposta depende das contas de <b>porcentagem</b> e de comparar o que sobra no bolso em cada opção.</p>
[[fig:|500 kg a R$ 6/kg, atravessador pagando 40% a menos, feira com R$ 200 de custo: a feira rende R$ 1 000 a mais.]]
<h3>Porcentagem e desconto</h3>
<p>Porcentagem é uma razão de denominador 100: 40% = 40/100 = 0,40. Um desconto de 40% significa pagar 100% − 40% = 60% do preço:</p>
<div class="lveq">preço com desconto de d% = preço · (1 − d/100)</div>
<h3>Receita líquida</h3>
<p>Para comparar, calcula-se o que <b>sobra</b> em cada caso:</p>
<div class="lveq">feira = quantidade · preço − custos &nbsp;&nbsp;·&nbsp;&nbsp; atravessador = quantidade · preço · (1 − d/100)</div>
<p>Com pouca produção, o custo fixo da feira pesa muito, e o atravessador pode compensar:</p>
[[fig:kg=100,cu=400|Só 100 kg com R$ 400 de custo de feira: o atravessador rende mais.]]
<p>[[exp:kg=2000,p=6,d=40,cu=200|Colheita grande]] [[exp:kg=500,p=6,d=10,cu=200|Atravessador paga quase o preço da feira]] [[exp:kg=500,p=6,d=40,cu=0|Feira sem custo (vizinho leva)]]</p>
<div class="lva"><b>⚠ Atenção.</b> Ao dizer "quanto a mais", é preciso informar <b>em relação a quê</b>. R$ 1 300 a mais sobre R$ 2 400 é cerca de 54%; sobre R$ 3 700, seria só 35%.</div>
<h3>Exemplo resolvido</h3>
<p>Uma agricultora tem 500 kg de feijão. Na feira, vende a R$ 8/kg, com R$ 300 de custo. O atravessador paga 40% a menos, sem custo. Qual a melhor opção, e quanto a mais ela ganha?</p>
<p><b>Resolução:</b></p>
<ul><li>Feira: 500 · 8 = R$ 4 000; líquido: 4 000 − 300 = <b>R$ 3 700</b>.</li><li>Atravessador: 8 · 0,60 = R$ 4,80/kg; 500 · 4,80 = <b>R$ 2 400</b>.</li><li>Diferença: <b>R$ 1 300</b>, cerca de 54% a mais vendendo na feira.</li></ul>
<p>[[exp:kg=500,p=8,d=40,cu=300|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>As feiras da agricultura familiar, as cooperativas e programas públicos de compra (como o PAA e a merenda escolar, pelo PNAE) existem para que o produtor venda com preço melhor, sem depender só do atravessador. Fazer as contas, incluindo frete e tempo, ajuda a decidir onde vender.</p>
<div class="lvq"><b>💭 Para refletir.</b> A partir de quantos quilos de feijão vale a pena ir à feira, no caso do exemplo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>d% de desconto: multiplicar por (1 − d/100).</li><li>Compare a receita líquida, descontando os custos.</li><li>Porcentagem "a mais" depende da base de comparação.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra porcentagem, descontos, lucro e comparação de opções de compra e venda em quase toda prova. Os vestibulares pedem aumentos e descontos sucessivos.</p>`);

LV('financiamento',`<h3>Quanto custa, de verdade, a bomba financiada?</h3>
<p>Para comprar uma bomba d'água ou um kit de irrigação, muitos agricultores fazem empréstimo. O valor da parcela parece caber no bolso, mas o que se paga no fim pode ser bem mais que o preço da bomba. A diferença está nos <b>juros</b>, e no modo como eles são calculados: <b>simples</b> ou <b>compostos</b>.</p>
[[fig:|R$ 10 000 a 8% ao ano por 5 anos: a dívida chega a cerca de R$ 14 693 com juros compostos, contra R$ 14 000 com juros simples.]]
<h3>Juros simples</h3>
<p>Nos juros simples, a taxa incide sempre sobre o valor inicial, o <b>capital</b> C. Os juros são iguais em todos os períodos, e o montante cresce em linha reta (progressão aritmética):</p>
<div class="lveq">M = C · (1 + i · n)<small>i = taxa por período (em decimal) · n = número de períodos</small></div>
<h3>Juros compostos</h3>
<p>Nos juros compostos, os juros de cada período são somados à dívida e passam a render juros também: são os "juros sobre juros". O montante cresce de forma exponencial (progressão geométrica):</p>
<div class="lveq">M = C · (1 + i)ⁿ</div>
<p>No primeiro período, os dois dão o mesmo valor. Depois, a diferença cresce cada vez mais rápido:</p>
[[fig:n=10|Em 10 anos, a mesma dívida passa de R$ 21 500 nos compostos, contra R$ 18 000 nos simples.]]
<p>[[exp:C=10000,i=3,n=5|Taxa do crédito rural]] [[exp:C=10000,i=15,n=5|Taxa alta]] [[exp:C=10000,i=8,n=1|Só 1 ano]]</p>
<div class="lva"><b>⚠ Atenção.</b> A taxa e o tempo precisam estar na mesma unidade (ao mês com meses, ao ano com anos). E 8% ao ano não é o mesmo que 8% ao mês: no cartão de crédito, taxas mensais altas fazem a dívida explodir.</div>
<h3>Exemplo resolvido</h3>
<p>Um agricultor financia R$ 10 000 para comprar uma bomba, a 10% ao ano, para pagar tudo em 3 anos. Quanto pagaria em juros simples e em juros compostos?</p>
<p><b>Resolução:</b></p>
<ul><li>Simples: M = 10 000 · (1 + 0,10 · 3) = <b>R$ 13 000</b>.</li><li>Compostos: M = 10 000 · 1,1³ = 10 000 · 1,331 = <b>R$ 13 310</b>.</li><li>Diferença: R$ 310, que nasce dos juros sobre juros. Em 10 anos, seriam R$ 20 000 e cerca de R$ 25 937.</li></ul>
<p>[[exp:C=10000,i=10,n=3|Conferir: 3 anos]] [[exp:C=10000,i=10,n=10|Conferir: 10 anos]]</p>
<h3>No dia a dia do campo</h3>
<p>Linhas de crédito rural como o Pronaf têm juros bem menores que os de bancos comuns e do cartão de crédito. Antes de financiar uma bomba, um trator ou uma cisterna, vale comparar a taxa, o prazo e o valor total pago, e não só o valor da parcela.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que bancos e lojas preferem anunciar o valor da parcela, e não o valor total pago no fim?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Juros simples: M = C(1 + in), crescimento linear.</li><li>Juros compostos: M = C(1 + i)ⁿ, crescimento exponencial.</li><li>Taxa e tempo sempre na mesma unidade.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra juros compostos, financiamentos, comparação entre planos de pagamento e uso de logaritmos para achar o tempo. Os vestibulares pedem montante, taxa equivalente e progressões.</p>`);

LV('chuvas',`<h3>A média conta toda a história do inverno?</h3>
<p>No sertão, todo mundo acompanha a chuva mês a mês. Dois anos podem ter quase o mesmo total, mas um deles traz uma chuvarada de uma vez e meses inteiros secos, e o outro distribui a água ao longo da quadra chuvosa. Para resumir um conjunto de números, a <b>Estatística</b> usa as <b>medidas de tendência central</b>: média, mediana e moda. Cada uma conta uma parte da história.</p>
[[fig:|Ano normal: 729 mm no total, média de cerca de 61 mm por mês, mas a mediana é só 27,5 mm.]]
<h3>Média, mediana e moda</h3>
<ul><li><b>Média aritmética</b>: soma de todos os valores dividida pela quantidade de valores.</li><li><b>Mediana</b>: o valor do meio, depois de colocar os dados em ordem. Com quantidade par, é a média dos dois valores centrais.</li><li><b>Moda</b>: o valor que mais se repete.</li></ul>
<div class="lveq">média = (x₁ + x₂ + ... + xₙ) ÷ n</div>
<h3>A média é sensível a valores extremos</h3>
<p>Um único mês muito chuvoso puxa a média para cima, mas quase não mexe na mediana. Num ano em que a chuva se concentra num só mês, a média pode parecer razoável enquanto a maioria dos meses foi seca. Por isso a mediana descreve melhor o "mês típico" quando há valores extremos:</p>
[[fig:ano=3|Ano irregular: 280 mm em março e quase nada no resto. A média é cerca de 31 mm, mas a mediana é só 7,5 mm.]]
<p>[[exp:ano=0,x=0|Ano seco]] [[exp:ano=2,x=0|Ano chuvoso]] [[exp:ano=1,x=300|Chuvarada extra em março]]</p>
<div class="lva"><b>⚠ Atenção.</b> Para achar a mediana, os dados <b>precisam estar em ordem</b>. E a média nem sempre é um dos valores do conjunto: pode não haver nenhum mês com exatamente a chuva média.</div>
<h3>Exemplo resolvido</h3>
<p>As chuvas de um ano, em mm, de janeiro a dezembro, foram: 150, 180, 200, 155, 80, 40, 20, 10, 5, 0, 0, 0. Calcule a média, a mediana e a moda.</p>
<p><b>Resolução:</b></p>
<ul><li>Soma: 840 mm. Média: 840 ÷ 12 = <b>70 mm</b>.</li><li>Em ordem: 0, 0, 0, 5, 10, 20, 40, 80, 150, 155, 180, 200. Mediana: (20 + 40) ÷ 2 = <b>30 mm</b>.</li><li>Moda: <b>0 mm</b> (aparece três vezes).</li><li>Se março tivesse 300 mm a mais, a média subiria 25 mm, mas a mediana continuaria 30 mm.</li></ul>
<h3>No dia a dia do campo</h3>
<p>No sertão, a chuva se concentra de fevereiro a maio, a quadra chuvosa. A Funceme divulga a média histórica de cada município e classifica os anos como secos, normais ou chuvosos. Para o agricultor, importa tanto o total quanto a distribuição: veranicos, semanas sem chuva no meio da quadra, podem perder a safra mesmo num ano de média boa.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que, para falar do salário "típico" de uma cidade, os estatísticos preferem a mediana à média?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Média: soma ÷ quantidade; sensível a valores extremos.</li><li>Mediana: valor do meio dos dados ordenados.</li><li>Moda: valor mais frequente.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra média, mediana e moda em tabelas e gráficos quase todo ano, com chuvas, notas, salários e produção. Os vestibulares pedem também desvio padrão e variância.</p>`);

LV('volume-cisterna',`<h3>Quantos litros cabem na cisterna de placas?</h3>
<p>A cisterna de placas é um cilindro de concreto que guarda a água da chuva que escorre do telhado. Para construí-la com a capacidade certa, é preciso calcular seu <b>volume</b>. E, para saber se ela vai encher, é preciso relacionar o volume com a área do telhado e a quantidade de chuva.</p>
[[fig:|Cisterna de 3,4 m de diâmetro e 1,8 m de altura: cerca de 16 340 litros.]]
<h3>O volume do cilindro</h3>
<p>O volume de um cilindro é a área da base, um círculo, vezes a altura:</p>
<div class="lveq">V = π · r² · h<small>r = raio = diâmetro ÷ 2 · π ≈ 3,14</small></div>
<p>Como o raio está ao quadrado, aumentar o diâmetro tem efeito muito maior que aumentar a altura:</p>
[[fig:d=4|Com 4 m de diâmetro e a mesma altura, a cisterna passa de 22 600 L.]]
<h3>Unidades de volume</h3>
<p>1 m³ corresponde a 1 000 litros. Já 1 mm de chuva sobre 1 m² de telhado corresponde a 1 litro de água: por isso a chuva necessária para encher a cisterna é o volume em litros dividido pela área do telhado.</p>
<div class="lveq">1 m³ = 1 000 L &nbsp;&nbsp;·&nbsp;&nbsp; chuva necessária (mm) = volume (L) ÷ área do telhado (m²)</div>
<p>[[exp:d=3.4,h=1,A=60|Cisterna baixa]] [[exp:d=3.4,h=1.8,A=120|Telhado grande]] [[exp:d=6,h=3,A=200|Cisterna de produção]]</p>
<div class="lva"><b>⚠ Atenção.</b> Use o <b>raio</b>, metade do diâmetro, na fórmula. Usar o diâmetro multiplica o volume por 4. E 1 m³ é igual a 1 000 L, e não a 100 L.</div>
<h3>Exemplo resolvido</h3>
<p>Uma cisterna tem 3,4 m de diâmetro e 1,8 m de altura. Quantos litros cabem? Com um telhado de 50 m², quantos mm de chuva enchem a cisterna? (π ≈ 3,14)</p>
<p><b>Resolução:</b></p>
<ul><li>Raio: 3,4 ÷ 2 = 1,7 m.</li><li>V = 3,14 · 1,7² · 1,8 = 3,14 · 2,89 · 1,8 ≈ 16,3 m³ ≈ <b>16 300 L</b>.</li><li>Chuva necessária: 16 300 ÷ 50 = <b>326 mm</b> (sem perdas).</li><li>Com 85% de aproveitamento: 326 ÷ 0,85 ≈ <b>384 mm</b>, valor alcançado em boa parte dos anos no sertão.</li></ul>
<p>[[exp:d=3.4,h=1.8,A=50|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>A cisterna de placas de 16 mil litros, construída com a própria comunidade, transformou a vida no semiárido. Para enchê-la, além da chuva, importam a área do telhado e as calhas em bom estado. O descarte das primeiras águas, que lavam o telhado, evita sujeira na água guardada.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se o diâmetro da cisterna dobrar e a altura ficar igual, o volume dobra? Quantas vezes ele aumenta?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Volume do cilindro: V = π·r²·h.</li><li>1 m³ = 1 000 L; 1 mm de chuva em 1 m² = 1 L.</li><li>Chuva necessária = volume (L) ÷ área do telhado.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra volume de cilindros e prismas em caixas-d'água, cisternas, silos e embalagens, com conversão de unidades. Os vestibulares pedem também cones, esferas e semelhança de sólidos.</p>`);

LV('aluguel-trator',`<h3>Qual trator compensa?</h3>
<p>Na hora de preparar a terra, dois donos de trator fazem propostas diferentes. O trator A cobra um valor fixo pelo deslocamento até o sítio, mais um valor por hora. O trator B não cobra deslocamento, mas a hora é mais cara. Qual é mais barato? Depende de quantas horas de serviço serão necessárias. Cada proposta é uma <b>função afim</b>.</p>
[[fig:|6 horas de serviço: o trator A sai por R$ 680 e o B por R$ 720. A partir de 5 horas, o A compensa.]]
<h3>Função afim</h3>
<p>Uma <b>função afim</b> tem a forma f(x) = a·x + b. O <b>coeficiente b</b> é a parte fixa, cobrada mesmo com x = 0; o <b>coeficiente a</b> é a taxa de variação, quanto o valor aumenta a cada unidade de x. O gráfico é uma <b>reta</b>.</p>
<div class="lveq">A(x) = 80x + 200 &nbsp;&nbsp;·&nbsp;&nbsp; B(x) = 120x<small>x = horas de serviço · B é uma função linear (b = 0)</small></div>
<h3>O ponto de empate</h3>
<p>As duas retas se cruzam num ponto: o número de horas em que os dois tratores custam o mesmo. Para achá-lo, iguala-se as duas funções:</p>
<div class="lveq">80x + 200 = 120x &nbsp;⇒&nbsp; 40x = 200 &nbsp;⇒&nbsp; x = 5 horas</div>
<p>Antes do empate, vale a proposta sem taxa fixa; depois, a de hora mais barata:</p>
[[fig:x=3|Com só 3 horas, o trator B sai por R$ 360 e o A por R$ 440: o B compensa.]]
<p>[[exp:x=5,f=200,pa=80,pb=120|Exatamente no empate]] [[exp:x=6,f=400,pa=80,pb=120|Deslocamento mais caro]] [[exp:x=12,f=200,pa=80,pb=90|Horas quase iguais]]</p>
<div class="lva"><b>⚠ Atenção.</b> Escolher pelo valor da hora, sem considerar a taxa fixa, leva a erro em serviços curtos. E o empate só existe se a proposta com taxa fixa tiver a hora mais barata; caso contrário, ela nunca compensa.</div>
<h3>Exemplo resolvido</h3>
<p>O trator A cobra R$ 200 de deslocamento mais R$ 100 por hora. O trator B não cobra deslocamento, mas cobra R$ 140 por hora. A partir de quantas horas o A compensa?</p>
<p><b>Resolução:</b></p>
<ul><li>Funções: A(x) = 100x + 200; B(x) = 140x.</li><li>Empate: 100x + 200 = 140x ⇒ 40x = 200 ⇒ <b>x = 5 horas</b> (R$ 700 nos dois).</li><li>Para 3 horas: A = R$ 500; B = R$ 420. Para 8 horas: A = R$ 1 000; B = R$ 1 120. O A compensa <b>acima de 5 horas</b>.</li></ul>
<p>[[exp:x=3,f=200,pa=100,pb=140|Conferir: 3 horas]] [[exp:x=8,f=200,pa=100,pb=140|Conferir: 8 horas]]</p>
<h3>No dia a dia do campo</h3>
<p>Aluguel de trator, frete de caminhão, corrida de mototáxi, conta de água com taxa mínima e plano de celular são funções afins: uma parte fixa e uma parte que depende do uso. Fazer a conta evita escolher a proposta que parece barata, mas sai cara para o serviço de que se precisa.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se o dono do trator A baixar o deslocamento para R$ 100, o ponto de empate aumenta ou diminui?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Função afim: f(x) = ax + b; b é a parte fixa, a é a taxa.</li><li>O gráfico é uma reta.</li><li>Empate: igualar as funções e resolver a equação.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra função afim em tarifas, planos, fretes e comparação de propostas com muita frequência, inclusive com gráficos. Os vestibulares pedem a lei da função a partir de dois pontos e sistemas de equações.</p>`);

LV('preco-do-queijo',`<h3>O preço que dá mais lucro</h3>
<p>Se o queijo coalho fica caro, os fregueses compram pouco. Se fica barato, vende muito, mas sobra pouco por quilo. Entre esses extremos existe um preço que dá o <b>maior lucro</b>. Encontrá-lo é um problema clássico de <b>função quadrática</b> e do seu <b>vértice</b>.</p>
[[fig:|Custo de R$ 18/kg, vendendo a R$ 32: lucro de R$ 784 por semana. O máximo seria a R$ 39.]]
<h3>Montando a função lucro</h3>
<p>Na feira, observou-se que a quantidade vendida por semana diminui com o preço: q = 120 − 2p (em kg). O lucro é o que sobra por quilo vezes a quantidade vendida:</p>
<div class="lveq">L(p) = (p − c) · (120 − 2p)<small>p = preço por kg · c = custo por kg</small></div>
<p>Multiplicando, aparece um termo com p², com coeficiente negativo: o gráfico é uma <b>parábola com a concavidade para baixo</b>, que tem um ponto mais alto.</p>
<h3>O vértice</h3>
<p>As raízes, onde o lucro é zero, são p = c (preço igual ao custo) e p = 60 (ninguém compra). Pela simetria da parábola, o vértice fica bem no meio das raízes:</p>
<div class="lveq">p<sub>ótimo</sub> = (c + 60) ÷ 2<small>de modo geral: x<sub>v</sub> = −b/(2a)</small></div>
[[fig:p=39|A R$ 39 o quilo: o lucro chega ao máximo, R$ 882 por semana.]]
<p>[[exp:p=25,c=18|Barato demais]] [[exp:p=55,c=18|Caro demais]] [[exp:p=45,c=30|Custo de R$ 30]]</p>
<div class="lva"><b>⚠ Atenção.</b> O maior lucro <b>não</b> acontece no maior preço nem na maior venda. E o vértice dá o preço ótimo (x<sub>v</sub>); para saber o lucro máximo, substitui-se esse preço na função.</div>
<h3>Exemplo resolvido</h3>
<p>Com custo de R$ 20 por quilo e vendas de 120 − 2p quilos por semana, qual preço dá o maior lucro? Quanto é esse lucro?</p>
<p><b>Resolução:</b></p>
<ul><li>L(p) = (p − 20)·(120 − 2p); raízes p = 20 e p = 60.</li><li>Vértice: p = (20 + 60) ÷ 2 = <b>R$ 40</b> por quilo.</li><li>Vendas: 120 − 80 = 40 kg; lucro: (40 − 20) · 40 = <b>R$ 800</b> por semana.</li><li>A R$ 30 ou a R$ 50, o lucro seria de R$ 600: a parábola é simétrica.</li></ul>
<p>[[exp:p=40,c=20|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Quem vende queijo, doce ou mel na feira percebe que preço alto espanta o freguês e preço baixo não paga o trabalho. O modelo quadrático ajuda a pensar no preço que equilibra margem e volume de vendas. Na prática, a relação entre preço e vendas se estima observando a clientela.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se o custo do leite subir, o preço ótimo do queijo sobe junto? Sobe na mesma quantidade?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Lucro = (preço − custo) × quantidade vendida.</li><li>Função quadrática com a &lt; 0: parábola com ponto máximo.</li><li>Vértice no meio das raízes: x<sub>v</sub> = −b/(2a).</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra máximos e mínimos de funções quadráticas em lucro, área, trajetórias e arrecadação. Os vestibulares pedem o vértice, as raízes e o estudo do sinal.</p>`);

LV('germinacao',`<h3>Quantas sementes em cada cova?</h3>
<p>Nem toda semente nasce. Por isso, muitos agricultores botam duas ou três sementes em cada cova. Mas quantas valem a pena? Pouca semente deixa falhas no roçado; muita semente é desperdício e as plantas competem entre si. A <b>probabilidade</b> ajuda a encontrar o equilíbrio.</p>
[[fig:|Sementes com 60% de germinação, 2 por cova: cada cova tem 84% de chance de nascer pelo menos uma planta.]]
<h3>Probabilidade</h3>
<p>A <b>probabilidade</b> de um evento é um número entre 0 (impossível) e 1 (certo), que pode ser escrito em porcentagem. Se a semente germina com probabilidade p, ela falha com probabilidade 1 − p: é o <b>evento complementar</b>.</p>
<h3>Eventos independentes</h3>
<p>Se o nascimento de uma semente não interfere no da outra, os eventos são <b>independentes</b>, e a probabilidade de os dois acontecerem é o produto das probabilidades. A cova só fica vazia se <b>todas</b> as k sementes falharem:</p>
<div class="lveq">P(cova vazia) = (1 − p)ᵏ &nbsp;&nbsp;·&nbsp;&nbsp; P(pelo menos uma) = 1 − (1 − p)ᵏ</div>
<p>Calcular "pelo menos uma" pelo complementar é muito mais fácil do que somar todos os casos em que nascem 1, 2 ou mais plantas.</p>
[[fig:k=1|Uma semente só por cova: 40% das covas ficam vazias.]]
<p>[[exp:p=60,k=3,n=50|3 sementes por cova]] [[exp:p=90,k=1,n=50|Semente de boa qualidade, 1 por cova]] [[exp:p=40,k=4,n=50|Semente velha, 4 por cova]]</p>
<div class="lva"><b>⚠ Atenção.</b> Não se somam as probabilidades: com 2 sementes de 60%, a chance <b>não</b> é 120%. E probabilidade é uma tendência: num roçado pequeno, o número de covas vazias pode se afastar do esperado.</div>
<h3>Exemplo resolvido</h3>
<p>As sementes de milho germinam com probabilidade 0,6. Colocando 2 sementes por cova, qual a chance de a cova ficar vazia? E de nascer pelo menos uma planta? E com 3 sementes?</p>
<p><b>Resolução:</b></p>
<ul><li>Vazia com 2 sementes: 0,4 · 0,4 = <b>0,16</b> (16%); pelo menos uma: 1 − 0,16 = <b>0,84</b> (84%).</li><li>Com 3 sementes: vazia 0,4³ = 0,064; pelo menos uma: <b>0,936</b> (93,6%).</li><li>A terceira semente aumentou a chance em só 9,6 pontos, e o gasto de semente subiu 50%.</li></ul>
<p>[[exp:p=60,k=2,n=100|Conferir: 2 sementes]] [[exp:p=60,k=3,n=100|Conferir: 3 sementes]]</p>
<h3>No dia a dia do campo</h3>
<p>O agricultor decide quantas sementes jogar na cova conforme a qualidade da semente e o preço. Sementes mal guardadas ou velhas germinam menos. Um teste de germinação simples, com 100 sementes num pano úmido, estima p antes do plantio e ajuda a calcular a quantidade certa.</p>
<div class="lvq"><b>💭 Para refletir.</b> No teste do pano úmido, 72 de 100 sementes nasceram. Quantas sementes por cova você usaria para ter pelo menos 90% das covas com planta?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Probabilidade: número entre 0 e 1; complementar = 1 − p.</li><li>Eventos independentes: multiplicam-se as probabilidades.</li><li>"Pelo menos um": 1 − P(nenhum).</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra probabilidade com eventos independentes, complementar e "pelo menos um" em situações do cotidiano. Os vestibulares pedem também probabilidade condicional e distribuição binomial.</p>`);

LV('sombra-do-cajueiro',`<h3>A altura do cajueiro sem subir nele</h3>
<p>Como saber a altura de um cajueiro, de um poste ou da torre da igreja sem subir? Basta uma vara, uma trena e um dia de sol. Diz-se que o matemático grego Tales de Mileto mediu a altura de uma pirâmide do Egito dessa forma, há mais de 2 500 anos. O segredo está na <b>semelhança de triângulos</b>.</p>
[[fig:|Vara de 1,5 m com sombra de 1,2 m e cajueiro com sombra de 7 m: o cajueiro tem cerca de 8,75 m.]]
<h3>Triângulos semelhantes</h3>
<p>Os raios de sol chegam praticamente paralelos. Num mesmo instante, eles fazem o mesmo ângulo com o chão, tanto na vara quanto na árvore. A vara, sua sombra e o raio de sol formam um triângulo retângulo; o cajueiro, sua sombra e o raio formam outro, com os <b>mesmos ângulos</b>. Triângulos com os mesmos ângulos são <b>semelhantes</b>: seus lados correspondentes são proporcionais.</p>
<div class="lveq">H / S = h / s &nbsp;⇒&nbsp; H = S · h / s<small>H, S = altura e sombra da árvore · h, s = altura e sombra da vara</small></div>
<p>A razão altura ÷ sombra é a mesma para todos os objetos naquele instante. Ela depende da altura do sol: é a <b>tangente</b> do ângulo de elevação do sol.</p>
[[fig:sa=12|Se a sombra do cajueiro medir 12 m, ele terá 15 m de altura.]]
<p>[[exp:v=1.5,sv=.5,sa=3|Sol alto (sombras curtas)]] [[exp:v=1.5,sv=3,sa=18|Fim da tarde (sombras longas)]] [[exp:v=2,sv=2,sa=8|Sombra igual à altura]]</p>
<div class="lva"><b>⚠ Atenção.</b> As duas sombras precisam ser medidas no <b>mesmo instante</b>: alguns minutos depois, o sol muda de altura e a razão muda. E use a mesma unidade em todas as medidas.</div>
<h3>Exemplo resolvido</h3>
<p>Uma vara de 1,5 m faz sombra de 1,2 m. No mesmo instante, a sombra de um cajueiro mede 6 m. Qual é a altura do cajueiro?</p>
<p><b>Resolução:</b></p>
<ul><li>Semelhança: H ÷ 6 = 1,5 ÷ 1,2 = 1,25.</li><li>H = 6 · 1,25 = <b>7,5 m</b>.</li><li>Conferindo: a razão altura ÷ sombra é 1,25 para os dois objetos.</li></ul>
<p>[[exp:v=1.5,sv=1.2,sa=6|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Com uma vara e uma trena, dá para medir a altura de árvores, postes, caixas-d'água e da torre da igreja sem subir em nada. A mesma ideia aparece em mapas (escalas), plantas de casas e ampliação de fotos.</p>
<div class="lvq"><b>💭 Para refletir.</b> Em que horário do dia a sombra de uma pessoa tem o mesmo comprimento que a sua altura? Que ângulo o sol faz com o chão nesse momento?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Triângulos com os mesmos ângulos são semelhantes.</li><li>Lados correspondentes são proporcionais: H/S = h/s.</li><li>A razão altura/sombra é a tangente da altura do sol.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra semelhança de triângulos em sombras, rampas, escadas e mapas, e razões trigonométricas. Os vestibulares pedem o teorema de Tales e problemas com tangente.</p>`);

LV('diagrama-de-venn',`<h3>Quem planta milho, quem planta feijão?</h3>
<p>Na pesquisa da associação, perguntaram aos agricultores o que plantam. Muitos plantam milho e feijão juntos, no consórcio. Se alguém somar "quem planta milho" com "quem planta feijão", vai contar duas vezes quem planta os dois. Para organizar essa contagem sem erro, usamos os <b>conjuntos</b> e o <b>diagrama de Venn</b>.</p>
[[fig:|100 entrevistados: 70 plantam milho, 55 plantam feijão e 35 plantam os dois. São 90 que plantam pelo menos um e 10 que não plantam nenhum.]]
<h3>Conjuntos e operações</h3>
<p>Chamemos de M o conjunto de quem planta milho e de F o de quem planta feijão:</p>
<ul><li><b>Interseção</b> (M ∩ F): quem está nos dois conjuntos, ou seja, planta milho <b>e</b> feijão.</li><li><b>União</b> (M ∪ F): quem está em pelo menos um, ou seja, planta milho <b>ou</b> feijão.</li><li><b>Diferença</b> (M − F): quem planta só milho.</li><li><b>Complementar</b>: quem não está em nenhum dos dois.</li></ul>
<h3>O princípio da inclusão-exclusão</h3>
<p>Ao somar os dois conjuntos, a interseção é contada duas vezes; por isso, subtrai-se uma vez:</p>
<div class="lveq">n(M ∪ F) = n(M) + n(F) − n(M ∩ F)</div>
<p>No diagrama, começa-se sempre pela <b>interseção</b> e depois se completam as outras regiões. Quando um conjunto está inteiro dentro do outro, a interseção é o próprio conjunto menor:</p>
[[fig:I=55|Se todos os 55 que plantam feijão também plantam milho, o feijão está contido no milho: a união é 70 e 30 não plantam nenhum.]]
<p>[[exp:T=100,A=70,B=55,I=0|Ninguém planta os dois]] [[exp:T=100,A=80,B=60,I=20|Impossível: a união passa de 100]] [[exp:T=200,A=120,B=90,I=60|Pesquisa com 200]]</p>
<div class="lva"><b>⚠ Atenção.</b> "Plantam milho" inclui quem planta milho e feijão. Para achar quem planta <b>só</b> milho, subtrai-se a interseção.</div>
<h3>Exemplo resolvido</h3>
<p>Numa pesquisa com 100 agricultores, 60 plantam milho, 50 plantam feijão e 30 plantam os dois. Quantos plantam só milho, só feijão, pelo menos um, e nenhum dos dois?</p>
<p><b>Resolução:</b></p>
<ul><li>Interseção: 30.</li><li>Só milho: 60 − 30 = <b>30</b>; só feijão: 50 − 30 = <b>20</b>.</li><li>União: 60 + 50 − 30 = <b>80</b>.</li><li>Nenhum: 100 − 80 = <b>20</b>.</li></ul>
<p>[[exp:T=100,A=60,B=50,I=30|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Pesquisas na comunidade (quem planta o quê, quem cria quais animais, quem participa de quais programas) usam a lógica dos conjuntos. Ao organizar a feira ou a merenda escolar, saber quantos produtores fornecem cada alimento, sem contar ninguém duas vezes, ajuda no planejamento.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se a pesquisa perguntasse também sobre mandioca, como ficaria o diagrama? Quantas regiões ele teria?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Interseção: "e"; união: "ou".</li><li>n(A ∪ B) = n(A) + n(B) − n(A ∩ B).</li><li>No diagrama, comece pela interseção.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra problemas de pesquisa e contagem com diagramas de Venn, às vezes com três conjuntos. Os vestibulares pedem operações com conjuntos e o princípio da inclusão-exclusão.</p>`);

LV('galinhas-exponencial',`<h3>O galinheiro que cresce cada vez mais rápido</h3>
<p>Dona Maria começou com 10 galinhas, e a cada ano o galinheiro cresce 50%. No primeiro ano, ganha 5 galinhas; no segundo, 7 ou 8; no terceiro, mais de 11. O aumento não é sempre o mesmo: ele cresce junto com o plantel. Esse tipo de crescimento, em que o que aumenta é uma <b>porcentagem</b> fixa, é descrito pela <b>função exponencial</b>.</p>
[[fig:|10 galinhas crescendo 50% ao ano: em 6 anos, cerca de 114 galinhas, contra 40 num aumento fixo de 5 por ano.]]
<h3>A função exponencial</h3>
<p>A cada ano, o número de galinhas é multiplicado pelo mesmo <b>fator</b> b = 1 + taxa. Depois de t anos:</p>
<div class="lveq">f(t) = a · bᵗ<small>a = valor inicial · b = 1 + p/100 (fator de crescimento) · t = tempo</small></div>
<p>Se b &gt; 1, há <b>crescimento</b> exponencial; se 0 &lt; b &lt; 1, há <b>decrescimento</b> exponencial, como numa perda de 20% ao ano (b = 0,8).</p>
<h3>Exponencial × afim</h3>
<p>No crescimento <b>afim</b>, soma-se sempre a mesma quantidade (progressão aritmética). No <b>exponencial</b>, multiplica-se sempre pelo mesmo fator (progressão geométrica). No começo, os dois parecem parecidos; com o tempo, o exponencial dispara:</p>
[[fig:p=-20|Perdendo 20% ao ano (por doença ou venda), as 10 galinhas viram menos de 3 em 6 anos.]]
<p>[[exp:a=10,p=100,n=6|Dobrando a cada ano]] [[exp:a=10,p=10,n=10|10% ao ano por 10 anos]] [[exp:a=10,p=50,n=1|Só 1 ano]]</p>
<div class="lva"><b>⚠ Atenção.</b> Crescer 50% ao ano por 2 anos não é crescer 100%: é multiplicar por 1,5 · 1,5 = 2,25, ou seja, 125%. As porcentagens se acumulam por multiplicação, não por soma.</div>
<h3>Exemplo resolvido</h3>
<p>Um galinheiro começa com 10 galinhas e cresce 50% ao ano. Quantas galinhas haverá após 3 anos? Compare com um aumento fixo de 5 galinhas por ano.</p>
<p><b>Resolução:</b></p>
<ul><li>Fator: 1 + 0,5 = 1,5; f(t) = 10 · 1,5ᵗ.</li><li>f(3) = 10 · 3,375 ≈ <b>34 galinhas</b>.</li><li>Aumento fixo (afim): 10 + 5 · 3 = <b>25 galinhas</b>.</li><li>Em 6 anos: exponencial ≈ 114; afim 40. A diferença dispara com o tempo.</li></ul>
<p>[[exp:a=10,p=50,n=3|Conferir: 3 anos]] [[exp:a=10,p=50,n=6|Conferir: 6 anos]]</p>
<h3>No dia a dia do campo</h3>
<p>Uma criação de galinhas caipiras pode crescer rápido se os ovos forem chocados, mas logo esbarra no espaço, na ração e nas doenças. O modelo exponencial também explica por que juros do cartão ou uma praga não controlada fogem do controle tão depressa.</p>
<div class="lvq"><b>💭 Para refletir.</b> Em quantos anos, aproximadamente, o galinheiro de 10 galinhas chega a 100, crescendo 50% ao ano? Como os logaritmos ajudam nessa conta?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Exponencial: f(t) = a·bᵗ, com b = 1 + taxa.</li><li>b &gt; 1: crescimento; 0 &lt; b &lt; 1: decrescimento.</li><li>Afim soma o mesmo valor; exponencial multiplica pelo mesmo fator.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a função exponencial em populações, juros, medicamentos e decaimento radioativo, muitas vezes com logaritmos. Os vestibulares pedem equações exponenciais e gráficos.</p>`);

LV('tempo-para-dobrar',`<h3>Em quanto tempo o dinheiro dobra?</h3>
<p>A associação guardou o dinheiro da venda do mel numa aplicação que rende juros compostos todo mês. Quanto tempo leva para esse dinheiro dobrar? E para triplicar? A incógnita agora está no <b>expoente</b> da equação, e para tirá-la de lá usamos o <b>logaritmo</b>.</p>
[[fig:|Rendendo 1% ao mês: o dinheiro dobra em cerca de 70 meses, quase 6 anos.]]
<h3>A equação exponencial</h3>
<p>Com juros compostos à taxa i por mês, depois de n meses o capital é multiplicado por (1 + i)ⁿ. Para dobrar, procura-se n tal que:</p>
<div class="lveq">(1 + i)ⁿ = 2</div>
<h3>O logaritmo</h3>
<p>O <b>logaritmo</b> responde à pergunta "a que expoente devo elevar a base para obter este número?". Na base 10: log 100 = 2, porque 10² = 100. Uma propriedade essencial é que o logaritmo "desce" o expoente:</p>
<div class="lveq">log (aⁿ) = n · log a &nbsp;⇒&nbsp; n = log k / log (1 + i)<small>k = quantas vezes o dinheiro deve se multiplicar</small></div>
<h3>A regra do 70</h3>
<p>Para taxas pequenas, há um atalho: o tempo para dobrar é aproximadamente 70 dividido pela taxa em porcentagem. A 1% ao mês, cerca de 70 meses; a 5% ao mês, cerca de 14 meses.</p>
[[fig:k=3|Para triplicar, rendendo 1% ao mês: cerca de 110 meses, pouco mais de 9 anos.]]
<p>[[exp:i=.5,k=2|Rendimento de 0,5% ao mês]] [[exp:i=5,k=2|5% ao mês]] [[exp:i=1,k=10|Multiplicar por 10]]</p>
<div class="lva"><b>⚠ Atenção.</b> log (1 + i) não é o mesmo que log 1 + log i. E, com a taxa em porcentagem, use 1 + i em decimal: 1% vira 1,01.</div>
<h3>Exemplo resolvido</h3>
<p>Um fundo rende 1% ao mês, com juros compostos. Em quantos meses o dinheiro dobra? (log 2 ≈ 0,301; log 1,01 ≈ 0,0043)</p>
<p><b>Resolução:</b></p>
<ul><li>Equação: 1,01ⁿ = 2.</li><li>Aplicando log: n · log 1,01 = log 2.</li><li>n = 0,301 ÷ 0,0043 ≈ <b>70 meses</b>, cerca de 5 anos e 10 meses. A regra do 70 confirma.</li></ul>
<p>[[exp:i=1,k=2|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>Saber em quanto tempo uma aplicação dobra ou uma dívida triplica ajuda a decidir entre poupar, investir no sítio ou evitar empréstimos caros. No cartão de crédito, com juros de 10% ao mês, uma dívida dobra em pouco mais de 7 meses.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se o dinheiro dobra em 70 meses, em quantos meses ele fica 4 vezes maior? E 8 vezes?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Equação exponencial: a incógnita está no expoente.</li><li>log (aⁿ) = n·log a; n = log k ÷ log (1 + i).</li><li>Regra do 70: tempo para dobrar ≈ 70 ÷ taxa (%).</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra logaritmos em juros, crescimento populacional, decaimento, escala Richter e pH, geralmente fornecendo os valores de log. Os vestibulares pedem propriedades dos logaritmos e mudança de base.</p>`);

LV('covas-em-pa',`<h3>Quantas covas no roçado em trapézio?</h3>
<p>O terreno vai se alargando, e o agricultor faz as fileiras de covas de milho de modo que cada uma tenha algumas covas a mais que a anterior. Para comprar a semente certa, precisa saber o total. Contar uma por uma seria trabalhoso; a Matemática tem um atalho para sequências que crescem sempre a mesma quantidade: a <b>progressão aritmética</b>.</p>
[[fig:|1ª fileira com 12 covas, 3 a mais por fileira, 10 fileiras: a última tem 39 covas e o total é 255.]]
<h3>Progressão aritmética (PA)</h3>
<p>Uma <b>PA</b> é uma sequência em que cada termo é o anterior <b>mais</b> um valor fixo, a <b>razão</b> r. Exemplo: 12, 15, 18, 21... (r = 3). O termo de posição n é:</p>
<div class="lveq">aₙ = a₁ + (n − 1) · r</div>
<h3>A soma dos termos</h3>
<p>Conta-se que o matemático Gauss, ainda criança, somou de 1 a 100 em segundos, percebendo que o primeiro mais o último (1 + 100), o segundo mais o penúltimo (2 + 99) e assim por diante dão sempre o mesmo resultado. A soma de uma PA é a média do primeiro e do último termo, vezes a quantidade de termos:</p>
<div class="lveq">Sₙ = (a₁ + aₙ) · n / 2</div>
[[fig:r=0|Com razão zero, todas as fileiras têm 12 covas: o roçado é um retângulo, com 120 covas.]]
<p>[[exp:a1=12,r=8,n=10,s=2|Terreno que se alarga muito]] [[exp:a1=30,r=1,n=25,s=2|25 fileiras]] [[exp:a1=12,r=3,n=10,s=4|4 sementes por cova]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na fórmula do termo geral, multiplica-se a razão por (n − 1), e não por n: da 1ª à 10ª fileira há 9 "saltos". Esquecer isso é o erro mais comum.</div>
<h3>Exemplo resolvido</h3>
<p>Num roçado em forma de trapézio, a 1ª fileira tem 10 covas e cada fileira seguinte tem 2 a mais. Com 15 fileiras e 3 sementes por cova, quantas sementes são necessárias?</p>
<p><b>Resolução:</b></p>
<ul><li>Última fileira: a₁₅ = 10 + 14 · 2 = 38 covas.</li><li>Total: S₁₅ = (10 + 38) · 15 ÷ 2 = <b>360 covas</b>.</li><li>Sementes: 360 · 3 = <b>1 080</b>.</li></ul>
<p>[[exp:a1=10,r=2,n=15,s=3|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Terrenos que se alargam ou estreitam, pilhas de tijolos e telhas em degraus, poupança com depósitos que aumentam um valor fixo por mês e o plano de treino que aumenta a distância a cada semana são exemplos de PA.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma pilha de tijolos tem 20 na base e um a menos em cada camada, até 1 no topo. Quantos tijolos há na pilha?</div>
<div class="lvr"><b>Em resumo</b><ul><li>PA: soma-se sempre a mesma razão r.</li><li>Termo geral: aₙ = a₁ + (n − 1)r.</li><li>Soma: Sₙ = (a₁ + aₙ)·n/2.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra PA em pilhas, assentos de teatro, padrões de figuras e planos de pagamento. Os vestibulares pedem termo geral, soma e interpolação.</p>`);

LV('palma-em-pg',`<h3>A palma que se multiplica</h3>
<p>O agricultor plantou 10 raquetes de palma forrageira. A cada ano, cada raquete rende 3 novas, que são plantadas. No 2º ano, são 30 raquetes novas; no 3º, 90; no 4º, 270. A quantidade não aumenta somando, mas <b>multiplicando</b> pelo mesmo número. É uma <b>progressão geométrica</b>.</p>
[[fig:|10 raquetes, cada uma dando 3 mudas por ano: no 5º ano são plantadas 810, e 1 210 ao todo.]]
<h3>Progressão geométrica (PG)</h3>
<p>Uma <b>PG</b> é uma sequência em que cada termo é o anterior <b>multiplicado</b> por um valor fixo, a <b>razão</b> q. Exemplo: 10, 30, 90, 270... (q = 3). O termo de posição n é:</p>
<div class="lveq">aₙ = a₁ · qⁿ⁻¹</div>
<h3>A soma dos termos</h3>
<p>Para somar os n primeiros termos de uma PG com q ≠ 1:</p>
<div class="lveq">Sₙ = a₁ · (qⁿ − 1) / (q − 1)</div>
<p>A PG está ligada à função exponencial: os termos crescem como qⁿ. Por isso, mesmo com razão pequena, em poucos anos os números ficam enormes:</p>
[[fig:q=2|Com 2 mudas por raquete, no 5º ano são plantadas 160 raquetes, e 310 ao todo.]]
<p>[[exp:a1=10,q=1,n=5|Razão 1 (não multiplica)]] [[exp:a1=10,q=5,n=5|5 mudas por raquete]] [[exp:a1=1,q=3,n=8|Uma raquete por 8 anos]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na PA, soma-se a razão; na PG, multiplica-se. E o expoente do termo geral é (n − 1): o 1º termo é a₁ · q⁰ = a₁.</div>
<h3>Exemplo resolvido</h3>
<p>Um agricultor planta 10 raquetes de palma. A cada ano, cada raquete rende 3 novas, que são plantadas. Quantas raquetes são plantadas no 4º ano? E no total, nos 4 anos?</p>
<p><b>Resolução:</b></p>
<ul><li>Sequência: 10, 30, 90, 270 (q = 3).</li><li>a₄ = 10 · 3³ = <b>270 raquetes</b>.</li><li>S₄ = 10 · (3⁴ − 1) ÷ (3 − 1) = 10 · 80 ÷ 2 = <b>400 raquetes</b>.</li><li>No 6º ano, seriam 10 · 3⁵ = 2 430 raquetes.</li></ul>
<p>[[exp:a1=10,q=3,n=4|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>A palma forrageira é base da alimentação do rebanho no semiárido, e os bancos de raquetes multiplicam as variedades resistentes à cochonilha. A multiplicação de mudas de mandioca, de cana e de abelhas (divisão de colmeias) também segue, nos primeiros anos, um crescimento geométrico.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que, na prática, o palmal não cresce em PG para sempre? Que fatores limitam a multiplicação?</div>
<div class="lvr"><b>Em resumo</b><ul><li>PG: multiplica-se sempre pela mesma razão q.</li><li>Termo geral: aₙ = a₁·qⁿ⁻¹.</li><li>Soma: Sₙ = a₁(qⁿ − 1)/(q − 1).</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra PG em crescimento de populações, juros compostos, fractais e propagação de mensagens. Os vestibulares pedem termo geral, soma finita e soma infinita.</p>`);

LV('tesoura-do-telhado',`<h3>A altura da cumeeira</h3>
<p>O carpinteiro vai fazer a tesoura do telhado da casa de farinha. Ele sabe a largura do vão e a inclinação que a telha precisa para a água escorrer. Com isso, precisa descobrir a altura da cumeeira e o comprimento das pernas da tesoura. Esse é um problema de <b>trigonometria no triângulo retângulo</b>.</p>
[[fig:|Vão de 8 m com telhado a 30°: cumeeira a 2,31 m de altura e pernas de 4,62 m.]]
<h3>O triângulo retângulo da tesoura</h3>
<p>Metade da tesoura forma um triângulo retângulo: a metade do vão é o <b>cateto adjacente</b> ao ângulo do telhado; a altura da cumeeira é o <b>cateto oposto</b>; e a perna da tesoura é a <b>hipotenusa</b>.</p>
<h3>Seno, cosseno e tangente</h3>
<p>Num triângulo retângulo, as razões entre os lados dependem só do ângulo:</p>
<div class="lveq">sen α = oposto / hipotenusa &nbsp;·&nbsp; cos α = adjacente / hipotenusa &nbsp;·&nbsp; tg α = oposto / adjacente</div>
<p>Assim, a altura é h = (vão/2) · tg α, e a perna é c = (vão/2) ÷ cos α. A inclinação em porcentagem, usada pelos pedreiros e fabricantes de telha, é a tangente vezes 100: 30° correspondem a cerca de 58%.</p>
[[fig:a=15|O mesmo vão a 15°: cumeeira de só 1,07 m e inclinação de 27%, pouca para telha de barro.]]
<p>[[exp:L=8,a=45|Telhado a 45°]] [[exp:L=12,a=30|Galpão de 12 m]] [[exp:L=4,a=20|Varanda pequena]]</p>
<div class="lva"><b>⚠ Atenção.</b> Inclinação em graus e em porcentagem são coisas diferentes: 45° corresponde a 100% (a altura é igual ao avanço), e não a 45%. E as razões trigonométricas só valem para triângulos retângulos.</div>
<h3>Exemplo resolvido</h3>
<p>Um galpão tem 8 m de vão e telhado de duas águas com inclinação de 30°. Qual a altura da cumeeira e o comprimento de cada perna da tesoura? (tg 30° ≈ 0,58; cos 30° ≈ 0,87)</p>
<p><b>Resolução:</b></p>
<ul><li>Metade do vão: 4 m.</li><li>Altura: h = 4 · 0,58 ≈ <b>2,3 m</b>.</li><li>Perna: c = 4 ÷ 0,87 ≈ <b>4,6 m</b>.</li><li>Conferindo por Pitágoras: √(4² + 2,3²) ≈ √21,3 ≈ 4,6 m.</li></ul>
<p>[[exp:L=8,a=30|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Cada tipo de telha tem uma inclinação mínima recomendada para a água escorrer bem; as de barro pedem mais inclinação que as de fibrocimento. Carpinteiros calculam a altura da cumeeira e o tamanho das peças pela inclinação desejada. Rampas, escadas e encostas de roçado também são medidas em porcentagem de inclinação.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma rampa de acessibilidade deve ter no máximo cerca de 8% de inclinação. Que comprimento ela precisa ter para vencer um degrau de 40 cm?</div>
<div class="lvr"><b>Em resumo</b><ul><li>sen = oposto/hipotenusa; cos = adjacente/hipotenusa; tg = oposto/adjacente.</li><li>Altura da cumeeira: h = (vão/2)·tg α.</li><li>Inclinação (%) = tg α · 100.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra trigonometria em rampas, telhados, escadas e distâncias inacessíveis, com valores de seno, cosseno e tangente fornecidos. Os vestibulares pedem também a lei dos senos e dos cossenos.</p>`);

LV('roda-dagua-seno',`<h3>O balde que sobe e desce</h3>
<p>Na roda d'água do riacho, um balde preso à borda sobe, chega ao alto, desce, mergulha e volta a subir, sem parar. Se anotarmos a altura do balde ao longo do tempo, aparece uma curva em forma de onda que se repete. Fenômenos que se repetem em intervalos iguais são <b>periódicos</b>, e a função que os descreve é a <b>função seno</b>.</p>
[[fig:|Roda de 2 m de raio com eixo a 2,5 m: o balde oscila entre 0,5 m e 4,5 m de altura, uma volta a cada 8 s.]]
<h3>O seno no círculo</h3>
<p>Quando um ponto gira num círculo de raio 1, a sua altura em relação ao centro é o <b>seno</b> do ângulo girado. O seno varia entre −1 e 1 e se repete a cada volta completa (2π radianos, ou 360°).</p>
<h3>A função da altura do balde</h3>
<p>Na roda d'água, o raio R estica o seno, a altura do eixo c o desloca para cima, e o tempo de uma volta T define o ritmo:</p>
<div class="lveq">h(t) = c + R · sen(2π · t / T)<small>R = amplitude · c = linha média (altura do eixo) · T = período</small></div>
<p>A altura máxima é c + R e a mínima é c − R. Se c − R for negativo, o balde passa abaixo do nível do rio e se enche de água:</p>
[[fig:c=1.5|Com o eixo a 1,5 m, a altura mínima fica em −0,5 m: o balde mergulha no rio a cada volta.]]
<p>[[exp:R=3,c=2.5,T=8|Roda maior]] [[exp:R=2,c=2.5,T=4|Girando mais rápido]] [[exp:R=2,c=2.5,T=20|Girando devagar]]</p>
<div class="lva"><b>⚠ Atenção.</b> O período é o tempo de <b>uma volta completa</b>, não de meia volta. E a amplitude é o raio, a distância da linha média até o ponto mais alto, e não a diferença entre o máximo e o mínimo (que é o dobro).</div>
<h3>Exemplo resolvido</h3>
<p>Uma roda d'água tem raio de 1,5 m, eixo a 2 m de altura e dá uma volta a cada 8 s. Escreva a função da altura de um balde e determine as alturas máxima e mínima e quando o balde está no topo.</p>
<p><b>Resolução:</b></p>
<ul><li>h(t) = 2 + 1,5 · sen(2πt/8).</li><li>Máxima: 2 + 1,5 = <b>3,5 m</b>; mínima: 2 − 1,5 = <b>0,5 m</b>.</li><li>O seno vale 1 quando 2πt/8 = π/2, ou seja, <b>t = 2 s</b> (um quarto do período), e de novo a cada 8 s: 10 s, 18 s...</li></ul>
<p>[[exp:R=1.5,c=2,T=8|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Rodas d'água movem moinhos e bombas em riachos; a roda-gigante da festa da cidade, as marés no litoral do Ceará e a temperatura que sobe e desce entre o dia e a noite seguem padrões periódicos parecidos. A energia elétrica de casa é alternada, com tensão que varia como um seno 60 vezes por segundo.</p>
<div class="lvq"><b>💭 Para refletir.</b> A temperatura do sertão varia ao longo do dia como uma função seno? Qual seria o período? E a amplitude, num dia de 22 °C de madrugada e 36 °C à tarde?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Fenômenos periódicos se repetem em intervalos iguais.</li><li>h(t) = c + R·sen(2πt/T): amplitude R, linha média c, período T.</li><li>Máximo c + R; mínimo c − R.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra funções trigonométricas em marés, rodas-gigantes, pressão arterial e temperatura, pedindo máximos, mínimos e períodos. Os vestibulares pedem gráficos e transformações de funções trigonométricas.</p>`);

LV('matriz-da-feira',`<h3>A tabela de vendas da feira</h3>
<p>No sábado, três barracas da associação venderam queijo, mel e rapadura. Para saber quanto cada uma faturou, é preciso multiplicar as quantidades pelos preços e somar, barraca por barraca. Organizando os números em tabelas retangulares, as <b>matrizes</b>, essa conta vira uma única operação: a <b>multiplicação de matrizes</b>.</p>
[[fig:|Queijo a R$ 40, mel a R$ 50 e rapadura a R$ 6: as barracas faturaram R$ 590, R$ 572 e R$ 680, num total de R$ 1 842.]]
<h3>Matrizes</h3>
<p>Uma <b>matriz</b> m × n é uma tabela com m linhas e n colunas. Aqui, a matriz de <b>quantidades</b> Q tem uma linha por barraca e uma coluna por produto (3 × 3); a matriz de <b>preços</b> P tem uma linha por produto e uma única coluna (3 × 1).</p>
<h3>Multiplicação de matrizes</h3>
<p>Cada elemento do produto é a soma dos produtos de uma <b>linha</b> da primeira matriz pela <b>coluna</b> da segunda, termo a termo:</p>
<div class="lveq">F = Q · P &nbsp;&nbsp;·&nbsp;&nbsp; F₁ = q₁₁·p₁ + q₁₂·p₂ + q₁₃·p₃<small>Q (3 × 3) · P (3 × 1) = F (3 × 1): o faturamento de cada barraca</small></div>
<p>A multiplicação só é possível quando o número de <b>colunas</b> da primeira é igual ao número de <b>linhas</b> da segunda. Mudando um preço, todos os faturamentos se recalculam de uma vez:</p>
[[fig:pm=80|Com o mel a R$ 80 o litro, a barraca 2, que vende mais mel, passa a faturar mais: R$ 752.]]
<p>[[exp:pq=60,pm=50,pr=6|Queijo mais caro]] [[exp:pq=40,pm=50,pr=15|Rapadura mais cara]] [[exp:pq=20,pm=20,pr=2|Preços mínimos]]</p>
<div class="lva"><b>⚠ Atenção.</b> A multiplicação de matrizes <b>não</b> é feita elemento por elemento, e a ordem importa: Q·P pode existir e P·Q não, ou dar outro resultado.</div>
<h3>Exemplo resolvido</h3>
<p>No experimento, a barraca 1 vendeu 8 kg de queijo, 3 L de mel e 20 rapaduras; a barraca 2, 5 kg, 6 L e 12 rapaduras; a barraca 3, 10 kg, 2 L e 30 rapaduras. Com os preços de R$ 40/kg, R$ 50/L e R$ 6/rapadura, quanto cada uma faturou?</p>
<p><b>Resolução:</b></p>
<ul><li>Barraca 1: 8·40 + 3·50 + 20·6 = 320 + 150 + 120 = <b>R$ 590</b>.</li><li>Barraca 2: 5·40 + 6·50 + 12·6 = 200 + 300 + 72 = <b>R$ 572</b>.</li><li>Barraca 3: 10·40 + 2·50 + 30·6 = 400 + 100 + 180 = <b>R$ 680</b>.</li><li>O produto é a matriz 3 × 1 (590, 572, 680); total de R$ 1 842.</li></ul>
<p>[[exp:pq=40,pm=50,pr=6|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Cooperativas e associações usam tabelas (matrizes) para controlar vendas por feirante e por produto, calcular faturamento, dividir sobras e planejar a produção. Planilhas eletrônicas fazem exatamente essas operações com matrizes.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se a associação quisesse saber o total vendido de cada produto, somando as três barracas, que conta faria com a matriz de quantidades?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Matriz m × n: m linhas, n colunas.</li><li>Produto: linha da 1ª × coluna da 2ª, somando os produtos.</li><li>Só é possível se colunas da 1ª = linhas da 2ª.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra matrizes como tabelas de dados, com produto de matrizes em faturamentos, notas ponderadas e consumo. Os vestibulares pedem operações, determinantes e matriz inversa.</p>`);

LV('galinhas-e-porcos',`<h3>Cabeças e pés no terreiro</h3>
<p>O menino contou os bichos do terreiro, que só tem galinhas e porcos: deu 20 cabeças e 56 pés. Com esses dois números dá para descobrir quantas galinhas e quantos porcos há. São duas incógnitas e duas informações: um <b>sistema de equações lineares</b>.</p>
[[fig:|20 cabeças e 56 pés: 12 galinhas e 8 porcos.]]
<h3>Montando o sistema</h3>
<p>Seja g o número de galinhas e p o de porcos. Cada bicho tem uma cabeça; galinhas têm 2 pés, e porcos, 4:</p>
<div class="lveq">g + p = 20 &nbsp;(cabeças) &nbsp;&nbsp;·&nbsp;&nbsp; 2g + 4p = 56 &nbsp;(pés)</div>
<h3>Resolvendo</h3>
<p>Pelo <b>método da substituição</b>, isola-se uma incógnita numa equação e substitui-se na outra. Pelo <b>método da adição</b>, multiplica-se uma equação por um número e soma-se com a outra para eliminar uma incógnita. Há também um raciocínio rápido: se todos fossem galinhas, haveria 2 · 20 = 40 pés; os 16 pés a mais vêm dos porcos, que têm 2 pés a mais cada: 16 ÷ 2 = 8 porcos.</p>
<h3>Classificação dos sistemas</h3>
<p>Um sistema pode ter uma única solução (<b>possível e determinado</b>), infinitas soluções (<b>indeterminado</b>) ou nenhuma (<b>impossível</b>). Neste problema, a resposta também precisa ser formada por números inteiros e não negativos:</p>
[[fig:P=90|20 cabeças e 90 pés: daria um número negativo de galinhas. Não existe resposta possível.]]
<p>[[exp:C=20,P=40|Só galinhas]] [[exp:C=20,P=80|Só porcos]] [[exp:C=30,P=100|30 cabeças e 100 pés]]</p>
<div class="lva"><b>⚠ Atenção.</b> Sempre confira a solução nas <b>duas</b> equações originais. E uma solução matemática pode não fazer sentido no problema: meio porco ou galinhas negativas indicam que os dados estão errados.</div>
<h3>Exemplo resolvido</h3>
<p>No terreiro há 20 cabeças e 56 pés entre galinhas e porcos. Quantos são de cada?</p>
<p><b>Resolução:</b></p>
<ul><li>Sistema: g + p = 20 e 2g + 4p = 56.</li><li>Da primeira: g = 20 − p. Substituindo: 2(20 − p) + 4p = 56 ⇒ 40 + 2p = 56 ⇒ <b>p = 8 porcos</b>; <b>g = 12 galinhas</b>.</li><li>Conferindo: 12 + 8 = 20 cabeças; 24 + 32 = 56 pés.</li></ul>
<p>[[exp:C=20,P=56|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Problemas desse tipo aparecem na feira (quanto custa cada produto, sabendo o total de duas compras diferentes), na mistura de rações e adubos (quanto de cada ingrediente para atingir uma quantidade de proteína ou de nitrogênio) e na divisão de despesas da associação.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se o terreiro tivesse também patos, seria possível descobrir quantos são de cada só pelas cabeças e pés? Por quê?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Duas incógnitas pedem duas equações independentes.</li><li>Métodos: substituição e adição.</li><li>Sistemas podem ser determinados, indeterminados ou impossíveis.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra sistemas lineares em compras, misturas e divisões, muitas vezes de forma contextualizada, sem dizer "resolva o sistema". Os vestibulares pedem escalonamento e discussão de sistemas.</p>`);

LV('consorcio-combinatoria',`<h3>De quantas maneiras montar o consórcio?</h3>
<p>O agricultor tem sementes de 6 espécies e quer plantar 3 delas juntas, num consórcio. Quantos consórcios diferentes ele pode montar? E se as espécies forem plantadas em fileiras numeradas, com a ordem fazendo diferença? Para contar sem listar tudo, usa-se a <b>análise combinatória</b>.</p>
[[fig:|6 espécies, escolhendo 3: 20 consórcios diferentes; se a ordem das fileiras importar, 120 arrumações.]]
<h3>Princípio fundamental da contagem</h3>
<p>Se uma escolha pode ser feita de m maneiras e, depois dela, outra de n maneiras, as duas juntas podem ser feitas de m · n maneiras. Para preencher 3 fileiras numeradas com 6 espécies diferentes: 6 opções para a 1ª, 5 para a 2ª e 4 para a 3ª, ou seja, 6 · 5 · 4 = 120.</p>
<h3>Arranjo e combinação</h3>
<p>A pergunta-chave é: <b>a ordem importa?</b></p>
<ul><li><b>Arranjo</b>: a ordem importa (fileiras numeradas, pódio, senha).</li><li><b>Combinação</b>: a ordem não importa (grupo, consórcio, comissão).</li></ul>
<div class="lveq">A(n, k) = n! / (n − k)! &nbsp;&nbsp;·&nbsp;&nbsp; C(n, k) = n! / [k! · (n − k)!]<small>n! = n · (n − 1) · ... · 2 · 1</small></div>
<p>Cada grupo de k espécies pode ser arrumado de k! formas; por isso A = C · k!. Escolher todas as espécies dá um único grupo, mas muitas ordens:</p>
[[fig:k=6|Escolhendo as 6 espécies: um único consórcio, mas 720 ordens possíveis de fileiras.]]
<p>[[exp:n=12,k=3|12 espécies, 3 no consórcio]] [[exp:n=8,k=3|8 espécies]] [[exp:n=6,k=1|Uma espécie só]]</p>
<div class="lva"><b>⚠ Atenção.</b> Antes de calcular, pergunte se trocar a ordem dos elementos gera uma situação nova. Se não gera, é combinação; usar arranjo nesse caso conta cada grupo várias vezes.</div>
<h3>Exemplo resolvido</h3>
<p>Um agricultor tem sementes de 6 espécies e quer montar um consórcio com 3 delas. Quantos consórcios são possíveis? E se ele plantar as 3 em fileiras numeradas?</p>
<p><b>Resolução:</b></p>
<ul><li>Consórcio (a ordem não importa): C(6, 3) = 720 ÷ (6 · 6) = <b>20</b>.</li><li>Fileiras numeradas (a ordem importa): A(6, 3) = 6 · 5 · 4 = <b>120</b>.</li><li>Relação: cada consórcio pode ser arrumado de 3! = 6 formas: 20 · 6 = 120.</li></ul>
<p>[[exp:n=6,k=3|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Consórcios como milho, feijão e abóbora, ou mandioca, feijão e gergelim, são práticas tradicionais da agricultura familiar e da agroecologia. A análise combinatória ajuda a planejar experimentos (quantas combinações testar), escalas de trabalho no mutirão e até senhas e placas.</p>
<div class="lvq"><b>💭 Para refletir.</b> Num mutirão com 10 pessoas, quantas duplas diferentes podem ser formadas para capinar? E quantas maneiras de escolher um coordenador e um vice?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Princípio fundamental: multiplica-se o número de opções de cada etapa.</li><li>Arranjo: a ordem importa; combinação: a ordem não importa.</li><li>A(n, k) = C(n, k)·k!.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra contagem, arranjos, combinações e permutações em senhas, placas, cardápios, equipes e anagramas. Os vestibulares pedem permutações com repetição e problemas de probabilidade com combinatória.</p>`);

LV('dados-da-quermesse',`<h3>Qual soma apostar na quermesse?</h3>
<p>Na barraca da quermesse, joga-se dois dados e ganha quem acertar a soma. As somas possíveis vão de 2 a 12, mas será que todas têm a mesma chance? Quem conhece <b>probabilidade</b> sabe que não, e sabe qual número escolher.</p>
[[fig:|Soma 7: 6 combinações em 36 possíveis, probabilidade de 1/6, a maior de todas.]]
<h3>O espaço amostral</h3>
<p>O <b>espaço amostral</b> é o conjunto de todos os resultados possíveis. Com dois dados, cada um com 6 faces, há 6 · 6 = <b>36 resultados</b> igualmente prováveis, contando como diferentes, por exemplo, (1, 6) e (6, 1). Quando os resultados são igualmente prováveis:</p>
<div class="lveq">P(evento) = casos favoráveis / casos possíveis</div>
<h3>Por que o 7 é a melhor aposta</h3>
<p>A soma 7 pode sair de 6 jeitos: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Já a soma 2 só sai com (1,1), e a soma 12, só com (6,6). As probabilidades formam uma "montanha" com o pico no 7:</p>
[[fig:s=12|Soma 12: só 1 combinação em 36, probabilidade de cerca de 2,8%.]]
<h3>Frequência e probabilidade</h3>
<p>Jogando poucas vezes, a frequência observada pode se afastar bastante da probabilidade. Jogando muitas vezes, ela tende a se aproximar: é a <b>lei dos grandes números</b>.</p>
<p>[[exp:s=7,n=10|Só 10 jogadas]] [[exp:s=7,n=2000|2 000 jogadas]] [[exp:s=4,n=500|Apostando no 4]]</p>
<div class="lva"><b>⚠ Atenção.</b> As somas de 2 a 12 são 11 resultados, mas <b>não</b> são igualmente prováveis; o espaço amostral correto tem 36 pares. E os dados não têm memória: depois de sair 7 várias vezes, a chance da próxima jogada continua a mesma.</div>
<h3>Exemplo resolvido</h3>
<p>Qual soma escolher? Qual a chance de acertar? Em 360 jogadas, quantas vezes se espera essa soma?</p>
<p><b>Resolução:</b></p>
<ul><li>A soma 7 tem 6 combinações em 36: P = 1/6 ≈ <b>16,7%</b>, a maior.</li><li>A soma 12 tem 1 combinação: P = 1/36 ≈ 2,8%.</li><li>Em 360 jogadas, esperam-se cerca de 360 · 1/6 = <b>60 somas 7</b>, e cerca de 10 somas 12.</li></ul>
<p>[[exp:s=7,n=360|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>Jogos de quermesse, rifas e loterias são exemplos de probabilidade no dia a dia. Entender que nem todos os resultados têm a mesma chance ajuda a não cair em armadilhas. Nas loterias, a chance de ganhar o prêmio máximo é minúscula: na Mega-Sena, com uma aposta simples, cerca de 1 em 50 milhões.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se o prêmio para quem acerta o 12 fosse 30 vezes o valor da aposta, o jogo seria vantajoso para o jogador ou para a barraca?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Dois dados: 36 resultados igualmente prováveis.</li><li>P = favoráveis ÷ possíveis; a soma 7 é a mais provável (1/6).</li><li>Com muitas jogadas, a frequência se aproxima da probabilidade.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra probabilidade com dados, moedas, urnas, sorteios e loterias, e a comparação entre frequência e probabilidade. Os vestibulares pedem espaço amostral, eventos e probabilidade condicional.</p>`);

LV('producao-media-mediana',`<h3>A vaca de raça e a média do rebanho</h3>
<p>A associação anotou a produção de leite de 9 vacas. Oito produzem entre 6 e 10 litros por dia; uma, de raça, produz 30 litros. Quando se calcula a média, o rebanho parece produzir bem mais do que a maioria das vacas de fato produz. Qual número descreve melhor o rebanho: a <b>média</b>, a <b>mediana</b> ou a <b>moda</b>?</p>
[[fig:|8 vacas de 6 a 10 L e uma de raça com 30 L: a média é cerca de 10,3 L, mas a mediana é 8 L.]]
<h3>As medidas de tendência central</h3>
<ul><li><b>Média</b>: soma dos valores dividida pela quantidade.</li><li><b>Mediana</b>: valor central dos dados em ordem.</li><li><b>Moda</b>: valor mais frequente.</li></ul>
<h3>Medidas de dispersão</h3>
<p>Além do "centro", importa saber o quanto os dados se espalham. A <b>amplitude</b> é a diferença entre o maior e o menor valor. O <b>desvio padrão</b> mede o afastamento médio dos valores em relação à média: quanto maior, mais heterogêneo o rebanho.</p>
<div class="lveq">amplitude = máximo − mínimo &nbsp;&nbsp;·&nbsp;&nbsp; σ = √[Σ(x − média)² / n]</div>
<h3>O efeito de um valor extremo</h3>
<p>Um valor muito diferente dos outros, um <b>valor discrepante</b>, puxa a média e aumenta o desvio padrão, mas quase não muda a mediana. Por isso, quando há valores extremos, a mediana representa melhor o valor típico:</p>
[[fig:x=8|Se a vaca de raça produzisse 8 L como as outras, a média cairia para cerca de 7,9 L, e a mediana continuaria 8 L.]]
<p>[[exp:x=40|Vaca de raça com 40 L]] [[exp:x=4|Vaca doente com 4 L]] [[exp:x=10|Vaca de 10 L]]</p>
<div class="lva"><b>⚠ Atenção.</b> Com quantidade <b>par</b> de valores, a mediana é a média dos dois centrais. E a média não precisa ser um dos valores observados: pode não haver nenhuma vaca produzindo exatamente a média.</div>
<h3>Exemplo resolvido</h3>
<p>A produção diária (L) de 8 vacas é: 8, 10, 10, 12, 12, 12, 14 e 30. Calcule média, mediana, moda e amplitude. E sem a vaca de raça?</p>
<p><b>Resolução:</b></p>
<ul><li>Soma: 108 L; média: 108 ÷ 8 = <b>13,5 L</b>.</li><li>Mediana: (12 + 12) ÷ 2 = <b>12 L</b>; moda: <b>12 L</b>; amplitude: 30 − 8 = <b>22 L</b>.</li><li>Sem a vaca de raça: média 78 ÷ 7 ≈ 11,1 L; mediana 12 L.</li><li>A vaca de 30 L aumentou a média em mais de 2 litros, mas não mudou a mediana.</li></ul>
<h3>No dia a dia do campo</h3>
<p>O controle leiteiro, anotar quanto cada vaca produz, ajuda a decidir quais animais manter, quais descartar e como alimentar o rebanho. Nas cooperativas de leite, médias e medianas da produção por produtor ajudam a planejar a coleta e a remuneração.</p>
<div class="lvq"><b>💭 Para refletir.</b> Um comprador de gado vai escolher entre dois rebanhos com a mesma média de produção, mas desvios padrão diferentes. Qual ele deveria preferir, e por quê?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Média, mediana e moda descrevem o centro dos dados.</li><li>Amplitude e desvio padrão descrevem a dispersão.</li><li>Valores extremos afetam a média, mas pouco a mediana.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra média, mediana, moda e desvio padrão em tabelas de produção, notas e salários, muitas vezes pedindo qual medida é mais adequada. Os vestibulares pedem cálculos de variância e interpretação de dados agrupados.</p>`);

LV('area-do-terreno',`<h3>Quanto mede o terreno?</h3>
<p>O terreno da família tem a frente para a estrada menor que o fundo, que dá no riacho: os lados da frente e do fundo são paralelos, mas de tamanhos diferentes. A figura é um <b>trapézio</b>. Saber a área é essencial para comprar sementes e adubo, fazer o cadastro rural ou negociar a terra.</p>
[[fig:|Frente de 90 m, fundo de 150 m e comprimento de 120 m: área de 14 400 m², ou 1,44 hectare.]]
<h3>A área do trapézio</h3>
<p>Um trapézio tem duas bases paralelas, a maior (B) e a menor (b), e uma altura h, a distância entre elas. Juntando dois trapézios iguais, um deles virado, forma-se um paralelogramo de base B + b e altura h. Por isso a área do trapézio é a metade disso:</p>
<div class="lveq">A = (B + b) · h / 2<small>a altura é perpendicular às bases, e não o lado inclinado</small></div>
<p>É como se fosse um retângulo com a <b>média</b> das duas bases como largura.</p>
<h3>De m² para hectare</h3>
<p>1 hectare (ha) = 10 000 m², um quadrado de 100 m de lado. Para converter, divide-se a área em m² por 10 000. A quantidade de calcário, adubo ou semente costuma ser recomendada por hectare:</p>
[[fig:b=150|Se a frente também medisse 150 m, o terreno seria um retângulo de 18 000 m², ou 1,8 ha.]]
<p>[[exp:B=300,b=10,h=120|Terreno quase triangular]] [[exp:B=200,b=100,h=300|Terreno comprido]] [[exp:B=100,b=100,h=100|Quadrado de 1 ha]]</p>
<div class="lva"><b>⚠ Atenção.</b> A altura do trapézio é a distância <b>perpendicular</b> entre as bases, e não o comprimento da cerca lateral inclinada. E 1 ha = 10 000 m², não 1 000 m².</div>
<h3>Exemplo resolvido</h3>
<p>Um terreno em forma de trapézio tem fundo de 120 m, frente de 80 m e 100 m de distância entre a frente e o fundo. Qual sua área em hectares? Quanto calcário seria preciso, a 2 t/ha?</p>
<p><b>Resolução:</b></p>
<ul><li>A = (120 + 80) · 100 ÷ 2 = 200 · 50 = <b>10 000 m²</b> = <b>1 ha</b>.</li><li>Calcário: 1 · 2 = <b>2 toneladas</b>.</li></ul>
<p>[[exp:B=120,b=80,h=100|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Saber calcular a área do terreno é essencial para comprar ou vender terra, calcular sementes e adubo e fazer o Cadastro Ambiental Rural. Terrenos irregulares podem ser divididos em triângulos, retângulos e trapézios, e as áreas somadas. Pivôs de irrigação formam áreas circulares visíveis em imagens de satélite.</p>
<div class="lvq"><b>💭 Para refletir.</b> Como você calcularia a área de um terreno de quatro lados que não é trapézio nem retângulo? (Dica: trace uma diagonal.)</div>
<div class="lvr"><b>Em resumo</b><ul><li>Trapézio: A = (B + b)·h/2.</li><li>A altura é perpendicular às bases.</li><li>1 ha = 10 000 m².</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra áreas de figuras planas em terrenos, plantas de casas e pisos, quase sempre com conversão de unidades. Os vestibulares pedem decomposição de figuras e áreas de polígonos regulares.</p>`);

LV('silo-de-milho',`<h3>Quanto milho cabe no silo?</h3>
<p>O silo da associação é formado por um corpo cilíndrico com um telhado em forma de cone. Antes da colheita, a diretoria quer saber quantos sacos de milho cabem nele. Para isso, é preciso calcular o <b>volume</b> de dois sólidos geométricos e somá-los.</p>
<div class="lveq">V<sub>cilindro</sub> = π · r² · h &nbsp;&nbsp;·&nbsp;&nbsp; V<sub>cone</sub> = π · r² · h<sub>c</sub> / 3</div>
[[fig:|Silo de 2,5 m de raio, 6 m de cilindro e 1,5 m de cone: cerca de 128 m³, uns 1 600 sacos de 60 kg.]]
<h3>Cilindro e cone</h3>
<p>O cilindro tem duas bases circulares iguais; seu volume é a área da base vezes a altura. O cone, com a mesma base e a mesma altura, tem exatamente <b>um terço</b> do volume do cilindro: dá para conferir enchendo de areia um cone e despejando num cilindro de mesma base e altura; são necessárias três medidas.</p>
<h3>De volume para massa</h3>
<p>Para saber a quantidade de milho, multiplica-se o volume pela <b>densidade</b> do grão a granel, cerca de 750 kg por metro cúbico. Dividindo por 60 kg, obtém-se o número de sacas. Como o raio entra ao quadrado, aumentar o raio aumenta muito o volume:</p>
[[fig:r=5|Com o dobro do raio (5 m), o volume quadruplica: mais de 500 m³ e cerca de 6 400 sacas.]]
<p>[[exp:r=2.5,h=10,hc=1.5|Silo mais alto]] [[exp:r=2.5,h=6,hc=0|Sem telhado cônico]] [[exp:r=1,h=2,hc=.5|Paiol pequeno]]</p>
<div class="lva"><b>⚠ Atenção.</b> Não esqueça a divisão por 3 no volume do cone. E dobrar o raio <b>quadruplica</b> o volume, enquanto dobrar a altura só o duplica.</div>
<h3>Exemplo resolvido</h3>
<p>Um silo tem corpo cilíndrico de raio 2 m e altura 6 m, com teto cônico de 1,5 m de altura. Qual o volume total? Quantas toneladas de milho cabem? (π = 3; milho: 750 kg/m³)</p>
<p><b>Resolução:</b></p>
<ul><li>Cilindro: 3 · 2² · 6 = 72 m³.</li><li>Cone: 3 · 2² · 1,5 ÷ 3 = 6 m³.</li><li>Total: <b>78 m³</b>; milho: 78 · 750 = 58 500 kg ≈ <b>58,5 t</b>, ou 975 sacas de 60 kg.</li></ul>
<p><b>Interpretação:</b> com π ≈ 3,14, como no experimento, o volume fica em cerca de 82 m³, um pouco mais.</p>
<p>[[exp:r=2,h=6,hc=1.5|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Silos, paióis, caixas-d'água e tambores guardam a produção e a água do sítio. Silos de superfície e silos-bolsa guardam o milho para o rebanho na seca. Calcular o volume ajuda a dimensionar a estrutura e a saber quantos animais se consegue alimentar.</p>
<div class="lvq"><b>💭 Para refletir.</b> Um monte de milho despejado no chão forma um cone. Se ele tem 2 m de raio e 1,2 m de altura, quantas sacas há no monte?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Cilindro: V = πr²h; cone: V = πr²h/3.</li><li>Sólidos compostos: somam-se os volumes das partes.</li><li>Massa = volume × densidade.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra volumes de cilindros, cones, esferas e prismas em silos, reservatórios, embalagens e copos. Os vestibulares pedem troncos de cone e semelhança entre sólidos.</p>`);

LV('mapa-do-sitio',`<h3>A casa na origem, o poço nas coordenadas</h3>
<p>No mapa do sítio, a casa fica no ponto (0, 0). O poço está 60 m para o leste e 45 m para o norte. Com esses dois números, sem medir nada no chão, dá para saber a distância até o poço, onde fica o ponto do meio para a caixa-d'água e qual é a linha reta da mangueira. É a <b>geometria analítica</b>: geometria feita com coordenadas.</p>
[[fig:|Poço no ponto (60, 45): fica a 75 m da casa.]]
<h3>O plano cartesiano</h3>
<p>O <b>plano cartesiano</b> tem dois eixos perpendiculares: o eixo x (horizontal) e o eixo y (vertical), que se cruzam na <b>origem</b>. Cada ponto é localizado por um par ordenado (x, y). Valores negativos indicam oeste (x) ou sul (y) da origem.</p>
<h3>Distância entre dois pontos</h3>
<p>A diferença das coordenadas forma os catetos de um triângulo retângulo; a distância é a hipotenusa, pelo teorema de Pitágoras:</p>
<div class="lveq">d = √[(x₂ − x₁)² + (y₂ − y₁)²]</div>
<h3>Ponto médio e reta</h3>
<p>O <b>ponto médio</b> tem como coordenadas a média das coordenadas dos extremos. A reta que passa pela origem e pelo ponto (x, y) tem <b>coeficiente angular</b> m = y/x, que mede sua inclinação, e equação y = m·x:</p>
<div class="lveq">M = ((x₁ + x₂)/2 ; (y₁ + y₂)/2) &nbsp;&nbsp;·&nbsp;&nbsp; m = Δy / Δx</div>
[[fig:x=-40,y=30|Poço em (−40, 30), a oeste da casa: distância de 50 m e reta com inclinação negativa.]]
<p>[[exp:x=80,y=60|Poço em (80, 60)]] [[exp:x=0,y=-50|Poço ao sul]] [[exp:x=30,y=0|Poço no eixo x]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na fórmula da distância, os quadrados eliminam os sinais: a distância nunca é negativa. Já o coeficiente angular depende do sinal: positivo, a reta sobe; negativo, desce.</div>
<h3>Exemplo resolvido</h3>
<p>Com a casa na origem, o poço está em (60, 45), em metros. Qual a distância até o poço? Onde fica o ponto médio, para a caixa-d'água? Qual é a equação da reta da mangueira?</p>
<p><b>Resolução:</b></p>
<ul><li>Distância: √(60² + 45²) = √(3 600 + 2 025) = √5 625 = <b>75 m</b>.</li><li>Ponto médio: <b>(30; 22,5)</b>.</li><li>Coeficiente angular: m = 45/60 = 0,75; reta: <b>y = 0,75·x</b>. Conferindo: 22,5 = 0,75 · 30.</li></ul>
<p>[[exp:x=60,y=45|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Mapas de propriedades, croquis para o Cadastro Ambiental Rural (CAR) e o GPS do celular usam coordenadas. Com elas, calculam-se distâncias para cercas, encanamentos e linhas de energia sem precisar medir tudo no chão.</p>
<div class="lvq"><b>💭 Para refletir.</b> O GPS do celular dá latitude e longitude. Que semelhanças e diferenças há entre esse sistema e o plano cartesiano do mapa do sítio?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Ponto no plano: par ordenado (x, y).</li><li>Distância: d = √(Δx² + Δy²).</li><li>Ponto médio: média das coordenadas; reta pela origem: y = m·x, com m = y/x.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra coordenadas em mapas, plantas e telas, distância entre pontos e equação da reta. Os vestibulares pedem também retas paralelas e perpendiculares e a equação da circunferência.</p>`);

LV('esquadro-do-pedreiro',`<h3>O canto da casa no esquadro</h3>
<p>Para marcar o canto da casa com ângulo reto, o pedreiro não precisa de um esquadro enorme. Ele estica uma corda de 3 m numa direção e outra de 4 m na outra, a partir do canto. Se a distância entre as pontas der 5 m, o canto está no esquadro. O segredo é o <b>teorema de Pitágoras</b> e a sua recíproca.</p>
[[fig:|Cordas de 3 m e 4 m com diagonal de 5 m: ângulo de exatamente 90°.]]
<h3>O teorema de Pitágoras</h3>
<p>Num triângulo retângulo, o lado oposto ao ângulo reto é a <b>hipotenusa</b> (a), e os outros dois são os <b>catetos</b> (b e c). O quadrado da hipotenusa é igual à soma dos quadrados dos catetos:</p>
<div class="lveq">a² = b² + c² &nbsp;&nbsp;·&nbsp;&nbsp; 5² = 3² + 4² &nbsp;(25 = 9 + 16)</div>
<p>A <b>recíproca</b> também vale: se os lados de um triângulo satisfazem a² = b² + c², o ângulo oposto a a é reto. É isso que o pedreiro usa.</p>
<h3>Ângulo aberto ou fechado</h3>
<p>Se a diagonal medida for <b>maior</b> que a ideal (a² &gt; b² + c²), o ângulo é <b>obtuso</b>, maior que 90°: as paredes estão "abertas". Se for <b>menor</b>, o ângulo é <b>agudo</b>: estão "fechadas". O ângulo exato pode ser calculado pela <b>lei dos cossenos</b>:</p>
<div class="lveq">a² = b² + c² − 2bc · cos α</div>
[[fig:a=5.5|Diagonal de 5,5 m: o ângulo é de cerca de 103°, as paredes estão abertas.]]
<p>[[exp:b=3,c=4,a=4.5|Diagonal curta]] [[exp:b=6,c=8,a=10|Terno 6, 8, 10]] [[exp:b=5,c=5,a=7.1|Cordas iguais]]</p>
<div class="lva"><b>⚠ Atenção.</b> A hipotenusa é sempre o <b>maior</b> lado e fica oposta ao ângulo reto. E os ternos múltiplos de 3-4-5 também funcionam: 6-8-10, 1,2-1,6-2,0, 30-40-50.</div>
<h3>Exemplo resolvido</h3>
<p>Um pedreiro marca 1,2 m numa parede e 1,6 m na outra, a partir do canto. Que diagonal ele deve medir? Se medir 2,1 m, o ângulo é maior ou menor que 90°?</p>
<p><b>Resolução:</b></p>
<ul><li>Para ângulo reto: d² = 1,2² + 1,6² = 1,44 + 2,56 = 4,00 ⇒ <b>d = 2,0 m</b> (o terno 3-4-5 multiplicado por 0,4).</li><li>Medindo 2,1 m: 2,1² = 4,41 &gt; 4,00, então o ângulo é <b>obtuso</b>, cerca de 96°: as paredes precisam ser fechadas um pouco.</li></ul>
<p>[[exp:b=1.2,c=1.6,a=2|Conferir: no esquadro]] [[exp:b=1.2,c=1.6,a=2.1|Conferir: aberto]]</p>
<h3>No dia a dia do campo</h3>
<p>Na construção de casas, galpões, currais e cisternas, o método 3-4-5 com trena ou cordas garante cantos retos sem esquadro grande. Também se usa para conferir se um terreno retangular está bem demarcado: as duas diagonais devem ter o mesmo tamanho.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma escada de 5 m está apoiada num muro, com o pé a 3 m da parede. Até que altura do muro ela chega?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Pitágoras: a² = b² + c² no triângulo retângulo.</li><li>Recíproca: se a² = b² + c², o ângulo é reto (método 3-4-5).</li><li>a² &gt; b² + c²: obtuso; a² &lt; b² + c²: agudo.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra Pitágoras em escadas, rampas, telhados, telas de TV e distâncias, quase todo ano. Os vestibulares pedem a lei dos cossenos e relações métricas no triângulo retângulo.</p>`);

LV('escala-do-mapa',`<h3>Do mapa da escola à estrada de verdade</h3>
<p>No mapa do município pendurado na escola, a distância entre o povoado e a sede mede 8 cm com a régua. Mas quantos quilômetros são na estrada? A resposta está num número escrito no canto do mapa: a <b>escala</b>, que diz quantas vezes a realidade foi reduzida.</p>
[[fig:|Escala 1 : 250 000 e 8 cm na régua: 20 km na realidade, cerca de 30 minutos de moto a 40 km/h.]]
<h3>O que é a escala</h3>
<p>A escala é a <b>razão</b> entre uma medida no desenho e a medida real correspondente, na mesma unidade. A escala 1 : 250 000 significa que 1 cm no mapa equivale a 250 000 cm na realidade, ou seja, 2,5 km:</p>
<div class="lveq">escala = medida no desenho / medida real &nbsp;⇒&nbsp; real = desenho · denominador</div>
<h3>Escala grande e escala pequena</h3>
<p>Quanto <b>menor o denominador</b>, maior a escala e mais detalhes aparecem: uma planta de casa em 1 : 50 mostra portas e janelas; um mapa do Brasil em 1 : 5 000 000 mostra só as grandes cidades. Mapas de escala pequena cobrem áreas enormes com poucos detalhes:</p>
[[fig:E=1000000|Os mesmos 8 cm num mapa de escala 1 : 1 000 000 representam 80 km.]]
<p>[[exp:E=50000,d=8|Escala 1 : 50 000]] [[exp:E=250000,d=20|20 cm na régua]] [[exp:E=1000000,d=.5|Meio centímetro no mapa do estado]]</p>
<h3>Escala e área</h3>
<p>Nas áreas, a escala atua ao <b>quadrado</b>: se cada lado é reduzido 100 000 vezes, a área é reduzida 100 000² vezes. Numa escala 1 : 100 000, 1 cm² no mapa corresponde a 1 km² na realidade.</p>
<div class="lva"><b>⚠ Atenção.</b> Faça as contas numa unidade e só depois converta: 1 km = 1 000 m = 100 000 cm. E a escala vale para comprimentos; para áreas, é preciso elevar ao quadrado.</div>
<h3>Exemplo resolvido</h3>
<p>Num mapa na escala 1 : 100 000, a estrada do sítio até a sede mede 4,5 cm. Qual a distância real? E numa planta em escala 1 : 50, que tamanho tem uma parede de 10 m?</p>
<p><b>Resolução:</b></p>
<ul><li>Mapa: 4,5 · 100 000 = 450 000 cm = 4 500 m = <b>4,5 km</b>.</li><li>Planta: 10 m = 1 000 cm; 1 000 ÷ 50 = <b>20 cm</b> no desenho.</li><li>No mapa, uma área de 2 cm × 3 cm (6 cm²) corresponde a <b>6 km²</b>.</li></ul>
<p>[[exp:E=100000,d=4.5|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Mapas do IBGE, da prefeitura e do Google Maps têm escala, numa barrinha ou numa razão. Com eles, estima-se a distância até a escola, o posto de saúde ou a feira. Técnicos usam plantas em escala para construir cisternas, casas e açudes.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a distância medida em linha reta no mapa costuma ser menor que a distância percorrida de moto pela estrada?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Escala = desenho ÷ real, na mesma unidade.</li><li>Real = medida no desenho × denominador.</li><li>Para áreas, a escala atua ao quadrado.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra escalas em mapas, plantas baixas, maquetes e miniaturas, com conversão de unidades, quase todo ano. Os vestibulares pedem a relação entre escala, área e volume.</p>`);

LV('juros-simples-compostos',`<h3>2% ao mês é o mesmo que 24% ao ano?</h3>
<p>Para comprar uma forrageira, o agricultor pega um empréstimo com taxa mensal. Parece natural multiplicar por 12 para achar a taxa anual. Mas com juros compostos essa conta engana: os juros de cada mês rendem juros nos meses seguintes. Entender a diferença entre <b>juros simples</b>, <b>compostos</b> e <b>taxas equivalentes</b> evita surpresas no fim do contrato.</p>
[[fig:|R$ 10 000 a 3% ao mês por 24 meses: R$ 17 200 com juros simples e mais de R$ 20 300 com juros compostos.]]
<h3>Simples e compostos</h3>
<div class="lveq">simples: M = C · (1 + i·t) &nbsp;&nbsp;·&nbsp;&nbsp; compostos: M = C · (1 + i)ᵗ</div>
<p>Nos simples, os juros são sempre calculados sobre o capital inicial. Nos compostos, sobre o montante do período anterior. Quanto maiores a taxa e o prazo, maior a distância entre os dois.</p>
<h3>Taxas equivalentes</h3>
<p>Duas taxas são <b>equivalentes</b> quando produzem o mesmo montante no mesmo prazo. Nos juros compostos, uma taxa mensal i corresponde à taxa anual:</p>
<div class="lveq">(1 + i<sub>anual</sub>) = (1 + i<sub>mensal</sub>)¹²</div>
<p>Com 2% ao mês: 1,02¹² ≈ 1,268, ou seja, cerca de <b>26,8% ao ano</b>, e não 24%:</p>
[[fig:i=8|A 8% ao mês, típico do cartão de crédito, a dívida de R$ 10 000 passa de R$ 63 000 em 24 meses.]]
<p>[[exp:C=10000,i=.5,t=24|Taxa baixa]] [[exp:C=10000,i=3,t=48|Prazo de 4 anos]] [[exp:C=10000,i=3,t=1|Só 1 mês]]</p>
<div class="lva"><b>⚠ Atenção.</b> Taxa e prazo devem estar na mesma unidade: taxa mensal com prazo em meses. E as linhas de crédito rural, como o Pronaf, têm taxas <b>anuais</b> baixas; taxas de 3% ou 8% <b>ao mês</b> são típicas de empréstimos pessoais e do cartão.</div>
<h3>Exemplo resolvido</h3>
<p>Um agricultor pega R$ 5 000 a 2% ao mês por 12 meses. Quanto deve em juros simples e em juros compostos? (1,02¹² ≈ 1,268)</p>
<p><b>Resolução:</b></p>
<ul><li>Simples: M = 5 000 · (1 + 0,02 · 12) = 5 000 · 1,24 = <b>R$ 6 200</b>.</li><li>Compostos: M = 5 000 · 1,268 ≈ <b>R$ 6 340</b>.</li><li>Diferença: R$ 140, causada pelos juros sobre juros. A taxa anual equivalente é cerca de 26,8%.</li></ul>
<p>[[exp:C=5000,i=2,t=12|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Antes de financiar sementes, adubo ou uma máquina, vale procurar as linhas de crédito para a agricultura familiar no banco ou na assistência técnica, que costumam ter juros bem menores. Evitar o rotativo do cartão e o empréstimo com agiota protege a renda da família.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma loja anuncia "juros de apenas 1,5% ao mês". Qual é, aproximadamente, a taxa anual equivalente?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Simples: M = C(1 + it); compostos: M = C(1 + i)ᵗ.</li><li>Taxas equivalentes: (1 + i<sub>a</sub>) = (1 + i<sub>m</sub>)¹².</li><li>Nos compostos, a taxa anual é maior que 12 vezes a mensal.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra juros compostos, taxas equivalentes e comparação de financiamentos, às vezes com tabelas de potências. Os vestibulares pedem também sistemas de amortização.</p>`);

LV('doce-de-leite-lucro',`<h3>Quantos potes para começar a lucrar?</h3>
<p>A cooperativa vai fabricar doce de leite. Todo mês, há custos que não mudam, vendendo muito ou pouco: gás, energia, aluguel do espaço. E há custos que crescem com a produção: leite, açúcar, pote. Se vender pouco, o dinheiro não cobre os custos fixos; a partir de certo número de potes, começa o lucro. Esse número é o <b>ponto de equilíbrio</b>.</p>
[[fig:|Custo fixo de R$ 1 200, R$ 7 por pote e venda a R$ 15: o equilíbrio é de 150 potes; vendendo 200, o lucro é de R$ 400.]]
<h3>Custo, receita e lucro</h3>
<p>Se x é o número de potes vendidos no mês:</p>
<div class="lveq">C(x) = F + c·x &nbsp;·&nbsp; R(x) = p·x &nbsp;·&nbsp; L(x) = R(x) − C(x) = (p − c)·x − F<small>F = custo fixo · c = custo por pote · p = preço de venda</small></div>
<p>As três são <b>funções afins</b>. A diferença p − c é a <b>margem de contribuição</b>: quanto cada pote vendido contribui para pagar o custo fixo e, depois, gerar lucro.</p>
<h3>O ponto de equilíbrio</h3>
<p>No ponto de equilíbrio, a receita iguala o custo e o lucro é zero. Graficamente, é onde as retas da receita e do custo se cruzam:</p>
<div class="lveq">(p − c)·x = F &nbsp;⇒&nbsp; x<sub>equilíbrio</sub> = F / (p − c)</div>
[[fig:x=100|Vendendo só 100 potes no mês, a cooperativa tem prejuízo de R$ 400.]]
<p>[[exp:F=1200,cv=7,p=20,x=200|Preço de R$ 20]] [[exp:F=3000,cv=7,p=15,x=200|Custo fixo mais alto]] [[exp:F=1200,cv=15,p=15,x=500|Preço igual ao custo do pote]]</p>
<div class="lva"><b>⚠ Atenção.</b> Se o preço for menor ou igual ao custo de cada pote, não há ponto de equilíbrio: quanto mais se vende, mais se perde. E faturamento não é lucro: é preciso descontar os custos.</div>
<h3>Exemplo resolvido</h3>
<p>Uma fábrica de doce de leite tem custo fixo de R$ 1 200 por mês e custo de R$ 6 por pote; vende cada pote a R$ 14. Quantos potes precisa vender para não ter prejuízo? Qual o lucro vendendo 300?</p>
<p><b>Resolução:</b></p>
<ul><li>Margem por pote: 14 − 6 = R$ 8.</li><li>Equilíbrio: 1 200 ÷ 8 = <b>150 potes</b> por mês.</li><li>Com 300 potes: L = 8 · 300 − 1 200 = <b>R$ 1 200</b>; com 100 potes: L = 800 − 1 200 = <b>−R$ 400</b>.</li></ul>
<p>[[exp:F=1200,cv=6,p=14,x=300|Conferir: 300 potes]] [[exp:F=1200,cv=6,p=14,x=100|Conferir: 100 potes]]</p>
<h3>No dia a dia do campo</h3>
<p>Agroindústrias familiares de doce, queijo, polpa de fruta e mel precisam saber quanto vender para cobrir os custos. Programas como o PNAE (merenda escolar) e o PAA garantem compras e ajudam a passar do ponto de equilíbrio. Anotar custos fixos e variáveis é o primeiro passo da gestão.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se a cooperativa comprar um tacho maior, o custo fixo aumenta, mas o custo por pote cai. Como isso muda o ponto de equilíbrio?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Custo: C = F + cx; receita: R = px; lucro: L = R − C.</li><li>Margem de contribuição: p − c.</li><li>Ponto de equilíbrio: x = F/(p − c).</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra funções de custo, receita e lucro, ponto de equilíbrio e leitura de gráficos com retas que se cruzam. Os vestibulares pedem inequações e problemas de otimização.</p>`);

LV('regra-de-tres-colheita',`<h3>Quantos dias para colher o feijão?</h3>
<p>No mutirão da colheita do feijão, a pergunta é sempre a mesma: com tanta gente, trabalhando tantas horas, em quantos dias termina? Mais gente termina mais rápido; mais área demora mais; jornadas mais longas encurtam o prazo. Quando várias grandezas interferem ao mesmo tempo, usa-se a <b>regra de três composta</b>.</p>
[[fig:|6 pessoas, 6 horas por dia, 3 hectares: a colheita leva 5 dias.]]
<h3>Grandezas diretamente e inversamente proporcionais</h3>
<ul><li><b>Diretamente proporcionais</b>: quando uma dobra, a outra também dobra. Área e dias: o dobro de área, o dobro de dias.</li><li><b>Inversamente proporcionais</b>: quando uma dobra, a outra cai pela metade. Trabalhadores e dias: o dobro de pessoas, metade dos dias.</li></ul>
<h3>Pensando em "horas de trabalho"</h3>
<p>Um jeito seguro de resolver é medir o serviço em <b>horas de trabalho por pessoa</b>. Se colher 1 ha exige 60 horas de trabalho, 3 ha exigem 180. Com 6 pessoas trabalhando 6 h por dia, o grupo faz 36 horas de trabalho por dia:</p>
<div class="lveq">dias = (área · horas por ha) ÷ (pessoas · horas por dia)</div>
[[fig:w=12|Com o dobro de gente (12 pessoas), a mesma colheita termina em 2,5 dias.]]
<p>[[exp:w=6,h=10,A=3|Jornada de 10 horas]] [[exp:w=2,h=6,A=3|Só 2 pessoas]] [[exp:w=6,h=6,A=10|Roçado de 10 ha]]</p>
<div class="lva"><b>⚠ Atenção.</b> Antes de montar a conta, classifique cada grandeza em relação à incógnita (dias): direta ou inversa. Tratar trabalhadores como diretamente proporcionais aos dias é o erro mais comum.</div>
<h3>Exemplo resolvido</h3>
<p>No experimento, 6 pessoas, trabalhando 6 h por dia, colhem 3 ha em 5 dias. Quantos dias levariam 12 pessoas para a mesma área? E 6 pessoas trabalhando 8 h por dia para colher 2 ha?</p>
<p><b>Resolução:</b></p>
<ul><li>12 pessoas (o dobro, inversa): 5 ÷ 2 = <b>2,5 dias</b>.</li><li>6 pessoas, 8 h/dia, 2 ha: dias = 5 · (2/3) · (6/8) = 5 · 0,667 · 0,75 = <b>2,5 dias</b>.</li><li>Pelas horas de trabalho: 2 ha · 60 h = 120 h; o grupo faz 48 h por dia; 120 ÷ 48 = 2,5 dias.</li></ul>
<p>[[exp:w=12,h=6,A=3|Conferir: 12 pessoas]] [[exp:w=6,h=8,A=2|Conferir: 8 h e 2 ha]]</p>
<h3>No dia a dia do campo</h3>
<p>Mutirões de colheita, de construção de cisternas e de limpeza de açudes são tradição no interior. Planejar quantas pessoas chamar e quantos dias reservar é um problema de regra de três composta. O mesmo raciocínio serve para ração do rebanho (animais × dias) e combustível (hectares × horas de trator).</p>
<div class="lvq"><b>💭 Para refletir.</b> Na prática, dobrar o número de pessoas no mutirão sempre divide o tempo pela metade? O que pode atrapalhar?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Direta: crescem juntas; inversa: uma cresce, a outra diminui.</li><li>Regra de três composta: classifique cada grandeza em relação à incógnita.</li><li>Pensar em "horas de trabalho" simplifica a conta.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra regra de três simples e composta em obras, produção, consumo e mutirões. Os vestibulares pedem divisão proporcional e grandezas proporcionais.</p>`);

LV('leitura-de-graficos',`<h3>O que o gráfico da chuva está dizendo?</h3>
<p>O jornal da rádio mostrou a chuva de cada mês do ano num gráfico. Saber ler gráficos é uma das habilidades mais cobradas no Enem e no dia a dia: compreender o que cada eixo representa, comparar valores, calcular variações e desconfiar de gráficos que enganam.</p>
[[fig:|Gráfico de barras: em fevereiro choveram 88 mm e em maio 72 mm, uma redução de cerca de 18%.]]
<h3>Tipos de gráfico</h3>
<ul><li><b>Barras ou colunas</b>: comparam valores de categorias, como a chuva de cada mês.</li><li><b>Linhas</b>: mostram a evolução de uma grandeza ao longo do tempo.</li><li><b>Setores</b> ("pizza"): mostram a participação de cada parte no total, em porcentagem.</li></ul>
<h3>Variação absoluta e percentual</h3>
<p>A <b>variação absoluta</b> é a diferença entre os valores; a <b>variação percentual</b> compara essa diferença com o valor <b>inicial</b>:</p>
<div class="lveq">variação % = (valor final − valor inicial) / valor inicial · 100</div>
<h3>Gráficos que enganam</h3>
<p>Se o eixo vertical não começa em zero, as diferenças entre as barras parecem muito maiores do que são. Sempre confira a escala do eixo antes de tirar conclusões:</p>
[[fig:z=60|O mesmo gráfico com o eixo começando em 60 mm: a diferença entre fevereiro e maio parece enorme.]]
<p>[[exp:g=1,a=3,b=4|Linhas: de março para abril]] [[exp:g=2,a=3,b=3|Setores: parte de março no total]] [[exp:g=0,a=1,b=3|De janeiro para março]]</p>
<div class="lva"><b>⚠ Atenção.</b> Um aumento de 30% seguido de uma queda de 30% <b>não</b> volta ao valor inicial: as porcentagens são calculadas sobre bases diferentes. E pontos percentuais não são o mesmo que porcentagem: de 10% para 15% são 5 pontos percentuais, mas um aumento de 50%.</div>
<h3>Exemplo resolvido</h3>
<p>Num gráfico, a produção de mel de uma associação foi de 400 kg em 2023 e de 520 kg em 2024. Qual a variação percentual? E se em 2025 voltar a 400 kg?</p>
<p><b>Resolução:</b></p>
<ul><li>Variação absoluta: 520 − 400 = 120 kg.</li><li>Variação percentual: 120 ÷ 400 = 0,30: aumento de <b>30%</b>.</li><li>Voltando a 400 kg em 2025: queda de 120 ÷ 520 ≈ <b>23%</b>, e não de 30%.</li></ul>
<h3>No dia a dia do campo</h3>
<p>A Funceme divulga gráficos de chuva por município, e o IBGE publica gráficos de população e produção agrícola. Saber ler esses gráficos ajuda a comunidade a planejar o plantio e a cobrar políticas públicas.</p>
<div class="lvq"><b>💭 Para refletir.</b> Num gráfico de setores, a chuva de março aparece como uma fatia de quase 28%. Que conta foi feita para chegar a esse número?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Barras comparam; linhas mostram evolução; setores mostram partes do todo.</li><li>Variação % = diferença ÷ valor inicial × 100.</li><li>Confira sempre a escala dos eixos.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra leitura e interpretação de gráficos e tabelas em praticamente todas as áreas da prova, com variações percentuais e médias. Os vestibulares pedem a construção de gráficos e a análise crítica de dados.</p>`);

LV('vistas-e-planificacoes',`<h3>A casa no papel</h3>
<p>Antes de construir, o pedreiro lê a planta da casa, que é a vista de cima, e a fachada, que é a vista de frente. Um objeto de três dimensões precisa ser representado no papel, que tem só duas. Para isso, usam-se as <b>vistas ortogonais</b> e as <b>planificações</b>.</p>
[[fig:|Pirâmide de base quadrada vista de cima: um quadrado com as diagonais, que mostram as arestas laterais.]]
<h3>Vistas ortogonais</h3>
<p>Uma <b>vista</b> é a projeção do sólido sobre um plano, olhando perpendicularmente a ele, como a sombra que o sólido faria com luz chegando de frente. As três vistas principais são:</p>
<ul><li><b>Frontal</b>: olhando de frente (a fachada).</li><li><b>Superior</b>: olhando de cima (a planta baixa).</li><li><b>Lateral</b>: olhando de lado.</li></ul>
<p>Sólidos diferentes podem ter uma vista igual; por isso, para identificar o sólido, é preciso combinar as vistas:</p>
[[fig:s=4|Cone: vistas frontal e lateral triangulares e vista superior circular.]]
<h3>Planificações</h3>
<p>A <b>planificação</b> é o sólido "desmontado" e aberto sobre o plano, mostrando todas as suas faces. O cubo se planifica em 6 quadrados; o cilindro, em 2 círculos e 1 retângulo; o cone, em 1 círculo e 1 setor circular. A área total do sólido é a soma das áreas das peças da planificação.</p>
<p>[[exp:s=0,vi=0|Cubo de frente]] [[exp:s=3,vi=1|Cilindro de cima]] [[exp:s=5,vi=0|Fachada da casinha]] [[exp:s=1,vi=2|Prisma triangular de lado]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na vista, só aparece o que é visto daquela direção: uma pirâmide de frente parece um triângulo, mesmo tendo base quadrada. E nem todo arranjo de 6 quadrados fecha um cubo; é preciso testar a dobra.</div>
<h3>Exemplo resolvido</h3>
<p>Qual sólido tem vista frontal triangular, vista lateral triangular e vista superior circular?</p>
<p><b>Resolução:</b></p>
<ul><li>Vista superior circular: a base é um círculo (cilindro, cone ou esfera).</li><li>Vistas frontal e lateral triangulares: o sólido afina até um ponto.</li><li>É um <b>cone</b>. Uma pirâmide quadrada teria vista superior quadrada.</li></ul>
<p>[[exp:s=4,vi=1|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Construir uma cisterna de placas, uma casa ou um galinheiro começa com o desenho da planta (vista de cima) e das fachadas. A planificação aparece quando se corta e dobra uma caixa de papelão ou se faz um molde de funil com folha de flandres.</p>
<div class="lvq"><b>💭 Para refletir.</b> Como seria a planificação de um silo cilíndrico com telhado em cone? Que peças o funileiro precisaria cortar?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Vistas: projeções frontal, superior e lateral.</li><li>Combine as vistas para identificar o sólido.</li><li>Planificação: o sólido aberto no plano; área total = soma das faces.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra vistas e planificações com frequência, em embalagens, construções e objetos do cotidiano. Os vestibulares pedem também a relação de Euler e áreas de superfície.</p>`);

LV('solidos-geometricos',`<h3>Cada forma, uma fórmula</h3>
<p>Caixa-d'água, silo, funil e bola: cada objeto tem uma forma, e cada forma tem um jeito de calcular quanto cabe dentro. Por trás das fórmulas há uma ideia simples: o volume de prismas e cilindros é "área da base vezes altura", e pirâmides e cones, que afinam até um ponto, guardam só um terço disso.</p>
[[fig:|Cilindro de 1 m de raio e 2 m de altura: cerca de 6,3 m³, ou 6 300 litros.]]
<h3>Prismas e cilindros</h3>
<p>Num prisma ou num cilindro, a seção é igual em toda a altura. O volume é a área da base multiplicada pela altura:</p>
<div class="lveq">prisma de base quadrada: V = a² · h &nbsp;&nbsp;·&nbsp;&nbsp; cilindro: V = π · r² · h</div>
<h3>Pirâmides e cones</h3>
<p>Pirâmides e cones afinam até um vértice. Com a mesma base e a mesma altura do prisma ou cilindro correspondente, têm exatamente um terço do volume:</p>
<div class="lveq">pirâmide: V = a² · h / 3 &nbsp;&nbsp;·&nbsp;&nbsp; cone: V = π · r² · h / 3</div>
[[fig:s=3|Cone com a mesma base e altura do cilindro: um terço do volume, cerca de 2 100 litros.]]
<h3>A esfera</h3>
<p>A esfera, como uma bola ou uma caixa-d'água esférica, tem volume que depende só do raio:</p>
<div class="lveq">V = (4/3) · π · r³</div>
<p>[[exp:s=4,r=1,h=2|Esfera de 1 m de raio]] [[exp:s=0,r=2,h=2|Prisma de 2 m de lado]] [[exp:s=1,r=2,h=3|Pirâmide]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na esfera, o raio está ao <b>cubo</b>: dobrar o raio multiplica o volume por 8. E não esqueça a conversão: 1 m³ = 1 000 L.</div>
<h3>Exemplo resolvido</h3>
<p>Uma cisterna cilíndrica tem 3,4 m de diâmetro e 1,8 m de altura útil. Quantos litros cabem? (π ≈ 3,14)</p>
<p><b>Resolução:</b></p>
<ul><li>Raio: 1,7 m; área da base: 3,14 · 1,7² ≈ 9,07 m².</li><li>Volume: 9,07 · 1,8 ≈ <b>16,3 m³ = 16 300 L</b>, a capacidade típica das cisternas de placas.</li></ul>
<p>[[exp:s=2,r=1.7,h=1.8|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Cisternas, caixas-d'água, silos de milho e o tanque do pulverizador são sólidos geométricos. Saber o volume ajuda a planejar quanta água se guarda para a seca ou quanto grão cabe no armazém.</p>
<div class="lvq"><b>💭 Para refletir.</b> Com a mesma quantidade de material, qual forma guarda mais água: um cubo ou uma esfera? Por que as gotas de água tendem a ser esféricas?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Prisma e cilindro: V = área da base × altura.</li><li>Pirâmide e cone: um terço do prisma ou cilindro correspondente.</li><li>Esfera: V = 4πr³/3.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra volumes de sólidos em embalagens, reservatórios, silos e objetos, com conversão para litros. Os vestibulares pedem também troncos, sólidos inscritos e áreas de superfície.</p>`);

LV('ordem-de-grandeza',`<h3>Do vírus ao Sol sem escrever tantos zeros</h3>
<p>Um vírus da gripe mede cerca de 0,00000015 m. A distância da Terra ao Sol é de uns 150 000 000 000 m. Escrever e comparar números assim é trabalhoso e sujeito a erro. A <b>notação científica</b> resolve isso usando <b>potências de 10</b>.</p>
[[fig:|1,5 × 10⁻⁷ m: o tamanho de um vírus da gripe, 150 nanômetros.]]
<h3>Notação científica</h3>
<p>Um número em notação científica tem a forma:</p>
<div class="lveq">N = a × 10ⁿ &nbsp;&nbsp; com 1 ≤ a &lt; 10 e n inteiro</div>
<p>Expoente positivo indica números grandes (o número de casas que a vírgula andou para a esquerda); expoente negativo indica números pequenos. Exemplos: 150 000 000 000 = 1,5 × 10¹¹; 0,00000015 = 1,5 × 10⁻⁷.</p>
<h3>Operações</h3>
<p>Para multiplicar, multiplicam-se as mantissas e somam-se os expoentes; para dividir, dividem-se as mantissas e subtraem-se os expoentes:</p>
<div class="lveq">(a × 10ᵐ) · (b × 10ⁿ) = (a·b) × 10ᵐ⁺ⁿ &nbsp;&nbsp;·&nbsp;&nbsp; (a × 10ᵐ) ÷ (b × 10ⁿ) = (a/b) × 10ᵐ⁻ⁿ</div>
<h3>Ordem de grandeza</h3>
<p>A <b>ordem de grandeza</b> é a potência de 10 mais próxima do número. Se a mantissa for menor que √10 ≈ 3,16, a ordem é 10ⁿ; se for maior, é 10ⁿ⁺¹. Serve para estimativas rápidas:</p>
[[fig:e=11,a=1.5|1,5 × 10¹¹ m: a distância da Terra ao Sol.]]
<p>[[exp:e=-6,a=2|Uma bactéria]] [[exp:e=-3,a=5|Grão de areia]] [[exp:e=3,a=4|Comprimento de um açude]]</p>
<div class="lva"><b>⚠ Atenção.</b> A mantissa deve ficar entre 1 e 10: 15 × 10⁶ não está em notação científica; o correto é 1,5 × 10⁷. E 10⁻³ não é negativo: é 0,001, um número pequeno e positivo.</div>
<h3>Exemplo resolvido</h3>
<p>A luz percorre cerca de 3 × 10⁵ km por segundo. Quanto tempo leva para vir do Sol (1,5 × 10⁸ km)?</p>
<p><b>Resolução:</b></p>
<ul><li>t = (1,5 × 10⁸) ÷ (3 × 10⁵).</li><li>Mantissas: 1,5 ÷ 3 = 0,5; expoentes: 10⁸⁻⁵ = 10³. t = 0,5 × 10³ = <b>5 × 10² s</b>.</li><li>500 s ≈ 8 minutos e 20 segundos: vemos o Sol como ele era há cerca de 8 minutos.</li></ul>
<h3>No dia a dia do campo</h3>
<p>Terrenos rurais são medidos em hectares e, no Nordeste, também em tarefas e braças; o volume dos açudes, em milhões de metros cúbicos. Saber trabalhar com potências de 10 e converter unidades ajuda a calcular corretamente sementes, adubo, água e o tamanho de um financiamento.</p>
<div class="lvq"><b>💭 Para refletir.</b> O açude Castanhão tem capacidade de cerca de 6,7 bilhões de metros cúbicos. Como se escreve esse número em notação científica? Qual é sua ordem de grandeza?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Notação científica: a × 10ⁿ, com 1 ≤ a &lt; 10.</li><li>Multiplicação soma expoentes; divisão subtrai.</li><li>Ordem de grandeza: potência de 10 mais próxima (corte em √10).</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra notação científica, ordens de grandeza e conversões em astronomia, biologia, química e economia. Os vestibulares pedem estimativas e operações com potências.</p>`);

LV('media-ponderada',`<h3>A nota que vale mais</h3>
<p>No SiSU, cada curso escolhe pesos diferentes para as provas do Enem: Engenharia valoriza Matemática; Direito, Redação e Humanas. Um estudante com as mesmas notas pode ter médias diferentes em cada curso. Quando os valores têm importâncias diferentes, a média certa é a <b>média ponderada</b>.</p>
[[fig:|Linguagens 620 (peso 1), Matemática 540 (peso 3) e Redação 760 (peso 2): média ponderada de cerca de 627, menor que a média simples de 640.]]
<h3>Média aritmética simples e ponderada</h3>
<p>Na média <b>simples</b>, todos os valores contam igual. Na <b>ponderada</b>, cada valor é multiplicado pelo seu <b>peso</b>, e a soma é dividida pela soma dos pesos:</p>
<div class="lveq">M = (x₁·p₁ + x₂·p₂ + ... + xₙ·pₙ) / (p₁ + p₂ + ... + pₙ)</div>
<p>A média ponderada fica mais perto dos valores de maior peso. Se a nota mais baixa tiver o maior peso, ela puxa a média para baixo:</p>
[[fig:p3=5|Com peso 5 na Redação, onde o estudante foi melhor, a média sobe para cerca de 671.]]
<p>[[exp:n1=620,n2=800,n3=760,p2=3,p3=2|Matemática alta]] [[exp:n1=620,n2=540,n3=760,p2=1,p3=1|Todos os pesos iguais]] [[exp:n1=620,n2=540,n3=1000,p2=3,p3=5|Redação nota mil]]</p>
<div class="lva"><b>⚠ Atenção.</b> Divida pela <b>soma dos pesos</b>, e não pela quantidade de notas. E com todos os pesos iguais, a ponderada vira a média simples.</div>
<h3>Exemplo resolvido</h3>
<p>Um comerciante comprou 30 kg de feijão a R$ 8,00 e 10 kg a R$ 12,00. Qual o preço médio do quilo?</p>
<p><b>Resolução:</b></p>
<ul><li>Custo total: 30 · 8 + 10 · 12 = 240 + 120 = R$ 360.</li><li>Quantidade total (soma dos pesos): 40 kg.</li><li>Preço médio: 360 ÷ 40 = <b>R$ 9,00</b>.</li><li>A média simples, (8 + 12) ÷ 2 = R$ 10,00, estaria errada, porque ele comprou mais feijão a R$ 8,00.</li></ul>
<h3>No dia a dia</h3>
<p>Nas feiras, o preço médio de um produto comprado em várias quantidades é uma média ponderada. No boletim e no SiSU, notas com pesos diferentes também. A média de produtividade de várias roças de tamanhos diferentes deve ser ponderada pela área de cada uma.</p>
<div class="lvq"><b>💭 Para refletir.</b> Um estudante quer cursar Agronomia, que dá peso maior a Ciências da Natureza e Matemática. Em que provas vale a pena ele concentrar o estudo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Média ponderada: soma de valor × peso ÷ soma dos pesos.</li><li>A média se aproxima dos valores de maior peso.</li><li>Pesos iguais: média simples.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra média ponderada em notas, preços médios, índices e pesquisas. Os vestibulares pedem também médias em tabelas de frequência.</p>`);

LV('angulos-e-poligonos',`<h3>O piso que encaixa sem buracos</h3>
<p>Na reforma da escola, o pedreiro quer cobrir o piso com ladrilhos iguais, sem deixar buracos nem sobrepor peças. Com quadrados funciona, com hexágonos também, mas com pentágonos não. O que decide é a medida dos <b>ângulos internos</b> dos <b>polígonos</b>.</p>
[[fig:|Pentágono regular: ângulo interno de 108°. Como 360 ÷ 108 não é inteiro, sobram buracos no piso.]]
<h3>Polígonos e seus ângulos</h3>
<p>Um <b>polígono</b> é uma figura plana fechada formada por segmentos de reta. Ele é <b>regular</b> quando todos os lados e ângulos são iguais. Traçando diagonais a partir de um vértice, um polígono de n lados se divide em (n − 2) triângulos; como cada triângulo tem 180°:</p>
<div class="lveq">soma dos ângulos internos: S = (n − 2) · 180° &nbsp;·&nbsp; ângulo interno (regular): aᵢ = S / n &nbsp;·&nbsp; ângulo externo: aₑ = 360° / n</div>
<p>O número de diagonais é d = n·(n − 3)/2.</p>
<h3>A condição do ladrilhamento</h3>
<p>Em cada vértice do piso, os ângulos dos ladrilhos que se encontram precisam somar exatamente <b>360°</b>. Com um só tipo de polígono regular, isso só acontece se 360 dividido pelo ângulo interno for inteiro: triângulos (6 por vértice), quadrados (4) e hexágonos (3):</p>
[[fig:n=6|Hexágono regular: ângulo interno de 120°. Três hexágonos fecham 360° em cada vértice, como nos favos das abelhas.]]
<p>[[exp:n=3|Triângulo]] [[exp:n=4|Quadrado]] [[exp:n=8|Octógono]] [[exp:n=12|Dodecágono]]</p>
<div class="lva"><b>⚠ Atenção.</b> A soma dos ângulos <b>externos</b> de qualquer polígono convexo é sempre 360°. E a fórmula aᵢ = S/n só vale para polígonos <b>regulares</b>.</div>
<h3>Exemplo resolvido</h3>
<p>É possível ladrilhar um piso só com octógonos regulares? E com octógonos e quadrados?</p>
<p><b>Resolução:</b></p>
<ul><li>Ângulo interno do octógono: (8 − 2) · 180° ÷ 8 = <b>135°</b>.</li><li>Só octógonos: 360 ÷ 135 ≈ 2,67, não é inteiro: <b>sobram buracos</b>.</li><li>Octógonos e quadrados: 135° + 135° + 90° = <b>360°</b>: em cada vértice, dois octógonos e um quadrado. É o piso comum de muitas cozinhas.</li></ul>
<p>[[exp:n=8|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>Pisos de cerâmica, calçadas de paralelepípedo, telhados, cercas e o trançado de cestos e redes usam padrões de polígonos. Os favos das abelhas são hexagonais: a forma que cobre o espaço sem buracos e gasta menos cera para guardar mais mel.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que as abelhas "escolheram" hexágonos, e não triângulos ou quadrados, que também encaixam sem buracos?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Soma dos ângulos internos: (n − 2)·180°.</li><li>Polígono regular: aᵢ = S/n; aₑ = 360°/n.</li><li>Ladrilha o plano se os ângulos em cada vértice somam 360°.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra ângulos de polígonos em pisos, mosaicos, logotipos e estruturas. Os vestibulares pedem também diagonais, polígonos inscritos e circunscritos.</p>`);


LV('equacao-na-balanca',`<h3>Quanto pesa cada caixa?</h3>
<p>Num prato da balança há 3 caixas iguais e 5 bolinhas de 1 kg. No outro, 20 bolinhas. A balança está em equilíbrio. Sem abrir as caixas, dá para saber a massa de cada uma? Dá, e o raciocínio usado para isso é o que se chama <b>resolver uma equação</b>.</p>
[[fig:a=3,b=5,c=0,d=20,k=5|Com x = 5, os dois pratos valem 20: a balança se equilibra.]]
<h3>A linguagem das equações</h3>
<p>Chamando de x a massa de uma caixa, a situação vira:</p>
<div class="lveq">3x + 5 = 20<small>equação do 1º grau na incógnita x</small></div>
<p>O valor desconhecido é a <b>incógnita</b>. O número que multiplica x é o <b>coeficiente</b>. A <b>solução</b> é o valor de x que torna a igualdade verdadeira.</p>
<h3>A regra da balança</h3>
<p>Para manter o equilíbrio, tudo o que se faz num prato deve ser feito no outro. Podemos somar, subtrair, multiplicar ou dividir os dois lados pelo mesmo número (na multiplicação e na divisão, diferente de zero).</p>
<ul><li>Tire 5 dos dois lados: 3x = 15.</li><li>Divida os dois lados por 3: x = 5.</li></ul>
<p>[[exp:a=3,b=5,c=0,d=20,k=5,p=0|Equação]] [[exp:a=3,b=5,c=0,d=20,k=5,p=2|Tirar 5]] [[exp:a=3,b=5,c=0,d=20,k=5,p=3|Dividir por 3]]</p>
<div class="lva"><b>⚠ Atenção.</b> “Passar para o outro lado” é só um atalho para fazer a mesma operação nos dois lados. O que estava somando aparece subtraindo, e o que estava multiplicando aparece dividindo.</div>
<h3>Quando há x dos dois lados</h3>
<p>Comece tirando a mesma quantidade de x de cada prato, até que sobre x em um lado só.</p>
[[fig:a=4,b=3,c=2,d=15,k=6,p=1|De 4x + 3 = 2x + 15, tirando 2x de cada lado, sobra 2x + 3 = 15.]]
<h3>Nenhuma ou infinitas soluções</h3>
<p>Às vezes, todos os x se cancelam. Em 2x + 3 = 2x + 8, sobra 3 = 8, que é falso: a equação <b>não tem solução</b>. Em 2x + 3 = 2x + 3, sobra 3 = 3, que é sempre verdadeiro: <b>qualquer valor</b> serve.</p>
<p>[[exp:a=2,b=3,c=2,d=8,p=1|Sem solução]] [[exp:a=2,b=3,c=2,d=3,p=1|Infinitas soluções]]</p>
<h3>Exemplo resolvido</h3>
<p>Uma academia cobra matrícula de R$ 60 e mensalidade de R$ 70. Outra não cobra matrícula, e a mensalidade é de R$ 85. Depois de quantos meses o gasto total é o mesmo?</p>
<p><b>Resolução:</b></p>
<ul><li>Seja x o número de meses. Os gastos são 60 + 70x e 85x.</li><li>Igualando: 60 + 70x = 85x.</li><li>Tirando 70x dos dois lados: 60 = 15x.</li><li>Dividindo por 15: x = <b>4 meses</b>.</li><li>Conferindo: 60 + 280 = 340 e 85 · 4 = 340.</li></ul>
<h3>No dia a dia</h3>
<p>Toda conta com uma parte fixa e uma parte que varia leva a uma equação do 1º grau: a corrida por aplicativo, o plano de celular, o aluguel de um salão com taxa de limpeza. Sabendo o total pago, você descobre a quantidade usada.</p>
<div class="lvq"><b>💭 Para refletir.</b> Ana pensou num número, somou 4, dobrou o resultado e encontrou 22. Que número era? Escreva a equação antes de responder.</div>
<div class="lvr"><b>Em resumo</b><ul><li>Equação é uma igualdade com incógnita.</li><li>Faça a mesma operação dos dois lados até isolar x.</li><li>Confira substituindo o valor na equação original.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>No Enem, o desafio costuma ser transformar o texto em equação. Os vestibulares cobram também equações com frações, com parênteses e com parâmetros.</p>`);

LV('maquina-de-funcoes',`<h3>Uma máquina que segue uma regra</h3>
<p>Imagine uma máquina que recebe um número, dobra e soma 1. Entra 3, sai 7. Entra 10, sai 21. Se você colocar 3 de novo amanhã, sairá 7 de novo. Essa certeza, de que <b>cada entrada tem uma única saída</b>, é a ideia central de função.</p>
[[fig:f=0,a=2,b=1,x=3|Regra “dobrar e somar 1”: para a entrada 3, a saída é 7.|3]]
<h3>Como se escreve</h3>
<div class="lveq">f(x) = 2x + 1<small>lê-se “f de x é igual a 2x mais 1”</small></div>
<p>A letra x é a <b>variável independente</b>, a entrada. O valor f(x), também chamado de y, é a <b>variável dependente</b>, a saída. Para calcular f(3), troque x por 3 em todos os lugares: f(3) = 2 · 3 + 1 = 7.</p>
<div class="lva"><b>⚠ Atenção.</b> f(3) não é “f vezes 3”. E, ao trocar x por um número negativo, use parênteses: se f(x) = x², então f(−3) = (−3)² = 9.</div>
<h3>Domínio e imagem</h3>
<p>O <b>domínio</b> reúne as entradas permitidas, e a <b>imagem</b>, as saídas que aparecem. Trabalhando com números reais, dois cuidados resolvem quase tudo:</p>
<ul><li>o denominador não pode ser zero: em f(x) = 1/x, x ≠ 0;</li><li>dentro da raiz quadrada não pode haver número negativo: em f(x) = √x, x ≥ 0.</li></ul>
<p>[[exp:f=3,a=1,b=0,x=0|Dividir por zero?]] [[exp:f=2,a=1,b=0,x=-4|Raiz de negativo?]] [[exp:f=1,a=1,b=0,x=-2|Elevar ao quadrado]]</p>
<h3>O gráfico e o teste da reta vertical</h3>
<p>Cada entrada x e sua saída y formam um ponto (x; y) do plano cartesiano. Todos os pontos juntos desenham o gráfico. Para saber se uma curva é gráfico de função, imagine retas verticais: se alguma cortar a curva em dois pontos, a mesma entrada teria duas saídas.</p>
[[fig:f=4,x=4|A regra y² = x devolve 2 e −2 para a entrada 4: não é função.|3]]
<p>O contrário é permitido: entradas diferentes podem ter a mesma saída. Em f(x) = x², tanto 2 quanto −2 levam a 4.</p>
<h3>Exemplo resolvido</h3>
<p>Uma gráfica cobra R$ 5 pela encadernação e R$ 0,50 por página impressa. Escreva o preço em função do número de páginas e calcule o preço de uma apostila de 80 páginas.</p>
<p><b>Resolução:</b></p>
<ul><li>Entrada: x, o número de páginas. Saída: P(x), o preço em reais.</li><li>P(x) = 0,5x + 5.</li><li>P(80) = 0,5 · 80 + 5 = 45. O preço é <b>R$ 45,00</b>.</li><li>Neste problema, o domínio só tem números naturais: não existe meia página nem página negativa.</li></ul>
<h3>No dia a dia</h3>
<p>O preço da carne é função do peso. A altura de uma criança é função da idade. O tempo de uma viagem, com velocidade constante, é função da distância. Sempre que um valor fica determinado por outro, há uma função por trás.</p>
<div class="lvq"><b>💭 Para refletir.</b> Numa turma, associe cada estudante ao seu mês de nascimento. É função? E se associarmos cada mês aos estudantes que nasceram nele?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Função: cada entrada tem uma única saída.</li><li>Domínio são as entradas; imagem são as saídas.</li><li>Uma reta vertical corta o gráfico no máximo uma vez.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem pede para escolher a expressão que descreve uma situação, ler gráficos e calcular valores. Os vestibulares cobram domínio, imagem e a construção do gráfico.</p>`);

LV('bola-na-altura-certa',`<h3>Uma bola, uma altura, dois instantes</h3>
<p>No pátio da escola, uma bola é lançada para cima a 15 m/s. Na parede há uma marca a 10 m de altura. A bola passa pela marca subindo e, pouco depois, passa de novo descendo. O problema tem <b>duas respostas</b>, e isso é típico das equações do 2º grau.</p>
[[fig:|Lançada a 15 m/s, a bola está a 10 m de altura em 1 s e em 2 s.|1]]
<h3>Do problema à equação</h3>
<p>Com g = 10 m/s² e sem a resistência do ar, a altura é h = 15t − 5t². Queremos h = 10:</p>
<div class="lveq">−5t² + 15t − 10 = 0<small>equação do 2º grau com a = −5, b = 15 e c = −10</small></div>
<p>A forma geral é a·x² + b·x + c = 0, com a ≠ 0. Se a fosse zero, o termo ao quadrado sumiria e a equação seria do 1º grau.</p>
<h3>O discriminante e as raízes</h3>
<div class="lveq">Δ = b² − 4 · a · c<small>discriminante</small></div>
<div class="lveq">x = (−b ± √Δ) / (2 · a)<small>fórmula das raízes, conhecida no Brasil como fórmula de Bhaskara</small></div>
<p>O sinal de Δ diz quantas raízes reais existem:</p>
<ul><li><b>Δ &gt; 0</b>: duas raízes diferentes. A bola passa duas vezes pela marca.</li><li><b>Δ = 0</b>: uma raiz dupla. A bola só toca a marca, no ponto mais alto.</li><li><b>Δ &lt; 0</b>: nenhuma raiz real. A bola não chega lá.</li></ul>
<p>[[exp:v0=10,h0=0,H=3|Δ positivo]] [[exp:v0=10,h0=0,H=5|Δ igual a zero]] [[exp:v0=10,h0=0,H=8|Δ negativo]]</p>
[[fig:v0=10,h0=0,H=5|Com 10 m/s, a altura máxima é 5 m: Δ = 0 e um único instante, 1 s.|1]]
<h3>Raízes que não servem</h3>
<p>A equação não sabe que t é tempo. Se a bola sai de 1,5 m de altura e queremos saber quando ela chega ao chão, uma das raízes é negativa. Ela resolve a equação, mas não o problema, e deve ser descartada.</p>
<p>[[exp:v0=5,h0=1.5,H=0|Ver a raiz descartada]]</p>
<h3>Atalhos úteis</h3>
<ul><li><b>Sem o termo b</b>: em x² − 49 = 0, isole x² e lembre das duas raízes: x = 7 ou x = −7.</li><li><b>Sem o termo c</b>: em x² − 4x = 0, ponha x em evidência: x(x − 4) = 0, logo x = 0 ou x = 4.</li><li><b>Soma e produto</b>: a soma das raízes é −b/a e o produto é c/a. Em x² − 5x + 6 = 0, dois números que somam 5 e multiplicam 6 são 2 e 3.</li></ul>
<div class="lva"><b>⚠ Atenção.</b> Em x² = 4x, não divida os dois lados por x: você perderia a raiz zero.</div>
<h3>Exemplo resolvido</h3>
<p>Um canteiro retangular tem 40 m² e o comprimento tem 3 m a mais que a largura. Quais são as medidas?</p>
<p><b>Resolução:</b></p>
<ul><li>Largura x e comprimento x + 3. A área é x(x + 3) = 40.</li><li>Organizando: x² + 3x − 40 = 0.</li><li>Δ = 9 + 160 = 169.</li><li>x = (−3 ± 13)/2, ou seja, x = 5 ou x = −8.</li><li>Uma medida não pode ser negativa: a largura é <b>5 m</b> e o comprimento é <b>8 m</b>.</li></ul>
<h3>No dia a dia</h3>
<p>Áreas, lançamentos, lucro de vendas e distância de frenagem dependem de uma grandeza ao quadrado. Por isso as equações do 2º grau aparecem na construção, no esporte, no comércio e no trânsito.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se a mesma bola fosse lançada na Lua, onde a gravidade é bem menor, os dois instantes ficariam mais próximos ou mais afastados?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Forma geral: a·x² + b·x + c = 0, com a ≠ 0.</li><li>O sinal de Δ informa quantas raízes reais há.</li><li>Confira se cada raiz faz sentido no problema.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem usa o 2º grau em problemas de área, arrecadação e trajetória. Os vestibulares cobram o estudo de Δ, a soma e o produto das raízes e equações com parâmetros.</p>`);
