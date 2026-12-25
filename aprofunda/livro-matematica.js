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
