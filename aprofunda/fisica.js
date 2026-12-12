window.TEO=window.TEO||{};window.QN=window.QN||{};var TEO=window.TEO,QN=window.QN;
Object.assign(TEO,{
'irrigacao':{c:[
`<b>Pressão</b> é força dividida pela área em que ela atua: <b>P = F/A</b>, medida em pascal (1 Pa = 1 N/m²). Num líquido parado, cada camada sustenta o peso de toda a água que está acima dela. Imagine uma coluna de água de altura h e base A: o volume é A·h, a massa é ρ·A·h e o peso é ρ·A·h·g. Dividindo esse peso pela área A, a área some e sobra a <b>pressão hidrostática</b>: <b>P = ρ·g·h</b>.`,
`Somando a pressão do ar que está sobre a superfície (P₀ ≈ 100 kPa ao nível do mar), chegamos ao <b>Teorema de Stevin</b>: <b>P = P₀ + ρ·g·h</b>. A diferença de pressão entre dois pontos do mesmo líquido depende só do <b>desnível vertical</b> entre eles, e não da forma do recipiente, do comprimento do cano ou da quantidade total de água. Uma caixa de 500 L e um tambor de 5 000 L com o mesmo nível produzem a mesma pressão na torneira: é o <b>paradoxo hidrostático</b>. Pela mesma razão, pontos na mesma altura de um líquido em equilíbrio têm a mesma pressão (princípio dos <b>vasos comunicantes</b>).`,
`Como 10 m de água geram cerca de 100 kPa (1 bar ≈ 1 atm), no campo se mede pressão em <b>metros de coluna d’água (mca)</b>: 1 mca ≈ 10 kPa. Stevin vale para água <b>parada</b>. Quando a água corre pela mangueira, parte da energia se perde por atrito com as paredes: é a <b>perda de carga</b>. Ela aumenta com o comprimento da linha, com a vazão e com canos finos. Por isso o último gotejador de uma linha comprida recebe menos pressão que o primeiro.`],
k:`P = P₀ + ρ·g·h. Só o desnível vertical (h) importa. 10 m de água ≈ 100 kPa ≈ 1 atm, e 1 mca ≈ 10 kPa.`,
x:[`Uma caixa d’água fica sobre uma torre e a superfície da água está 8 m acima de um gotejador. Qual a pressão da água no gotejador (manométrica e absoluta)? Use ρ = 1 000 kg/m³, g = 10 m/s² e P₀ = 100 kPa.`,
`Pressão da coluna (manométrica): P = ρ·g·h = 1 000 · 10 · 8 = 80 000 Pa = 80 kPa.`,
`Em mca, basta ler o desnível: 8 mca (0,8 bar).`,
`Pressão absoluta: P = P₀ + ρ·g·h = 100 + 80 = 180 kPa.`,
`Conclusão: o manômetro, que mede só o que passa da pressão atmosférica, marcaria 80 kPa. Se a mangueira perder 1,5 mca por atrito, chegam só 6,5 mca ao gotejador.`],
d:`Quem sobe a caixa d’água para ganhar pressão está usando Stevin. O pedreiro que nivela a obra com uma mangueira transparente cheia de água usa os vasos comunicantes: a água fica na mesma altura nas duas pontas. Também explica por que a parede de um açude é mais grossa embaixo: lá a pressão é maior.`,
r:[`Achar que uma caixa maior ou mais larga dá mais pressão. Só a altura do nível importa.`,
`Medir h pelo comprimento da mangueira ou do cano inclinado. O h de Stevin é sempre o desnível vertical.`,
`Esquecer de converter unidades: ρ em kg/m³, h em metros e resultado em pascal. Por exemplo, 50 kPa = 50 000 Pa.`,
`Confundir pressão absoluta com manométrica. Pneu “calibrado com 30 psi” e manômetro de caixa d’água medem a pressão manométrica.`],
v:`O Enem gosta de situações do cotidiano: caixa d’água e chuveiro, barragens, mergulho, a mangueira de nível do pedreiro e o canudo. Costuma pedir para comparar pressões em pontos de recipientes de formatos diferentes (resposta: depende só da altura) ou calcular a altura mínima de uma caixa para uma pressão exigida. Vestibulares como a UFC e a Unicamp cobram também pressão absoluta e manômetros de tubo em U.`}
});
Object.assign(QN,{
'irrigacao':[
[`<span class="tb">Num sítio, a irrigação por gotejamento é abastecida por gravidade. A superfície da água na caixa fica 6 m acima dos gotejadores e a água está parada (registro fechado).</span>Considerando ρ = 1 000 kg/m³ e g = 10 m/s², a pressão manométrica da água num gotejador é`,
[`60 kPa`,`6 kPa`,`600 kPa`,`160 Pa`,`0,6 kPa`],
`Pelo Teorema de Stevin, P = ρ·g·h = 1 000 · 10 · 6 = 60 000 Pa = 60 kPa (6 mca). Errar a potência de 10 leva a 6 kPa ou 600 kPa. “160” sai de somar a pressão atmosférica, que não entra na pressão manométrica.`],
[`<span class="tb">Dois reservatórios estão no mesmo terreno: uma caixa de 500 L, estreita, e um tanque de 5 000 L, largo. Os dois estão cheios até 4 m acima do chão e alimentam torneiras iguais, instaladas no chão.</span>Comparando a pressão da água parada nas duas torneiras, conclui-se que ela é`,
[`igual nas duas, porque depende apenas do desnível entre a superfície da água e a torneira`,`dez vezes maior na torneira do tanque, porque ele tem dez vezes mais água`,`maior na torneira da caixa estreita, porque a água fica mais concentrada`,`maior na torneira do tanque, porque a área da base é maior`,`nula nas duas, porque a água está parada`],
`Pela fórmula P = ρ·g·h, só a altura vertical importa (paradoxo hidrostático). O peso total da água no tanque é maior, mas ele também se distribui por uma base maior, e a pressão (força por área) fica igual.`],
[`<span class="tb">O fabricante de um gotejador informa que ele funciona bem com pressão mínima de 100 kPa. Na instalação, o atrito da água na tubulação causa uma perda de carga equivalente a 2 mca.</span>Para o gotejador funcionar bem, a superfície da água da caixa deve estar, no mínimo, a que altura acima dele? (Considere 10 mca = 100 kPa.)`,
[`12 m`,`10 m`,`8 m`,`2 m`,`102 m`],
`100 kPa equivalem a 10 mca. Como 2 mca se perdem no caminho, a caixa precisa fornecer 10 + 2 = 12 mca, ou seja, a superfície deve ficar 12 m acima do gotejador. Quem subtrai a perda em vez de somar chega a 8 m.`],
[`<span class="tb">Um pescador mergulha no açude para soltar uma rede presa a 5 m de profundidade. Nesse dia, a pressão atmosférica na superfície é 100 kPa. Use ρ = 1 000 kg/m³ e g = 10 m/s².</span>A pressão total (absoluta) sobre o corpo do pescador nessa profundidade é, aproximadamente,`,
[`150 kPa`,`50 kPa`,`100 kPa`,`105 kPa`,`500 kPa`],
`P = P₀ + ρ·g·h = 100 000 + 1 000 · 10 · 5 = 150 000 Pa = 150 kPa. Só a coluna de água daria 50 kPa (pressão manométrica). A cada 10 m de mergulho, a pressão aumenta cerca de 1 atm.`],
[`<span class="tb">Para marcar a mesma altura em dois esteios distantes de um galpão, o pedreiro usa uma mangueira transparente cheia de água, sem bolhas. Ele encosta uma ponta em cada esteio e espera a água parar.</span>O procedimento funciona porque`,
[`pontos de um mesmo líquido em equilíbrio, sujeitos à mesma pressão atmosférica, ficam na mesma altura`,`a água sempre se acumula na ponta mais baixa da mangueira`,`a pressão da água é maior na ponta mais longa da mangueira`,`o empuxo empurra a água para cima nas duas pontas`,`a tensão superficial deixa a água presa às paredes da mangueira`],
`É o princípio dos vasos comunicantes, consequência de Stevin. As duas superfícies livres estão sob a mesma pressão (a do ar), então precisam estar na mesma altura para o líquido ficar em equilíbrio. O comprimento e o caminho da mangueira não importam.`]]
});
Object.assign(TEO,{
'bomba-solar':{c:[
`Energia não se cria nem se destrói: ela se <b>transforma</b>. No bombeamento solar, a luz do sol é transformada pela placa fotovoltaica em energia elétrica. O motor da bomba transforma a energia elétrica em energia cinética da água, que, ao subir, vira <b>energia potencial gravitacional</b>: <b>E<sub>p</sub> = m·g·h</b>. Para elevar 1 000 L (1 000 kg) a 10 m de altura, são necessários pelo menos 1 000 · 10 · 10 = 100 000 J.`,
`Nenhuma máquina real entrega toda a energia que recebe: parte vira calor (atrito, aquecimento dos fios, turbulência da água). O <b>rendimento</b> mede a fração aproveitada: <b>η = E<sub>útil</sub>/E<sub>total</sub> = P<sub>útil</sub>/P<sub>total</sub></b>. Ele é sempre menor que 1 (menor que 100%). Numa cadeia de máquinas, os rendimentos se multiplicam: placa com 20% e bomba com 40% dão 0,20 · 0,40 = 8% de aproveitamento da luz.`,
`<b>Potência</b> é a rapidez com que a energia é transferida: <b>P = E/Δt</b>, em watt (1 W = 1 J/s). Uma placa de 550 W, sob sol forte, entrega no máximo 550 J por segundo. As “horas de sol pleno” resumem a luz do dia inteiro em horas equivalentes de sol forte: 5 h de sol pleno com 550 W dão 2,75 kWh. Como 1 kWh = 3,6 MJ, isso é cerca de 9,9 MJ. Com energia fixa, a massa elevada é inversamente proporcional à altura: subir o dobro significa bombear metade dos litros.`],
k:`E<sub>útil</sub> = η·E<sub>total</sub> e E<sub>p</sub> = m·g·h. Daí m = η·E<sub>total</sub>/(g·h). Lembre: 1 kWh = 3,6·10⁶ J.`,
x:[`Duas placas de 550 W recebem 5 h de sol pleno por dia e alimentam uma bomba de rendimento 30%. Quantos litros por dia ela eleva até uma caixa 20 m acima do poço? (g = 10 m/s²)`,
`Energia elétrica do dia: 2 · 550 W · 5 h = 5 500 Wh = 5,5 kWh = 5,5 · 3,6·10⁶ J = 1,98·10⁷ J.`,
`Energia útil: E<sub>útil</sub> = 0,30 · 1,98·10⁷ ≈ 5,94·10⁶ J.`,
`Massa elevada: m = E/(g·h) = 5,94·10⁶ / (10 · 20) ≈ 29 700 kg.`,
`Resposta: cerca de 29 700 L por dia (1 L de água ≈ 1 kg). A 40 m, seriam metade, cerca de 14 850 L.`],
d:`Bombas solares abastecem bebedouros de gado, cisternas e irrigação em lugares sem rede elétrica. Para dimensionar o sistema, o técnico olha a altura manométrica (desnível mais perdas), o consumo diário de água e as horas de sol da região. O sertão cearense tem cerca de 5 a 6 horas de sol pleno, uma das melhores marcas do Brasil.`,
r:[`Esquecer o rendimento e calcular como se toda a energia elétrica virasse energia potencial.`,
`Misturar kWh com joule. Converta sempre: 1 kWh = 3 600 000 J.`,
`Confundir potência (W, uma taxa) com energia (J ou kWh, uma quantidade). Placa de 550 W não “tem” 550 W de energia.`,
`Somar rendimentos de máquinas em série. Eles se multiplicam.`],
v:`O Enem cobra muito cadeias de transformação de energia (usinas hidrelétricas, eólicas, solares) e o cálculo de rendimento. Aparece também a conversão kWh ↔ J e problemas do tipo “quanto tempo leva para encher” (Δt = m·g·h / (η·P)). Questões de vestibular combinam E<sub>p</sub> = m·g·h com vazão (litros por segundo).`}
});
Object.assign(QN,{
'bomba-solar':[
[`<span class="tb">Um assentamento instalou 4 placas solares de 550 W para bombear água de um poço até uma caixa 30 m acima. A região tem 5 horas de sol pleno por dia e o conjunto motor-bomba tem rendimento de 30%. Considere g = 10 m/s², 1 kWh = 3,6·10⁶ J e 1 L de água = 1 kg.</span>O volume máximo de água elevado por dia é mais próximo de`,
[`40 000 L`,`132 000 L`,`12 000 L`,`4 000 L`,`400 000 L`],
`Energia elétrica: 4 · 0,55 kW · 5 h = 11 kWh = 3,96·10⁷ J. Útil (30%): 1,188·10⁷ J. Massa: m = E/(g·h) = 1,188·10⁷/(10·30) ≈ 39 600 kg ≈ 40 000 L. Sem o rendimento, chega-se a 132 000 L.`],
[`<span class="tb">Uma bomba recebe 2 000 W da rede elétrica e eleva 3 litros de água por segundo até uma altura de 20 m. Considere g = 10 m/s².</span>O rendimento dessa bomba é de`,
[`30%`,`60%`,`3%`,`70%`,`33%`],
`Potência útil: P = m·g·h/Δt = 3 · 10 · 20 / 1 = 600 W. Rendimento: η = 600/2 000 = 0,30 = 30%. Os outros 70% são a energia dissipada, principalmente como calor, e não o rendimento.`],
[`<span class="tb">Um agricultor já tem um sistema solar que enche, num dia, uma caixa 15 m acima do poço. Ele quer mudar a caixa para o alto de um morro, 30 m acima do poço, sem trocar placas nem bomba.</span>Supondo o mesmo rendimento e as mesmas horas de sol, o volume diário bombeado`,
[`cai para a metade`,`fica igual`,`cai para um quarto`,`dobra`,`cai 15 litros`],
`A energia útil por dia é a mesma, e E = m·g·h. Com E e g fixos, m é inversamente proporcional a h. Dobrar a altura (15 m → 30 m) reduz a massa bombeada à metade.`],
[`<span class="tb">Num sistema de bombeamento solar, a energia passa por várias formas até a água chegar à caixa elevada.</span>A sequência correta das principais transformações de energia é`,
[`luminosa → elétrica → cinética (motor e água) → potencial gravitacional`,`térmica → luminosa → elétrica → potencial gravitacional`,`elétrica → luminosa → cinética → química`,`luminosa → química → elétrica → nuclear`,`potencial gravitacional → elétrica → luminosa → cinética`],
`A placa fotovoltaica converte luz em eletricidade, o motor converte eletricidade em movimento (energia cinética do rotor e da água) e a água elevada armazena energia potencial gravitacional. Em todas as etapas há perdas em forma de calor.`],
[`<span class="tb">Uma placa fotovoltaica tem potência máxima de 550 W quando recebe irradiação solar de 1 000 W/m² e converte 22% da luz recebida em eletricidade.</span>A área aproximada dessa placa é`,
[`2,5 m²`,`0,55 m²`,`5,5 m²`,`1,2 m²`,`25 m²`],
`Potência luminosa necessária: 550/0,22 = 2 500 W. Com 1 000 W/m², a área é 2 500/1 000 = 2,5 m². Quem esquece a eficiência encontra 0,55 m².`]]
});
Object.assign(TEO,{
'pote-de-barro':{c:[
`Para passar de líquido a vapor, a água precisa receber energia, mesmo sem mudar de temperatura. Essa energia é o <b>calor latente de vaporização</b>: <b>Q = m·L</b>. Na temperatura ambiente, L ≈ 2 400 J/g, cerca de 570 vezes mais energia do que a necessária para aquecer 1 g de água em 1 °C (calor específico c ≈ 4,2 J/(g·°C)). Por isso, evaporar um pouquinho de água retira muito calor.`,
`O barro cru é <b>poroso</b>: a água atravessa a parede e chega à superfície externa, onde evapora. A energia para essa evaporação sai do próprio pote e da água de dentro, que perde <b>calor sensível</b> e esfria: <b>m<sub>água</sub>·c·ΔT = m<sub>evap</sub>·L</b>. A garrafa plástica é impermeável, não perde água para fora e não esfria abaixo da temperatura do ambiente.`,
`A velocidade da <b>evaporação</b> depende da diferença entre a umidade do ar e a saturação. No ar seco do sertão, o vapor escapa fácil; com umidade alta, o ar já está quase “cheio” de vapor e a evaporação quase para. O vento renova o ar úmido junto ao pote e acelera o processo, e uma área exposta maior também. Diferente da <b>ebulição</b>, que acontece a uma temperatura fixa (100 °C ao nível do mar) e em todo o líquido, a evaporação ocorre em qualquer temperatura, só na superfície.`],
k:`Calor sensível: Q = m·c·ΔT (muda a temperatura). Calor latente: Q = m·L (muda o estado). Evaporar retira calor de quem fica.`,
x:[`Um pote contém 8 kg de água a 32 °C. Quanta água precisa evaporar para que ela chegue a 26 °C? Use c = 4,2 J/(g·°C) e L = 2 400 J/g. Despreze a troca de calor com o ar.`,
`Calor que a água precisa perder: Q = m·c·ΔT = 8 000 g · 4,2 · 6 = 201 600 J.`,
`Esse calor é usado na evaporação: m<sub>evap</sub> = Q/L = 201 600 / 2 400 = 84 g.`,
`Ou seja, basta evaporar cerca de 1% da água (84 g de 8 000 g) para baixar 6 °C.`,
`Na prática, o ar quente também cede calor ao pote, por isso o resfriamento real é menor e a água chega a um equilíbrio alguns graus abaixo da temperatura do ar.`],
d:`O pote, a moringa e a quartinha de barro funcionam melhor em lugar sombreado e ventilado. Pendurar um pano molhado na janela, molhar o chão em dia quente e o suor no corpo funcionam pelo mesmo princípio. A sensação de frio ao sair do banho na ventania também é calor latente: a água que evapora da pele leva calor junto.`,
r:[`Achar que o barro “guarda o frio”. O que esfria a água é a evaporação na superfície externa.`,
`Confundir evaporação com ebulição. Evaporar não exige 100 °C.`,
`Usar a massa total de água no lugar da massa evaporada em Q = m·L.`,
`Esquecer de converter kg para g quando c e L estão por grama.`],
v:`O Enem já cobrou a moringa, o suor, o “chão molhado que refresca” e a garrafa envolta em pano úmido. Costuma pedir o fenômeno (evaporação, que absorve calor) e a influência da umidade e do vento. Vestibulares pedem o balanço de calor sensível e latente com números e a leitura de curvas de aquecimento (patamares de mudança de estado).`}
});
Object.assign(QN,{
'pote-de-barro':[
[`<span class="tb">Num pote de barro há 10 kg de água a 30 °C. Ao longo da tarde, parte da água atravessa os poros e evapora. Considere que todo o calor da evaporação sai da água do pote, com c = 4,2 J/(g·°C) e L = 2 400 J/g.</span>Para a água chegar a 24 °C, a massa que precisa evaporar é de aproximadamente`,
[`105 g`,`25 g`,`10,5 g`,`630 g`,`1 050 g`],
`Calor retirado: Q = 10 000 · 4,2 · 6 = 252 000 J. Massa evaporada: 252 000/2 400 = 105 g. Esquecer o calor específico (multiplicar só 10 000 · 6) leva a 25 g. 1 050 g sai de um erro de vírgula.`],
[`<span class="tb">O mesmo pote foi usado em Jaguaretama em agosto (ar seco, umidade de 30%) e numa cidade do litoral em abril (umidade de 85%). Nos dois casos a temperatura do ar era 30 °C.</span>Comparando as duas situações, espera-se que a água do pote fique`,
[`mais fria no sertão, porque o ar seco permite evaporação mais rápida`,`mais fria no litoral, porque o ar úmido conduz melhor o frio`,`igualmente fria, porque a temperatura do ar é a mesma`,`mais quente no sertão, porque o ar seco aquece a água`,`na mesma temperatura do ar nos dois lugares, porque o barro isola a água`],
`A taxa de evaporação depende de quanto o ar ainda pode receber de vapor. Com 30% de umidade, a evaporação é rápida e retira mais calor. Com 85%, ela é lenta e o resfriamento é pequeno. A temperatura do ar sozinha não decide.`],
[`<span class="tb">Depois de um dia de capina sob o sol, o trabalhador sua bastante. Quando venta, ele sente um alívio maior do calor.</span>O fenômeno físico que torna o suor eficiente no resfriamento do corpo é o mesmo que explica`,
[`o resfriamento da água no pote de barro`,`o aquecimento da água no fogão solar`,`o empuxo que faz a canoa flutuar`,`a dilatação dos trilhos no calor`,`o arco-íris depois da chuva`],
`Em ambos, um líquido (suor ou água que atravessa o barro) evapora e absorve calor latente do corpo ou do recipiente. O vento renova o ar úmido próximo à pele e acelera a evaporação, por isso o alívio aumenta.`],
[`<span class="tb">Duas afirmações sobre mudanças de estado da água:<br>I. A evaporação ocorre em qualquer temperatura e apenas na superfície do líquido.<br>II. A ebulição, ao nível do mar, ocorre a 100 °C e com formação de bolhas em todo o líquido.<br>III. Durante a ebulição, a temperatura da água pura sobe continuamente enquanto houver aquecimento.</span>Está correto o que se afirma em`,
[`I e II, apenas`,`I, apenas`,`II e III, apenas`,`I e III, apenas`,`I, II e III`],
`I e II estão corretas. III está errada: durante a mudança de estado de uma substância pura sob pressão constante, a temperatura fica constante. Toda a energia recebida vai para o calor latente, por isso a curva de aquecimento tem um patamar.`],
[`<span class="tb">À sombra, num dia de 33 °C, colocam-se lado a lado um pote de barro cheio de água e uma garrafa plástica fechada, cheia de água, inicialmente a 33 °C. Horas depois, mede-se a temperatura da água em cada um.</span>O resultado esperado é que`,
[`a água do pote fique abaixo de 33 °C e a da garrafa permaneça perto de 33 °C`,`as duas fiquem abaixo de 33 °C, porque estão à sombra`,`a água da garrafa fique mais fria, porque o plástico é isolante`,`as duas fiquem acima de 33 °C, porque absorvem calor do ar`,`a água do pote aqueça, porque o barro absorve calor`],
`Só o pote perde água por evaporação na face externa e, com isso, perde calor latente, esfriando abaixo do ambiente. A garrafa impermeável apenas entra em equilíbrio térmico com o ar à sombra, a cerca de 33 °C.`]]
});
Object.assign(TEO,{
'alavanca':{c:[
`Uma força pode fazer um corpo girar. A medida desse efeito é o <b>momento</b> (ou torque): <b>M = F·d</b>, em que d é o <b>braço</b>, a distância do ponto de apoio até a linha de ação da força (quando a força é perpendicular à barra, é a distância ao longo da barra). Uma mesma força gira mais quando aplicada longe do eixo: é por isso que a maçaneta fica na ponta da porta.`,
`Uma barra parada (em <b>equilíbrio de rotação</b>) tem a soma dos momentos que giram num sentido igual à soma dos que giram no outro. Na alavanca: <b>F<sub>p</sub>·b<sub>p</sub> = F<sub>r</sub>·b<sub>r</sub></b> (força potente × braço potente = força resistente × braço resistente). A <b>vantagem mecânica</b> é b<sub>p</sub>/b<sub>r</sub>: com braço potente 5 vezes maior, basta uma força 5 vezes menor que o peso.`,
`A alavanca não cria energia. Como as duas pontas giram juntas, a ponta de braço maior percorre um arco maior: se a força cai 5 vezes, o deslocamento da mão é 5 vezes maior e o trabalho (F·d) é o mesmo dos dois lados. As alavancas se classificam pelo elemento que fica no meio: <b>interfixa</b> (apoio no meio: pé de cabra, tesoura, gangorra), <b>inter-resistente</b> (carga no meio: carrinho de mão, quebra-nozes) e <b>interpotente</b> (força no meio: pinça, vassoura, o antebraço com o bíceps).`],
k:`Equilíbrio: F·b<sub>p</sub> = P·b<sub>r</sub>. Ganha-se em força e perde-se em deslocamento; o trabalho é o mesmo.`,
x:[`Para levantar uma pedra de 120 kg, um agricultor apoia uma barra num toco. A pedra fica a 0,4 m do apoio e ele empurra a 2,0 m do apoio. Qual a força mínima? (g = 10 m/s²)`,
`Peso da pedra: P = m·g = 120 · 10 = 1 200 N.`,
`Equilíbrio dos momentos: F · 2,0 = 1 200 · 0,4 = 480 N·m.`,
`F = 480/2,0 = 240 N, o peso de uns 24 kg.`,
`Se a mão desce 50 cm, a pedra sobe 50 · (0,4/2,0) = 10 cm. Trabalho da mão: 240 · 0,5 = 120 J. Trabalho sobre a pedra: 1 200 · 0,1 = 120 J.`],
d:`Pé de cabra, cavadeira usada para arrancar toco, carrinho de mão, tesoura de poda, alicate e a balança romana das feiras são alavancas. O carrinho de mão com a carga perto da roda exige menos força. Carregar dois baldes num pau sobre o ombro também é equilíbrio de momentos: o ombro deve ficar mais perto do balde mais pesado.`,
r:[`Usar a massa (kg) no lugar do peso (N) e misturar unidades. Na conta de momentos, ou tudo em N ou tudo em kgf.`,
`Medir o braço a partir da ponta da barra, e não do ponto de apoio.`,
`Achar que a alavanca economiza energia. Ela só troca força por deslocamento.`,
`Confundir os tipos de alavanca. Olhe o que está no meio: apoio, carga ou força.`],
v:`O Enem cobra muito o equilíbrio de corpos extensos: gangorra, balança de braços, carrinho de mão, a posição do apoio numa prancha e o corpo humano (antebraço, pé). Vestibulares pedem também a força no apoio (soma das forças = 0) e barras com peso próprio aplicado no centro.`}
});
Object.assign(QN,{
'alavanca':[
[`<span class="tb">Para tirar uma pedra de 150 kg do roçado, um agricultor usa uma barra de ferro apoiada num toco. A pedra fica a 0,3 m do apoio e ele faz força perpendicular à barra a 1,5 m do apoio, do outro lado. Use g = 10 m/s².</span>A menor força que ele precisa fazer para começar a levantar a pedra é`,
[`300 N`,`1 500 N`,`7 500 N`,`30 N`,`450 N`],
`Equilíbrio: F · 1,5 = 1 500 · 0,3. F = 450/1,5 = 300 N. 7 500 N sai de inverter os braços; 30 N, de esquecer o g; 450 N é o momento, e não a força.`],
[`<span class="tb">Três instrumentos do dia a dia do campo:<br>I. tesoura de poda;<br>II. carrinho de mão;<br>III. pinça usada para tirar espinho.</span>Eles são classificados, respectivamente, como alavancas`,
[`interfixa, inter-resistente e interpotente`,`inter-resistente, interfixa e interpotente`,`interpotente, inter-resistente e interfixa`,`interfixa, interpotente e inter-resistente`,`inter-resistente, interpotente e interfixa`],
`Tesoura: o eixo (apoio) fica entre a mão e o galho (interfixa). Carrinho: a carga fica entre a roda (apoio) e as mãos (inter-resistente). Pinça: os dedos (força) ficam entre a articulação e a ponta que segura o espinho (interpotente).`],
[`<span class="tb">Com uma alavanca em que o braço da força é 5 vezes maior que o braço da carga, uma pessoa levanta uma pedra. Para isso, ela abaixa a ponta da barra 60 cm.</span>Desprezando o peso da barra e os atritos, é correto afirmar que a pedra sobe`,
[`12 cm, e o trabalho realizado pela pessoa é igual ao realizado sobre a pedra`,`60 cm, e a pessoa realiza 5 vezes menos trabalho`,`300 cm, porque a alavanca multiplica o deslocamento`,`12 cm, e a pessoa realiza 5 vezes menos trabalho que o feito sobre a pedra`,`5 cm, e a energia é multiplicada por 5`],
`Os braços giram juntos, então os deslocamentos são proporcionais aos braços: 60/5 = 12 cm. A força é 5 vezes menor, mas o deslocamento é 5 vezes maior: o trabalho (F·d) é o mesmo. A alavanca não cria energia.`],
[`<span class="tb">Um menino leva água da cacimba carregando dois baldes pendurados nas pontas de um pau de 1,5 m apoiado no ombro. Um balde tem 20 kg e o outro, 10 kg. Despreze o peso do pau.</span>Para o pau ficar em equilíbrio na horizontal, o ombro deve ficar a que distância do balde de 20 kg?`,
[`0,50 m`,`0,75 m`,`1,00 m`,`0,25 m`,`0,30 m`],
`Seja x a distância ao balde de 20 kg. Momentos: 20 · x = 10 · (1,5 − x), então 30x = 15 e x = 0,5 m. O ombro fica mais perto do balde mais pesado. 0,75 m seria o meio do pau, que só serve para baldes iguais.`],
[`<span class="tb">No antebraço, o cotovelo funciona como apoio. O bíceps se prende a 4 cm do cotovelo e puxa o antebraço para cima. A mão segura uma enxada de 2 kg a 32 cm do cotovelo, com o antebraço na horizontal. Despreze o peso do antebraço e use g = 10 m/s².</span>A força que o bíceps precisa fazer é`,
[`160 N`,`20 N`,`2,5 N`,`80 N`,`640 N`],
`Equilíbrio: F · 4 = 20 · 32, então F = 640/4 = 160 N, 8 vezes o peso da enxada. O antebraço é uma alavanca interpotente: perde em força e ganha em rapidez e amplitude do movimento da mão.`]]
});
Object.assign(TEO,{
'conta-de-luz':{c:[
`<b>Potência</b> é a quantidade de energia que um aparelho usa por unidade de tempo. Uma bomba de 750 W consome 750 J a cada segundo. A <b>energia consumida</b> é <b>E = P·Δt</b>. No sistema internacional, P em watt e Δt em segundo dão energia em joule, mas a companhia elétrica usa uma unidade mais prática: o <b>quilowatt-hora (kWh)</b>, a energia de 1 000 W funcionando durante 1 hora. Como 1 h = 3 600 s, <b>1 kWh = 3,6·10⁶ J</b>.`,
`Para calcular o consumo mensal de um aparelho, multiplique a potência (em kW) pelas horas de uso por dia e pelos dias do mês. A conta é a soma dos consumos vezes a <b>tarifa</b> (R$/kWh), mais impostos e bandeiras tarifárias. Um chuveiro de 5 500 W ligado 20 minutos por dia consome 5,5 · (1/3) · 30 ≈ 55 kWh por mês, mais que uma geladeira, que fica ligada o tempo todo mas tem motor de baixa potência e funciona em ciclos.`,
`Nos aparelhos resistivos, a potência também se relaciona com a tensão e a corrente: <b>P = U·i</b> e, pela lei de Ohm (U = R·i), <b>P = U²/R</b>. Com a mesma tensão, <b>menor resistência significa maior potência</b>: é a posição “inverno” do chuveiro. A corrente define o disjuntor e a bitola do fio: chuveiro de 5 500 W em 220 V puxa i = 5 500/220 = 25 A.`],
k:`E = P·Δt (kWh = kW × h). P = U·i = U²/R. 1 kWh = 3,6 MJ.`,
x:[`Uma casa no sítio tem bomba de 750 W ligada 2 h por dia e 8 lâmpadas LED de 9 W acesas 5 h por dia. Quanto custam, em 30 dias, com tarifa de R$ 0,80/kWh?`,
`Bomba: 0,75 kW · 2 h · 30 = 45 kWh.`,
`Lâmpadas: 8 · 0,009 kW · 5 h · 30 = 10,8 kWh.`,
`Total: 45 + 10,8 = 55,8 kWh.`,
`Custo: 55,8 · 0,80 ≈ R$ 44,64. A bomba, ligada só 2 h, responde por mais de 80% do valor.`],
d:`O selo Procel e a etiqueta do Inmetro informam o consumo mensal de cada aparelho. Bombear água à noite em horários de tarifa mais barata (tarifa branca), trocar lâmpadas por LED e regular o chuveiro no “verão” são economias diretas. Para irrigação, a tarifa rural com desconto noturno existe justamente porque a bomba é o maior consumo do sítio.`,
r:[`Esquecer de dividir os watts por 1 000 para obter kW.`,
`Multiplicar só pelas horas do dia e esquecer os dias do mês, ou o contrário.`,
`Achar que a geladeira gasta mais que tudo só porque está sempre ligada. Potência alta por pouco tempo (chuveiro, bomba, ferro) pesa muito.`,
`Pensar que o chuveiro no “inverno” tem resistência maior. Com tensão fixa, P = U²/R: menos resistência dá mais potência.`],
v:`Conta de luz é um dos temas mais frequentes do Enem: calcular o consumo de uma casa a partir de uma tabela, a economia ao trocar lâmpadas, o custo do banho, comparar chuveiros. Também aparece a relação P = U²/R (posições do chuveiro) e a escolha do disjuntor pela corrente.`}
});
Object.assign(QN,{
'conta-de-luz':[
[`<span class="tb">Uso diário de energia numa casa de sítio:<br>• bomba d’água de 750 W: 2 h por dia;<br>• ventilador de 80 W: 8 h por dia;<br>• TV de 100 W: 4 h por dia;<br>• geladeira: 40 kWh por mês.<br>A tarifa é de R$ 0,80 por kWh. Considere um mês de 30 dias.</span>O valor da conta, sem impostos, será de aproximadamente`,
[`R$ 92,96`,`R$ 60,96`,`R$ 116,20`,`R$ 3,10`,`R$ 92 960,00`],
`Bomba: 0,75·2·30 = 45 kWh. Ventilador: 0,08·8·30 = 19,2 kWh. TV: 0,1·4·30 = 12 kWh. Somando a geladeira: 45 + 19,2 + 12 + 40 = 116,2 kWh. Custo: 116,2 · 0,80 = R$ 92,96. Sem a geladeira, daria R$ 60,96; 116,20 é o consumo em kWh, e não em reais.`],
[`<span class="tb">Na etiqueta de um chuveiro elétrico estão as informações: 220 V – 5 500 W (posição inverno).</span>A corrente elétrica no chuveiro na posição inverno e o disjuntor adequado entre os listados (que deve suportar corrente um pouco acima da de funcionamento) são`,
[`25 A; disjuntor de 32 A`,`25 A; disjuntor de 20 A`,`0,04 A; disjuntor de 10 A`,`250 A; disjuntor de 300 A`,`12,5 A; disjuntor de 15 A`],
`i = P/U = 5 500/220 = 25 A. Um disjuntor de 20 A desarmaria; o de 32 A suporta a corrente com folga. 0,04 A vem de dividir U por P.`],
[`<span class="tb">Uma escola do campo trocou 10 lâmpadas incandescentes de 60 W por lâmpadas LED de 9 W, que iluminam o mesmo. As lâmpadas ficam acesas 5 h por dia, 20 dias por mês.</span>A economia mensal de energia foi de`,
[`51 kWh`,`60 kWh`,`9 kWh`,`5,1 kWh`,`51 000 kWh`],
`Economia por lâmpada: 60 − 9 = 51 W. Total: 10 · 51 W · 5 h · 20 dias = 51 000 Wh = 51 kWh. 51 000 é o valor em Wh confundido com kWh.`],
[`<span class="tb">O medidor de energia de um sítio marcou um consumo de 150 kWh em um mês.</span>Essa energia, em joules, vale`,
[`5,4·10⁸ J`,`1,5·10⁵ J`,`5,4·10⁵ J`,`9,0·10⁶ J`,`2,5 J`],
`1 kWh = 1 000 W · 3 600 s = 3,6·10⁶ J. Então 150 · 3,6·10⁶ = 5,4·10⁸ J. 5,4·10⁵ sai de usar W·h sem converter o kW; 9,0·10⁶, de multiplicar por 60 em vez de 3 600.`],
[`<span class="tb">Um chuveiro tem duas posições, verão e inverno, e funciona sempre com a mesma tensão de 220 V. Ao mudar a chave, muda-se o comprimento do fio da resistência por onde passa a corrente.</span>Na posição inverno, a água sai mais quente porque`,
[`a resistência é menor, e com tensão constante a potência P = U²/R é maior`,`a resistência é maior, e resistência maior sempre produz mais calor`,`a tensão aumenta para 380 V`,`a corrente diminui, aumentando a potência`,`a vazão de água aumenta automaticamente`],
`Com U constante, P = U²/R: diminuindo R, a corrente (i = U/R) e a potência aumentam. Por isso, no inverno, a chave liga um trecho menor do fio (menor resistência). A ideia de que “mais resistência esquenta mais” vale só quando a corrente é fixa.`]]
});
Object.assign(TEO,{
'fogao-solar':{c:[
`Um <b>espelho côncavo</b> é uma superfície refletora curvada “para dentro”. Num espelho esférico, chamamos de <b>C</b> o centro de curvatura (a distância até o espelho é o raio R) e de <b>F</b> o foco, que fica no meio do caminho: <b>f = R/2</b>. A regra mais importante: raios que chegam <b>paralelos ao eixo principal</b> refletem passando pelo foco. Como os raios do Sol chegam praticamente paralelos, toda a luz que bate no refletor converge para uma pequena região, onde fica a panela.`,
`Espelhos esféricos grandes não concentram perfeitamente: os raios que batem na borda cruzam o eixo um pouco antes do foco (a <b>aberração esférica</b>). O formato <b>parabólico</b> corrige isso e leva todos os raios paralelos ao mesmo ponto, por isso é usado em fogões solares, antenas de TV e faróis. Já a posição e o tipo das imagens seguem a <b>equação de Gauss</b>, <b>1/f = 1/p + 1/p’</b>, e o <b>aumento</b>, <b>A = −p’/p</b>. Com p’ positivo a imagem é real (e invertida); com p’ negativo, virtual (e direita).`,
`A energia que chega ao foco vem da <b>irradiação solar</b> I (em W/m²) multiplicada pela área do refletor e pelo rendimento: <b>P = I·A·η</b>. Para um refletor circular de raio r, A = π·r². A potência aquece a panela: <b>P·t = m·c·ΔT</b>. Refletores sujos ou amassados espalham a luz (reflexão difusa), reduzindo η. Panela escura absorve mais luz do que panela brilhante.`],
k:`Raio paralelo ao eixo → reflete pelo foco (f = R/2). Energia: I·π·r²·η·t = m·c·ΔT.`,
x:[`Um fogão solar tem refletor de 1,2 m de diâmetro, rendimento de 50% e recebe 800 W/m². Quanto tempo leva para levar 2 L de água de 25 °C a 100 °C? (c = 4 200 J/(kg·°C), π ≈ 3,14)`,
`Área: A = π·r² = 3,14 · 0,6² ≈ 1,13 m² (atenção: raio = metade do diâmetro).`,
`Potência útil: P = 800 · 1,13 · 0,5 ≈ 452 W.`,
`Calor necessário: Q = 2 · 4 200 · 75 = 630 000 J.`,
`Tempo: t = Q/P ≈ 630 000/452 ≈ 1 390 s, cerca de 23 minutos.`],
d:`Fogões solares feitos de antena parabólica velha forrada com papel alumínio são usados em comunidades do semiárido para cozinhar feijão e ferver água, economizando lenha e gás. O espelho côncavo também está no farol da moto, no espelho de aumento para fazer barba e no forno solar de caixa.`,
r:[`Usar o diâmetro no lugar do raio no cálculo da área. Isso quadruplica a área.`,
`Achar que o foco fica no centro de curvatura. O foco fica na metade: f = R/2.`,
`Esquecer o sinal na equação de Gauss: p’ negativo significa imagem virtual, atrás do espelho.`,
`Esquecer o rendimento: parte da luz é espalhada ou não é absorvida pela panela.`],
v:`O Enem já cobrou fogões solares, antenas parabólicas e a escolha do espelho (côncavo para concentrar, convexo para ampliar o campo visual, como no retrovisor e no espelho de ônibus). Vestibulares pedem a construção de imagens, a equação de Gauss e o aumento linear.`}
});
Object.assign(QN,{
'fogao-solar':[
[`<span class="tb">Uma comunidade construiu um fogão solar com uma antena parabólica de 1,2 m de diâmetro, forrada com papel alumínio. Num dia de sol, a irradiação é 800 W/m² e o rendimento do conjunto é 50%. Na panela há 2 L de água a 25 °C. Use c = 4 200 J/(kg·°C), π = 3 e densidade da água 1 kg/L.</span>O tempo mínimo para a água começar a ferver (100 °C) é mais próximo de`,
[`24 min`,`12 min`,`6 min`,`97 min`,`2,4 min`],
`A = 3 · 0,6² = 1,08 m². P = 800 · 1,08 · 0,5 = 432 W. Q = 2 · 4 200 · 75 = 630 000 J. t = 630 000/432 ≈ 1 458 s ≈ 24 min. Sem o rendimento dá 12 min; usando o diâmetro como raio, cerca de 6 min.`],
[`<span class="tb">Um espelho côncavo esférico tem raio de curvatura de 1,6 m. Ele será usado para concentrar a luz do Sol num pequeno recipiente.</span>Para obter o máximo aquecimento, o recipiente deve ser colocado a que distância do vértice do espelho?`,
[`0,8 m`,`1,6 m`,`3,2 m`,`0,4 m`,`encostado no espelho`],
`Raios solares chegam paralelos ao eixo e convergem para o foco, que fica a f = R/2 = 1,6/2 = 0,8 m do vértice. A 1,6 m (centro de curvatura) os raios já cruzaram e se espalham de novo.`],
[`<span class="tb">Antenas parabólicas, faróis de carro e fornos solares usam refletores em forma de paraboloide, e não de calota esférica.</span>A principal vantagem do formato parabólico é que ele`,
[`faz todos os raios paralelos ao eixo convergirem exatamente para o mesmo ponto, eliminando a aberração esférica`,`absorve mais luz do que um espelho esférico`,`transforma a luz em calor antes de refletir`,`produz imagens virtuais maiores`,`funciona apenas com luz de uma só cor`],
`No espelho esférico grande, raios que incidem longe do eixo cruzam-no antes do foco (aberração esférica), e a energia se espalha. No paraboloide, por propriedade geométrica, todo raio paralelo ao eixo passa pelo foco.`],
[`<span class="tb">Um espelho côncavo de distância focal 20 cm é usado para formar a imagem de uma chama colocada a 60 cm dele, sobre o eixo principal.</span>A imagem formada é`,
[`real, invertida, a 30 cm do espelho e com metade do tamanho da chama`,`virtual, direita, a 30 cm do espelho e com o dobro do tamanho`,`real, invertida, a 15 cm do espelho e do mesmo tamanho`,`virtual, invertida, a 40 cm do espelho e com metade do tamanho`,`real, direita, a 60 cm do espelho e do mesmo tamanho`],
`Gauss: 1/p’ = 1/20 − 1/60 = 2/60, então p’ = 30 cm (positivo: real). Aumento: A = −p’/p = −30/60 = −0,5, ou seja, invertida e com metade do tamanho.`],
[`<span class="tb">Para se barbear, um homem usa um espelho côncavo e coloca o rosto mais perto do espelho do que o foco.</span>Nessas condições, a imagem do rosto é`,
[`virtual, direita e maior que o rosto`,`real, invertida e maior que o rosto`,`real, direita e menor que o rosto`,`virtual, invertida e menor que o rosto`,`não se forma, pois o objeto está antes do foco`],
`Com o objeto entre o foco e o vértice, os raios refletidos divergem e seus prolongamentos se cruzam atrás do espelho: imagem virtual, direita e ampliada. É o espelho de aumento.`]]
});
Object.assign(TEO,{
'frenagem':{c:[
`Entre ver o perigo e começar a frear, passa o <b>tempo de reação</b>, normalmente entre 0,7 e 1,5 s. Nesse intervalo o freio ainda não atua, e a moto segue em <b>movimento uniforme</b>: <b>d<sub>r</sub> = v·t<sub>r</sub></b>. Celular, cansaço e álcool aumentam muito esse tempo. Atenção às unidades: divida km/h por 3,6 para obter m/s (72 km/h = 20 m/s).`,
`Depois que o freio age, a força de <b>atrito</b> entre o pneu e o chão desacelera a moto. A força de atrito máxima é <b>F<sub>at</sub> = μ·N = μ·m·g</b>, e pela segunda lei de Newton a desaceleração é <b>a = μ·g</b>: não depende da massa. Usando a equação de Torricelli com velocidade final zero (0 = v² − 2·a·d), a <b>distância de frenagem</b> é <b>d<sub>f</sub> = v²/(2·μ·g)</b>. O tempo de frenagem é t = v/a.`,
`A distância total de parada é <b>d = v·t<sub>r</sub> + v²/(2·μ·g)</b>. A reação cresce proporcionalmente a v, mas a frenagem cresce com <b>v²</b>: dobrar a velocidade dobra a reação e <b>quadruplica</b> a frenagem. O coeficiente μ depende do piso e do pneu: cerca de 0,7 a 0,8 no asfalto seco, 0,4 a 0,5 na terra batida e 0,2 a 0,3 na lama ou no asfalto molhado. Com μ menor, a frenagem fica proporcionalmente mais longa.`],
k:`d<sub>total</sub> = v·t<sub>r</sub> + v²/(2μg). Velocidade em m/s (km/h ÷ 3,6). Dobrar v quadruplica a frenagem.`,
x:[`Uma moto a 72 km/h numa estrada de terra (μ = 0,5) vê uma vaca na pista. O piloto reage em 1,0 s. Qual a distância total até parar? (g = 10 m/s²)`,
`Converter: 72/3,6 = 20 m/s.`,
`Reação: d<sub>r</sub> = 20 · 1,0 = 20 m.`,
`Frenagem: d<sub>f</sub> = 20²/(2 · 0,5 · 10) = 400/10 = 40 m.`,
`Total: 20 + 40 = 60 m. A 36 km/h (10 m/s), seriam 10 + 10 = 20 m: a velocidade pela metade reduz a distância a um terço.`],
d:`Nas estradas de terra do interior, animais soltos, buracos e areia são causas frequentes de acidentes de moto. A física explica as placas de velocidade reduzida, a distância de segurança e por que a lama da quadra chuvosa exige ainda mais cuidado. Freio ABS impede o travamento da roda e mantém o atrito estático, que é maior que o de deslizamento.`,
r:[`Esquecer de converter km/h para m/s.`,
`Esquecer a distância de reação e calcular só a frenagem.`,
`Achar que dobrar a velocidade dobra toda a distância de parada. A frenagem quadruplica.`,
`Achar que uma moto mais pesada freia em distância maior. Com o mesmo μ, a desaceleração μ·g não depende da massa.`],
v:`O Enem tem várias questões sobre segurança no trânsito: tempo de reação com álcool ou celular, distância de parada, gráficos v × t da frenagem (a área sob o gráfico é a distância) e a lei seca. Vestibulares pedem Torricelli, atrito e plano inclinado com frenagem.`}
});
Object.assign(QN,{
'frenagem':[
[`<span class="tb">Um mototaxista trafega a 72 km/h numa estrada de terra quando vê uma vaca atravessando. Seu tempo de reação é 1,0 s e, depois de acionar o freio, a desaceleração é constante. O coeficiente de atrito entre pneu e estrada é 0,5. Use g = 10 m/s².</span>A distância percorrida desde que ele vê a vaca até parar é`,
[`60 m`,`40 m`,`20 m`,`80 m`,`72 m`],
`v = 72/3,6 = 20 m/s. Reação: 20 · 1 = 20 m. Frenagem: v²/(2μg) = 400/10 = 40 m. Total: 60 m. Quem considera só a frenagem marca 40 m.`],
[`<span class="tb">Um motociclista passa a trafegar com o dobro da velocidade que costumava usar numa estrada. O tempo de reação e o piso não mudam.</span>Em relação à situação anterior, as distâncias de reação e de frenagem passam a ser, respectivamente,`,
[`2 vezes e 4 vezes maiores`,`2 vezes e 2 vezes maiores`,`4 vezes e 2 vezes maiores`,`iguais e 4 vezes maiores`,`4 vezes e 4 vezes maiores`],
`d<sub>r</sub> = v·t<sub>r</sub> é proporcional a v (dobra). d<sub>f</sub> = v²/(2μg) é proporcional a v² (quadruplica). Por isso o excesso de velocidade aumenta tanto o risco.`],
[`<span class="tb">Numa estrada asfaltada e seca, o coeficiente de atrito pneu-piso é 0,8. Depois de uma chuva forte, um trecho de lama tem coeficiente 0,2.</span>Para a mesma velocidade inicial, a distância de frenagem na lama, comparada à do asfalto seco, é`,
[`4 vezes maior`,`4 vezes menor`,`2 vezes maior`,`16 vezes maior`,`igual, pois a velocidade é a mesma`],
`d<sub>f</sub> = v²/(2μg) é inversamente proporcional a μ. Como 0,8/0,2 = 4, a frenagem na lama é 4 vezes mais longa.`],
[`<span class="tb">Um teste mostrou que, depois de consumir bebida alcoólica, o tempo de reação de um motorista passou de 0,8 s para 2,0 s. Ele dirige a 90 km/h.</span>O aumento na distância total de parada causado apenas pelo álcool é de`,
[`30 m`,`25 m`,`108 m`,`50 m`,`20 m`],
`v = 90/3,6 = 25 m/s. A frenagem não muda; muda só a reação: 25 · (2,0 − 0,8) = 25 · 1,2 = 30 m a mais, o comprimento de uns seis carros enfileirados. 108 m sai de não converter km/h.`],
[`<span class="tb">Uma moto com piloto, de massa total 200 kg, freia a partir de 20 m/s numa estrada de terra com μ = 0,5, até parar, com desaceleração constante. Use g = 10 m/s².</span>A força de atrito sobre a moto e o tempo de frenagem valem, respectivamente,`,
[`1 000 N e 4 s`,`1 000 N e 2 s`,`100 N e 4 s`,`2 000 N e 10 s`,`500 N e 40 s`],
`F<sub>at</sub> = μ·m·g = 0,5 · 200 · 10 = 1 000 N. a = F/m = 5 m/s². t = v/a = 20/5 = 4 s. Note que a desaceleração μ·g não depende da massa.`]]
});
Object.assign(TEO,{
'trovao':{c:[
`O <b>som</b> é uma <b>onda mecânica longitudinal</b>: as partículas do meio vibram na mesma direção em que a onda avança, formando regiões de compressão e rarefação. Por ser mecânico, o som precisa de um meio material e <b>não se propaga no vácuo</b>. No ar a cerca de 15 °C, viaja a aproximadamente <b>340 m/s</b>. A luz, que é uma onda eletromagnética, viaja a 300 000 km/s, quase um milhão de vezes mais rápido.`,
`O relâmpago e o trovão são produzidos ao mesmo tempo: o raio aquece o ar a dezenas de milhares de graus, o ar se expande bruscamente e gera o estrondo. A luz chega praticamente no mesmo instante; o som chega depois. Como a velocidade do som é constante durante o percurso, vale o <b>movimento uniforme</b>: <b>d = v·Δt</b>. Com 340 m/s, cada 3 segundos correspondem a cerca de 1 km.`,
`A velocidade do som depende do meio e da temperatura. No ar, <b>v ≈ 331 + 0,6·T</b> (T em °C): ar quente, som mais rápido. Em líquidos e sólidos o som é bem mais rápido (cerca de 1 500 m/s na água e 5 000 m/s no aço), porque as partículas estão mais ligadas. Por isso, encostando o ouvido no trilho, ouve-se o trem antes de ouvir pelo ar.`],
k:`d = v·Δt, com v ≈ 340 m/s no ar. Regra prática: segundos ÷ 3 ≈ quilômetros. Som precisa de meio; luz não.`,
x:[`Um agricultor vê o relâmpago e conta 12 segundos até ouvir o trovão. A temperatura do ar é 25 °C. A que distância caiu o raio?`,
`Velocidade do som a 25 °C: v ≈ 331 + 0,6 · 25 = 346 m/s.`,
`Distância: d = 346 · 12 ≈ 4 150 m.`,
`Pela regra prática (12 ÷ 3), daria 4 km, um valor bem próximo.`,
`O tempo que a luz leva (4 150/3·10⁸ ≈ 0,000014 s) é desprezível, por isso a contagem começa no clarão.`],
d:`Na quadra chuvosa, a contagem entre o clarão e o trovão ajuda a saber se a tempestade se aproxima: se o intervalo diminui, ela está chegando. A regra de segurança 30-30 diz: com menos de 30 s entre clarão e trovão, procure abrigo; espere 30 minutos depois do último trovão. Nunca se abrigue embaixo de árvore isolada nem fique no meio do campo aberto.`,
r:[`Achar que a luz também “demora” um tempo considerável. Para distâncias na Terra, o tempo da luz é desprezível.`,
`Dividir em vez de multiplicar: d = v·Δt.`,
`Achar que o som se propaga no vácuo, ou que é mais rápido no ar do que nos sólidos.`,
`Confundir a origem do trovão: ele é a expansão violenta do ar aquecido pelo raio, não o choque de nuvens.`],
v:`O Enem cobra a diferença entre ondas mecânicas e eletromagnéticas, a propagação do som em meios diferentes e cálculos de distância com d = v·t (trovão, eco, sonar). Vestibulares pedem também a dependência com a temperatura e problemas com dois sons percorrendo meios diferentes.`}
});
Object.assign(QN,{
'trovao':[
[`<span class="tb">Durante uma tempestade no sertão, uma estudante vê um relâmpago e, 9 segundos depois, ouve o trovão. Considere a velocidade do som igual a 340 m/s.</span>A distância aproximada entre a estudante e o ponto onde caiu o raio é`,
[`3,1 km`,`38 m`,`340 m`,`9,0 km`,`2,7·10⁶ km`],
`d = v·Δt = 340 · 9 = 3 060 m ≈ 3,1 km. Dividir 340 por 9 dá cerca de 38 m, um erro comum de operação. Usar a velocidade da luz não faz sentido, pois a luz chega praticamente no instante do raio.`],
[`<span class="tb">Num temporal, o clarão do relâmpago é visto antes de se ouvir o trovão, embora ambos sejam produzidos no mesmo instante.</span>Isso ocorre porque`,
[`a luz se propaga muito mais rápido no ar do que o som`,`a luz é produzida antes do som pelo raio`,`o som é uma onda eletromagnética mais lenta que a luz`,`o som precisa refletir nas nuvens antes de chegar`,`o olho humano reage mais rápido que o ouvido`],
`Luz (cerca de 3·10⁸ m/s) e som (cerca de 340 m/s) partem juntos, mas o som, onda mecânica, é cerca de um milhão de vezes mais lento. O atraso cresce proporcionalmente à distância.`],
[`<span class="tb">A velocidade do som no ar pode ser estimada por v = 331 + 0,6·T, com T em °C. Duas pessoas contam 10 s entre relâmpago e trovão: uma numa manhã a 15 °C e outra numa tarde a 35 °C.</span>A diferença entre as distâncias calculadas por elas, usando a temperatura correta, é de`,
[`120 m`,`12 m`,`20 m`,`200 m`,`0 m`],
`A 15 °C: v = 340 m/s, d = 3 400 m. A 35 °C: v = 352 m/s, d = 3 520 m. Diferença: 120 m. A diferença de velocidade (12 m/s) vezes 10 s dá o mesmo resultado.`],
[`<span class="tb">Um filme mostra uma grande explosão no espaço sideral, com um estrondo ouvido pelos astronautas de uma nave vizinha.</span>Do ponto de vista da física, a cena está errada porque`,
[`o som é uma onda mecânica e não se propaga no vácuo`,`o som é uma onda eletromagnética lenta demais no espaço`,`a luz da explosão abafa o som`,`no espaço o som viaja mais rápido do que a luz`,`a explosão não produz vibração`],
`O som precisa de um meio material (gás, líquido ou sólido) para que as partículas vibrem e transmitam a compressão. No vácuo não há partículas, então não há som. A luz, onda eletromagnética, se propaga no vácuo.`],
[`<span class="tb">Um menino está a 1 700 m de um trem parado, encostado no trilho. Quando o maquinista bate com um martelo no trilho, o menino ouve o som duas vezes: primeiro pelo trilho e depois pelo ar. Velocidades do som: 340 m/s no ar e 5 000 m/s no aço.</span>O intervalo entre os dois sons é de aproximadamente`,
[`4,7 s`,`5,0 s`,`0,34 s`,`5,3 s`,`14,7 s`],
`Pelo ar: 1 700/340 = 5,0 s. Pelo aço: 1 700/5 000 = 0,34 s. Intervalo: 5,0 − 0,34 ≈ 4,66 s. Somar os tempos dá 5,3 s, o que não faz sentido.`]]
});
Object.assign(TEO,{
'canoa-no-acude':{c:[
`Um corpo mergulhado num líquido sofre pressões maiores embaixo (mais fundo) do que em cima. O resultado é uma força para cima, o <b>empuxo</b>. O <b>princípio de Arquimedes</b> diz que o empuxo é igual ao <b>peso do líquido deslocado</b>: <b>E = ρ<sub>líq</sub>·V<sub>sub</sub>·g</b>. Repare que entra a densidade do <b>líquido</b> e o volume <b>submerso</b>, e não a densidade do corpo.`,
`Um corpo totalmente submerso <b>afunda</b> se seu peso for maior que o empuxo máximo, ou seja, se sua <b>densidade média</b> for maior que a do líquido. Se for menor, ele sobe até <b>flutuar</b> com parte fora da água; aí o empuxo se iguala ao peso. Nessa situação, a fração submersa é <b>V<sub>sub</sub>/V = ρ<sub>corpo</sub>/ρ<sub>líq</sub></b>: um tronco com densidade 0,6 g/cm³ flutua com 60% do volume dentro d’água. Uma canoa de metal flutua porque seu volume inclui o ar interior: a densidade média do conjunto é pequena.`,
`A carga máxima de uma canoa ocorre quando ela está na iminência de afundar, com todo o volume submerso: m<sub>total</sub>·g = ρ·V·g, ou <b>m<sub>máx</sub> = ρ·V</b>. Na água do mar (ρ ≈ 1 025 kg/m³), o empuxo é um pouco maior, e o barco flutua mais alto. Para um corpo submerso, o <b>peso aparente</b> é P − E: por isso uma pedra parece mais leve dentro do açude.`],
k:`E = ρ<sub>líq</sub>·V<sub>sub</sub>·g. Flutuando: E = P e V<sub>sub</sub>/V = ρ<sub>corpo</sub>/ρ<sub>líq</sub>. Peso aparente = P − E.`,
x:[`Uma canoa de 50 kg tem volume total de 0,6 m³. Na água doce (ρ = 1 000 kg/m³), qual a carga máxima? E que volume fica submerso com 250 kg de carga?`,
`Empuxo máximo: E = 1 000 · 0,6 · 10 = 6 000 N, que sustenta 600 kg.`,
`Carga máxima: 600 − 50 = 550 kg.`,
`Com 250 kg de carga, a massa total é 300 kg. Flutuando, E = P: 1 000 · V<sub>sub</sub> = 300, então V<sub>sub</sub> = 0,3 m³ (metade da canoa).`,
`No mar, com ρ = 1 025 kg/m³, a carga máxima subiria para 1 025 · 0,6 − 50 = 565 kg.`],
d:`Pescadores dos açudes calculam “no olho” quanta gente e quanto peixe a canoa aguenta: quanto mais funda ela afunda, maior o volume deslocado. O teste do ovo usa a mesma ideia: ovo fresco afunda na água, ovo velho (com mais ar dentro) flutua. Boias, coletes salva-vidas e o casco de navios de aço funcionam aumentando o volume para baixar a densidade média.`,
r:[`Usar a densidade do corpo no lugar da densidade do líquido no cálculo do empuxo.`,
`Achar que objetos pesados sempre afundam. O que decide é a densidade média comparada à do líquido.`,
`Achar que o empuxo aumenta à medida que o corpo vai mais fundo. Depois de totalmente submerso, ele fica constante (líquido incompressível).`,
`Esquecer o peso da própria canoa no cálculo da carga máxima.`],
v:`O Enem cobra empuxo em situações reais: navios, submarinos (que mudam a densidade enchendo tanques de lastro), balões, peixes com bexiga natatória, o teste do ovo e icebergs (cerca de 90% submersos). Vestibulares pedem peso aparente, dinamômetros dentro da água e corpos parcialmente submersos.`}
});
Object.assign(QN,{
'canoa-no-acude':[
[`<span class="tb">Uma canoa de madeira tem massa de 60 kg e volume total de 0,5 m³. Ela é usada num açude de água doce (ρ = 1 000 kg/m³). Considere g = 10 m/s².</span>A maior carga (pessoas e peixe) que a canoa pode levar sem afundar é`,
[`440 kg`,`500 kg`,`560 kg`,`50 kg`,`5 000 kg`],
`Empuxo máximo, com a canoa toda submersa: 1 000 · 0,5 · 10 = 5 000 N, equivalente a 500 kg. Descontando os 60 kg da própria canoa, restam 440 kg. 500 kg ignora o peso da canoa.`],
[`<span class="tb">Um barco de pesca sai do rio e entra no mar, onde a água é mais densa. A carga não muda.</span>Ao passar para a água salgada, o barco`,
[`flutua mais alto, pois o empuxo continua igual ao peso, mas é obtido com menor volume submerso`,`afunda mais, pois a água salgada exerce empuxo menor`,`passa a ter empuxo maior que o peso e sobe indefinidamente`,`mantém a mesma linha d’água, pois o empuxo não depende do líquido`,`afunda totalmente, pois o sal aumenta a pressão`],
`Flutuando, E = P (o peso não muda). Como E = ρ·V<sub>sub</sub>·g, se ρ aumenta, V<sub>sub</sub> precisa diminuir. O barco sobe um pouco até o novo equilíbrio.`],
[`<span class="tb">Uma tora de madeira com densidade 0,6 g/cm³ flutua em equilíbrio na água de um açude (densidade 1,0 g/cm³).</span>A fração do volume da tora que fica submersa é`,
[`60%`,`40%`,`100%`,`6%`,`167%`],
`Flutuando: ρ<sub>água</sub>·V<sub>sub</sub> = ρ<sub>tora</sub>·V. Logo V<sub>sub</sub>/V = 0,6/1,0 = 60%. Os 40% restantes ficam acima da água.`],
[`<span class="tb">Um homem retira do fundo do açude uma pedra de 30 kg e volume 0,012 m³. Enquanto ela está totalmente debaixo d’água (ρ = 1 000 kg/m³), ele a puxa por uma corda, subindo com velocidade constante. Use g = 10 m/s².</span>A força que ele faz na corda enquanto a pedra está submersa é`,
[`180 N`,`300 N`,`120 N`,`420 N`,`12 N`],
`Peso: 300 N. Empuxo: 1 000 · 0,012 · 10 = 120 N. Com velocidade constante, a resultante é nula: T = P − E = 180 N (o peso aparente). Fora da água, ele precisaria de 300 N.`],
[`<span class="tb">Um ovo cru afunda num copo de água da torneira. Ao se dissolver bastante sal na água, o mesmo ovo passa a flutuar.</span>Isso acontece porque`,
[`o sal aumenta a densidade da água, que passa a ser maior que a densidade média do ovo`,`o sal diminui a massa do ovo`,`o sal reduz a gravidade dentro do copo`,`a densidade da água diminui e o empuxo aumenta`,`o ovo absorve o sal e fica menos denso`],
`O empuxo depende da densidade do líquido. Com sal, a água fica mais densa; quando ela supera a densidade média do ovo, o empuxo máximo supera o peso e o ovo sobe até flutuar.`]]
});
Object.assign(TEO,{
'ondas-no-acude':{c:[
`<b>Onda</b> é uma perturbação que se propaga transportando <b>energia</b>, sem transportar matéria. Uma folha boiando no açude sobe e desce quando a onda passa, mas não viaja junto com ela. Nas ondas na superfície da água, as partículas descrevem pequenos círculos; para as contas, tratamos a onda como uma oscilação que se repete.`,
`O <b>comprimento de onda</b> (λ) é a distância entre duas cristas seguidas. O <b>período</b> (T) é o tempo de uma oscilação completa, e a <b>frequência</b> (f = 1/T, em hertz) é o número de oscilações por segundo. Em um período a onda anda exatamente um comprimento de onda, por isso vale a <b>equação fundamental da ondulatória</b>: <b>v = λ/T = λ·f</b>. A <b>amplitude</b> é a altura da crista em relação ao nível de repouso e está ligada à energia transportada.`,
`A <b>frequência é definida pela fonte</b> (quem bate na água) e não muda quando a onda passa de um meio para outro. A <b>velocidade é definida pelo meio</b>: em águas rasas, <b>v ≈ √(g·h)</b>, ou seja, as ondas ficam mais lentas onde é mais raso. Quando a onda passa do fundo para o raso, f fica constante, v diminui e, portanto, λ diminui. Se ela chega inclinada, muda de direção: é a <b>refração</b>. Por isso as ondas da praia chegam quase paralelas à areia.`],
k:`v = λ·f. A fonte define f; o meio define v. Mudando de meio, f não muda, então λ acompanha v. Água rasa: v ≈ √(g·h).`,
x:[`Um menino bate na água do açude 2 vezes por segundo, onde a profundidade é 0,4 m. Qual o comprimento de onda? E o que acontece ao chegar num trecho de 0,1 m? (g = 10 m/s²)`,
`Velocidade no trecho de 0,4 m: v = √(10 · 0,4) = √4 = 2 m/s.`,
`Comprimento de onda: λ = v/f = 2/2 = 1 m.`,
`No trecho de 0,1 m: v = √(10 · 0,1) = 1 m/s; a frequência continua 2 Hz.`,
`Novo comprimento: λ = 1/2 = 0,5 m. As ondas ficam mais lentas e mais curtas.`],
d:`Ao jogar uma pedra no açude, formam-se círculos que se afastam: a energia se espalha e a amplitude diminui. Na beira, a água rasa freia as ondas e as faz “se empilhar”. O balanço da canoa ancorada permite medir a frequência: basta contar quantas vezes ela sobe e desce num certo tempo.`,
r:[`Achar que a onda carrega a água (ou a folha) consigo. Ela transporta energia.`,
`Achar que, ao mudar de meio, a frequência muda. Quem muda é a velocidade e o comprimento de onda.`,
`Confundir amplitude com comprimento de onda.`,
`Contar errado o comprimento de onda: entre 5 cristas seguidas há 4 comprimentos de onda.`],
v:`O Enem cobra v = λ·f em várias situações (ondas no mar, rádio, som, a “ola” no estádio) e o fato de que a frequência não muda na refração. Vestibulares pedem leitura de gráficos de ondas (amplitude, λ, período) e problemas de contagem de cristas.`}
});
Object.assign(QN,{
'ondas-no-acude':[
[`<span class="tb">Uma criança bate com a mão na água do açude, regularmente, 2 vezes por segundo. As cristas das ondas formadas ficam separadas por 0,5 m.</span>A velocidade de propagação dessas ondas é`,
[`1,0 m/s`,`4,0 m/s`,`0,25 m/s`,`2,5 m/s`,`0,5 m/s`],
`v = λ·f = 0,5 · 2 = 1,0 m/s. Dividir λ por f dá 0,25 m/s; dividir f por λ dá 4,0 m/s.`],
[`<span class="tb">Em águas rasas, a velocidade das ondas é dada aproximadamente por v = √(g·h), em que h é a profundidade. Numa parte do açude com 0,4 m de profundidade, um barco a motor balança a água com frequência de 2 Hz. Use g = 10 m/s².</span>O comprimento de onda nesse trecho é`,
[`1,0 m`,`2,0 m`,`4,0 m`,`0,5 m`,`0,2 m`],
`v = √(10 · 0,4) = √4 = 2 m/s. λ = v/f = 2/2 = 1,0 m. 2,0 m é a velocidade, não o comprimento de onda.`],
[`<span class="tb">Ondas formadas no meio do açude, onde é fundo, chegam a uma margem rasa. A fonte que produz as ondas mantém o mesmo ritmo.</span>Ao passar para a região rasa, a frequência, a velocidade e o comprimento de onda, respectivamente,`,
[`permanece igual, diminui e diminui`,`diminui, diminui e permanece igual`,`aumenta, diminui e diminui`,`permanece igual, aumenta e aumenta`,`permanece igual, permanece igual e diminui`],
`A frequência é imposta pela fonte e não muda. Em água rasa, v = √(g·h) diminui. Como λ = v/f, o comprimento de onda também diminui.`],
[`<span class="tb">Uma rolha flutua no açude. Quando passa uma série de ondas, observa-se que ela sobe e desce, mas permanece praticamente no mesmo lugar.</span>Essa observação mostra que as ondas`,
[`transportam energia, mas não transportam matéria`,`transportam matéria, mas não transportam energia`,`não transportam energia nem matéria`,`só se formam quando há vento`,`transportam a água da superfície para a margem`],
`A onda é uma perturbação que se propaga: cada porção de água oscila em torno de sua posição. A rolha recebe energia (sobe e desce) sem ser arrastada.`],
[`<span class="tb">Um pescador observa uma boia: ela faz 3 oscilações completas (sobe e desce) em 6 segundos. Ele também nota que a distância entre a primeira e a quinta crista consecutivas é de 2 m.</span>A velocidade dessas ondas é`,
[`0,25 m/s`,`0,2 m/s`,`1,0 m/s`,`0,5 m/s`,`4,0 m/s`],
`Frequência: 3/6 = 0,5 Hz. Entre a 1ª e a 5ª crista há 4 comprimentos de onda: λ = 2/4 = 0,5 m. v = λ·f = 0,5 · 0,5 = 0,25 m/s. Quem divide 2 m por 5 cristas acha λ = 0,4 m e v = 0,2 m/s.`]]
});
Object.assign(TEO,{
'radio-do-sitio':{c:[
`Uma <b>onda eletromagnética</b> é formada por um campo elétrico e um campo magnético que oscilam juntos, perpendiculares entre si e à direção de propagação: é uma onda <b>transversal</b>. Ela é produzida por cargas elétricas aceleradas, como os elétrons que oscilam na antena da emissora. Por não precisar de meio material, ela se propaga até no vácuo, sempre à mesma velocidade: <b>c = 3·10⁸ m/s</b>.`,
`Rádio, micro-ondas, infravermelho, luz visível, ultravioleta, raios X e raios gama são todos o mesmo fenômeno: o <b>espectro eletromagnético</b>. A diferença está na frequência e, portanto, no comprimento de onda, ligados por <b>c = λ·f</b>. Como c é fixo, maior frequência significa menor comprimento de onda e mais energia por fóton. Uma rádio AM de 600 kHz tem λ = 3·10⁸/6·10⁵ = 500 m; uma FM de 100 MHz tem λ = 3 m.`,
`O comprimento de onda explica o alcance. Ondas longas (AM) sofrem bastante <b>difração</b>, contornando morros, e à noite também <b>refletem na ionosfera</b>, alcançando centenas de quilômetros. Ondas curtas (FM, TV, celular) se propagam quase em linha reta: atrás da serra, o sinal some. Uma antena simples funciona bem com comprimento próximo de <b>λ/4</b> ou λ/2, porque entra em <b>ressonância</b> com a onda.`],
k:`c = λ·f = 3·10⁸ m/s para todas as ondas eletromagnéticas no vácuo. Mais frequência, menor λ. Ondas longas contornam obstáculos.`,
x:[`Qual o comprimento de onda de uma rádio FM de 98,5 MHz? E o tamanho de uma antena de λ/4?`,
`Converter: 98,5 MHz = 98,5·10⁶ Hz.`,
`λ = c/f = 3·10⁸ / 98,5·10⁶ ≈ 3,05 m.`,
`Antena de λ/4: 3,05/4 ≈ 0,76 m.`,
`Comparando: uma AM de 600 kHz tem λ = 500 m, e uma antena de λ/4 teria 125 m. Por isso os rádios AM usam bobinas de ferrite em vez de antenas longas.`],
d:`No interior, muita gente ainda ouve rádio AM porque o sinal chega a sítios longe da cidade, contornando serras. A FM tem som melhor, mas cobre uma área menor. O celular usa ondas de 700 MHz a 2,6 GHz: no alto do morro ou do telhado o sinal melhora porque há linha de visada até a torre.`,
r:[`Achar que ondas de rádio são ondas sonoras. Rádio é eletromagnética; o aparelho é que converte o sinal em som.`,
`Achar que ondas de maior frequência viajam mais rápido. No vácuo, todas viajam a c.`,
`Esquecer os prefixos: k = 10³, M = 10⁶, G = 10⁹.`,
`Confundir difração (contornar obstáculos) com refração (mudar de meio e de velocidade).`],
v:`O Enem cobra o espectro eletromagnético (ordem das frequências, usos e riscos), c = λ·f e por que o sinal de rádio ou de celular some em certos lugares. Também aparecem a ionosfera, o micro-ondas doméstico e a radiação UV.`}
});
Object.assign(QN,{
'radio-do-sitio':[
[`<span class="tb">Um agricultor quer improvisar uma antena para ouvir uma rádio FM que transmite em 98,5 MHz. Um técnico explica que uma antena simples funciona bem com comprimento igual a um quarto do comprimento de onda. Considere c = 3·10⁸ m/s.</span>O comprimento aproximado da antena é`,
[`0,76 m`,`3,05 m`,`7,6 m`,`0,30 m`,`12,2 m`],
`λ = c/f = 3·10⁸/(98,5·10⁶) ≈ 3,05 m. Um quarto: 3,05/4 ≈ 0,76 m. 3,05 m é o comprimento de onda inteiro.`],
[`<span class="tb">Num sítio atrás de uma serra, o rádio pega bem a estação AM de 600 kHz, mas não pega a FM de 100 MHz, embora as duas torres fiquem no mesmo lugar e tenham potências semelhantes.</span>A explicação mais adequada é que`,
[`as ondas AM têm comprimento de onda muito maior (cerca de 500 m) e sofrem mais difração, contornando a serra`,`as ondas AM são sonoras e atravessam a rocha`,`as ondas FM viajam mais devagar e não chegam a tempo`,`as ondas FM têm comprimento de onda maior e são bloqueadas`,`as ondas AM não são afetadas por obstáculos, pois não são ondas`],
`AM: λ = 3·10⁸/6·10⁵ = 500 m. FM: λ = 3 m. A difração é forte quando λ é comparável ao tamanho do obstáculo: a AM contorna a serra; a FM se propaga quase em linha reta e fica bloqueada.`],
[`<span class="tb">Considere as ondas: rádio FM, micro-ondas do forno, luz visível e raios X.</span>Sobre elas, no vácuo, é correto afirmar que`,
[`todas têm a mesma velocidade, e os raios X têm a maior frequência`,`a luz visível é a mais rápida delas`,`as ondas de rádio têm o menor comprimento de onda`,`as micro-ondas são ondas mecânicas`,`os raios X têm o maior comprimento de onda`],
`Todas são eletromagnéticas e viajam a 3·10⁸ m/s no vácuo. Em ordem crescente de frequência: rádio, micro-ondas, visível, raios X. Como c = λ·f, os raios X têm o menor λ e as ondas de rádio, o maior.`],
[`<span class="tb">Um jogo de futebol é transmitido ao vivo por um satélite geoestacionário, a cerca de 36 000 km de altitude. O sinal sobe da emissora até o satélite e desce até a antena parabólica de um sítio. Use c = 3·10⁵ km/s.</span>O atraso mínimo devido apenas à propagação do sinal é de aproximadamente`,
[`0,24 s`,`0,12 s`,`2,4 s`,`0,024 s`,`8,3 s`],
`Percurso: 36 000 (subida) + 36 000 (descida) = 72 000 km. t = 72 000/300 000 = 0,24 s. Considerar só um trecho dá 0,12 s. Por isso a transmissão por satélite chega um pouco depois da transmissão local.`],
[`<span class="tb">Afirmações sobre as ondas emitidas por uma antena de rádio:<br>I. São formadas por campos elétricos e magnéticos oscilantes, perpendiculares entre si.<br>II. São ondas longitudinais, como o som.<br>III. São produzidas por cargas elétricas aceleradas na antena.</span>Está correto o que se afirma em`,
[`I e III, apenas`,`I, apenas`,`II, apenas`,`II e III, apenas`,`I, II e III`],
`I e III estão certas. II está errada: as ondas eletromagnéticas são transversais (os campos oscilam perpendicularmente à direção de propagação), enquanto o som no ar é longitudinal.`]]
});
Object.assign(TEO,{
'viola':{c:[
`Quando uma corda presa nas duas pontas é tocada, ondas vão e voltam, refletindo nas extremidades. A superposição da onda que vai com a que volta forma uma <b>onda estacionária</b>: pontos que nunca se movem (<b>nós</b>) e pontos que vibram ao máximo (<b>ventres</b>). As pontas presas são sempre nós. Entre dois nós seguidos há meio comprimento de onda, então só “cabem” na corda ondas com <b>L = n·λ/2</b>.`,
`Daí saem as frequências possíveis, os <b>harmônicos</b>: <b>f<sub>n</sub> = n·v/(2L)</b>, com n = 1, 2, 3... O primeiro (n = 1) é a nota <b>fundamental</b>; os outros são múltiplos inteiros dela. O n-ésimo harmônico tem n ventres e n + 1 nós. A velocidade da onda na corda depende da tensão T e da densidade linear μ (massa por metro): <b>v = √(T/μ)</b> (<b>fórmula de Taylor</b>).`,
`Isso explica o violeiro. <b>Apertar a tarraxa</b> aumenta T, aumenta v e deixa o som mais agudo. <b>Pisar no traste</b> encurta o L que vibra e também deixa mais agudo. <b>Cordas grossas</b> (μ maior) dão notas graves. A corda vibra em vários harmônicos ao mesmo tempo; a mistura deles, junto com a caixa de ressonância, define o <b>timbre</b>, que distingue uma viola de um violão tocando a mesma nota (mesma altura, isto é, mesma frequência fundamental).`],
k:`f<sub>n</sub> = n·v/(2L), v = √(T/μ). Mais tensão ou corda mais curta: mais agudo. Corda mais grossa: mais grave.`,
x:[`Uma corda de viola tem 0,5 m de comprimento vibrando, densidade linear de 2,5 g/m e tensão de 100 N. Qual sua frequência fundamental e a do 3º harmônico?`,
`Converter: μ = 2,5 g/m = 0,0025 kg/m.`,
`Velocidade: v = √(100/0,0025) = √40 000 = 200 m/s.`,
`Fundamental: f₁ = v/(2L) = 200/1 = 200 Hz.`,
`3º harmônico: f₃ = 3 · 200 = 600 Hz, com 3 ventres, 4 nós e λ = 2L/3 ≈ 0,33 m.`],
d:`Os violeiros e cantadores de repente afinam a viola de ouvido, ajustando a tensão. A rabeca, o violão, o cavaquinho e o berimbau usam o mesmo princípio. No berimbau, encostar a moeda na corda muda o comprimento vibrante e a nota.`,
r:[`Usar μ em g/m sem converter para kg/m.`,
`Achar que dobrar a tensão dobra a frequência. Como v = √(T/μ), é preciso quadruplicar a tensão para dobrar f.`,
`Confundir altura (frequência) com intensidade (volume) e com timbre (forma da onda).`,
`Errar a contagem de nós: o n-ésimo harmônico tem n + 1 nós, contando as pontas.`],
v:`O Enem cobra as qualidades do som (altura, intensidade e timbre) e a afinação de instrumentos. Vestibulares pedem f = n·v/(2L) com a fórmula de Taylor, a contagem de nós e ventres e razões entre frequências.`}
});
Object.assign(QN,{
'viola':[
[`<span class="tb">Uma corda de viola tem 0,5 m de comprimento vibrante, densidade linear de 2,5·10⁻³ kg/m e está sob tensão de 100 N.</span>A frequência fundamental de vibração dessa corda é`,
[`200 Hz`,`400 Hz`,`100 Hz`,`20 Hz`,`800 Hz`],
`v = √(T/μ) = √(100/0,0025) = 200 m/s. f₁ = v/(2L) = 200/(2 · 0,5) = 200 Hz. Esquecer o fator 2 de 2L dá 400 Hz.`],
[`<span class="tb">Um violeiro aperta a tarraxa de uma corda até que a tensão fique quatro vezes maior. O comprimento e a espessura da corda não mudam.</span>A frequência fundamental dessa corda`,
[`dobra`,`quadruplica`,`fica 16 vezes maior`,`cai à metade`,`não se altera`],
`v = √(T/μ): com T 4 vezes maior, v fica √4 = 2 vezes maior. Como f = v/(2L), a frequência também dobra (o som sobe uma oitava).`],
[`<span class="tb">Uma corda presa nas duas extremidades vibra no 3º harmônico.</span>Nessa situação, a corda apresenta`,
[`4 nós e 3 ventres, com comprimento de onda igual a 2/3 do comprimento da corda`,`3 nós e 3 ventres, com comprimento de onda igual ao comprimento da corda`,`3 nós e 4 ventres, com comprimento de onda igual a 3/2 do comprimento da corda`,`2 nós e 3 ventres, com comprimento de onda igual a 1/3 do comprimento da corda`,`4 nós e 4 ventres, com comprimento de onda igual a 2 vezes o comprimento da corda`],
`No harmônico n, há n ventres e n + 1 nós (contando as extremidades). L = n·λ/2, então λ = 2L/3 para n = 3.`],
[`<span class="tb">Ao pressionar uma corda no traste, o violeiro reduz o comprimento vibrante de 60 cm para 40 cm, sem alterar a tensão.</span>Se a nota original tinha 220 Hz, a nova frequência fundamental é`,
[`330 Hz`,`147 Hz`,`440 Hz`,`260 Hz`,`220 Hz`],
`f é inversamente proporcional a L: f’ = 220 · (60/40) = 330 Hz. Encurtar a corda deixa a nota mais aguda. 147 Hz sai de multiplicar por 40/60.`],
[`<span class="tb">Uma viola e uma rabeca tocam a mesma nota, com a mesma intensidade. Mesmo assim, um ouvinte distingue facilmente os dois instrumentos.</span>A qualidade do som que permite essa distinção e sua origem física são`,
[`o timbre, que depende da combinação de harmônicos presentes em cada instrumento`,`a altura, que depende da amplitude da onda`,`a intensidade, que depende da frequência fundamental`,`a altura, que depende do material da corda`,`o timbre, que depende apenas do volume do som`],
`Mesma nota significa mesma frequência fundamental (mesma altura); mesma intensidade significa mesma amplitude. A diferença está na forma da onda, que resulta da mistura de harmônicos e da caixa de ressonância: o timbre.`]]
});
Object.assign(TEO,{
'eco-na-serra':{c:[
`Quando uma onda encontra uma superfície, parte dela volta: é a <b>reflexão</b>. O som reflete bem em superfícies grandes, duras e lisas (paredão de pedra, muro, parede de açude) e é absorvido por superfícies macias e porosas (mato, cortina, espuma). Na reflexão, a velocidade, a frequência e o comprimento de onda não mudam, porque a onda continua no mesmo meio.`,
`O som refletido percorre o caminho de ida e volta: <b>2d = v·t</b>, ou <b>d = v·t/2</b>. O ouvido humano só separa dois sons se eles chegarem com pelo menos cerca de <b>0,1 s</b> de diferença (a <b>persistência auditiva</b>). Para o som refletido chegar 0,1 s depois, ida e volta precisam somar 340 · 0,1 = 34 m, ou seja, o obstáculo deve estar a pelo menos <b>17 m</b>. Aí ouvimos o <b>eco</b>, a repetição distinta do som.`,
`Se o obstáculo estiver mais perto que 17 m, o som refletido se mistura com o original e o prolonga: é a <b>reverberação</b>, comum em igrejas e galpões vazios. Muita reverberação atrapalha a compreensão da fala, por isso auditórios usam materiais absorventes. A mesma ideia de medir distância pelo tempo de retorno é usada no <b>sonar</b> de barcos, na ecolocalização dos morcegos e na <b>ultrassonografia</b>.`],
k:`d = v·t/2 (ida e volta). Eco só com t ≥ 0,1 s, ou seja, obstáculo a mais de 17 m. Abaixo disso, reverberação.`,
x:[`Um vaqueiro grita perto de um paredão e ouve o eco 2,5 s depois. O ar está a 25 °C. A que distância está o paredão?`,
`Velocidade do som: v ≈ 331 + 0,6 · 25 = 346 m/s.`,
`Caminho total (ida e volta): 346 · 2,5 = 865 m.`,
`Distância: d = 865/2 ≈ 433 m.`,
`Se tivesse esquecido de dividir por 2, acharia o dobro (865 m), um erro muito comum.`],
d:`Nas serras do Ceará, gritar e ouvir o eco é brincadeira antiga. Pescadores usam sonar (ecobatímetro) para achar cardumes e medir a profundidade do açude. Uma sala de aula com paredes nuas e piso de cerâmica tem muita reverberação; cartazes, cortinas e cadeiras com estofado melhoram a acústica.`,
r:[`Esquecer de dividir por 2: o tempo medido é de ida e volta.`,
`Confundir eco com reverberação. A diferença é o intervalo: acima ou abaixo de 0,1 s.`,
`Usar a velocidade do som no ar para o sonar. Na água, o som viaja a cerca de 1 500 m/s.`,
`Achar que a reflexão muda a frequência do som.`],
v:`O Enem cobra sonar, ultrassom, ecolocalização de morcegos e golfinhos e a acústica de ambientes. Vestibulares pedem cálculos com d = v·t/2, a distância mínima para eco e situações com dois paredões.`}
});
Object.assign(QN,{
'eco-na-serra':[
[`<span class="tb">Um vaqueiro dá um grito diante de uma serra e ouve o eco 3,0 s depois. Considere a velocidade do som no ar igual a 340 m/s.</span>A distância entre o vaqueiro e a serra é`,
[`510 m`,`1 020 m`,`113 m`,`340 m`,`57 m`],
`O som vai e volta: 2d = v·t, então d = 340 · 3/2 = 510 m. Quem não divide por 2 encontra 1 020 m.`],
[`<span class="tb">O ouvido humano só distingue dois sons como separados quando o intervalo entre eles é de pelo menos 0,1 s. A velocidade do som no ar é 340 m/s.</span>A menor distância de um paredão para que uma pessoa ouça o eco da própria voz é`,
[`17 m`,`34 m`,`3,4 m`,`170 m`,`8,5 m`],
`Em 0,1 s, o som percorre 34 m, que correspondem a ida e volta. A distância até o paredão é metade: 17 m. Mais perto, ocorre reverberação.`],
[`<span class="tb">O ecobatímetro de um barco de pesca emite um pulso de ultrassom para o fundo do açude e recebe o pulso refletido 0,02 s depois. A velocidade do som na água é 1 500 m/s.</span>A profundidade do açude nesse ponto é`,
[`15 m`,`30 m`,`3,4 m`,`75 m`,`7,5 m`],
`d = v·t/2 = 1 500 · 0,02/2 = 15 m. Usar a velocidade do som no ar (340 m/s) daria 3,4 m, um erro de meio de propagação.`],
[`<span class="tb">Num galpão vazio, com paredes de alvenaria e piso de cimento, a fala do professor fica embolada, pois o som parece se prolongar. Depois de pendurar lonas e colocar fardos de palha nas paredes, a fala ficou mais clara.</span>O fenômeno que atrapalhava e o efeito da mudança são, respectivamente,`,
[`reverberação; os materiais macios absorvem parte do som e reduzem as reflexões`,`eco; os materiais macios refletem mais o som`,`difração; a palha impede o som de contornar obstáculos`,`refração; as lonas mudam a velocidade do som`,`efeito Doppler; os fardos alteram a frequência da voz`],
`Num galpão, as paredes estão a menos de 17 m e as reflexões chegam com menos de 0,1 s de atraso, prolongando o som (reverberação). Materiais porosos absorvem energia sonora e diminuem as reflexões.`],
[`<span class="tb">Uma pessoa está entre dois paredões paralelos e bate palmas uma vez. Ela ouve o primeiro eco 1,0 s depois da palma e o segundo eco 2,0 s depois da palma. Use v = 340 m/s.</span>A distância entre os dois paredões é`,
[`510 m`,`1 020 m`,`340 m`,`170 m`,`680 m`],
`Primeiro paredão: d₁ = 340 · 1,0/2 = 170 m. Segundo: d₂ = 340 · 2,0/2 = 340 m. A pessoa está entre eles, então a distância total é 170 + 340 = 510 m.`]]
});
Object.assign(TEO,{
'doppler':{c:[
`Uma fonte sonora parada emite frentes de onda que se espalham em círculos igualmente espaçados. Se a fonte <b>se move</b>, cada nova frente sai de um ponto mais adiante. À frente da fonte, as frentes ficam “espremidas” (λ menor); atrás, ficam espaçadas (λ maior). Como a velocidade do som no ar não muda, o ouvinte à frente recebe <b>mais ondas por segundo</b> e ouve uma frequência maior (mais agudo); o de trás ouve uma frequência menor (mais grave). É o <b>efeito Doppler</b>.`,
`Para fonte em movimento e ouvinte parado: <b>f = f₀·v/(v ∓ v<sub>F</sub>)</b>, com o sinal de menos quando a fonte se aproxima e de mais quando se afasta. De forma geral, com ouvinte também em movimento: <b>f = f₀·(v ± v<sub>O</sub>)/(v ∓ v<sub>F</sub>)</b>, usando os sinais que aumentam f na aproximação. A frequência emitida f₀ não muda: o que muda é a percebida.`,
`Se o carro passa em linha reta e com velocidade constante bem perto do ouvinte, ele ouve uma frequência alta e constante enquanto o carro se aproxima, e uma frequência baixa e constante depois que ele passa; a queda ocorre no momento da passagem. O efeito vale para qualquer onda: o <b>radar</b> de trânsito mede a velocidade pela mudança de frequência das micro-ondas refletidas; o <b>ultrassom Doppler</b> mede o fluxo de sangue; e a luz de galáxias que se afastam chega deslocada para o vermelho (<b>redshift</b>), uma das evidências da expansão do Universo.`],
k:`Aproximação: f percebida maior (agudo). Afastamento: menor (grave). f = f₀·v/(v ∓ v<sub>F</sub>). A fonte não muda o que emite.`,
x:[`O carro de som da feira toca uma nota de 680 Hz e passa por você a 72 km/h. Que frequências você ouve na aproximação e no afastamento? (v = 340 m/s)`,
`Converter: 72 km/h = 20 m/s.`,
`Aproximação: f = 680 · 340/(340 − 20) = 680 · 340/320 = 722,5 Hz.`,
`Afastamento: f = 680 · 340/(340 + 20) = 680 · 340/360 ≈ 642 Hz.`,
`A diferença de cerca de 80 Hz é bem perceptível: a “nota cai” quando o carro passa.`],
d:`O carro de som anunciando a festa, a moto passando na estrada e a sirene da ambulância mudam de tom ao passar. O radar de velocidade nas estradas e o ultrassom Doppler usado no pré-natal para ouvir o coração do bebê usam o mesmo efeito.`,
r:[`Achar que a fonte passa a emitir outra frequência. Só a percebida muda.`,
`Trocar os sinais da fórmula. Teste: na aproximação o resultado tem que ser maior que f₀.`,
`Achar que, numa aproximação com velocidade constante, o som vai ficando cada vez mais agudo. Ele já é agudo e constante; o efeito vem da velocidade, não da distância.`,
`Confundir Doppler (frequência) com volume: chegar perto aumenta a intensidade, mas isso é outra coisa.`],
v:`O Enem cobra o efeito Doppler de forma conceitual (sirene, radar, ultrassom, redshift das galáxias). Vestibulares pedem a fórmula com fonte e/ou observador em movimento e a interpretação de gráficos f × t.`}
});
Object.assign(QN,{
'doppler':[
[`<span class="tb">Um carro de som anuncia a vaquejada tocando uma nota de 680 Hz e se aproxima, a 72 km/h, de uma pessoa parada na calçada. A velocidade do som no ar é 340 m/s.</span>A frequência percebida pela pessoa durante a aproximação é aproximadamente`,
[`722 Hz`,`642 Hz`,`680 Hz`,`863 Hz`,`760 Hz`],
`72 km/h = 20 m/s. f = f₀·v/(v − v<sub>F</sub>) = 680 · 340/320 ≈ 722 Hz. 642 Hz é a frequência no afastamento. Usar 72 em vez de 20 dá cerca de 863 Hz.`],
[`<span class="tb">Uma ambulância com a sirene ligada passa em velocidade constante por um pedestre parado.</span>Sobre o som percebido pelo pedestre, é correto afirmar que`,
[`a frequência percebida é maior que a emitida na aproximação e menor no afastamento, embora a sirene emita sempre a mesma frequência`,`a sirene emite uma frequência maior quando se aproxima do pedestre`,`a velocidade do som aumenta quando a ambulância se aproxima`,`a frequência percebida é sempre igual à emitida, mudando só o volume`,`o comprimento de onda à frente da ambulância é maior que o de trás`],
`A fonte emite sempre f₀. À frente dela as frentes de onda ficam mais próximas (λ menor) e, como a velocidade do som é a do meio, chegam mais ondas por segundo (f maior). Atrás, ocorre o contrário.`],
[`<span class="tb">Considere os equipamentos:<br>I. radar de trânsito que mede a velocidade dos veículos;<br>II. ultrassonografia que mede a velocidade do sangue nas artérias;<br>III. termômetro de mercúrio.</span>Funcionam com base no efeito Doppler`,
[`I e II, apenas`,`I, apenas`,`II e III, apenas`,`III, apenas`,`I, II e III`],
`O radar compara a frequência das micro-ondas emitidas e refletidas pelo carro; o ultrassom Doppler faz o mesmo com o som refletido pelas hemácias. O termômetro funciona por dilatação térmica.`],
[`<span class="tb">Ao analisar a luz de galáxias distantes, os astrônomos observam que as linhas do espectro de elementos como o hidrogênio aparecem deslocadas para comprimentos de onda maiores do que os medidos em laboratório.</span>Esse resultado indica que essas galáxias estão`,
[`se afastando da Terra`,`se aproximando da Terra`,`paradas em relação à Terra`,`emitindo luz de outra cor por serem mais quentes`,`girando sem se deslocar`],
`λ maior significa frequência percebida menor, o que ocorre quando a fonte se afasta (desvio para o vermelho). Esse redshift foi uma das evidências da expansão do Universo.`],
[`<span class="tb">Uma moto passa em linha reta, com velocidade constante, rente a um observador parado, com a buzina ligada.</span>O gráfico da frequência percebida pelo observador ao longo do tempo é mais bem descrito como`,
[`um valor alto e constante na aproximação, que cai bruscamente na passagem para um valor baixo e constante`,`um valor que cresce continuamente durante a aproximação e decresce no afastamento`,`um valor constante durante todo o movimento`,`um valor baixo na aproximação e alto no afastamento`,`um valor que oscila periodicamente entre alto e baixo`],
`Com velocidade constante e trajetória passando rente ao ouvinte, f = f₀·v/(v − v<sub>F</sub>) não depende da distância: é constante na aproximação. No afastamento, outro valor constante, menor. A transição ocorre quando a moto passa.`]]
});
Object.assign(TEO,{
'pifano':{c:[
`Num tubo sonoro, quem vibra é a <b>coluna de ar</b> lá dentro. O sopro na embocadura cria uma perturbação que se reflete nas extremidades e forma uma <b>onda estacionária</b> de pressão. Numa ponta <b>aberta</b>, o ar se movimenta livremente: ali há um <b>ventre</b> de deslocamento. Numa ponta <b>fechada</b>, o ar não pode se mover: ali há um <b>nó</b>.`,
`No <b>tubo aberto</b> (ventre nas duas pontas), cabem meias ondas inteiras: L = n·λ/2, então <b>f<sub>n</sub> = n·v/(2L)</b>, com n = 1, 2, 3... (todos os harmônicos). No <b>tubo fechado</b> numa ponta (nó numa ponta e ventre na outra), cabem números ímpares de quartos de onda: L = n·λ/4, então <b>f<sub>n</sub> = n·v/(4L)</b>, <b>só com n ímpar</b> (1, 3, 5...). Para o mesmo comprimento, o tubo fechado tem fundamental com metade da frequência do aberto: soa uma oitava abaixo.`,
`Aqui v é a velocidade do som no ar (cerca de 340 m/s), que aumenta com a temperatura. Por isso instrumentos de sopro “sobem” de afinação no calor, ao contrário das cordas, que costumam baixar ao dilatar. Tubo mais comprido, som mais grave: o pífano tem som agudo; o berrante, longo e cônico, tem som grave. Nos furos do pífano, destampar um buraco encurta o tubo efetivo e deixa a nota mais aguda.`],
k:`Aberto: f = n·v/(2L), todos os n. Fechado: f = n·v/(4L), só n ímpar. Tubo maior → mais grave.`,
x:[`Um pífano funciona como tubo aberto de 34 cm. Qual sua nota fundamental e quais os três primeiros harmônicos? E se fosse fechado numa ponta? (v = 340 m/s)`,
`Aberto: f₁ = v/(2L) = 340/(2 · 0,34) = 500 Hz.`,
`Harmônicos do aberto: 500, 1 000 e 1 500 Hz (n = 1, 2, 3).`,
`Fechado: f₁ = v/(4L) = 340/1,36 = 250 Hz.`,
`Harmônicos do fechado: 250, 750 e 1 250 Hz (só ímpares: n = 1, 3, 5).`],
d:`As bandas cabaçais do Cariri tocam pífanos feitos de taboca, com furos abertos a fogo. O berrante do vaqueiro, o apito e até a garrafa em que se sopra na boca são tubos sonoros. Encher uma garrafa na torneira produz um som cada vez mais agudo, porque a coluna de ar diminui.`,
r:[`Usar a fórmula do tubo aberto para o fechado (e vice-versa).`,
`Esquecer que o tubo fechado não tem harmônicos pares.`,
`Achar que, ao encher a garrafa, o som fica mais grave: a coluna de ar encurta e o som fica mais agudo.`,
`Achar que v na fórmula é a velocidade do sopro. É a velocidade do som no ar.`],
v:`O Enem cobra tubos sonoros em instrumentos (flauta, órgão, garrafas) e a relação entre comprimento e altura do som. Vestibulares pedem harmônicos de tubos abertos e fechados, razões entre frequências e tubos de ressonância com nível de água ajustável.`}
});
Object.assign(QN,{
'pifano':[
[`<span class="tb">Um pífano de taboca se comporta como um tubo aberto nas duas extremidades, com 34 cm de comprimento efetivo. A velocidade do som no ar é 340 m/s.</span>A frequência fundamental desse pífano é`,
[`500 Hz`,`250 Hz`,`1 000 Hz`,`115,6 Hz`,`5 Hz`],
`Tubo aberto: f₁ = v/(2L) = 340/(2 · 0,34) = 500 Hz. Usar a fórmula do tubo fechado (v/4L) dá 250 Hz; esquecer o 2 dá 1 000 Hz.`],
[`<span class="tb">Um tubo de PVC com 85 cm de comprimento tem uma ponta fechada e a outra aberta. Considere v = 340 m/s.</span>Entre as frequências abaixo, a única que esse tubo NÃO pode emitir como harmônico é`,
[`200 Hz`,`100 Hz`,`300 Hz`,`500 Hz`,`700 Hz`],
`f₁ = v/(4L) = 340/3,4 = 100 Hz. O tubo fechado só emite harmônicos ímpares: 100, 300, 500, 700 Hz... 200 Hz seria o 2º harmônico, que não existe nesse tubo.`],
[`<span class="tb">Um músico tampa completamente uma das extremidades de um tubo que antes estava aberto nas duas pontas.</span>Com isso, a frequência fundamental do tubo`,
[`cai à metade`,`dobra`,`não se altera`,`quadruplica`,`cai a um quarto`],
`Aberto: f = v/(2L). Fechado: f = v/(4L). Com o mesmo L, a nova fundamental é metade da anterior: o som desce uma oitava.`],
[`<span class="tb">Enquanto enche uma garrafa de vidro na torneira, uma pessoa percebe que o som produzido pela água caindo muda continuamente.</span>À medida que a garrafa enche, o som fica`,
[`mais agudo, porque a coluna de ar acima da água fica mais curta`,`mais grave, porque há mais água vibrando`,`mais agudo, porque a velocidade do som no vidro aumenta`,`mais grave, porque a coluna de ar fica mais longa`,`igual, porque a frequência depende só da torneira`],
`A coluna de ar se comporta como tubo fechado (o fundo é a superfície da água): f = v/(4L). Com L diminuindo, f aumenta e o som fica mais agudo.`],
[`<span class="tb">Uma banda cabaçal afina seus pífanos numa manhã fria e toca à tarde, num dia quente. O comprimento dos tubos praticamente não muda.</span>À tarde, as notas dos pífanos tendem a ficar`,
[`ligeiramente mais agudas, pois a velocidade do som no ar aumenta com a temperatura`,`ligeiramente mais graves, pois a madeira dilata`,`iguais, pois a frequência depende só do comprimento do tubo`,`mais graves, pois o ar quente é mais denso`,`mais agudas, pois o músico sopra com mais força`],
`f = v/(2L) e v ≈ 331 + 0,6·T aumenta com a temperatura. Com L quase constante, f sobe. Por isso os músicos de sopro reajustam a afinação depois de aquecer os instrumentos.`]]
});
Object.assign(TEO,{
'barulho-do-trator':{c:[
`A <b>intensidade sonora</b> I é a potência que atravessa cada metro quadrado (W/m²). O ouvido humano percebe uma faixa enorme: do limiar da audição, <b>I₀ = 10⁻¹² W/m²</b>, até cerca de 1 W/m², onde o som causa dor, um fator de um trilhão. Para lidar com isso, usa-se o <b>nível sonoro</b> em decibéis: <b>β = 10·log(I/I₀)</b>.`,
`A escala é <b>logarítmica</b>: cada <b>+10 dB</b> significa intensidade <b>10 vezes</b> maior; +20 dB, 100 vezes; e <b>+3 dB, o dobro</b>. Por isso duas roçadeiras iguais de 90 dB juntas dão cerca de 93 dB, e não 180 dB. Ao se afastar de uma fonte pequena, a energia se espalha numa esfera de área 4πr²: I cai com 1/r², e <b>dobrar a distância diminui cerca de 6 dB</b>.`,
`Exposição prolongada a ruído acima de 85 dB destrói as células ciliadas do ouvido interno, que não se regeneram: a <b>perda auditiva induzida por ruído</b> é permanente. A norma brasileira NR-15 limita 85 dB a 8 h por dia, e cada +5 dB reduz o tempo permitido pela metade (90 dB: 4 h; 95 dB: 2 h; 100 dB: 1 h). O protetor auricular reduz o nível que chega ao ouvido em cerca de 15 a 25 dB.`],
k:`β = 10·log(I/I₀). +10 dB = 10× a intensidade; +3 dB = 2×. Dobrar a distância: −6 dB. NR-15: 85 dB por 8 h, tempo pela metade a cada +5 dB.`,
x:[`Um trator produz 95 dB a 2 m do motorista. Quantas vezes essa intensidade é maior que a de 85 dB? Qual o tempo de exposição permitido? E com protetor de −20 dB?`,
`Diferença: 95 − 85 = 10 dB, então a intensidade é 10 vezes maior.`,
`NR-15: 85 dB → 8 h; 90 dB → 4 h; 95 dB → 2 h por dia.`,
`Com protetor: 95 − 20 = 75 dB, abaixo do limite de 85 dB.`,
`Conclusão: sem protetor, mais de 2 h de trator por dia já ultrapassa o limite; com protetor, a jornada fica segura.`],
d:`Motosserra (cerca de 110 dB), roçadeira (cerca de 100 dB) e trator sem cabine (90 a 100 dB) estão entre os ruídos mais fortes do trabalho rural. Muitos trabalhadores mais velhos têm perda de audição por nunca terem usado protetor. Paredões de som em festas, com mais de 110 dB perto das caixas, também causam lesão em poucos minutos.`,
r:[`Somar decibéis como números comuns: 90 dB + 90 dB não dá 180 dB, dá cerca de 93 dB.`,
`Achar que 100 dB é “só um pouco” mais que 90 dB. É 10 vezes mais intensidade.`,
`Achar que a perda auditiva por ruído é passageira. Ela é permanente.`,
`Esquecer que o nível cai com a distância: −6 dB a cada vez que a distância dobra.`],
v:`O Enem cobra a escala de decibéis, os riscos do ruído para a saúde e a relação intensidade × nível (+10 dB = 10×). Vestibulares pedem o cálculo com logaritmo, a soma de fontes e a variação com a distância.`}
});
Object.assign(QN,{
'barulho-do-trator':[
[`<span class="tb">O motorista de um trator sem cabine fica exposto a 95 dB. Um trabalhador que conversa na sombra recebe cerca de 65 dB.</span>A intensidade sonora que chega ao tratorista é quantas vezes maior que a da conversa?`,
[`1 000 vezes`,`30 vezes`,`3 vezes`,`100 vezes`,`1,46 vez`],
`A diferença é 30 dB. Cada 10 dB multiplica a intensidade por 10: 10 · 10 · 10 = 1 000. Dividir 95 por 65 (1,46) ou ler a diferença como 30 vezes são os erros mais comuns.`],
[`<span class="tb">A NR-15 permite exposição de 8 horas diárias a 85 dB, e o tempo permitido cai à metade a cada aumento de 5 dB.</span>Um trabalhador que opera uma roçadeira de 100 dB, sem protetor, pode usá-la por no máximo`,
[`1 hora por dia`,`2 horas por dia`,`4 horas por dia`,`30 minutos por dia`,`6,8 horas por dia`],
`85 dB: 8 h; 90 dB: 4 h; 95 dB: 2 h; 100 dB: 1 h. São três reduções à metade.`],
[`<span class="tb">Uma roçadeira, sozinha, produz 90 dB no ponto onde está um trabalhador. Outra roçadeira idêntica começa a funcionar à mesma distância dele.</span>O nível sonoro passa a ser aproximadamente`,
[`93 dB`,`180 dB`,`100 dB`,`90 dB`,`96 dB`],
`Duas fontes iguais dobram a intensidade: Δβ = 10·log 2 ≈ 3 dB. O nível vai a 93 dB. Somar os decibéis diretamente é um erro, porque a escala é logarítmica.`],
[`<span class="tb">Um gerador produz 95 dB a 2 m de distância. Considere que o som se espalha uniformemente e que, a cada vez que a distância dobra, o nível cai 6 dB.</span>A 8 m do gerador, o nível sonoro é de aproximadamente`,
[`83 dB`,`89 dB`,`71 dB`,`24 dB`,`77 dB`],
`De 2 m para 4 m: 95 − 6 = 89 dB. De 4 m para 8 m: 89 − 6 = 83 dB. A distância dobrou duas vezes.`],
[`<span class="tb">O nível sonoro é β = 10·log(I/I₀), com I₀ = 10⁻¹² W/m². Ao lado de uma motosserra, mede-se β = 100 dB.</span>A intensidade sonora nesse local é`,
[`10⁻² W/m²`,`10² W/m²`,`10⁻¹⁰ W/m²`,`10⁻¹² W/m²`,`100 W/m²`],
`100 = 10·log(I/10⁻¹²), então log(I/10⁻¹²) = 10 e I/10⁻¹² = 10¹⁰. Logo I = 10¹⁰ · 10⁻¹² = 10⁻² W/m².`]]
});
Object.assign(TEO,{
'arco-iris':{c:[
`A luz muda de velocidade ao passar de um meio para outro, e isso a faz mudar de direção: é a <b>refração</b>. O <b>índice de refração</b> é n = c/v (no ar, n ≈ 1; na água, n ≈ 1,33). A <b>lei de Snell</b> relaciona os ângulos com a normal: <b>n₁·sen θ₁ = n₂·sen θ₂</b>. Ao entrar num meio mais refringente, a luz se aproxima da normal.`,
`O índice de refração depende um pouco da cor (da frequência): na água, ele é maior para o violeta do que para o vermelho. Assim, o violeta é mais lento e desvia mais. A luz branca, que é a mistura de todas as cores, se separa num leque: é a <b>dispersão</b>, a mesma do prisma de Newton.`,
`Na gota de chuva, a luz do Sol <b>refrata</b> ao entrar, <b>reflete</b> na parte de trás da gota e <b>refrata</b> de novo ao sair, já separada em cores. As cores saem concentradas em ângulos de cerca de <b>42° (vermelho)</b> a <b>40° (violeta)</b> em relação à direção oposta ao Sol. Por isso o arco-íris é um círculo centrado no ponto oposto ao Sol: só se vê com o <b>Sol às costas</b> e com o Sol baixo (abaixo de 42°), de manhã cedo ou no fim da tarde. Vermelho por fora, violeta por dentro. Às vezes surge um arco secundário, mais fraco e com cores invertidas, de duas reflexões dentro da gota.`],
k:`Refração (Snell: n₁·sen θ₁ = n₂·sen θ₂) + dispersão (n depende da cor) + reflexão no fundo da gota. Arco a 42° do ponto oposto ao Sol.`,
x:[`Um raio de luz passa do ar (n = 1,00) para a água (n = 1,33) com ângulo de incidência de 53° (sen 53° = 0,80). Qual o ângulo de refração? (sen 37° = 0,60)`,
`Snell: 1,00 · sen 53° = 1,33 · sen θ₂.`,
`sen θ₂ = 0,80/1,33 ≈ 0,60.`,
`θ₂ ≈ 37°: a luz se aproxima da normal ao entrar na água.`,
`A velocidade na água é v = c/n = 3·10⁸/1,33 ≈ 2,26·10⁸ m/s.`],
d:`No sertão, o arco-íris aparece no fim da tarde, depois de uma pancada de chuva, sempre no lado oposto ao Sol (a leste, quando o Sol se põe a oeste). Também se vê arco-íris no borrifo da mangueira ou da irrigação por aspersão, se o Sol estiver às costas. Um copo d’água com fundo espelhado vira um mini-prisma.`,
r:[`Achar que o arco-íris pode ser visto olhando na direção do Sol.`,
`Achar que a gota “pinta” a luz. As cores já estão na luz branca e são apenas separadas.`,
`Inverter a ordem: no arco principal, o vermelho fica por fora (por cima) e o violeta por dentro.`,
`Achar que a frequência muda na refração. Mudam a velocidade e o comprimento de onda.`],
v:`O Enem cobra refração (lápis quebrado no copo, piscina que parece rasa), dispersão (prisma e arco-íris), reflexão total (fibra óptica, brilho do diamante) e a lei de Snell. Vestibulares pedem cálculos de ângulos e de ângulo limite.`}
});
Object.assign(QN,{
'arco-iris':[
[`<span class="tb">O arco-íris primário se forma quando a luz solar interage com as gotas de chuva.</span>A sequência de fenômenos que a luz sofre em cada gota para formar o arco-íris primário é`,
[`refração na entrada, reflexão no fundo da gota e refração na saída, com dispersão das cores`,`reflexão na superfície da gota, sem entrar nela`,`difração em torno da gota e interferência com outras gotas`,`absorção da luz branca e emissão de luz colorida pela água`,`refração na entrada e saída direta pelo outro lado, sem reflexão`],
`A luz entra (refração e início da dispersão), reflete na face posterior da gota e sai (nova refração, que acentua a separação das cores). Por causa dessa reflexão, o observador precisa estar de costas para o Sol.`],
[`<span class="tb">Num fim de tarde, com o Sol baixo a oeste, cai uma chuva rápida sobre um sítio.</span>Um morador que queira ver o arco-íris deve olhar para o`,
[`leste, de costas para o Sol`,`oeste, na direção do Sol`,`norte, perpendicular ao Sol`,`alto, diretamente acima da cabeça`,`chão, próximo aos pés`],
`O arco é centrado no ponto oposto ao Sol (antissolar), a cerca de 42° dele. Com o Sol a oeste, o arco aparece a leste.`],
[`<span class="tb">Ao atravessar uma gota de água, a luz branca se decompõe nas cores do espectro. O índice de refração da água é ligeiramente maior para a luz violeta do que para a vermelha.</span>Conclui-se que, dentro da água,`,
[`a luz vermelha é mais rápida que a violeta, e a violeta sofre maior desvio`,`a luz violeta é mais rápida que a vermelha, e sofre menor desvio`,`todas as cores têm a mesma velocidade, mas frequências diferentes de fora`,`a luz vermelha tem frequência maior que a violeta`,`a luz violeta muda de frequência ao entrar na água`],
`v = c/n: maior n significa menor velocidade. O violeta (n maior) é mais lento e desvia mais. A frequência de cada cor não muda na refração; o vermelho tem frequência menor que o violeta.`],
[`<span class="tb">Um raio de luz passa do ar (n = 1,0) para a água de um açude (n = 4/3) com ângulo de incidência de 53° em relação à normal. Use sen 53° = 0,8 e sen 37° = 0,6.</span>O ângulo de refração dentro da água é`,
[`37°, aproximando-se da normal`,`53°, sem desvio`,`37°, afastando-se da normal`,`90°, rasante à superfície`,`71°, afastando-se da normal`],
`Snell: 1 · 0,8 = (4/3) · sen θ₂, então sen θ₂ = 0,6 e θ₂ = 37°. Como 37° < 53°, a luz se aproxima da normal ao entrar no meio mais refringente.`],
[`<span class="tb">Num dia de verão, chove por alguns minutos ao meio-dia, com o Sol a cerca de 80° de altura. Ninguém vê arco-íris. No fim da tarde, outra chuva produz um arco-íris bonito.</span>A explicação é que`,
[`o arco se forma a cerca de 42° do ponto oposto ao Sol, que ao meio-dia fica muito abaixo do horizonte`,`ao meio-dia a luz do Sol não é branca`,`as gotas evaporam rápido demais ao meio-dia`,`o arco-íris só se forma com a luz avermelhada do entardecer`,`ao meio-dia a refração não acontece`],
`O ponto antissolar fica tão abaixo do horizonte quanto o Sol está acima. Com o Sol a 80°, o arco (raio de 42°) ficaria todo abaixo do horizonte. Com o Sol baixo, parte do círculo aparece no céu.`]]
});
Object.assign(TEO,{
'ladeira':{c:[
`Um corpo a uma altura h tem <b>energia potencial gravitacional</b>, <b>E<sub>p</sub> = m·g·h</b>: é a energia “guardada” pela posição. Em movimento, tem <b>energia cinética</b>, <b>E<sub>c</sub> = m·v²/2</b>. A soma é a <b>energia mecânica</b>: E<sub>m</sub> = E<sub>c</sub> + E<sub>p</sub>. Na descida, a altura diminui e a velocidade aumenta: energia potencial vira cinética.`,
`Se só o peso realiza trabalho (sem atrito nem resistência do ar), a energia mecânica <b>se conserva</b>: m·g·h = m·v²/2, de onde <b>v = √(2·g·h)</b>. A massa se cancela: carroça vazia e carroça carregada chegam com a mesma velocidade. O resultado também não depende do formato da ladeira, só do desnível, porque a força normal é perpendicular ao movimento e não realiza trabalho.`,
`Na vida real há <b>forças dissipativas</b> (atrito, resistência do ar, deformação de pneus), que transformam parte da energia mecânica em energia térmica e sonora. A energia total continua se conservando, mas a mecânica diminui: <b>E<sub>dissipada</sub> = E<sub>m inicial</sub> − E<sub>m final</sub></b>. Em estrada de terra, essa perda é maior que no asfalto.`],
k:`Sem atrito: m·g·h = m·v²/2 → v = √(2gh), independe da massa e do formato da rampa. Com atrito: E<sub>dissipada</sub> = E<sub>inicial</sub> − E<sub>final</sub>.`,
x:[`Uma carroça de 300 kg desce, a partir do repouso, uma ladeira de 5 m de desnível. Qual a velocidade no pé da ladeira sem atrito? Se ela chega a 6 m/s, quanta energia se dissipou? (g = 10 m/s²)`,
`Sem atrito: v = √(2 · 10 · 5) = √100 = 10 m/s (36 km/h).`,
`Energia inicial: E<sub>p</sub> = 300 · 10 · 5 = 15 000 J.`,
`Energia final real: E<sub>c</sub> = 300 · 6²/2 = 5 400 J.`,
`Dissipada: 15 000 − 5 400 = 9 600 J, 64% da energia inicial virou calor e som.`],
d:`Quem desce ladeira de carroça ou de bicicleta sente a velocidade aumentar sozinha: é energia potencial virando cinética. Os freios transformam essa energia em calor (as lonas esquentam). As rampas de fuga em estradas de serra usam areia fofa para dissipar a energia de caminhões sem freio.`,
r:[`Achar que o corpo mais pesado desce mais rápido. Sem atrito, v = √(2gh) não depende da massa.`,
`Usar o comprimento da ladeira no lugar do desnível vertical.`,
`Esquecer que v está ao quadrado na energia cinética: dobrar a velocidade quadruplica a energia.`,
`Dizer que a energia “se perde”. Ela se transforma, principalmente em calor.`],
v:`O Enem adora conservação de energia: montanha-russa, skate, salto com vara, usinas hidrelétricas e gráficos de E<sub>c</sub>, E<sub>p</sub> e E<sub>m</sub>. Vestibulares pedem a energia dissipada, molas (E = k·x²/2) e problemas com loop.`}
});
Object.assign(QN,{
'ladeira':[
[`<span class="tb">Uma carroça parte do repouso no alto de uma ladeira com 5 m de desnível. Despreze atritos e a resistência do ar e use g = 10 m/s².</span>A velocidade da carroça no pé da ladeira é`,
[`10 m/s`,`100 m/s`,`50 m/s`,`5 m/s`,`7 m/s`],
`m·g·h = m·v²/2, então v = √(2·g·h) = √(2 · 10 · 5) = √100 = 10 m/s (36 km/h). 100 é o valor de v², antes da raiz.`],
[`<span class="tb">Duas carroças, uma vazia (150 kg) e outra carregada (450 kg), partem do repouso do alto da mesma ladeira, sem atrito.</span>Ao chegarem ao pé da ladeira,`,
[`têm a mesma velocidade, e a carregada tem o triplo da energia cinética`,`a carregada é três vezes mais rápida`,`a vazia é três vezes mais rápida`,`têm a mesma energia cinética e velocidades diferentes`,`têm a mesma velocidade e a mesma energia cinética`],
`v = √(2gh) não depende da massa: as velocidades são iguais. Mas E<sub>c</sub> = m·v²/2 é proporcional à massa: a carroça de 450 kg tem 3 vezes mais energia cinética.`],
[`<span class="tb">Uma carroça de 300 kg parte do repouso do alto de uma ladeira de 5 m de desnível, numa estrada de terra, e chega embaixo com velocidade de 6 m/s. Use g = 10 m/s².</span>A energia mecânica dissipada na descida foi de`,
[`9 600 J`,`5 400 J`,`15 000 J`,`1 800 J`,`20 400 J`],
`Inicial: E<sub>p</sub> = 300 · 10 · 5 = 15 000 J. Final: E<sub>c</sub> = 300 · 36/2 = 5 400 J. Dissipada: 15 000 − 5 400 = 9 600 J. 1 800 J vem de esquecer o quadrado da velocidade.`],
[`<span class="tb">Um carrinho de rolimã parte do repouso no alto de uma ladeira de 20 m de desnível. Despreze os atritos.</span>A que altura, em relação ao pé da ladeira, a velocidade do carrinho é a metade da velocidade que ele terá lá embaixo?`,
[`15 m`,`10 m`,`5 m`,`12 m`,`17,5 m`],
`Com metade da velocidade final, E<sub>c</sub> é um quarto da energia total (v ao quadrado). Logo, ele desceu só 1/4 do desnível: 20/4 = 5 m. Está, portanto, a 20 − 5 = 15 m de altura. Responder 10 m é supor que v é proporcional à altura descida.`],
[`<span class="tb">Considere um corpo descendo uma rampa a partir do repouso, sem atrito. Os gráficos de energia em função da altura h representam E<sub>p</sub>, E<sub>c</sub> e a energia mecânica E<sub>m</sub>.</span>Durante a descida,`,
[`E<sub>p</sub> diminui, E<sub>c</sub> aumenta na mesma proporção e E<sub>m</sub> permanece constante`,`E<sub>p</sub> e E<sub>c</sub> diminuem, e E<sub>m</sub> diminui`,`E<sub>p</sub> aumenta e E<sub>c</sub> diminui`,`E<sub>m</sub> aumenta, pois a velocidade aumenta`,`E<sub>c</sub> permanece constante e E<sub>p</sub> diminui`],
`Sem forças dissipativas, a energia mecânica se conserva. O que a energia potencial perde, a cinética ganha. Os gráficos de E<sub>p</sub> e E<sub>c</sub> são retas que se cruzam no meio da altura, e E<sub>m</sub> é uma reta horizontal.`]]
});
Object.assign(TEO,{
'catavento':{c:[
`O vento é ar em movimento e tem <b>energia cinética</b>. Num intervalo Δt, a massa de ar que atravessa a área A varrida pelas pás é a de um cilindro de comprimento v·Δt: m = ρ·A·v·Δt. A energia cinética dessa massa é m·v²/2. Dividindo pelo tempo, a <b>potência disponível no vento</b> é <b>P = ½·ρ·A·v³</b>, com ρ ≈ 1,2 kg/m³ e A = π·r² (r é o comprimento da pá).`,
`A potência depende do <b>cubo da velocidade</b>: vento 2 vezes mais forte dá 2³ = <b>8 vezes</b> mais potência. Também é proporcional à área, ou seja, ao <b>quadrado do raio</b>: pás com o dobro do tamanho captam 4 vezes mais. Por isso os aerogeradores modernos são enormes e ficam em lugares de vento forte e constante, como o litoral e as serras do Ceará.`,
`Nenhuma turbina aproveita toda a energia do vento: se aproveitasse, o ar pararia atrás das pás e bloquearia a passagem do vento seguinte. O máximo teórico é o <b>limite de Betz</b>, cerca de 59%. Aerogeradores modernos chegam a 45–50%; cata-ventos de bombeamento, a 15–30%. A potência útil é <b>P<sub>útil</sub> = η·½·ρ·A·v³</b>, e pode ser usada para elevar água: m/Δt = P<sub>útil</sub>/(g·h).`],
k:`P = ½·ρ·A·v³. Dobrar o vento: ×8. Dobrar as pás: ×4. Rendimento máximo teórico: 59% (Betz).`,
x:[`Um cata-vento tem pás de 2 m (raio), rendimento de 30% e vento de 6 m/s. Qual a potência útil? Quantos litros por hora ele eleva a 15 m? (ρ = 1,2 kg/m³, π = 3, g = 10 m/s²)`,
`Área: A = 3 · 2² = 12 m².`,
`Potência do vento: P = 0,5 · 1,2 · 12 · 6³ = 0,5 · 1,2 · 12 · 216 ≈ 1 555 W.`,
`Potência útil: 0,30 · 1 555 ≈ 467 W.`,
`Vazão: m/Δt = 467/(10 · 15) ≈ 3,1 kg/s, cerca de 11 200 L por hora.`],
d:`O cata-vento de ferro, com cauda que o vira para o vento, ainda é comum em fazendas do sertão para puxar água de poços profundos sem energia elétrica. No litoral do Ceará e nas serras, os parques eólicos fizeram do estado um dos maiores produtores de energia eólica do Brasil, com ventos mais fortes justamente no segundo semestre, época seca.`,
r:[`Usar v² em vez de v³ na potência.`,
`Usar o diâmetro no lugar do raio na área.`,
`Achar possível aproveitar 100% da energia do vento.`,
`Achar que dobrar o tamanho das pás dobra a potência. Dobra o raio, quadruplica a área.`],
v:`O Enem cobra matriz energética, vantagens e impactos da energia eólica e a dependência da potência com a velocidade do vento. Vestibulares pedem a dedução de P = ½·ρ·A·v³ e cálculos com rendimento.`}
});
Object.assign(QN,{
'catavento':[
[`<span class="tb">A potência do vento que atravessa as pás de um cata-vento é P = ½·ρ·A·v³. Num sítio, o vento sopra a 6 m/s e as pás têm 2 m de comprimento (raio da área varrida). O rendimento é de 30%. Use ρ = 1,2 kg/m³ e π = 3.</span>A potência útil do cata-vento é mais próxima de`,
[`470 W`,`1 550 W`,`78 W`,`1 870 W`,`47 W`],
`A = 3 · 2² = 12 m². P = 0,5 · 1,2 · 12 · 216 ≈ 1 555 W. Útil: 0,3 · 1 555 ≈ 467 W. Sem o rendimento, 1 555 W; com v² em vez de v³, cerca de 78 W.`],
[`<span class="tb">Num dia, a velocidade média do vento passa de 4 m/s para 8 m/s, sem mudar a densidade do ar.</span>A potência disponível no vento para um mesmo aerogerador fica`,
[`8 vezes maior`,`2 vezes maior`,`4 vezes maior`,`16 vezes maior`,`igual`],
`P é proporcional a v³: (8/4)³ = 2³ = 8. Por isso os parques eólicos ficam em locais de vento forte: pequenas diferenças de velocidade fazem grande diferença na energia.`],
[`<span class="tb">Um fabricante oferece dois modelos de cata-vento com o mesmo rendimento: um com pás de 1,5 m e outro com pás de 3,0 m.</span>Sob o mesmo vento, o modelo maior fornece uma potência`,
[`4 vezes maior`,`2 vezes maior`,`8 vezes maior`,`1,5 vez maior`,`igual`],
`A potência é proporcional à área varrida, A = π·r². Dobrando o raio, a área fica 2² = 4 vezes maior.`],
[`<span class="tb">Um vendedor afirma que seu cata-vento aproveita 85% da energia cinética do vento que atravessa as pás.</span>Essa afirmação deve ser vista com desconfiança, porque`,
[`existe um limite teórico de cerca de 59%: para extrair toda a energia, o ar teria de parar atrás das pás, bloqueando o vento seguinte`,`o vento não tem energia cinética, apenas potencial`,`nenhuma máquina pode ter rendimento acima de 30%`,`a energia do vento é toda transformada em calor`,`o rendimento só depende da cor das pás`],
`O limite de Betz (cerca de 59%) vem do fato de que o ar precisa sair das pás com alguma velocidade para dar passagem ao ar que chega. Turbinas modernas chegam a 45–50%.`],
[`<span class="tb">Um cata-vento fornece 300 W de potência útil para bombear água de um poço até uma caixa 15 m acima. Use g = 10 m/s² e 1 L de água = 1 kg.</span>O volume de água elevado em 1 hora é`,
[`7 200 L`,`2 L`,`120 L`,`72 000 L`,`20 L`],
`Vazão em massa: P/(g·h) = 300/(10 · 15) = 2 kg/s = 2 L/s. Em 3 600 s: 7 200 L. 2 L é a vazão por segundo, não por hora.`]]
});
Object.assign(TEO,{
'bate-estaca':{c:[
`<b>Trabalho</b> é a energia transferida por uma força ao longo de um deslocamento: <b>τ = F·d·cos θ</b>. Quando o bate-estaca levanta o peso, realiza trabalho contra a gravidade e armazena energia potencial: <b>E<sub>p</sub> = m·g·h</b>. Ao soltar, o peso cai e a energia potencial vira cinética. Pouco antes do impacto, sem atrito, <b>v = √(2·g·h)</b>.`,
`Na pancada, o peso e a estaca afundam juntos uma pequena distância d, até parar. O <b>teorema do trabalho e energia</b> diz que o trabalho da força resultante é igual à variação de energia cinética. A força do solo freia o conjunto: <b>F<sub>média</sub>·d = E</b>, ou <b>F = m·g·h/d</b>. Quanto menor a distância de parada, maior a força média. Uma energia de 1 600 J gasta em 4 cm gera força de 40 000 N; gasta em 1 cm, 160 000 N.`,
`A mesma ideia vale para o tempo: pelo <b>teorema do impulso</b>, <b>F·Δt = Δp</b> (variação da quantidade de movimento, p = m·v). Parar em pouco tempo exige força grande. Por isso o bate-estaca precisa de uma pancada seca, enquanto capacetes, airbags, colchões e o joelho que se dobra no salto fazem o contrário: aumentam a distância e o tempo de parada para reduzir a força.`],
k:`E = m·g·h = F<sub>média</sub>·d. Mesma energia, menor distância de parada → maior força. Impulso: F·Δt = Δp.`,
x:[`Um bate-estaca solta um peso de 80 kg de 2,0 m de altura e a estaca afunda 4 cm. Qual a velocidade no impacto e a força média sobre a estaca? (g = 10 m/s²)`,
`Energia potencial: E = 80 · 10 · 2,0 = 1 600 J.`,
`Velocidade no impacto: v = √(2 · 10 · 2,0) = √40 ≈ 6,3 m/s.`,
`Força média: F = E/d = 1 600/0,04 = 40 000 N.`,
`Isso é 50 vezes o peso do bloco (800 N). Se o solo fosse mais duro e a estaca afundasse só 1 cm, a força seria 160 000 N.`],
d:`Fazer cerca com estacas de sabiá ou aroeira exige firmá-las no chão. O bate-estaca manual (um peso que sobe e desce num tubo) ou a marreta fazem esse serviço. A cavadeira, ao contrário, retira terra. Na construção de casas e galpões, o bate-estaca mecânico finca estacas de concreto para as fundações.`,
r:[`Achar que a força do impacto é igual ao peso do bloco. Ela pode ser dezenas de vezes maior.`,
`Esquecer de converter centímetros para metros na distância de parada.`,
`Confundir energia (J) com força (N).`,
`Achar que dobrar a altura dobra a velocidade. Como v = √(2gh), dobrar h multiplica v por √2 ≈ 1,4.`],
v:`O Enem cobra muito o impulso e a força média em colisões: cinto de segurança, airbag, capacete, colchão do salto em altura e a “zona de deformação” dos carros. Vestibulares pedem o teorema do trabalho-energia e o teorema do impulso com números.`}
});
Object.assign(QN,{
'bate-estaca':[
[`<span class="tb">Para fincar as estacas de uma cerca, usa-se um bate-estaca manual: um bloco de 80 kg é erguido a 2,0 m acima do topo da estaca e solto. A cada pancada, a estaca afunda 4 cm no solo. Use g = 10 m/s² e despreze perdas antes do impacto.</span>A força média que o bloco exerce sobre a estaca durante a penetração é`,
[`40 000 N`,`800 N`,`400 N`,`1 600 N`,`4 000 000 N`],
`E = m·g·h = 80 · 10 · 2 = 1 600 J. F·d = E, então F = 1 600/0,04 = 40 000 N. 1 600 é a energia (em J), e não a força. Usar d = 4 (em cm) daria 400 N.`],
[`<span class="tb">O operador de um bate-estaca passa a soltar o bloco de uma altura duas vezes maior. O solo é o mesmo e a força média de resistência do solo é constante.</span>A cada pancada, a estaca passa a afundar`,
[`o dobro do que afundava antes`,`a mesma distância de antes`,`quatro vezes mais`,`metade do que afundava antes`,`√2 vezes mais`],
`A energia m·g·h dobra. Como F<sub>solo</sub>·d = E e a força do solo é constante, a distância d também dobra.`],
[`<span class="tb">Um motociclista cai e bate a cabeça no chão. Com capacete, a parada da cabeça dura cerca de 10 vezes mais tempo do que sem capacete, pois a espuma se deforma.</span>A função física principal do capacete nesse impacto é`,
[`aumentar o tempo de parada, reduzindo a força média sobre a cabeça, já que a variação da quantidade de movimento é a mesma`,`reduzir a variação da quantidade de movimento da cabeça`,`aumentar a velocidade da cabeça antes do impacto`,`transformar a energia cinética em energia potencial`,`diminuir a massa da cabeça`],
`F·Δt = Δp. A cabeça passa da mesma velocidade a zero com ou sem capacete: Δp é o mesmo. Se Δt fica 10 vezes maior, a força média fica cerca de 10 vezes menor.`],
[`<span class="tb">O bloco de um bate-estaca é solto do repouso de uma altura de 1,8 m. Despreze a resistência do ar e use g = 10 m/s².</span>A velocidade do bloco ao atingir a estaca é`,
[`6 m/s`,`36 m/s`,`18 m/s`,`3 m/s`,`9 m/s`],
`v = √(2·g·h) = √(2 · 10 · 1,8) = √36 = 6 m/s. 36 é v², sem a raiz; 18 seria g·h.`],
[`<span class="tb">Uma marreta de 2 kg atinge o topo de uma estaca a 10 m/s e para em 0,01 s.</span>A força média que a marreta exerce sobre a estaca durante a pancada é`,
[`2 000 N`,`20 N`,`200 N`,`0,2 N`,`20 000 N`],
`Δp = m·Δv = 2 · 10 = 20 kg·m/s. F = Δp/Δt = 20/0,01 = 2 000 N. Pela terceira lei, a estaca empurra a marreta com força de mesmo módulo e sentido oposto.`]]
});
Object.assign(TEO,{
'roda-dagua':{c:[
`Numa <b>usina hidrelétrica</b>, a água armazenada no alto (no açude ou na represa) tem energia potencial gravitacional. Ao descer pela tubulação, essa energia vira energia cinética; a água bate nas pás da <b>turbina</b> e a faz girar. A turbina está ligada a um <b>gerador</b>, que transforma rotação em energia elétrica por <b>indução eletromagnética</b> (um ímã girando perto de bobinas).`,
`A potência disponível vem da energia potencial que desce por segundo. Se a vazão volumétrica é Q (m³/s), a massa por segundo é ρ·Q e a potência é ρ·Q·g·h. Com o rendimento η da turbina e do gerador: <b>P = η·ρ·Q·g·h</b>. Para água, ρ = 1 000 kg/m³, e 1 m³/s = 1 000 L/s. Uma vazão de 100 L/s caindo 8 m, com 75% de rendimento, gera 6 kW.`,
`A hidreletricidade é <b>renovável</b>, porque depende do ciclo da água movido pelo Sol, e não emite gases na operação. Mas não é livre de impactos: grandes represas alagam terras, florestas e comunidades, mudam os rios e os peixes, e a vegetação apodrecida no fundo emite metano. Na seca, os reservatórios baixam e a geração cai. <b>Pequenas centrais</b> e microusinas em quedas d’água e sangradouros têm impacto bem menor.`],
k:`P = η·ρ·Q·g·h (Q em m³/s). Energia potencial → cinética → rotação → elétrica (indução).`,
x:[`A sangria de um açude tem vazão de 100 L/s e queda de 8 m. Uma microusina com 75% de rendimento é instalada. Quantas casas com consumo de 150 kWh/mês ela abastece? (g = 10 m/s²)`,
`Vazão: Q = 100 L/s = 0,1 m³/s.`,
`Potência: P = 0,75 · 1 000 · 0,1 · 10 · 8 = 6 000 W = 6 kW.`,
`Energia em 30 dias: 6 kW · 24 h · 30 = 4 320 kWh.`,
`Casas: 4 320/150 = 28,8, ou seja, 28 casas, desde que a sangria corra o mês inteiro.`],
d:`No Ceará, os açudes só sangram nos anos bons de chuva, por isso microusinas no semiárido têm geração irregular. O Brasil tem uma das matrizes elétricas mais renováveis do mundo graças às hidrelétricas, mas as secas recentes obrigaram a ligar termelétricas, mais caras e poluentes, e fizeram a conta de luz subir (bandeira vermelha).`,
r:[`Esquecer de converter L/s para m³/s (divida por 1 000).`,
`Esquecer o rendimento.`,
`Dizer que a hidrelétrica não tem impacto ambiental algum.`,
`Confundir potência (kW) com energia (kWh): a energia depende de quanto tempo a usina funciona.`],
v:`O Enem cobra muito a matriz energética brasileira, as transformações de energia numa usina e os impactos ambientais de hidrelétricas (Belo Monte, Itaipu). Vestibulares pedem P = η·ρ·Q·g·h e a energia gerada num período.`}
});
Object.assign(QN,{
'roda-dagua':[
[`<span class="tb">Na sangria de um açude, a água cai de uma altura de 8 m com vazão de 100 litros por segundo. Uma microusina instalada ali tem rendimento total de 75%. Use g = 10 m/s² e ρ = 1 000 kg/m³.</span>A potência elétrica gerada é`,
[`6 kW`,`8 kW`,`6 000 kW`,`600 W`,`60 kW`],
`P = η·ρ·Q·g·h = 0,75 · 1 000 · 0,1 · 10 · 8 = 6 000 W = 6 kW. Sem o rendimento: 8 kW. Usar Q = 100 (sem converter L para m³) dá 6 000 kW.`],
[`<span class="tb">Uma microusina gera 6 kW continuamente. Na comunidade, cada casa consome em média 150 kWh por mês. Considere um mês de 30 dias.</span>O número máximo de casas que a usina pode abastecer é`,
[`28`,`40`,`1`,`960`,`4`],
`Energia mensal: 6 kW · 24 h · 30 dias = 4 320 kWh. Casas: 4 320/150 = 28,8, ou seja, 28 casas inteiras. Quem usa só 1 dia ou confunde kW com kWh erra o resultado.`],
[`<span class="tb">A matriz elétrica brasileira tem grande participação de hidrelétricas. Considere as afirmações:<br>I. A hidreletricidade é renovável, pois depende do ciclo da água.<br>II. A formação de grandes reservatórios pode alagar áreas de floresta e deslocar comunidades.<br>III. Em períodos de seca prolongada, a geração hidrelétrica pode diminuir.</span>Está correto o que se afirma em`,
[`I, II e III`,`I, apenas`,`I e II, apenas`,`II e III, apenas`,`III, apenas`],
`As três estão corretas. A fonte é renovável, mas tem impactos sociais e ambientais (alagamento, perda de biodiversidade, emissão de metano pela matéria orgânica submersa) e depende do regime de chuvas.`],
[`<span class="tb">Numa microusina instalada num sangradouro, a água desce, gira uma turbina, e um gerador acoplado produz eletricidade.</span>A sequência de transformações de energia é`,
[`potencial gravitacional → cinética da água → cinética de rotação → elétrica`,`elétrica → cinética → potencial gravitacional`,`química → térmica → cinética → elétrica`,`cinética → potencial gravitacional → elétrica → térmica`,`potencial gravitacional → térmica → elétrica`],
`A água no alto tem energia potencial, que vira cinética na queda; ela movimenta a turbina (rotação), e o gerador converte a rotação em energia elétrica por indução eletromagnética. A sequência com etapa térmica descreve uma termelétrica.`],
[`<span class="tb">Deseja-se instalar uma microusina de 10 kW numa queda d’água de 5 m, com rendimento de 80%. Use g = 10 m/s² e ρ = 1 000 kg/m³.</span>A vazão mínima de água necessária é`,
[`250 L/s`,`200 L/s`,`25 L/s`,`2 500 L/s`,`160 L/s`],
`Q = P/(η·ρ·g·h) = 10 000/(0,8 · 1 000 · 10 · 5) = 0,25 m³/s = 250 L/s. Sem o rendimento, 200 L/s. Multiplicar por η em vez de dividir dá 160 L/s.`]]
});
Object.assign(TEO,{
'carroca-jumento':{c:[
`A <b>1ª lei de Newton (inércia)</b> diz que, se a <b>força resultante</b> sobre um corpo é zero, ele mantém seu estado: parado continua parado, em movimento continua em linha reta com velocidade constante. Força não é necessária para manter o movimento; ela é necessária para <b>mudar</b> a velocidade. A carroça só precisa do jumento puxando, em velocidade constante, porque existe atrito para compensar.`,
`A <b>2ª lei</b> diz que a resultante produz aceleração: <b>F<sub>R</sub> = m·a</b>. A resultante é a soma vetorial das forças: na estrada plana, o puxão para frente menos o atrito e a resistência ao rolamento para trás. Com a mesma força, o dobro de massa tem metade da aceleração. A unidade de força, o newton, é exatamente 1 kg·m/s².`,
`A <b>3ª lei (ação e reação)</b> diz que forças sempre aparecem aos pares, com mesmo módulo, mesma direção e sentidos opostos, <b>em corpos diferentes</b>. O jumento puxa a carroça para frente e a carroça puxa o jumento para trás com a mesma força. Então como o conjunto anda? Porque o jumento empurra o chão para trás com os cascos, e o chão empurra o jumento para frente (atrito estático). Se essa força do chão for maior que o atrito total sobre o conjunto, ele acelera. Na areia fofa, o casco escorrega e o chão não consegue empurrar tanto.`],
k:`F<sub>R</sub> = m·a. Resultante zero: parado ou velocidade constante. Ação e reação agem em corpos diferentes e nunca se anulam entre si.`,
x:[`Um jumento puxa uma carroça (com carga, 400 kg) com força de 600 N. O atrito total é de 200 N. Qual a aceleração? Partindo do repouso, qual a velocidade após 5 s?`,
`Resultante: F<sub>R</sub> = 600 − 200 = 400 N.`,
`Aceleração: a = F<sub>R</sub>/m = 400/400 = 1 m/s².`,
`Velocidade: v = a·t = 1 · 5 = 5 m/s (18 km/h).`,
`Se o jumento passar a puxar com 200 N, a resultante será zero e a carroça seguirá a 5 m/s, sem acelerar nem frear.`],
d:`Carroças puxadas por jumentos e burros ainda transportam água, lenha e feira no sertão. Arrancar com carga é o mais difícil (é preciso acelerar e vencer o atrito estático); depois, só é preciso compensar o atrito. Quando a carroça para de repente, a carga “continua” para frente: é a inércia, a mesma do passageiro sem cinto.`,
r:[`Achar que é preciso força resultante para manter a velocidade constante.`,
`Achar que ação e reação se anulam. Elas agem em corpos diferentes.`,
`Achar que a carroça anda porque o jumento puxa mais forte do que a carroça o puxa. As duas forças são iguais; quem empurra o conjunto é o chão.`,
`Esquecer de subtrair o atrito para achar a força resultante.`],
v:`O Enem cobra as três leis em situações do cotidiano: cinto de segurança (inércia), foguetes e caminhada (ação e reação), elevadores e balanças. Vestibulares pedem sistemas de blocos, forças de contato e tração entre corpos ligados.`}
});
Object.assign(QN,{
'carroca-jumento':[
[`<span class="tb">Um jumento puxa uma carroça carregada, de massa total 400 kg, aplicando uma força horizontal de 600 N. As forças de atrito e de resistência ao rolamento somam 200 N.</span>A aceleração da carroça é`,
[`1,0 m/s²`,`1,5 m/s²`,`2,0 m/s²`,`0,5 m/s²`,`200 m/s²`],
`F<sub>R</sub> = 600 − 200 = 400 N. a = 400/400 = 1,0 m/s². Esquecer o atrito dá 1,5 m/s²; somar as forças dá 2,0 m/s².`],
[`<span class="tb">Um estudante argumenta: “pela terceira lei de Newton, a carroça puxa o jumento para trás com a mesma força com que ele a puxa para frente. Então as forças se cancelam e o conjunto nunca poderia sair do lugar.”</span>O erro do raciocínio é que`,
[`ação e reação agem em corpos diferentes; o movimento do conjunto depende das forças externas, como o atrito do chão nos cascos do jumento`,`a força do jumento é sempre maior que a reação da carroça`,`a terceira lei só vale para corpos parados`,`a carroça não exerce força sobre o jumento`,`o peso da carroça empurra o jumento para frente`],
`O par ação-reação jumento↔carroça é interno ao sistema. O que move o conjunto é a força externa do chão sobre os cascos (reação ao empurrão dos cascos no chão), maior que o atrito sobre as rodas.`],
[`<span class="tb">Uma carroça carregada de melancias anda pela estrada quando a roda bate numa pedra e ela para bruscamente. Várias melancias rolam para frente e caem.</span>O fenômeno é explicado principalmente pela`,
[`inércia: as melancias tendem a manter a velocidade que tinham`,`terceira lei: a carroça empurra as melancias para frente`,`força centrífuga produzida pela parada`,`gravidade, que aumenta durante a freada`,`segunda lei: as melancias ganham aceleração para frente`],
`A carroça é freada pela pedra, mas nada freia as melancias imediatamente (o atrito com a carroceria é pequeno). Pela 1ª lei, elas tendem a continuar em movimento e vão para frente em relação à carroça.`],
[`<span class="tb">Numa estrada plana, uma carroça segue em linha reta com velocidade constante de 2 m/s. O atrito total sobre ela é de 250 N.</span>A força com que o jumento puxa a carroça é`,
[`250 N`,`maior que 250 N, para manter o movimento`,`zero, pois a carroça já está em movimento`,`500 N`,`menor que 250 N`],
`Velocidade constante significa aceleração nula e, pela 1ª e 2ª leis, resultante nula. Logo, o puxão equilibra o atrito: 250 N.`],
[`<span class="tb">Uma carroça parte do repouso e acelera uniformemente com 0,5 m/s² durante 10 s, numa estrada reta.</span>Ao final desses 10 s, a velocidade e a distância percorrida são, respectivamente,`,
[`5 m/s e 25 m`,`5 m/s e 50 m`,`50 m/s e 25 m`,`0,5 m/s e 5 m`,`10 m/s e 50 m`],
`v = a·t = 0,5 · 10 = 5 m/s. d = a·t²/2 = 0,5 · 100/2 = 25 m. Calcular d = v·t (50 m) seria considerar a velocidade final durante todo o percurso.`]]
});
Object.assign(TEO,{
'rampa':{c:[
`Num <b>plano inclinado</b> de ângulo θ, convém decompor o peso em duas componentes: uma <b>paralela</b> à rampa, <b>P<sub>x</sub> = P·sen θ</b>, que puxa o corpo rampa abaixo, e uma <b>perpendicular</b>, <b>P<sub>y</sub> = P·cos θ</b>, que aperta o corpo contra a rampa. A rampa responde com a força <b>normal</b>, N = P·cos θ, menor que o peso.`,
`Para subir a saca com velocidade constante, a força ao longo da rampa precisa equilibrar P·sen θ e o atrito, que vale μ·N = μ·P·cos θ e aponta contra o movimento: <b>F = P·sen θ + μ·P·cos θ</b>. Sem atrito, F = P·sen θ. Numa rampa de 30° (sen 30° = 0,5), basta metade do peso. Também é útil saber que sen θ = altura/comprimento da rampa.`,
`A rampa é uma <b>máquina simples</b>: diminui a força, mas aumenta o caminho. Sem atrito, o trabalho para subir a saca pela rampa (F·L = P·sen θ·L = P·h) é o mesmo que para erguê-la na vertical. Com atrito, gasta-se um pouco mais. Se a saca for solta numa rampa sem atrito, desce com aceleração <b>a = g·sen θ</b>.`],
k:`P<sub>x</sub> = P·sen θ (sen θ = h/L), N = P·cos θ. Subir com v constante: F = P·sen θ + μ·P·cos θ.`,
x:[`Uma saca de 60 kg é empurrada para cima de uma rampa de 30°, com velocidade constante. Qual a força sem atrito? E com μ = 0,2? (g = 10 m/s², cos 30° ≈ 0,87)`,
`Peso: P = 60 · 10 = 600 N.`,
`Sem atrito: F = 600 · sen 30° = 600 · 0,5 = 300 N.`,
`Normal: N = 600 · 0,87 = 522 N; atrito: 0,2 · 522 ≈ 104 N.`,
`Com atrito: F ≈ 300 + 104 = 404 N, ainda bem menos que os 600 N para erguer na vertical.`],
d:`Na hora de carregar o caminhão com sacas de milho ou feijão, uma tábua apoiada na carroceria vira rampa. Rampas de acessibilidade têm inclinação máxima de cerca de 8% (pela norma brasileira) justamente para que a força necessária seja pequena. Ladeiras muito íngremes cansam o jumento e a bicicleta pela mesma razão.`,
r:[`Trocar seno por cosseno: a componente que puxa a saca rampa abaixo é P·sen θ.`,
`Achar que a normal é sempre igual ao peso. No plano inclinado, N = P·cos θ.`,
`Calcular o atrito com o peso inteiro (μ·P) em vez de μ·P·cos θ.`,
`Achar que a rampa economiza trabalho. Ela só reduz a força.`],
v:`O Enem cobra a rampa como máquina simples, acessibilidade e escadas rolantes. Vestibulares pedem decomposição de forças, atrito no plano inclinado, aceleração g·sen θ e o ângulo em que o bloco começa a escorregar (tg θ = μ<sub>e</sub>).`}
});
Object.assign(QN,{
'rampa':[
[`<span class="tb">Para colocar uma saca de feijão de 60 kg num caminhão, dois agricultores a empurram rampa acima, numa tábua inclinada 30° com a horizontal, com velocidade constante. Despreze o atrito. Use g = 10 m/s² e sen 30° = 0,5.</span>A força paralela à rampa que eles precisam fazer é`,
[`300 N`,`600 N`,`520 N`,`30 N`,`1 200 N`],
`F = P·sen θ = 600 · 0,5 = 300 N. 520 N seria P·cos θ (a componente perpendicular). 600 N é o peso inteiro, necessário para erguer na vertical.`],
[`<span class="tb">A mesma saca de 60 kg sobe agora uma rampa de 30° com coeficiente de atrito cinético 0,2, com velocidade constante. Use g = 10 m/s², sen 30° = 0,5 e cos 30° = 0,87.</span>A força paralela à rampa necessária é aproximadamente`,
[`404 N`,`300 N`,`420 N`,`196 N`,`120 N`],
`P·sen θ = 300 N. Atrito: μ·P·cos θ = 0,2 · 600 · 0,87 ≈ 104 N. Total: 404 N. Usar μ·P (120 N) dá 420 N; subtrair o atrito dá 196 N.`],
[`<span class="tb">Uma caixa de 40 kg precisa ser levada até uma plataforma 1,0 m acima do chão. Compare: (1) erguê-la verticalmente; (2) empurrá-la por uma rampa sem atrito de 4,0 m de comprimento. Use g = 10 m/s².</span>Sobre as duas formas, é correto afirmar que`,
[`na rampa a força é 4 vezes menor, mas o trabalho realizado é o mesmo, 400 J`,`na rampa a força e o trabalho são 4 vezes menores`,`na rampa a força é menor e o trabalho é 4 vezes maior`,`as forças são iguais, mas o trabalho na rampa é maior`,`erguer na vertical exige menos trabalho`],
`Vertical: F = 400 N, τ = 400 · 1 = 400 J. Rampa: sen θ = 1/4, F = 100 N, τ = 100 · 4 = 400 J. Sem atrito, o trabalho depende só do desnível.`],
[`<span class="tb">Uma tábua de 3,0 m de comprimento é apoiada na carroceria de uma caminhonete, a 1,2 m de altura do chão. Por ela, sobe-se uma saca de 50 kg com velocidade constante. Despreze o atrito e use g = 10 m/s².</span>A força necessária, paralela à tábua, é`,
[`200 N`,`500 N`,`1 250 N`,`120 N`,`20 N`],
`sen θ = altura/comprimento = 1,2/3,0 = 0,4. F = P·sen θ = 500 · 0,4 = 200 N.`],
[`<span class="tb">Uma saca de 50 kg está parada sobre uma balança de banheiro que foi colocada numa rampa inclinada de 37° (cos 37° = 0,8). Use g = 10 m/s².</span>A balança, que mede a força perpendicular à sua superfície, indica o equivalente a`,
[`40 kg (400 N)`,`50 kg (500 N)`,`30 kg (300 N)`,`62,5 kg (625 N)`,`0 kg`],
`A balança mede a normal: N = P·cos θ = 500 · 0,8 = 400 N, equivalente a 40 kg. A componente paralela (P·sen 37° = 300 N) é equilibrada pelo atrito e não aparece na balança.`]]
});
Object.assign(TEO,{
'roldanas':{c:[
`Numa corda ideal (sem massa e inextensível), a <b>tração</b> T é a mesma em todos os pontos. Uma <b>roldana fixa</b> (presa no teto ou no cavalete do poço) só muda a direção da força: para erguer um balde de peso P com velocidade constante, puxa-se com F = P. A vantagem é poder puxar para baixo, usando o próprio peso do corpo.`,
`Uma <b>roldana móvel</b> sobe junto com a carga e fica pendurada por <b>dois trechos</b> de corda. Cada trecho puxa com T, então 2T = P e T = P/2. Associando n roldanas móveis em série (<b>talha exponencial</b>), cada uma divide a força por 2: <b>F = P/2ⁿ</b>. Em outras talhas, conte quantos trechos de corda sustentam a carga: a força é o peso dividido por esse número.`,
`A energia se conserva: se a força fica 2ⁿ vezes menor, a corda puxada fica <b>2ⁿ vezes maior</b> que a subida da carga. Sem atrito, o trabalho de quem puxa (F·d) é igual ao ganho de energia potencial da carga (P·h). Na prática, o atrito nos eixos e o peso das roldanas móveis aumentam um pouco a força necessária.`],
k:`Roldana fixa: F = P (muda a direção). n roldanas móveis: F = P/2ⁿ e corda puxada = 2ⁿ·h. Trabalho igual.`,
x:[`Um balde com água tem 40 kg e está a 12 m de profundidade. Com duas roldanas móveis e uma fixa, qual a força para subir o balde com velocidade constante? E quanta corda se puxa? (g = 10 m/s²)`,
`Peso: P = 40 · 10 = 400 N.`,
`Com n = 2: F = 400/2² = 400/4 = 100 N.`,
`Corda puxada: 4 · 12 = 48 m.`,
`Trabalho: 100 · 48 = 4 800 J = 400 · 12 (energia potencial ganha). A roldana fixa só deixa puxar para baixo.`],
d:`Na cacimba e no poço amazonas, a roldana com a corda (a “carretilha”) é usada há séculos. Em obras, talhas com várias roldanas sobem material para a laje. Caminhões-guincho e guindastes usam o mesmo princípio, com cabos de aço passando por muitas polias.`,
r:[`Achar que a roldana fixa reduz a força. Ela só muda a direção.`,
`Usar F = P/(2n) em vez de P/2ⁿ na talha exponencial.`,
`Esquecer que se puxa mais corda: a força diminui, mas o deslocamento aumenta.`,
`Esquecer o peso da roldana móvel, quando o enunciado o fornece.`],
v:`O Enem cobra máquinas simples (roldanas, alavancas, rampas) e a ideia de que elas não economizam energia. Vestibulares pedem sistemas de polias com contagem de trechos de corda, blocos ligados por fios e a aceleração do sistema (máquina de Atwood).`}
});
Object.assign(QN,{
'roldanas':[
[`<span class="tb">Para tirar água de um poço, um agricultor monta um sistema com uma roldana fixa e duas roldanas móveis associadas em série. O balde cheio tem massa de 40 kg. Despreze atritos, a massa das roldanas e da corda. Use g = 10 m/s².</span>A força que ele precisa fazer para subir o balde com velocidade constante é`,
[`100 N`,`200 N`,`400 N`,`133 N`,`50 N`],
`Cada roldana móvel divide a força por 2: F = 400/2² = 100 N. 200 N corresponderia a uma só roldana móvel; 400 N, só à roldana fixa.`],
[`<span class="tb">Num poço, o balde sobe por uma corda que passa por uma única roldana fixa no alto do cavalete.</span>Em relação a erguer o balde puxando a corda diretamente para cima, a roldana fixa`,
[`não reduz a força necessária, mas permite puxar para baixo, usando o peso do próprio corpo`,`reduz a força necessária à metade`,`reduz o trabalho necessário à metade`,`dobra a força necessária`,`elimina a necessidade de força`],
`Na roldana fixa, a tração nos dois lados é a mesma: F = P. A vantagem é mudar a direção da força.`],
[`<span class="tb">Com uma talha de duas roldanas móveis, um balde é erguido do fundo de um poço de 12 m até a boca.</span>O comprimento de corda que o agricultor precisa puxar é`,
[`48 m`,`12 m`,`24 m`,`3 m`,`6 m`],
`A força cai 2² = 4 vezes, então o deslocamento da mão é 4 vezes maior: 4 · 12 = 48 m. Força × deslocamento é o mesmo dos dois lados.`],
[`<span class="tb">Um balde de 400 N é erguido 12 m, com velocidade constante, de duas formas: (1) puxando direto com uma roldana fixa; (2) com uma talha de duas roldanas móveis. Despreze atritos.</span>Os trabalhos realizados pela pessoa nos casos (1) e (2) são, respectivamente,`,
[`4 800 J e 4 800 J`,`4 800 J e 1 200 J`,`4 800 J e 19 200 J`,`1 200 J e 4 800 J`,`400 J e 100 J`],
`Caso 1: 400 N · 12 m = 4 800 J. Caso 2: 100 N · 48 m = 4 800 J. A talha reduz a força, não o trabalho.`],
[`<span class="tb">Uma carga de 18 kg é erguida com uma única roldana móvel de 2 kg, sustentada por dois trechos de corda; a corda passa ainda por uma roldana fixa. Use g = 10 m/s² e despreze atritos.</span>A força necessária para subir a carga com velocidade constante é`,
[`100 N`,`90 N`,`180 N`,`200 N`,`110 N`],
`A roldana móvel sobe junto com a carga: peso total = (18 + 2) · 10 = 200 N, sustentado por dois trechos. F = 200/2 = 100 N. Esquecer o peso da roldana dá 90 N.`]]
});
Object.assign(TEO,{
'arrastar-saca':{c:[
`O <b>atrito</b> surge quando duas superfícies estão em contato e uma tende a deslizar ou desliza sobre a outra. Ele vem das pequenas irregularidades e das forças de adesão entre as superfícies e sempre se opõe ao deslizamento (ou à tendência de deslizar). Seu valor máximo depende de quão forte as superfícies são apertadas uma contra a outra, a força <b>normal N</b>, e do tipo de superfície, o <b>coeficiente de atrito μ</b>.`,
`Enquanto a saca está parada, age o <b>atrito estático</b>, que se ajusta: se você puxa com 100 N e ela não se mexe, o atrito vale 100 N; se puxa com 200 N, vale 200 N. Isso continua até o <b>limite</b> <b>F<sub>e,máx</sub> = μ<sub>e</sub>·N</b>. Quando a força passa desse valor, a saca começa a deslizar e passa a agir o <b>atrito cinético</b>, constante, <b>F<sub>c</sub> = μ<sub>c</sub>·N</b>, com μ<sub>c</sub> geralmente menor que μ<sub>e</sub>. Por isso arrancar é mais difícil do que manter o movimento.`,
`No chão plano, com força horizontal, N = P = m·g. Se a corda for puxada inclinada para cima, parte da força alivia o apoio: N = P − F·sen θ, e o atrito diminui. O atrito, em boa aproximação, <b>não depende da área</b> de contato: a saca deitada ou em pé exige a mesma força. Lona plástica ou um caminho molhado têm μ menor que a terra batida.`],
k:`Parada: atrito estático = força aplicada, até μ<sub>e</sub>·N. Deslizando: atrito cinético = μ<sub>c</sub>·N (constante e menor).`,
x:[`Uma saca de 50 kg está no chão de terra (μ<sub>e</sub> = 0,6; μ<sub>c</sub> = 0,4). Qual o atrito se ela for puxada com 200 N? Qual a força para arrancar e para mantê-la em velocidade constante? (g = 10 m/s²)`,
`Normal: N = 50 · 10 = 500 N. Atrito estático máximo: 0,6 · 500 = 300 N.`,
`Com 200 N (menor que 300 N), a saca não se move, e o atrito estático vale 200 N.`,
`Para arrancar: mais de 300 N. Depois que desliza, o atrito cai para 0,4 · 500 = 200 N.`,
`Em velocidade constante, basta 200 N. Se continuar puxando com 300 N, ela acelera: a = (300 − 200)/50 = 2 m/s².`],
d:`Arrastar sacas, troncos e caixas faz parte do trabalho rural. Puxar a corda inclinada para cima, colocar a carga sobre uma lona ou molhar o chão reduzem o esforço. O atrito também é útil: sem ele, o calçado escorregaria, o pneu patinaria e o nó da corda não seguraria.`,
r:[`Achar que o atrito estático é sempre μ<sub>e</sub>·N. Esse é só o valor máximo.`,
`Achar que, se a saca está parada, a força aplicada é maior que o atrito.`,
`Usar μ<sub>e</sub> para a saca já em movimento.`,
`Achar que aumentar a área de contato aumenta o atrito.`],
v:`O Enem cobra atrito em freios ABS, pneus, calçados e na caminhada (atrito estático para frente). Vestibulares pedem gráficos de atrito × força aplicada (subida até o máximo e queda para o cinético), blocos puxados com fio inclinado e plano inclinado com atrito.`}
});
Object.assign(QN,{
'arrastar-saca':[
[`<span class="tb">Uma saca de milho de 50 kg está em repouso no chão de terra batida. Os coeficientes de atrito são μ<sub>e</sub> = 0,6 (estático) e μ<sub>c</sub> = 0,4 (cinético). Um trabalhador a puxa horizontalmente com 250 N. Use g = 10 m/s².</span>Nessa situação, a força de atrito sobre a saca vale`,
[`250 N, e a saca permanece parada`,`300 N, e a saca permanece parada`,`200 N, e a saca se move com aceleração`,`0 N, pois a saca está parada`,`250 N, e a saca se move com velocidade constante`],
`Atrito estático máximo: 0,6 · 500 = 300 N. Como 250 N < 300 N, a saca não desliza e o atrito estático se iguala à força aplicada: 250 N. Ele só vale 300 N na iminência de deslizar.`],
[`<span class="tb">A mesma saca de 50 kg (μ<sub>e</sub> = 0,6 e μ<sub>c</sub> = 0,4) precisa ser arrastada por 20 m. Use g = 10 m/s².</span>A força horizontal mínima para tirar a saca do lugar e a força para mantê-la deslizando com velocidade constante são, respectivamente,`,
[`pouco mais de 300 N e 200 N`,`200 N e 300 N`,`300 N e 300 N`,`500 N e 500 N`,`30 N e 20 N`],
`Arrancar exige superar μ<sub>e</sub>·N = 300 N. Em movimento, o atrito cinético é μ<sub>c</sub>·N = 200 N, e velocidade constante exige força igual ao atrito.`],
[`<span class="tb">Um homem arrasta um tronco com uma corda. Primeiro puxa a corda na horizontal; depois, com a mesma intensidade de força, puxa a corda inclinada para cima.</span>Puxar com a corda inclinada para cima pode facilitar o arraste porque`,
[`a componente vertical da força diminui a normal e, com isso, a força de atrito`,`o atrito passa a apontar para frente`,`o peso do tronco diminui`,`o coeficiente de atrito aumenta`,`a área de contato com o chão aumenta`],
`Com a corda inclinada, N = P − F·sen θ. A normal menor reduz o atrito (μ·N). Em compensação, só a componente F·cos θ puxa para frente; para ângulos moderados, o ganho compensa.`],
[`<span class="tb">Uma caixa de madeira em forma de tijolo é arrastada sobre o mesmo piso de duas formas: apoiada na face maior e apoiada na face menor.</span>Desprezando outros efeitos, a força de atrito cinético nas duas situações é`,
[`a mesma, pois depende da normal e do coeficiente de atrito, e não da área de contato`,`maior quando apoiada na face maior, pois há mais área em contato`,`maior quando apoiada na face menor, pois a pressão é maior`,`nula na face menor`,`metade na face maior`],
`F<sub>c</sub> = μ<sub>c</sub>·N. A normal é igual ao peso nas duas posições, e μ depende dos materiais. A área não entra no modelo de atrito usado no ensino médio.`],
[`<span class="tb">Uma saca de 50 kg já está deslizando no chão (μ<sub>c</sub> = 0,4) quando o trabalhador passa a puxá-la horizontalmente com 300 N. Use g = 10 m/s².</span>A aceleração da saca é`,
[`2 m/s²`,`6 m/s²`,`0 m/s²`,`4 m/s²`,`1,2 m/s²`],
`Atrito cinético: 0,4 · 500 = 200 N. Resultante: 300 − 200 = 100 N. a = 100/50 = 2 m/s². Esquecer o atrito dá 6 m/s².`]]
});
Object.assign(TEO,{
'balanco':{c:[
`Um <b>pêndulo simples</b> é uma massa presa a um fio que oscila em torno da posição de equilíbrio. Quando afastado, o peso tem uma componente que o puxa de volta: é uma <b>força restauradora</b>. Para ângulos pequenos (até uns 15°), o movimento é um <b>movimento harmônico simples</b>, com período <b>T = 2π·√(L/g)</b>.`,
`Repare no que <b>não</b> aparece na fórmula: a massa e a amplitude. Uma criança e um adulto no mesmo balanço oscilam com o mesmo período (o que Galileu observou com os lustres da catedral). O período depende só do <b>comprimento</b> e da gravidade: corda 4 vezes mais longa, período 2 vezes maior. A frequência é f = 1/T. Na Lua, com g seis vezes menor, o mesmo balanço oscilaria cerca de 2,4 vezes mais devagar.`,
`Todo sistema que oscila tem uma <b>frequência natural</b>. Se recebe empurrões periódicos com essa mesma frequência (ou num ritmo que acompanha a oscilação, como um empurrão a cada duas idas e voltas), a energia se acumula e a amplitude cresce muito: é a <b>ressonância</b>. Empurrões fora do ritmo ora ajudam, ora atrapalham. A ressonância explica o balanço que vai cada vez mais alto, a taça que quebra com a voz, pontes que balançam com o vento ou com tropas marchando e o sintonizador de rádio.`],
k:`T = 2π·√(L/g): não depende da massa nem da amplitude (para ângulos pequenos). Empurrões no ritmo da frequência natural → ressonância.`,
x:[`Um balanço de pneu tem corda de 2,5 m. Qual o período? A cada quanto tempo convém empurrar? (g = 10 m/s², π = 3,14)`,
`T = 2π·√(2,5/10) = 6,28 · √0,25 = 6,28 · 0,5 = 3,14 s.`,
`Frequência: f = 1/3,14 ≈ 0,32 Hz.`,
`Para ressonância, empurre a cada 3,14 s (ou a cada 6,28 s, uma vez a cada duas oscilações).`,
`Com uma corda de 10 m (4 vezes maior), o período dobraria: 6,28 s.`],
d:`O balanço de pneu pendurado no galho do cajueiro ou da mangueira é um pêndulo. Quem empurra aprende sozinho o ritmo certo. Relógios de pêndulo antigos usavam o período fixo para marcar o tempo; ajustar o comprimento do pêndulo adiantava ou atrasava o relógio.`,
r:[`Achar que uma pessoa mais pesada balança mais devagar.`,
`Achar que dobrar o comprimento dobra o período. Dobra só com L 4 vezes maior.`,
`Confundir período (tempo de uma oscilação) com frequência (oscilações por segundo).`,
`Achar que qualquer empurrão aumenta a amplitude. Fora do ritmo, ele pode frear o balanço.`],
v:`O Enem cobra ressonância (ponte de Tacoma, taça quebrando, micro-ondas, sintonia de rádio) e a relação período × comprimento em relógios de pêndulo. Vestibulares pedem T = 2π√(L/g), sistemas massa-mola (T = 2π√(m/k)) e a conservação de energia no pêndulo.`}
});
Object.assign(QN,{
'balanco':[
[`<span class="tb">Um balanço de pneu está preso a um galho por uma corda de 2,5 m. Ele oscila com pequena amplitude. Use g = 10 m/s² e π = 3,14.</span>O período de oscilação do balanço é aproximadamente`,
[`3,1 s`,`1,6 s`,`6,3 s`,`0,5 s`,`9,9 s`],
`T = 2π·√(L/g) = 6,28 · √0,25 = 6,28 · 0,5 ≈ 3,1 s. Esquecer o fator 2 de 2π, ou a raiz quadrada, leva a cerca de 1,6 s; esquecer de dividir por g dá 9,9 s; 0,5 s é apenas o valor da raiz.`],
[`<span class="tb">No mesmo balanço, primeiro uma criança de 20 kg balança com pequena amplitude; depois, um adulto de 70 kg, também com pequena amplitude.</span>Comparando os períodos, o do adulto é`,
[`igual ao da criança`,`3,5 vezes maior`,`3,5 vezes menor`,`√3,5 vezes maior`,`√3,5 vezes menor`],
`O período do pêndulo simples, T = 2π√(L/g), não depende da massa. Na prática, se o adulto sentar e mudar a posição do centro de massa, L muda um pouco, mas o modelo prevê períodos iguais.`],
[`<span class="tb">Um menino troca a corda de 1 m do seu balanço por outra de 4 m.</span>O período do balanço passa a ser`,
[`o dobro do anterior`,`quatro vezes maior`,`a metade do anterior`,`dezesseis vezes maior`,`igual ao anterior`],
`T é proporcional a √L. Com L 4 vezes maior, T fica √4 = 2 vezes maior.`],
[`<span class="tb">Um balanço tem período natural de 2 s. Uma pessoa pode empurrá-lo sempre no mesmo ponto, em intervalos regulares de 2 s, 3 s ou 4 s.</span>A amplitude aumenta continuamente quando o intervalo entre os empurrões é de`,
[`2 s ou 4 s`,`apenas 3 s`,`2 s, 3 s ou 4 s`,`apenas 4 s`,`qualquer intervalo menor que 2 s`],
`Com 2 s, cada empurrão coincide com o mesmo ponto da oscilação (ressonância). Com 4 s, também, uma vez a cada duas oscilações. Com 3 s, os empurrões caem alternadamente a favor e contra o movimento.`],
[`<span class="tb">Pontes e passarelas têm frequências naturais de vibração. Por isso, tropas são orientadas a “quebrar o passo” ao atravessar pontes, em vez de marchar em ritmo.</span>Essa orientação busca evitar`,
[`a ressonância, que poderia ampliar muito as oscilações da ponte`,`o efeito Doppler das botas`,`a difração do som dos passos`,`o aumento do peso dos soldados`,`a refração das ondas na estrutura`],
`Se o ritmo da marcha coincidir com uma frequência natural da ponte, cada passo injeta energia em fase e a amplitude cresce, podendo danificar a estrutura. Passos fora de sincronia não acumulam energia.`]]
});
Object.assign(TEO,{
'duas-pedras':{c:[
`Quando duas ondas passam pelo mesmo ponto ao mesmo tempo, os deslocamentos se somam: é o <b>princípio da superposição</b>. Depois do encontro, cada onda segue como se nada tivesse acontecido. Se uma crista encontra outra crista, a soma dá uma crista maior: <b>interferência construtiva</b>. Se uma crista encontra um vale de mesma amplitude, os deslocamentos se cancelam: <b>interferência destrutiva</b>.`,
`Com duas fontes iguais e em fase (duas pedras jogadas juntas, dois batedores no mesmo ritmo), o que decide é a <b>diferença de caminho</b> Δ = |d₁ − d₂| entre o ponto e cada fonte. Se Δ for um número inteiro de comprimentos de onda (0, λ, 2λ...), as ondas chegam em fase: construtiva. Se Δ for um número ímpar de meios comprimentos (λ/2, 3λ/2...), chegam em oposição: destrutiva. Na água, isso forma faixas alternadas de água agitada e água quase parada.`,
`Para uma tela (ou margem) distante D das fontes, separadas por d, a distância entre faixas brilhantes vizinhas é <b>Δy ≈ λ·D/d</b>. Foi com essa ideia, usando duas fendas iluminadas, que Thomas Young mostrou em 1801 que a luz é uma onda. A interferência também explica as cores de bolhas de sabão e manchas de óleo, e os fones com cancelamento de ruído, que emitem uma onda oposta ao barulho.`],
k:`Δ = nλ → construtiva; Δ = (n + ½)λ → destrutiva (fontes em fase). Espaçamento das faixas: Δy ≈ λ·D/d.`,
x:[`Duas pedras caem juntas no açude, a 1 m uma da outra, gerando ondas de λ = 0,5 m. Um ponto P está a 3,0 m de uma e a 4,0 m da outra; um ponto Q, a 3,0 m e 3,75 m. O que ocorre em cada um?`,
`Em P: Δ = 4,0 − 3,0 = 1,0 m = 2λ: interferência construtiva, a água agita muito.`,
`Em Q: Δ = 3,75 − 3,0 = 0,75 m = 1,5λ: interferência destrutiva, a água quase não se mexe.`,
`Na margem a 4 m, as faixas agitadas ficam separadas por Δy ≈ 0,5 · 4/1 = 2 m.`,
`Se as pedras ficassem mais afastadas (d maior), as faixas ficariam mais próximas.`],
d:`Ao jogar duas pedras no açude, aparecem linhas de água calma entre as ondas: são os pontos de interferência destrutiva. Num show com duas caixas de som, há lugares em que o som de certas notas fica mais fraco pelo mesmo motivo. O brilho colorido de uma mancha de óleo numa poça é interferência da luz em uma película fina.`,
r:[`Achar que, depois de se encontrarem, as ondas se destroem para sempre. Elas seguem normalmente.`,
`Usar a distância a uma só fonte em vez da diferença de caminho.`,
`Achar que interferência destrutiva destrói energia. A energia é redistribuída para os pontos construtivos.`,
`Confundir interferência (soma de duas ondas) com difração (onda contornando obstáculo).`],
v:`O Enem cobra interferência em fones com cancelamento de ruído, bolhas de sabão, CDs e na experiência de Young como prova da natureza ondulatória da luz. Vestibulares pedem diferença de caminho e Δy = λD/d.`}
});
Object.assign(QN,{
'duas-pedras':[
[`<span class="tb">Duas crianças batem com varetas na água do açude no mesmo ritmo e ao mesmo tempo, produzindo ondas idênticas com comprimento de onda de 0,5 m. Um sapo boia num ponto que está a 3,0 m de uma criança e a 4,0 m da outra.</span>No ponto onde está o sapo, ocorre`,
[`interferência construtiva, pois a diferença de caminho equivale a 2 comprimentos de onda`,`interferência destrutiva, pois a diferença de caminho é 1,0 m`,`interferência destrutiva, pois a diferença de caminho equivale a meio comprimento de onda`,`difração, pois o sapo é um obstáculo`,`interferência construtiva, pois o sapo está mais perto de uma das fontes`],
`Δ = 4,0 − 3,0 = 1,0 m = 2 · 0,5 m = 2λ, um número inteiro de comprimentos de onda. As ondas chegam em fase: interferência construtiva.`],
[`<span class="tb">Nas mesmas condições (fontes em fase, λ = 0,5 m), outro ponto do açude está a 2,0 m de uma fonte e a 3,25 m da outra.</span>Nesse ponto, a água`,
[`fica praticamente parada, por interferência destrutiva`,`agita o dobro, por interferência construtiva`,`agita normalmente, sem interferência`,`agita quatro vezes mais`,`forma uma onda estacionária com o dobro do comprimento`],
`Δ = 3,25 − 2,0 = 1,25 m = 2,5λ (número ímpar de meios comprimentos de onda). Crista de uma chega com vale da outra: interferência destrutiva.`],
[`<span class="tb">Duas ondas de mesma frequência se encontram num ponto. Uma tem amplitude de 3 cm e a outra de 2 cm.</span>Os valores possíveis da amplitude resultante, nos casos de interferência totalmente construtiva e totalmente destrutiva, são, respectivamente,`,
[`5 cm e 1 cm`,`5 cm e 0 cm`,`6 cm e 0 cm`,`3 cm e 2 cm`,`13 cm e 1 cm`],
`Construtiva: 3 + 2 = 5 cm. Destrutiva: 3 − 2 = 1 cm. O cancelamento total só ocorre com amplitudes iguais.`],
[`<span class="tb">Alguns fones de ouvido usados por operadores de máquinas têm um microfone que capta o ruído externo e um circuito que emite, pelo próprio fone, um som que reduz o barulho percebido.</span>O som emitido pelo fone deve ter`,
[`a mesma frequência e amplitude do ruído, mas em oposição de fase, produzindo interferência destrutiva`,`frequência muito maior que a do ruído, produzindo difração`,`a mesma fase do ruído, produzindo interferência construtiva`,`frequência menor, provocando efeito Doppler`,`amplitude nula, absorvendo o ruído`],
`Uma onda igual e invertida (crista onde o ruído tem vale) cancela o som por interferência destrutiva. É o princípio do cancelamento ativo de ruído.`],
[`<span class="tb">Duas fontes em fase, separadas por 1,0 m, produzem ondas de 0,5 m de comprimento de onda na superfície do açude. Na margem, a 4,0 m das fontes, aparecem faixas alternadas de água agitada e calma. Use Δy ≈ λ·D/d.</span>A distância entre duas faixas agitadas vizinhas na margem é`,
[`2,0 m`,`0,125 m`,`8,0 m`,`0,5 m`,`1,0 m`],
`Δy = λ·D/d = 0,5 · 4,0/1,0 = 2,0 m. Inverter D e d dá 0,125 m.`]]
});
Object.assign(TEO,{
'difracao':{c:[
`<b>Difração</b> é a capacidade de uma onda de contornar obstáculos e de se espalhar ao passar por uma abertura. Pelo <b>princípio de Huygens</b>, cada ponto de uma frente de onda funciona como fonte de novas ondinhas; nas bordas de uma abertura, essas ondinhas se espalham para os lados, “dobrando a esquina”.`,
`A difração é <b>intensa</b> quando o comprimento de onda é <b>comparável ou maior</b> que o tamanho da abertura ou do obstáculo, e <b>fraca</b> quando é muito menor. O som tem comprimentos de onda entre cerca de 1,7 cm (20 000 Hz) e 17 m (20 Hz), parecidos com portas, muros e porteiras: por isso o som contorna o muro do curral e ouvimos alguém que não vemos. A luz visível tem λ entre 400 e 700 nanômetros (menos de um milésimo de milímetro), então a sombra de um muro é bem nítida.`,
`Entre os sons, os <b>graves</b> (λ maior) difratam mais que os <b>agudos</b>: atrás de uma casa, ouvimos mais a batida grave do paredão de som do que a voz do cantor. Pelo mesmo motivo, as ondas de rádio AM contornam morros melhor que as de FM. A difração da luz só aparece com aberturas muito pequenas (fendas finas, fios de cabelo, as trilhas de um CD).`],
k:`Difração forte quando λ ≈ tamanho do obstáculo ou maior. Som (λ de cm a m) difrata no dia a dia; luz (λ ≈ 0,5 μm), quase não. Grave difrata mais que agudo.`,
x:[`Uma vaca muge com frequência de 170 Hz atrás de uma porteira de 1 m de largura. O som se espalha muito ao passar? E um assobio de 3 400 Hz? (v = 340 m/s)`,
`Mugido: λ = v/f = 340/170 = 2 m, maior que a porteira: difração intensa, o som se espalha para todos os lados.`,
`Assobio: λ = 340/3 400 = 0,1 m, dez vezes menor que a porteira.`,
`O assobio difrata pouco: atravessa a porteira mais como um “feixe”, e quem está de lado ouve menos.`,
`A luz (λ ≈ 5·10⁻⁷ m) passa pela porteira praticamente em linha reta, formando sombra nítida.`],
d:`Ouvir o chamado do vizinho atrás do muro, ouvir o radinho na cozinha estando na sala e ouvir a batida grave da festa do outro lado da rua são exemplos de difração. No mar, as ondas se espalham ao passar pela abertura de um quebra-mar.`,
r:[`Confundir difração com reflexão: ouvir atrás do muro é principalmente difração, não eco.`,
`Achar que a luz não difrata nunca. Ela difrata, mas só em aberturas muito pequenas.`,
`Achar que o agudo contorna melhor obstáculos. É o contrário: o grave tem λ maior.`,
`Achar que a difração muda a frequência da onda.`],
v:`O Enem cobra por que ouvimos e não vemos atrás de obstáculos, o alcance de ondas de rádio, a sombra nítida da luz e a difração em CDs. Vestibulares pedem a comparação entre λ e as dimensões das aberturas e a figura de difração de fenda única.`}
});
Object.assign(QN,{
'difracao':[
[`<span class="tb">Do lado de fora do curral, uma menina ouve claramente o pai conversando do outro lado do muro, mas não consegue vê-lo.</span>Isso acontece porque`,
[`o som tem comprimentos de onda comparáveis às dimensões do muro e sofre difração, enquanto a luz tem comprimento de onda muito menor e praticamente não difrata`,`o som é mais rápido que a luz`,`a luz é absorvida pelo ar e o som não`,`o som atravessa o muro e a luz não`,`a luz sofre difração e o som sofre reflexão`],
`O som da fala tem λ de dezenas de centímetros a alguns metros, contornando o muro. A luz visível tem λ de cerca de 0,0005 mm e forma sombra nítida. A luz é muito mais rápida que o som.`],
[`<span class="tb">Uma vaca muge com frequência de 170 Hz perto de uma porteira de 1,0 m de largura. A velocidade do som no ar é 340 m/s.</span>O comprimento de onda do mugido e o efeito esperado ao passar pela porteira são`,
[`2,0 m; difração intensa, com o som se espalhando para os lados`,`0,5 m; difração desprezível`,`2,0 m; o som não passa pela porteira`,`57 800 m; refração`,`0,5 m; reflexão total`],
`λ = v/f = 340/170 = 2,0 m. Como λ é maior que a abertura, a difração é intensa. Multiplicar v por f dá 57 800, que não é comprimento de onda.`],
[`<span class="tb">Numa festa com paredão de som, quem está atrás de uma casa vizinha ouve principalmente a batida grave e pouco a voz do cantor e os instrumentos agudos.</span>A explicação é que os sons graves`,
[`têm comprimentos de onda maiores e por isso difratam mais em torno da casa`,`são mais rápidos que os agudos`,`têm frequência maior e mais energia`,`são refletidos pelo céu`,`têm comprimentos de onda menores e passam pelas frestas`],
`Graves têm frequência menor e, como a velocidade é a mesma, λ maior (alguns metros), comparável à casa. Os agudos (λ de centímetros) difratam pouco e ficam “barrados”.`],
[`<span class="tb">Ondas do mar com comprimento de onda de 10 m chegam a um quebra-mar que tem uma abertura para a passagem de barcos.</span>As ondas se espalharão mais intensamente dentro do porto se a abertura tiver largura de`,
[`10 m`,`100 m`,`500 m`,`1 000 m`,`a largura não influencia`],
`A difração é mais intensa quando a abertura tem dimensão próxima do comprimento de onda. Com 10 m, as ondas se espalham bastante; com aberturas muito maiores, passam quase em linha reta.`],
[`<span class="tb">Um feixe de laser passa por uma fenda ajustável e incide numa parede. Quando a fenda é bem larga, aparece só um ponto de luz; à medida que ela fica estreita (frações de milímetro), a mancha na parede se alarga e aparecem faixas claras e escuras.</span>Esse comportamento mostra que`,
[`a luz sofre difração quando a abertura se aproxima da ordem de grandeza do seu comprimento de onda`,`a luz é formada por partículas que batem nas bordas`,`a fenda emite luz própria`,`a luz muda de cor ao passar pela fenda`,`a luz desacelera ao passar pela fenda estreita`],
`Com fenda larga, a difração é desprezível. Quanto mais estreita a fenda (mais perto do λ da luz, cerca de 0,0006 mm), mais a luz se espalha e forma o padrão de faixas.`]]
});
Object.assign(TEO,{
'espectro-sol':{c:[
`O Sol emite radiação eletromagnética em muitos comprimentos de onda. Cerca de metade da energia que chega à superfície é <b>infravermelho</b> (λ acima de 700 nm), percebido como calor; cerca de 40% é <b>luz visível</b> (do vermelho, cerca de 700 nm, ao violeta, cerca de 400 nm); e o restante é <b>ultravioleta</b> (abaixo de 400 nm). A camada de ozônio bloqueia quase todo o UVC e boa parte do UVB.`,
`A luz se comporta também como partícula: é emitida e absorvida em pacotes chamados <b>fótons</b>. A energia de cada fóton é <b>E = h·f = h·c/λ</b>, com h = 6,6·10⁻³⁴ J·s (constante de Planck). Comprimento de onda menor significa frequência maior e <b>fóton mais energético</b>. Um fóton de UV (300 nm) tem o dobro da energia de um fóton de luz vermelha (600 nm).`,
`É a energia de <b>cada fóton</b>, e não só a quantidade de luz, que decide certos efeitos. Fótons de UV têm energia suficiente para quebrar ligações químicas no DNA das células da pele, causando queimaduras, envelhecimento e câncer de pele; o infravermelho apenas aquece. Na fotossíntese, a clorofila absorve sobretudo azul e vermelho e reflete o verde. O <b>índice UV</b> é maior perto do meio-dia, quando o Sol está alto e a radiação atravessa menos atmosfera.`],
k:`E = h·f = h·c/λ. Menor λ → maior energia por fóton. Ordem: infravermelho > visível > ultravioleta (em λ).`,
x:[`Qual a energia de um fóton de luz violeta (400 nm)? E de UV (300 nm)? (h = 6,6·10⁻³⁴ J·s, c = 3·10⁸ m/s)`,
`Violeta: E = h·c/λ = 6,6·10⁻³⁴ · 3·10⁸ / 4·10⁻⁷ ≈ 4,95·10⁻¹⁹ J.`,
`UV: E = 6,6·10⁻³⁴ · 3·10⁸ / 3·10⁻⁷ = 6,6·10⁻¹⁹ J.`,
`Razão: 400/300 ≈ 1,33, então o fóton UV tem cerca de 33% mais energia.`,
`Um fóton de infravermelho de 1 200 nm teria um quarto da energia do UV de 300 nm.`],
d:`No sertão cearense, o índice UV passa de 11 (extremo) em boa parte do ano. Trabalhar na roça entre 10 h e 16 h sem chapéu de aba larga, camisa de manga comprida e protetor solar aumenta muito o risco de câncer de pele. Trabalhadores rurais estão entre os grupos mais afetados.`,
r:[`Achar que o infravermelho queima a pele por ser “quente”. Quem queima é o UV, por ter fótons mais energéticos.`,
`Achar que dia nublado não tem UV. As nuvens deixam passar boa parte dele.`,
`Inverter a relação: maior λ significa menor energia.`,
`Esquecer de converter nanômetros: 1 nm = 10⁻⁹ m.`],
v:`O Enem cobra espectro eletromagnético, câncer de pele e protetor solar, camada de ozônio, efeito estufa (infravermelho) e fotossíntese (absorção de luz). Vestibulares pedem E = h·f, efeito fotoelétrico e a escala do espectro.`}
});
Object.assign(QN,{
'espectro-sol':[
[`<span class="tb">A radiação solar que chega à superfície terrestre inclui infravermelho (IV), luz visível e ultravioleta (UV).</span>Em ordem crescente de comprimento de onda, essas radiações são`,
[`UV, visível, IV`,`IV, visível, UV`,`visível, UV, IV`,`UV, IV, visível`,`IV, UV, visível`],
`O UV tem λ abaixo de cerca de 400 nm; a luz visível vai de 400 a 700 nm; o infravermelho fica acima de 700 nm. Em ordem crescente de frequência (e energia), a sequência é inversa.`],
[`<span class="tb">A energia de um fóton é dada por E = h·c/λ. Comparam-se um fóton de radiação UV com λ = 300 nm e um fóton de luz vermelha com λ = 600 nm.</span>A energia do fóton UV em relação à do fóton vermelho é`,
[`o dobro`,`a metade`,`igual`,`quatro vezes maior`,`um quarto`],
`E é inversamente proporcional a λ. Com metade do comprimento de onda, o fóton UV tem o dobro da energia. Por isso ele consegue danificar moléculas da pele.`],
[`<span class="tb">Considere h = 6,6·10⁻³⁴ J·s e c = 3·10⁸ m/s.</span>A energia de um fóton de luz violeta, com comprimento de onda de 400 nm, é aproximadamente`,
[`5·10⁻¹⁹ J`,`5·10⁻²⁸ J`,`8·10⁻²⁰ J`,`2·10⁻¹⁹ J`,`5·10⁻¹⁰ J`],
`E = h·c/λ = 6,6·10⁻³⁴ · 3·10⁸ / 4·10⁻⁷ = 19,8·10⁻²⁶ / 4·10⁻⁷ ≈ 4,95·10⁻¹⁹ J. Usar 400 (sem converter nm para m) leva a 5·10⁻²⁸ J.`],
[`<span class="tb">Um agricultor pode escolher entre trabalhar na colheita das 7 h às 10 h ou das 11 h às 14 h. Em ambos os casos, o céu está limpo.</span>Do ponto de vista da exposição à radiação ultravioleta, o horário mais seguro e a razão são`,
[`das 7 h às 10 h, porque com o Sol mais baixo a radiação atravessa mais atmosfera e o índice UV é menor`,`das 11 h às 14 h, porque o Sol a pino produz sombras menores`,`das 11 h às 14 h, porque o ar mais quente bloqueia o UV`,`os dois, porque o UV não depende do horário`,`das 7 h às 10 h, porque o infravermelho é maior de manhã`],
`O índice UV é máximo perto do meio-dia solar, quando o caminho da luz pela atmosfera é mais curto. No início da manhã, mais UV é absorvido e espalhado.`],
[`<span class="tb">As folhas das plantas aparecem verdes à luz do Sol. Os pigmentos de clorofila absorvem mais intensamente faixas do azul e do vermelho do espectro visível.</span>Com base nisso, conclui-se que`,
[`a luz verde é pouco absorvida e muito refletida, e por isso as folhas parecem verdes`,`a luz verde é a mais usada na fotossíntese`,`as folhas emitem luz verde própria`,`a clorofila absorve todas as cores igualmente`,`as plantas fazem mais fotossíntese sob luz verde`],
`A cor que vemos é a da luz refletida. A clorofila aproveita principalmente o azul e o vermelho; o verde, pouco absorvido, é refletido. Uma planta sob luz só verde faria pouca fotossíntese.`]]
});
Object.assign(TEO,{
'batimento':{c:[
`Quando duas ondas sonoras de frequências <b>muito próximas</b> se superpõem, elas ficam alternadamente em fase e fora de fase. Em fase, a interferência é construtiva e o som fica forte; fora de fase, é destrutiva e o som quase some. O resultado é um som com o volume “pulsando”: são os <b>batimentos</b>.`,
`O número de pulsações por segundo, a <b>frequência de batimento</b>, é a diferença entre as frequências: <b>f<sub>bat</sub> = |f₁ − f₂|</b>. Duas cordas de 440 Hz e 443 Hz produzem 3 batimentos por segundo. O som que o ouvido percebe tem a frequência média, (f₁ + f₂)/2, com o volume variando no ritmo de f<sub>bat</sub>. O período do batimento é T<sub>bat</sub> = 1/f<sub>bat</sub>.`,
`É assim que músicos afinam “de ouvido”: tocam a mesma nota nos dois instrumentos e ajustam a tensão. Se os batimentos ficam mais lentos, as frequências estão se aproximando; quando somem, estão iguais. Se ficam mais rápidos, a corda foi ajustada no sentido errado. Afinadores de piano usam o mesmo método.`],
k:`f<sub>bat</sub> = |f₁ − f₂|. Batimentos mais lentos: mais perto da afinação. Som percebido: frequência média.`,
x:[`Uma viola afinada toca 440 Hz e outra produz, junto com ela, 3 batimentos por segundo. O violeiro aperta um pouco a segunda corda e os batimentos passam a 5 por segundo. Qual era a frequência dela e o que fazer?`,
`Antes: f₂ = 440 ± 3, ou seja, 437 Hz ou 443 Hz.`,
`Apertar a corda aumenta a frequência. Se fosse 437 Hz, iria para perto de 440 Hz e os batimentos diminuiriam.`,
`Como aumentaram, f₂ era 443 Hz e passou para cerca de 445 Hz.`,
`Ele deve afrouxar a corda até os batimentos desaparecerem.`],
d:`Nas cantorias e forrós pé de serra, os violeiros afinam um instrumento pelo outro ouvindo o “uá-uá-uá” das cordas. O ronco pulsante de dois motores parecidos funcionando juntos (duas motos, dois motores de bomba) também é batimento.`,
r:[`Somar as frequências em vez de subtrair.`,
`Achar que o som percebido tem a frequência dos batimentos. O som tem a frequência média; o batimento é a variação de volume.`,
`Achar que só existem batimentos com instrumentos iguais. Basta frequências próximas.`,
`Esquecer que |f₁ − f₂| tem duas soluções possíveis para a frequência desconhecida.`],
v:`Batimentos aparecem em vestibulares como aplicação de superposição e na afinação de instrumentos. O Enem cobra superposição e interferência de forma mais ampla, às vezes com gráficos de duas ondas somadas.`}
});
Object.assign(QN,{
'batimento':[
[`<span class="tb">Dois violeiros tocam a mesma nota. Uma viola emite 440 Hz e a outra, 444 Hz. O som resultante tem volume que aumenta e diminui periodicamente.</span>O número de batimentos por segundo ouvidos é`,
[`4`,`884`,`442`,`2`,`8`],
`f<sub>bat</sub> = |444 − 440| = 4 Hz. 442 Hz é a frequência do som percebido (média), e não a dos batimentos.`],
[`<span class="tb">Uma viola de referência toca 440 Hz. Uma segunda viola, tocada junto, produz 3 batimentos por segundo. O violeiro aperta levemente a corda da segunda viola, e os batimentos passam a 5 por segundo.</span>Antes do ajuste, a corda da segunda viola tinha frequência de`,
[`443 Hz, e ele deve afrouxá-la`,`437 Hz, e ele deve apertá-la mais`,`443 Hz, e ele deve apertá-la mais`,`437 Hz, e ele deve afrouxá-la`,`445 Hz, e ele deve apertá-la mais`],
`As possibilidades eram 437 Hz ou 443 Hz. Apertar aumenta a frequência; como os batimentos aumentaram, ela se afastou de 440 Hz, partindo de 443 Hz. Para afinar, é preciso afrouxar.`],
[`<span class="tb">Duas fontes emitem ondas sonoras de 440 Hz e 444 Hz, com amplitudes iguais.</span>O som percebido por um ouvinte tem`,
[`frequência de cerca de 442 Hz, com intensidade variando 4 vezes por segundo`,`frequência de 4 Hz, inaudível`,`frequência de 884 Hz, constante`,`frequência de 440 Hz e 444 Hz, ouvidas separadamente`,`frequência de 442 Hz, com intensidade constante`],
`A superposição gera uma oscilação com a frequência média (442 Hz), modulada em amplitude com frequência igual à diferença (4 Hz).`],
[`<span class="tb">Dois motores de bombas d’água giram próximos e produzem sons de 440 Hz e 442,5 Hz. Um morador percebe o ronco “pulsando”.</span>O intervalo de tempo entre dois máximos consecutivos de volume é`,
[`0,4 s`,`2,5 s`,`0,0023 s`,`4 s`,`0,25 s`],
`f<sub>bat</sub> = 442,5 − 440 = 2,5 Hz. Período: T = 1/2,5 = 0,4 s.`],
[`<span class="tb">O fenômeno dos batimentos ocorre quando duas ondas de frequências próximas se superpõem no mesmo meio.</span>Ele pode ser entendido como`,
[`uma interferência que alterna, ao longo do tempo, entre construtiva e destrutiva`,`uma refração do som ao passar de uma viola para a outra`,`uma reflexão do som na caixa da viola`,`um efeito Doppler causado pelo movimento dos dedos`,`uma difração do som nas cordas`],
`Como as frequências são diferentes, as ondas entram e saem de fase periodicamente: ora se reforçam (som forte), ora se cancelam (som fraco).`]]
});
Object.assign(TEO,{
'onibus-escolar':{c:[
`Para descrever um movimento, escolhemos um <b>referencial</b> e uma trajetória com origem e sentido. A <b>posição</b> s indica onde o móvel está; o <b>deslocamento</b> é Δs = s − s₀; e a <b>velocidade média</b> é <b>v<sub>m</sub> = Δs/Δt</b>. No SI, mede-se em m/s; no dia a dia, em km/h. Como 1 km/h = 1 000 m/3 600 s, basta dividir por 3,6 para converter km/h em m/s.`,
`No <b>movimento uniforme (MU)</b>, a velocidade é constante e diferente de zero: distâncias iguais em tempos iguais. A <b>função horária</b> é <b>s = s₀ + v·t</b>. O gráfico s × t é uma reta, cuja inclinação é a velocidade; o gráfico v × t é uma reta horizontal, e a área sob ele é o deslocamento. Velocidade negativa indica movimento contra o sentido da trajetória (retrógrado).`,
`A velocidade média de uma viagem em trechos <b>não é a média das velocidades</b>, a menos que os tempos dos trechos sejam iguais. É preciso dividir a distância total pelo tempo total. Em problemas de <b>encontro</b>, escrevem-se as funções horárias dos dois móveis no mesmo referencial e iguala-se as posições: s<sub>A</sub> = s<sub>B</sub>.`],
k:`v<sub>m</sub> = Δs<sub>total</sub>/Δt<sub>total</sub>. MU: s = s₀ + v·t. km/h ÷ 3,6 = m/s. Encontro: s<sub>A</sub> = s<sub>B</sub>.`,
x:[`O ônibus escolar faz 20 km de asfalto a 40 km/h e depois 20 km de estrada de terra a 20 km/h. Qual a velocidade média? Se sair às 5h50, chega a que horas?`,
`Tempo no asfalto: 20/40 = 0,5 h.`,
`Tempo na terra: 20/20 = 1,0 h.`,
`Velocidade média: 40 km / 1,5 h ≈ 26,7 km/h, e não (40 + 20)/2 = 30 km/h.`,
`Chegada: 5h50 + 1h30 = 7h20. Se a aula começa às 7h, o horário de saída precisa ser antecipado.`],
d:`O transporte escolar rural percorre dezenas de quilômetros de estrada de terra, e o tempo de viagem depende muito do estado da estrada, principalmente na quadra chuvosa. Calcular velocidade média e horário de saída é o que o motorista faz todo dia para os alunos chegarem a tempo.`,
r:[`Calcular a velocidade média pela média aritmética das velocidades dos trechos.`,
`Misturar unidades: km com m, horas com minutos.`,
`Esquecer que 0,75 h são 45 minutos, e não 75 minutos.`,
`Em problemas de encontro, usar referenciais diferentes para os dois móveis.`],
v:`O Enem cobra velocidade média em viagens, placas de velocidade, radares de trânsito, tempo de percurso e leitura de gráficos s × t. Vestibulares pedem encontro e ultrapassagem de móveis e a interpretação da inclinação dos gráficos.`}
});
Object.assign(QN,{
'onibus-escolar':[
[`<span class="tb">O ônibus escolar sai da comunidade às 6h20 e percorre 30 km até a escola com velocidade média de 40 km/h.</span>O ônibus chega à escola às`,
[`7h05`,`7h35`,`7h00`,`6h50`,`7h15`],
`Δt = 30/40 = 0,75 h = 45 min. 6h20 + 45 min = 7h05. Ler 0,75 h como 75 minutos leva a 7h35.`],
[`<span class="tb">Num dia de chuva, o ônibus percorre os primeiros 20 km, no asfalto, a 40 km/h, e os 20 km seguintes, na estrada de terra enlameada, a 20 km/h.</span>A velocidade média do ônibus no percurso total é aproximadamente`,
[`26,7 km/h`,`30,0 km/h`,`60,0 km/h`,`20,0 km/h`,`33,3 km/h`],
`Tempos: 20/40 = 0,5 h e 20/20 = 1,0 h. v<sub>m</sub> = 40 km/1,5 h ≈ 26,7 km/h. A média aritmética (30 km/h) seria correta só se os tempos dos trechos fossem iguais.`],
[`<span class="tb">Às 7h, um ônibus sai da escola rumo a uma comunidade a 30 km de distância, a 40 km/h. No mesmo instante, uma moto sai da comunidade rumo à escola, pela mesma estrada, a 60 km/h. As velocidades são constantes.</span>Eles se cruzam`,
[`às 7h18, a 12 km da escola`,`às 7h18, a 18 km da escola`,`às 7h30, a 15 km da escola`,`às 7h45, a 30 km da escola`,`às 7h12, a 12 km da escola`],
`Origem na escola: s<sub>ônibus</sub> = 40t e s<sub>moto</sub> = 30 − 60t. Igualando: 100t = 30, t = 0,3 h = 18 min. Posição: 40 · 0,3 = 12 km da escola (18 km da comunidade).`],
[`<span class="tb">O gráfico posição × tempo de um caminhão de leite é uma reta que passa pelo ponto (0 h; 10 km) e pelo ponto (0,5 h; 40 km).</span>A velocidade do caminhão e a posição no instante t = 1 h são`,
[`60 km/h e 70 km`,`80 km/h e 80 km`,`30 km/h e 40 km`,`60 km/h e 60 km`,`20 km/h e 30 km`],
`v = Δs/Δt = (40 − 10)/0,5 = 60 km/h. s = 10 + 60 · 1 = 70 km. Usar s/t no ponto final (40/0,5 = 80) esquece a posição inicial.`],
[`<span class="tb">Um motorista mantém 72 km/h numa reta. Ele se distrai olhando o celular por 3 segundos.</span>Durante a distração, o carro percorre`,
[`60 m`,`216 m`,`24 m`,`20 m`,`7,2 m`],
`72 km/h = 20 m/s. d = 20 · 3 = 60 m, sem que o motorista esteja olhando a estrada. Multiplicar 72 por 3 sem converter dá 216.`]]
});
Object.assign(TEO,{
'moto-arrancando':{c:[
`<b>Aceleração</b> é a rapidez com que a velocidade muda: <b>a = Δv/Δt</b>, em m/s². Uma aceleração de 2 m/s² significa que a velocidade aumenta 2 m/s a cada segundo. No <b>movimento uniformemente variado (MUV)</b>, a aceleração é constante, e a velocidade varia linearmente: <b>v = v₀ + a·t</b>.`,
`A posição segue <b>s = s₀ + v₀·t + a·t²/2</b>: o gráfico s × t é uma parábola. Eliminando o tempo, chega-se à <b>equação de Torricelli</b>: <b>v² = v₀² + 2·a·Δs</b>, muito útil quando o tempo não é dado. Outra relação prática: no MUV, a velocidade média é a média das velocidades inicial e final, v<sub>m</sub> = (v₀ + v)/2.`,
`No gráfico v × t (uma reta inclinada), a <b>inclinação é a aceleração</b> e a <b>área sob a reta é o deslocamento</b>. Partindo do repouso, as distâncias percorridas em segundos sucessivos estão na proporção <b>1 : 3 : 5 : 7...</b> (regra de Galileu), porque a distância total cresce com t² (1, 4, 9, 16...). Aceleração negativa num movimento para frente indica que o móvel está freando.`],
k:`v = v₀ + a·t; s = s₀ + v₀·t + a·t²/2; v² = v₀² + 2·a·Δs. Área do gráfico v × t = deslocamento.`,
x:[`Uma moto parte do repouso com aceleração de 2 m/s² durante 8 s. Qual a velocidade final e a distância percorrida? Que distância ela percorre só no 8º segundo?`,
`Velocidade: v = 0 + 2 · 8 = 16 m/s (57,6 km/h).`,
`Distância: s = 2 · 8²/2 = 64 m. Pelo gráfico v × t: área do triângulo = 8 · 16/2 = 64 m.`,
`Até 7 s: 2 · 49/2 = 49 m. No 8º segundo: 64 − 49 = 15 m.`,
`Confere com a regra de Galileu: no 1º segundo ela anda 1 m e, no n-ésimo, o n-ésimo número ímpar de metros. O 8º ímpar é 15.`],
d:`Quando a moto arranca no cruzamento da cidade ou o carro da feira sai do lugar, a velocidade cresce rapidamente. Fichas técnicas informam “0 a 100 km/h em X segundos”, que é uma forma de dar a aceleração média. Na freada, a aceleração é negativa.`,
r:[`Usar s = v·t no MUV. Isso só vale com velocidade constante.`,
`Esquecer o “/2” em a·t²/2.`,
`Confundir a distância percorrida “em 3 s” com a percorrida “no 3º segundo”.`,
`Achar que aceleração negativa significa movimento para trás. Pode ser apenas freada.`],
v:`O Enem cobra muito a leitura de gráficos v × t (área = deslocamento, inclinação = aceleração), frenagem, desempenho de veículos e a regra 1:3:5. Vestibulares pedem Torricelli, encontro de móveis com aceleração e gráficos s × t parabólicos.`}
});
Object.assign(QN,{
'moto-arrancando':[
[`<span class="tb">No cruzamento de uma estrada, uma moto parte do repouso e acelera uniformemente a 2 m/s² durante 8 s.</span>Ao fim desse intervalo, a velocidade da moto e a distância percorrida são, respectivamente,`,
[`16 m/s e 64 m`,`16 m/s e 128 m`,`8 m/s e 64 m`,`16 m/s e 32 m`,`4 m/s e 16 m`],
`v = a·t = 2 · 8 = 16 m/s. Δs = a·t²/2 = 2 · 64/2 = 64 m. Esquecer o “/2” dá 128 m; usar a velocidade média errada (16/2 = 8 m/s durante 4 s) dá 32 m.`],
[`<span class="tb">Num teste, uma moto parte do repouso e atinge 20 m/s após percorrer 50 m em linha reta, com aceleração constante.</span>A aceleração da moto foi de`,
[`4 m/s²`,`0,4 m/s²`,`8 m/s²`,`2 m/s²`,`10 m/s²`],
`Torricelli: v² = 2·a·Δs, então 400 = 2 · a · 50 e a = 4 m/s². Calcular 20/50 = 0,4 confunde distância com tempo.`],
[`<span class="tb">O gráfico da velocidade de uma moto em função do tempo mostra: de t = 0 a t = 5 s, a velocidade cresce uniformemente de 0 a 10 m/s; de t = 5 s a t = 10 s, ela permanece em 10 m/s.</span>A distância percorrida nos 10 s é`,
[`75 m`,`100 m`,`50 m`,`25 m`,`150 m`],
`Área do triângulo (0 a 5 s): 5 · 10/2 = 25 m. Área do retângulo (5 a 10 s): 5 · 10 = 50 m. Total: 75 m. Usar 10 m/s o tempo todo dá 100 m.`],
[`<span class="tb">Uma moto parte do repouso com aceleração constante e percorre 1 m no primeiro segundo.</span>A distância que ela percorre apenas durante o terceiro segundo de movimento é`,
[`5 m`,`9 m`,`3 m`,`4 m`,`6 m`],
`Pela regra de Galileu, as distâncias em segundos sucessivos estão na razão 1 : 3 : 5. No 3º segundo: 5 m. 9 m é a distância total em 3 s (1 + 3 + 5).`],
[`<span class="tb">Um carro a 30 m/s freia com desaceleração constante e para em 6 s.</span>A aceleração do carro e a distância percorrida durante a freada são`,
[`−5 m/s² e 90 m`,`−5 m/s² e 180 m`,`5 m/s² e 30 m`,`−0,2 m/s² e 90 m`,`−6 m/s² e 75 m`],
`a = (0 − 30)/6 = −5 m/s². Distância: velocidade média (30 + 0)/2 = 15 m/s vezes 6 s = 90 m. Usar 30 m/s o tempo todo dá 180 m.`]]
});
Object.assign(TEO,{
'manga-caindo':{c:[
`<b>Queda livre</b> é o movimento de um corpo sob ação apenas da gravidade, sem resistência do ar. Galileu mostrou que, nessas condições, <b>todos os corpos caem com a mesma aceleração</b>, a gravidade g (cerca de 9,8 m/s², aproximada para 10 m/s²), independentemente da massa. Uma pedra e uma manga soltas juntas, de pouca altura, chegam praticamente juntas.`,
`A queda livre é um MUV com a = g. Partindo do repouso: <b>v = g·t</b>, <b>h = g·t²/2</b> e <b>v² = 2·g·h</b>. Daí o tempo de queda <b>t = √(2h/g)</b> e a velocidade final <b>v = √(2gh)</b>. Dobrar a altura não dobra o tempo: multiplica por √2 ≈ 1,41. Em fotografias estroboscópicas (com flashes a intervalos iguais), as distâncias entre posições seguidas crescem como 1, 3, 5, 7...`,
`No ar real, a <b>resistência do ar</b> cresce com a velocidade e depende da forma e da área do corpo. Uma folha ou uma pena, com muita área e pouca massa, logo atinge a <b>velocidade terminal</b>, em que a resistência equilibra o peso, e cai devagar. Na Lua (g ≈ 1,6 m/s², sem ar), uma pena e um martelo caem juntos, como mostrou o astronauta David Scott em 1971.`],
k:`Queda livre: a = g para todos os corpos. h = g·t²/2, v = g·t, v² = 2gh. t = √(2h/g).`,
x:[`Uma manga se solta de um galho a 5 m do chão. Quanto tempo leva para cair e com que velocidade chega ao chão? E na Lua (g = 1,6 m/s²)? (g = 10 m/s², despreze o ar)`,
`Tempo: t = √(2 · 5/10) = √1 = 1 s.`,
`Velocidade: v = g·t = 10 · 1 = 10 m/s (36 km/h).`,
`Na Lua: t = √(2 · 5/1,6) = √6,25 = 2,5 s.`,
`Velocidade na Lua: v = 1,6 · 2,5 = 4 m/s.`],
d:`Manga, caju e coco caindo do pé são quedas livres (quase). Um coco de 2 kg caindo de um coqueiro de 15 m chega a cerca de 17 m/s, por isso não é bom ficar embaixo do coqueiro em dia de vento. Gotas de chuva caem com velocidade terminal de uns 9 m/s: sem o ar, chegariam muito mais rápido.`,
r:[`Achar que o corpo mais pesado cai mais rápido (no vácuo).`,
`Achar que dobrar a altura dobra o tempo de queda.`,
`Esquecer a raiz quadrada no cálculo do tempo.`,
`Achar que no ponto mais alto de um lançamento vertical a aceleração é zero. A velocidade é zero; a aceleração continua g.`],
v:`O Enem cobra a ideia de Galileu (todos caem igual no vácuo), a resistência do ar (paraquedas, gotas de chuva) e cálculos simples com h = gt²/2. Vestibulares pedem lançamento vertical, fotos estroboscópicas e queda em outros planetas.`}
});
Object.assign(QN,{
'manga-caindo':[
[`<span class="tb">Uma manga se solta de um galho a 5 m de altura e cai verticalmente até o chão. Despreze a resistência do ar e use g = 10 m/s².</span>O tempo de queda e a velocidade da manga ao tocar o chão são`,
[`1 s e 10 m/s`,`0,5 s e 5 m/s`,`1 s e 50 m/s`,`2 s e 20 m/s`,`0,7 s e 7 m/s`],
`t = √(2h/g) = √(10/10) = 1 s. v = g·t = 10 m/s. Calcular h/g = 0,5 s esquece o fator 2 e a raiz.`],
[`<span class="tb">Numa sala, um professor solta, ao mesmo tempo e da mesma altura, uma pedra e uma folha de papel aberta. A pedra chega primeiro. Em seguida, ele amassa a folha numa bolinha e repete: agora, as duas chegam quase juntas.</span>A experiência mostra que`,
[`a diferença no primeiro caso se deve à resistência do ar, e não à massa`,`corpos mais pesados sempre caem mais rápido`,`amassar o papel aumenta sua massa`,`a gravidade é maior para a pedra`,`a folha aberta sofre uma gravidade menor`],
`A massa da folha não muda ao ser amassada; muda a área exposta ao ar. Sem resistência significativa, ambos caem com a mesma aceleração g, como propôs Galileu.`],
[`<span class="tb">Um astronauta solta um martelo de 5 m de altura na Lua, onde g = 1,6 m/s² e não há atmosfera.</span>O tempo de queda do martelo é`,
[`2,5 s`,`1,0 s`,`6,25 s`,`1,6 s`,`3,1 s`],
`t = √(2h/g) = √(10/1,6) = √6,25 = 2,5 s. 6,25 é o valor antes da raiz.`],
[`<span class="tb">Uma fotografia estroboscópica registra uma manga em queda livre a partir do repouso, com flashes em intervalos de tempo iguais. A distância entre a 1ª e a 2ª posição é 5 cm.</span>A distância entre a 3ª e a 4ª posição é`,
[`25 cm`,`15 cm`,`45 cm`,`20 cm`,`5 cm`],
`Partindo do repouso, distâncias em intervalos iguais seguem 1 : 3 : 5 : 7. O 1º intervalo vale 5 cm, então o 2º vale 15 cm e o 3º (entre a 3ª e a 4ª posição) vale 25 cm.`],
[`<span class="tb">Uma manga cai de um galho a 4 m de altura e leva um tempo t para chegar ao chão. Outra manga cai de um galho a 8 m de altura. Despreze o ar.</span>O tempo de queda da segunda manga é`,
[`√2·t, cerca de 1,4·t`,`2·t`,`4·t`,`t/2`,`t`],
`t = √(2h/g) é proporcional a √h. Dobrar a altura multiplica o tempo por √2 ≈ 1,41.`]]
});
Object.assign(TEO,{
'baladeira':{c:[
`No <b>lançamento oblíquo</b>, um corpo é lançado com velocidade v₀ formando ângulo θ com a horizontal. O segredo é decompor o movimento em duas direções <b>independentes</b>. Na horizontal não há aceleração (desprezando o ar): <b>MU</b> com v<sub>x</sub> = v₀·cos θ, constante. Na vertical, há a gravidade: <b>MUV</b> com v<sub>0y</sub> = v₀·sen θ e aceleração −g.`,
`A pedra sobe até a <b>altura máxima</b>, onde v<sub>y</sub> = 0 (mas v<sub>x</sub> continua!): <b>H = v₀²·sen²θ/(2g)</b>. O tempo de subida é t<sub>s</sub> = v₀·sen θ/g e o <b>tempo total de voo</b>, voltando ao mesmo nível, é o dobro. O <b>alcance</b> é a velocidade horizontal vezes o tempo de voo: <b>A = v₀²·sen(2θ)/g</b>.`,
`O alcance máximo ocorre a <b>45°</b>, quando sen(2θ) = 1. Ângulos <b>complementares</b> (30° e 60°, 20° e 70°) dão o mesmo alcance, mas o maior ângulo sobe mais alto e demora mais no ar. A trajetória é uma <b>parábola</b>. Na prática, a resistência do ar reduz o alcance e o ângulo ótimo fica um pouco abaixo de 45°.`],
k:`Horizontal: MU (v<sub>x</sub> = v₀·cos θ). Vertical: MUV (v<sub>0y</sub> = v₀·sen θ, a = −g). A = v₀²·sen 2θ/g, máximo a 45°. No topo, v<sub>y</sub> = 0 e v = v<sub>x</sub>.`,
x:[`Uma baladeira lança uma pedra a 20 m/s, com ângulo de 30°. Calcule altura máxima, tempo de voo e alcance. (g = 10 m/s², sen 30° = 0,5, cos 30° ≈ 0,87)`,
`Componentes: v<sub>x</sub> = 20 · 0,87 = 17,4 m/s; v<sub>0y</sub> = 20 · 0,5 = 10 m/s.`,
`Altura máxima: H = 10²/(2 · 10) = 5 m.`,
`Tempo de voo: t = 2 · 10/10 = 2 s.`,
`Alcance: A = 17,4 · 2 ≈ 34,8 m. A 45°, o alcance seria 20²/10 = 40 m; a 60°, de novo 34,8 m, mas com H = 15 m.`],
d:`A baladeira (estilingue), a pedra jogada para derrubar manga, o chute de futebol, o jato da mangueira na horta e o aspersor da irrigação descrevem parábolas. Quem molha as plantas inclina a mangueira até uns 45° para a água ir mais longe.`,
r:[`Achar que no ponto mais alto a velocidade é zero. Só a componente vertical é zero.`,
`Achar que a horizontal também tem aceleração (sem ar, não tem).`,
`Trocar seno por cosseno nas componentes.`,
`Achar que maior ângulo sempre dá maior alcance. O máximo é em 45°.`],
v:`O Enem cobra lançamentos em esportes (futebol, basquete, salto em distância), a independência dos movimentos e trajetórias parabólicas. Vestibulares pedem alcance, altura máxima, tempo de voo e lançamento horizontal de uma mesa.`}
});
Object.assign(QN,{
'baladeira':[
[`<span class="tb">Com uma baladeira, um menino lança uma pedra a 20 m/s, formando 45° com a horizontal, a partir do nível do chão. Despreze a resistência do ar e use g = 10 m/s².</span>O alcance horizontal da pedra é`,
[`40 m`,`20 m`,`80 m`,`28 m`,`400 m`],
`A = v₀²·sen(2θ)/g = 400 · sen 90°/10 = 40 m. 400 é v₀², sem dividir por g. A 45°, esse é o alcance máximo para essa velocidade.`],
[`<span class="tb">Duas pedras são lançadas do chão com a mesma velocidade inicial: uma a 30° e outra a 60° com a horizontal. Despreze o ar.</span>Comparando os dois lançamentos,`,
[`os alcances são iguais, mas a pedra lançada a 60° atinge maior altura e fica mais tempo no ar`,`a pedra de 60° tem o dobro do alcance`,`a pedra de 30° atinge maior altura`,`os dois lançamentos têm a mesma altura máxima`,`a pedra de 30° fica mais tempo no ar`],
`sen(2·30°) = sen(2·60°) = sen 60°: os alcances são iguais. Mas a componente vertical é maior a 60°, logo a altura e o tempo de voo são maiores.`],
[`<span class="tb">Uma pedra é lançada com velocidade de 20 m/s a 60° com a horizontal. Use cos 60° = 0,5 e despreze o ar.</span>No ponto mais alto da trajetória, a velocidade da pedra é`,
[`10 m/s, horizontal`,`zero`,`20 m/s, horizontal`,`17 m/s, vertical`,`10 m/s, vertical para baixo`],
`No topo, a componente vertical é zero, mas a horizontal permanece constante: v<sub>x</sub> = 20 · 0,5 = 10 m/s.`],
[`<span class="tb">Um jato de água sai de uma mangueira, no nível do chão, a 20 m/s, inclinado 30° em relação à horizontal. Use g = 10 m/s², sen 30° = 0,5 e despreze o ar.</span>A altura máxima atingida pela água é`,
[`5 m`,`10 m`,`20 m`,`15 m`,`2,5 m`],
`v<sub>0y</sub> = 20 · 0,5 = 10 m/s. H = v<sub>0y</sub>²/(2g) = 100/20 = 5 m. Usar v₀ inteiro dá 20 m.`],
[`<span class="tb">Uma pedra é lançada do chão com velocidade de 20 m/s a 30° da horizontal. Use g = 10 m/s², sen 30° = 0,5 e despreze o ar.</span>O tempo que a pedra permanece no ar é`,
[`2 s`,`1 s`,`4 s`,`3,5 s`,`0,5 s`],
`v<sub>0y</sub> = 10 m/s. Tempo de subida: 10/10 = 1 s; o de descida é igual. Total: 2 s. Responder 1 s é considerar só a subida.`]]
});
Object.assign(TEO,{
'polias-forrageira':{c:[
`No <b>movimento circular uniforme</b> (MCU), um ponto gira com rapidez constante. A <b>frequência</b> f é o número de voltas por unidade de tempo (Hz = voltas por segundo; rpm = voltas por minuto; 60 rpm = 1 Hz). O <b>período</b> é o tempo de uma volta: <b>T = 1/f</b>. A <b>velocidade angular</b> é <b>ω = 2π·f</b> (radianos por segundo), e a velocidade de um ponto a uma distância R do eixo é <b>v = ω·R = 2π·R·f</b>.`,
`Quando duas polias estão ligadas por uma <b>correia</b> (ou duas engrenagens se tocam, ou uma corrente liga coroa e catraca), a correia não escorrega: os pontos das bordas têm a <b>mesma velocidade linear</b>. Então <b>R₁·f₁ = R₂·f₂</b>: a polia maior gira mais devagar. Já duas polias presas ao <b>mesmo eixo</b> têm a <b>mesma frequência</b> (e o mesmo ω), e a maior tem borda mais rápida.`,
`Reduzir a rotação com uma polia grande aumenta o <b>torque</b>: a potência transmitida (P = torque × ω) se conserva, descontadas as perdas. Por isso uma polia grande no eixo das facas dá mais força para cortar o capim. Na bicicleta, a coroa (pedal) e a catraca (roda traseira) são ligadas pela corrente: com coroa de 48 dentes e catraca de 16, cada pedalada dá 3 voltas na roda.`],
k:`v = 2π·R·f. Correia ou engrenagem: R₁·f₁ = R₂·f₂ (mesma v). Mesmo eixo: mesma f. Polia maior → gira mais devagar, com mais torque.`,
x:[`O motor de uma forrageira gira a 1 800 rpm com polia de 5 cm de raio, ligada por correia a uma polia de 15 cm no eixo das facas. Qual a rotação das facas e a velocidade da correia? (π = 3)`,
`Correia: 5 · 1 800 = 15 · f₂, então f₂ = 600 rpm.`,
`Frequência do motor em Hz: 1 800/60 = 30 Hz.`,
`Velocidade da correia: v = 2π·R·f = 2 · 3 · 0,05 · 30 = 9 m/s.`,
`As facas giram 3 vezes mais devagar que o motor, mas com cerca de 3 vezes mais torque.`],
d:`A forrageira que pica capim e palma para o gado, a debulhadora de milho, o motor de rabeta das canoas e a bicicleta usam polias, correias e engrenagens. Trocar a polia muda a rotação: o agricultor faz isso para ajustar a máquina ao motor que tem.`,
r:[`Achar que polias ligadas por correia têm a mesma frequência. Elas têm a mesma velocidade linear.`,
`Inverter a proporção: a polia maior gira mais devagar.`,
`Esquecer de converter rpm para Hz (dividir por 60) antes de calcular v em m/s.`,
`Confundir polias na mesma correia com polias no mesmo eixo.`],
v:`O Enem cobra transmissão em bicicletas (marchas, coroa e catraca), engrenagens e relógios. Vestibulares pedem v = ωR, relações entre polias acopladas e aceleração centrípeta (a = v²/R).`}
});
Object.assign(QN,{
'polias-forrageira':[
[`<span class="tb">Numa forrageira, o motor gira a 1 800 rpm. A polia do motor tem raio de 5 cm e está ligada por uma correia, sem deslizamento, à polia do eixo das facas, de raio 15 cm.</span>A frequência de rotação das facas é`,
[`600 rpm`,`5 400 rpm`,`1 800 rpm`,`300 rpm`,`900 rpm`],
`Pela correia, as bordas têm a mesma velocidade: R₁·f₁ = R₂·f₂. 5 · 1 800 = 15 · f₂, então f₂ = 600 rpm. Inverter a razão dá 5 400 rpm.`],
[`<span class="tb">A polia de um motor tem raio de 5 cm e gira a 1 800 rpm. Use π = 3.</span>A velocidade da correia que passa por essa polia, sem deslizar, é`,
[`9 m/s`,`540 m/s`,`0,15 m/s`,`90 m/s`,`4,5 m/s`],
`f = 1 800/60 = 30 Hz. v = 2π·R·f = 2 · 3 · 0,05 · 30 = 9 m/s. Usar 1 800 sem converter para Hz dá 540 m/s.`],
[`<span class="tb">Uma bicicleta tem coroa (ligada aos pedais) com 48 dentes e catraca (ligada à roda traseira) com 16 dentes. A roda traseira tem raio de 0,35 m. Use π = 3.</span>A cada volta completa dos pedais, a bicicleta avança aproximadamente`,
[`6,3 m`,`2,1 m`,`0,7 m`,`18,9 m`,`1,05 m`],
`Cada pedalada faz a catraca (e a roda) dar 48/16 = 3 voltas. Cada volta da roda avança 2π·R = 2 · 3 · 0,35 = 2,1 m. Total: 3 · 2,1 = 6,3 m.`],
[`<span class="tb">Duas polias, uma de raio 10 cm e outra de raio 20 cm, estão presas ao mesmo eixo e giram juntas, sem deslizar uma em relação à outra.</span>Comparando os pontos das bordas das duas polias,`,
[`eles têm a mesma frequência, e a borda da polia maior tem o dobro da velocidade linear`,`eles têm a mesma velocidade linear, e a polia maior gira com metade da frequência`,`a polia maior tem o dobro da frequência`,`ambos têm a mesma frequência e a mesma velocidade linear`,`a polia menor tem o dobro da velocidade linear`],
`No mesmo eixo, tudo gira junto: mesma f e mesmo ω. Como v = ω·R, a borda de raio 20 cm tem o dobro da velocidade da borda de 10 cm. A relação R₁f₁ = R₂f₂ vale para polias ligadas por correia.`],
[`<span class="tb">O eixo das facas de uma forrageira gira a 600 rpm.</span>O período de rotação das facas é`,
[`0,1 s`,`10 s`,`600 s`,`0,6 s`,`1 s`],
`f = 600/60 = 10 Hz. T = 1/f = 0,1 s: as facas dão uma volta a cada décimo de segundo.`]]
});
Object.assign(TEO,{
'ovo-no-capim':{c:[
`A <b>quantidade de movimento</b> (ou momento linear) de um corpo é <b>Q = m·v</b>, uma grandeza vetorial com a direção e o sentido da velocidade, medida em kg·m/s. Ela mede “quanto movimento” o corpo carrega: um caminhão devagar pode ter mais quantidade de movimento que uma moto rápida.`,
`O <b>impulso</b> de uma força é <b>I = F·Δt</b> (força média vezes o tempo de atuação). O <b>teorema do impulso</b> diz que o impulso da força resultante é igual à variação da quantidade de movimento: <b>F·Δt = ΔQ = m·v<sub>final</sub> − m·v<sub>inicial</sub></b>. Num gráfico força × tempo, o impulso é a <b>área sob a curva</b>.`,
`Para parar um ovo que cai, ΔQ é o mesmo em qualquer chão: o ovo chega com a mesma velocidade e termina parado. Mas a força média depende do tempo: <b>F = ΔQ/Δt</b>. No cimento, o ovo para em milésimos de segundo e a força é enorme; no capim ou na palha, a parada dura centésimos de segundo e a força cai dezenas de vezes. Se o corpo <b>quica</b>, a velocidade inverte de sentido e ΔQ é ainda maior (até o dobro), exigindo mais impulso.`],
k:`F·Δt = ΔQ. Mesmo ΔQ, tempo de parada maior → força média menor. Impulso = área do gráfico F × t.`,
x:[`Um ovo de 60 g cai de 1,25 m. Qual sua quantidade de movimento ao chegar ao chão? Qual a força média se parar em 0,002 s (cimento) ou em 0,05 s (capim)? (g = 10 m/s²)`,
`Velocidade no impacto: v = √(2 · 10 · 1,25) = √25 = 5 m/s.`,
`Quantidade de movimento: Q = 0,06 · 5 = 0,3 kg·m/s.`,
`Cimento: F = 0,3/0,002 = 150 N, o peso de uns 15 kg concentrado na casca.`,
`Capim: F = 0,3/0,05 = 6 N, 25 vezes menor. A casca aguenta.`],
d:`Quem trabalha com ovos usa palha e caixas de papelão; quem pula do muro dobra os joelhos; o jogador de vôlei recua as mãos ao receber a bola; o goleiro puxa a bola para o corpo. Em todos os casos, aumentar o tempo de parada reduz a força. Na moto, o capacete com espuma faz isso com a cabeça.`,
r:[`Achar que o chão macio reduz a variação da quantidade de movimento. Ele aumenta o tempo.`,
`Esquecer que Q é vetorial: num quique, ΔQ = m·(v + v’), e não m·(v − v’).`,
`Esquecer de converter gramas para quilogramas.`,
`Confundir impulso (N·s) com força (N).`],
v:`O Enem cobra muito impulso e segurança: airbag, cinto, capacete, zona de deformação de carros, colchões de salto e embalagens. Vestibulares pedem a área do gráfico F × t e situações de quique.`}
});
Object.assign(QN,{
'ovo-no-capim':[
[`<span class="tb">Um ovo de 60 g cai de 1,25 m de altura num piso de cimento e para em 0,002 s. Despreze a resistência do ar e use g = 10 m/s².</span>A força média que o piso exerce sobre o ovo durante a colisão é`,
[`150 N`,`0,3 N`,`6 N`,`150 000 N`,`30 N`],
`v = √(2gh) = 5 m/s. ΔQ = 0,06 · 5 = 0,3 kg·m/s. F = 0,3/0,002 = 150 N. Usar 60 g sem converter dá 150 000 N; 6 N seria a força com parada de 0,05 s.`],
[`<span class="tb">Ao saltar de um muro, uma pessoa cai flexionando os joelhos, em vez de manter as pernas esticadas.</span>Essa atitude reduz o risco de lesão porque`,
[`aumenta o tempo de desaceleração, reduzindo a força média sobre o corpo para a mesma variação de quantidade de movimento`,`diminui a velocidade com que a pessoa atinge o chão`,`diminui a variação da quantidade de movimento`,`aumenta a massa efetiva da pessoa`,`transforma a energia cinética em potencial`],
`A pessoa chega ao chão com a mesma velocidade e termina parada: ΔQ não muda. Flexionar os joelhos aumenta Δt, e F = ΔQ/Δt diminui.`],
[`<span class="tb">Num experimento, um sensor registra a força exercida por um ovo ao bater numa almofada. O gráfico força × tempo é um triângulo: a força cresce de 0 a 400 N em 0,005 s e volta a 0 em mais 0,005 s.</span>O impulso recebido pelo ovo foi de`,
[`2 N·s`,`4 N·s`,`400 N·s`,`0,01 N·s`,`20 N·s`],
`Impulso = área sob o gráfico F × t. Área do triângulo: base 0,01 s × altura 400 N / 2 = 2 N·s. Esquecer a divisão por 2 dá 4 N·s.`],
[`<span class="tb">Uma bola de 0,4 kg atinge perpendicularmente uma parede a 10 m/s. Em um caso, ela fica grudada num barro mole; em outro, quica de volta a 10 m/s.</span>As variações da quantidade de movimento da bola, em módulo, nos dois casos são, respectivamente,`,
[`4 kg·m/s e 8 kg·m/s`,`4 kg·m/s e 0`,`4 kg·m/s e 4 kg·m/s`,`8 kg·m/s e 4 kg·m/s`,`0 e 8 kg·m/s`],
`Grudando: ΔQ = 0 − 0,4 · 10 = −4 (módulo 4). Quicando: ΔQ = 0,4 · (−10) − 0,4 · 10 = −8 (módulo 8). Como Q é vetorial, inverter o sentido dobra a variação.`],
[`<span class="tb">Num acidente, um carro a 50 km/h para bruscamente. O airbag infla e o motorista, com cinto, para em cerca de 0,1 s, enquanto sem esses dispositivos pararia em cerca de 0,01 s, batendo no volante.</span>Com o cinto e o airbag, a força média sobre o motorista fica`,
[`cerca de 10 vezes menor`,`cerca de 10 vezes maior`,`igual, pois a velocidade é a mesma`,`100 vezes menor`,`nula`],
`A variação da quantidade de movimento é a mesma (de 50 km/h a zero). F = ΔQ/Δt: com o tempo 10 vezes maior, a força média é 10 vezes menor.`]]
});
Object.assign(TEO,{
'carrinho-de-mao':{c:[
`Num <b>sistema isolado</b> (ou quando as forças externas são desprezíveis durante a interação, como numa colisão rápida), a <b>quantidade de movimento total se conserva</b>: <b>Q<sub>antes</sub> = Q<sub>depois</sub></b>. Isso vem da terceira lei de Newton: durante a batida, as forças que um corpo faz no outro são iguais e opostas, então os impulsos se cancelam no total.`,
`As colisões se classificam pela energia cinética. Na <b>colisão perfeitamente inelástica</b>, os corpos ficam grudados e seguem juntos: <b>m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v′</b>. É a que mais perde energia cinética, que vira calor, som e deformação. Na <b>colisão elástica</b>, a energia cinética também se conserva; com massas iguais e um corpo parado, eles <b>trocam de velocidade</b> (a bola de sinuca para e a outra segue). As colisões reais ficam entre esses extremos.`,
`A conservação também explica o <b>recuo</b>: se um sistema parado se separa em duas partes, Q total continua zero, então m₁·v₁ = −m₂·v₂. É o recuo da espingarda, o barco que vai para trás quando alguém pula para a margem e o foguete, que se move para frente ao lançar gases para trás.`],
k:`Sistema isolado: Q<sub>total</sub> antes = depois (vetorial). Grudam: v′ = (m₁v₁ + m₂v₂)/(m₁ + m₂). Energia cinética só se conserva na colisão elástica.`,
x:[`Um carrinho de mão de 60 kg a 2 m/s bate e engata num outro de 40 kg parado. Com que velocidade seguem? Quanta energia cinética se perde?`,
`Antes: Q = 60 · 2 + 40 · 0 = 120 kg·m/s.`,
`Depois (juntos): 100 · v′ = 120, então v′ = 1,2 m/s.`,
`Energia antes: 60 · 2²/2 = 120 J. Depois: 100 · 1,2²/2 = 72 J.`,
`Perda: 120 − 72 = 48 J (40%), transformada em calor, som e deformação.`],
d:`Na roça, carrinhos de mão, carroças e animais esbarram uns nos outros; no futebol de várzea, o choque entre jogadores segue as mesmas regras. Quem pula de uma canoa para a margem empurra a canoa para trás: se a canoa for leve, ela recua bastante e a pessoa pode cair na água.`,
r:[`Achar que a energia cinética sempre se conserva nas colisões.`,
`Esquecer o sinal (sentido) das velocidades quando os corpos vêm em sentidos opostos.`,
`Somar as massas antes da colisão quando os corpos não estão juntos.`,
`Achar que a quantidade de movimento se conserva mesmo com grandes forças externas (atrito forte, por exemplo).`],
v:`O Enem cobra conservação da quantidade de movimento em recuo de armas, foguetes, patinadores e colisões de trânsito (perícia de acidentes). Vestibulares pedem colisões elásticas e inelásticas, coeficiente de restituição e pêndulo balístico.`}
});
Object.assign(QN,{
'carrinho-de-mao':[
[`<span class="tb">Um carrinho de mão carregado, de massa total 60 kg, desloca-se a 2 m/s num piso horizontal e engata num carrinho vazio de 40 kg que estava parado. Despreze os atritos durante o choque.</span>Logo após o engate, os dois carrinhos se movem juntos com velocidade de`,
[`1,2 m/s`,`2,0 m/s`,`0,8 m/s`,`3,0 m/s`,`1,0 m/s`],
`Conservação: 60 · 2 = (60 + 40) · v′, então v′ = 120/100 = 1,2 m/s. Usar só a massa do carrinho parado (120/40) dá 3,0 m/s.`],
[`<span class="tb">Na colisão anterior (60 kg a 2 m/s engatando em 40 kg parado, seguindo juntos a 1,2 m/s), parte da energia cinética inicial não aparece como energia cinética final.</span>A energia cinética transformada em outras formas foi de`,
[`48 J`,`0 J`,`72 J`,`120 J`,`24 J`],
`Antes: 60 · 4/2 = 120 J. Depois: 100 · 1,44/2 = 72 J. Diferença: 48 J, que viraram calor, som e deformação. A quantidade de movimento se conservou; a energia cinética, não.`],
[`<span class="tb">Numa mesa de sinuca, uma bola branca a 3 m/s atinge frontalmente uma bola vermelha parada, de mesma massa. A colisão é praticamente elástica.</span>Logo após a colisão,`,
[`a bola branca para e a vermelha segue a 3 m/s`,`as duas seguem juntas a 1,5 m/s`,`a branca volta a 3 m/s e a vermelha fica parada`,`as duas seguem a 3 m/s`,`a branca segue a 1,5 m/s e a vermelha a 1,5 m/s, separadas`],
`Com massas iguais, colisão elástica e frontal, as velocidades são trocadas: só assim se conservam ao mesmo tempo a quantidade de movimento e a energia cinética.`],
[`<span class="tb">Um pescador de 70 kg está numa canoa de 30 kg, parada na beira do açude. Ele salta para a margem com velocidade horizontal de 3 m/s. Despreze o atrito da água.</span>Logo após o salto, a canoa se move`,
[`a 7 m/s, no sentido oposto ao do pescador`,`a 3 m/s, no mesmo sentido do pescador`,`a 1,3 m/s, no sentido oposto`,`a 7 m/s, no mesmo sentido do pescador`,`permanece parada`],
`Antes, Q = 0. Depois: 70 · 3 + 30 · v = 0, então v = −7 m/s (sentido oposto). Por ser leve, a canoa recua bem mais rápido que o pescador.`],
[`<span class="tb">Afirmações sobre colisões:<br>I. Em qualquer colisão de um sistema isolado, a quantidade de movimento total se conserva.<br>II. Em qualquer colisão de um sistema isolado, a energia cinética total se conserva.<br>III. Na colisão perfeitamente inelástica, os corpos seguem juntos após o choque.</span>Está correto o que se afirma em`,
[`I e III, apenas`,`I, II e III`,`II, apenas`,`I e II, apenas`,`III, apenas`],
`I e III estão corretas. II está errada: a energia cinética só se conserva nas colisões elásticas; nas demais, parte dela vira calor, som e deformação.`]]
});
Object.assign(TEO,{
'curva-estrada':{c:[
`Num movimento circular, mesmo com velocidade de módulo constante, a <b>direção</b> da velocidade muda o tempo todo. Isso exige uma aceleração apontando para o centro da curva, a <b>aceleração centrípeta</b>, <b>a<sub>c</sub> = v²/R</b>. Pela segunda lei de Newton, precisa haver uma resultante para o centro: a <b>força centrípeta</b>, <b>F<sub>c</sub> = m·v²/R</b>.`,
`A força centrípeta não é uma força a mais: é o papel desempenhado por alguma força real. No carro numa curva plana, ela é o <b>atrito lateral</b> dos pneus com o chão; na Lua em órbita, é a gravidade; na pedra girando na corda, é a tração. O atrito tem um valor máximo, μ·m·g. Igualando: m·v²/R = μ·m·g, de onde <b>v<sub>máx</sub> = √(μ·g·R)</b>. A massa se cancela: carro e caminhão têm o mesmo limite.`,
`Acima de v<sub>máx</sub>, o atrito não dá conta, e o carro sai pela <b>tangente</b>, não “para fora” por uma suposta força centrífuga. A sensação de ser “jogado para fora” é inércia: o corpo tende a seguir reto enquanto o carro faz a curva. Em rodovias, as curvas são <b>inclinadas</b> (sobrelevadas) para que uma componente da normal ajude a fazer a curva, aumentando a velocidade segura.`],
k:`F<sub>c</sub> = m·v²/R, feita pelo atrito numa curva plana. v<sub>máx</sub> = √(μ·g·R), não depende da massa. Raio 4 vezes maior → v<sub>máx</sub> 2 vezes maior.`,
x:[`Qual a velocidade máxima numa curva de estrada de terra seca (μ = 0,4) de raio 40 m? E com barro molhado (μ = 0,1)? (g = 10 m/s²)`,
`Terra seca: v<sub>máx</sub> = √(0,4 · 10 · 40) = √160 ≈ 12,6 m/s ≈ 45 km/h.`,
`Barro molhado: v<sub>máx</sub> = √(0,1 · 10 · 40) = √40 ≈ 6,3 m/s ≈ 23 km/h.`,
`Com μ 4 vezes menor, a velocidade segura cai pela metade.`,
`Uma moto que entrasse na curva molhada a 40 km/h (11 m/s) precisaria de atrito que o barro não oferece: derrapa e sai pela tangente.`],
d:`Nas estradas de terra, as curvas fechadas ficam traiçoeiras na quadra chuvosa: o barro reduz o atrito e as motos derrapam. Por isso se reduz a velocidade antes da curva, e não durante. Quem gira a lata de leite pela alça faz a tração da mão servir de força centrípeta.`,
r:[`Achar que existe uma “força centrífuga” empurrando o carro para fora (no referencial da estrada, não existe).`,
`Achar que caminhões mais pesados têm velocidade máxima menor na curva (no modelo simples, a massa se cancela).`,
`Achar que o carro sai “para fora” radialmente. Ele sai pela tangente.`,
`Esquecer de elevar a velocidade ao quadrado.`],
v:`O Enem cobra força centrípeta em curvas, rotatórias, globo da morte, satélites e na centrífuga da máquina de lavar. Vestibulares pedem curvas inclinadas, tração em pêndulos cônicos e a força normal no alto e no fundo de lombadas.`}
});
Object.assign(QN,{
'curva-estrada':[
[`<span class="tb">Uma curva plana de estrada de terra seca tem raio de 40 m. O coeficiente de atrito entre os pneus e o chão é 0,4. Use g = 10 m/s².</span>A maior velocidade com que um carro pode fazer essa curva sem derrapar é, aproximadamente,`,
[`45 km/h`,`160 km/h`,`12,6 km/h`,`16 km/h`,`90 km/h`],
`v<sub>máx</sub> = √(μgR) = √(0,4 · 10 · 40) = √160 ≈ 12,6 m/s ≈ 45 km/h. Esquecer de converter m/s para km/h leva a 12,6 km/h; esquecer a raiz leva a 160.`],
[`<span class="tb">Um carro de 1 000 kg e um caminhão de 10 000 kg fazem a mesma curva plana, com pneus de mesmo coeficiente de atrito.</span>Segundo o modelo de força centrípeta feita pelo atrito, a velocidade máxima do caminhão nessa curva é`,
[`igual à do carro, pois a massa se cancela`,`10 vezes menor que a do carro`,`10 vezes maior que a do carro`,`√10 vezes menor que a do carro`,`nula, pois o caminhão é muito pesado`],
`m·v²/R = μ·m·g: a massa aparece dos dois lados e se cancela. v<sub>máx</sub> = √(μgR) depende do piso e do raio. Na prática, caminhões tombam antes de derrapar por terem centro de gravidade alto, mas isso é outro efeito.`],
[`<span class="tb">Uma prefeitura vai alargar uma curva, aumentando seu raio de 25 m para 100 m, sem mudar o tipo de piso.</span>A velocidade máxima segura na curva fica`,
[`2 vezes maior`,`4 vezes maior`,`16 vezes maior`,`igual`,`√2 vezes maior`],
`v<sub>máx</sub> é proporcional a √R. Com R 4 vezes maior, v<sub>máx</sub> fica √4 = 2 vezes maior.`],
[`<span class="tb">Um carro de 1 000 kg faz uma curva de 50 m de raio a 10 m/s.</span>A força centrípeta necessária e quem a fornece são`,
[`2 000 N, fornecida pelo atrito lateral entre os pneus e o chão`,`200 N, fornecida pelo motor`,`2 000 N, fornecida pela força centrífuga`,`10 000 N, fornecida pelo peso do carro`,`500 N, fornecida pela resistência do ar`],
`F<sub>c</sub> = m·v²/R = 1 000 · 100/50 = 2 000 N. Numa curva plana, a única força horizontal capaz de apontar para o centro é o atrito dos pneus com o piso.`],
[`<span class="tb">Num carro que faz uma curva à esquerda, o passageiro sente-se “jogado” contra a porta da direita.</span>Do ponto de vista de um observador parado na estrada, isso ocorre porque`,
[`por inércia, o corpo do passageiro tende a seguir em linha reta, enquanto o carro curva à esquerda e a porta o empurra para o centro`,`uma força centrífuga real empurra o passageiro para fora`,`a gravidade aumenta durante a curva`,`o atrito do banco empurra o passageiro para a direita`,`o carro acelera para a direita`],
`O passageiro tende a manter a velocidade em linha reta (1ª lei). Quem faz a curva é o carro; a porta encosta no passageiro e aplica nele a força centrípeta para a esquerda. A “força centrífuga” só aparece na descrição feita dentro do carro, um referencial acelerado.`]]
});
Object.assign(TEO,{
'parabolica-satelite':{c:[
`Newton imaginou um canhão no alto de uma montanha disparando balas cada vez mais rápidas: com velocidade suficiente, a bala cairia o tempo todo, mas a superfície da Terra “se curvaria” na mesma medida, e ela nunca tocaria o chão. É isso que é uma <b>órbita</b>: um satélite está em <b>queda livre contínua</b>, e a gravidade faz o papel de <b>força centrípeta</b>.`,
`Igualando a força gravitacional à centrípeta: G·M·m/r² = m·v²/r, onde r é a distância ao <b>centro</b> da Terra (raio terrestre, cerca de 6 400 km, mais a altitude). Daí <b>v = √(G·M/r)</b>: quanto mais alta a órbita, mais devagar o satélite anda. Com GM ≈ 4·10¹⁴ m³/s², um satélite a 400 km (como a Estação Espacial) anda a cerca de 7,7 km/s e dá uma volta em 92 minutos. O período segue a <b>3ª lei de Kepler</b>: <b>T²/r³ = constante</b>.`,
`A cerca de <b>36 000 km de altitude</b> (r ≈ 42 000 km), o período é de 24 h. Se o satélite orbita sobre o equador, no mesmo sentido da rotação da Terra, ele parece <b>parado no céu</b>: é a órbita <b>geoestacionária</b>. Por isso a antena parabólica fica apontada fixa para um ponto. Os astronautas na estação “flutuam” não por ausência de gravidade (lá ela ainda é cerca de 90% da da superfície), mas porque eles e a nave caem juntos.`],
k:`Gravidade = força centrípeta. v = √(GM/r): órbita mais alta, mais lenta. T²/r³ = constante (Kepler). Geoestacionário: T = 24 h, cerca de 36 000 km de altitude.`,
x:[`Um satélite A orbita a uma distância r do centro da Terra com período de 3 h. Um satélite B orbita a 4r. Qual o período de B? Qual a razão entre as velocidades?`,
`Kepler: T<sub>B</sub>²/T<sub>A</sub>² = (r<sub>B</sub>/r<sub>A</sub>)³ = 4³ = 64.`,
`T<sub>B</sub>/T<sub>A</sub> = √64 = 8, então T<sub>B</sub> = 24 h (é geoestacionário, se estiver sobre o equador).`,
`Velocidades: v ∝ 1/√r, então v<sub>B</sub>/v<sub>A</sub> = 1/√4 = 1/2.`,
`O satélite mais alto anda com metade da velocidade e percorre uma órbita 4 vezes maior: por isso leva 8 vezes mais tempo.`],
d:`As antenas parabólicas espalhadas pelos sítios do sertão apontam fixas para satélites geoestacionários sobre o equador. Como o Ceará fica perto do equador, as antenas ficam bem inclinadas para cima. Já a internet por satélites de órbita baixa exige antenas que acompanham satélites que passam rápido pelo céu.`,
r:[`Achar que não há gravidade na órbita. Ela é quase a mesma; o satélite está em queda livre.`,
`Usar a altitude no lugar do raio da órbita (distância ao centro da Terra).`,
`Achar que satélites mais altos são mais rápidos. São mais lentos.`,
`Achar que o satélite geoestacionário está parado no espaço. Ele gira junto com a Terra.`],
v:`O Enem cobra satélites geoestacionários, GPS, imponderabilidade dos astronautas e as leis de Kepler. Vestibulares pedem v = √(GM/r), T² ∝ r³ e a gravidade em diferentes altitudes.`}
});
Object.assign(QN,{
'parabolica-satelite':[
[`<span class="tb">As antenas parabólicas de TV ficam apontadas sempre para a mesma direção do céu, sem precisar se mover.</span>Isso é possível porque os satélites usados para essas transmissões`,
[`têm período orbital de 24 h e orbitam sobre o equador, no sentido da rotação da Terra, permanecendo fixos em relação ao solo`,`estão parados no espaço, sem orbitar a Terra`,`estão fora do alcance da gravidade terrestre`,`orbitam a 400 km de altitude, muito rápido`,`giram em torno do Sol junto com a Terra, sem orbitá-la`],
`Na órbita geoestacionária (cerca de 36 000 km de altitude), o satélite dá uma volta em 24 h, o mesmo tempo da rotação da Terra. Visto do chão, parece parado.`],
[`<span class="tb">Pela terceira lei de Kepler, T²/r³ é constante para satélites de um mesmo planeta. Um satélite A tem raio orbital r e período de 3 h; um satélite B tem raio orbital 4r.</span>O período do satélite B é`,
[`24 h`,`12 h`,`48 h`,`6 h`,`192 h`],
`(T<sub>B</sub>/3)² = 4³ = 64, então T<sub>B</sub>/3 = 8 e T<sub>B</sub> = 24 h. Supor T proporcional a r dá 12 h.`],
[`<span class="tb">A Estação Espacial Internacional orbita a cerca de 400 km de altitude. Considere o raio da Terra de 6 400 km e G·M<sub>Terra</sub> ≈ 4·10¹⁴ m³/s².</span>A velocidade orbital da estação é aproximadamente`,
[`7,7 km/s`,`31,6 km/s`,`1,0 km/s`,`77 km/s`,`340 m/s`],
`r = 6 400 + 400 = 6 800 km = 6,8·10⁶ m. v = √(4·10¹⁴/6,8·10⁶) = √(5,9·10⁷) ≈ 7 700 m/s. Usar só a altitude (4·10⁵ m) dá cerca de 31,6 km/s.`],
[`<span class="tb">Imagens mostram astronautas flutuando dentro da Estação Espacial, a 400 km de altitude, onde a aceleração da gravidade é cerca de 90% da medida na superfície.</span>Os astronautas flutuam porque`,
[`eles e a estação estão em queda livre juntos, com a mesma aceleração em direção à Terra`,`não existe gravidade a 400 km de altitude`,`o vácuo anula o peso dos corpos`,`a força centrífuga anula totalmente a gravidade e a nave fica parada`,`a gravidade da Lua compensa a da Terra`],
`A gravidade é a força centrípeta da órbita. Astronautas e nave caem juntos o tempo todo (sem nunca atingir o chão), por isso não há força de contato entre eles e o piso: é a imponderabilidade.`],
[`<span class="tb">Dois satélites orbitam a Terra em órbitas circulares: um a 500 km de altitude e outro a 20 000 km.</span>Comparado ao satélite mais baixo, o satélite mais alto tem`,
[`menor velocidade orbital e maior período`,`maior velocidade orbital e maior período`,`maior velocidade orbital e menor período`,`a mesma velocidade e maior período`,`menor velocidade e menor período`],
`v = √(GM/r) diminui com r, e T² ∝ r³ aumenta com r. Órbitas altas são mais lentas e mais longas.`]]
});
Object.assign(TEO,{
'saca-em-outro-planeta':{c:[
`<b>Massa</b> é a quantidade de matéria de um corpo e mede sua inércia (resistência a mudar de velocidade). É medida em quilogramas e <b>não muda</b> de lugar para lugar. <b>Peso</b> é a força com que um planeta atrai o corpo: <b>P = m·g</b>, medido em newtons. Uma saca de 50 kg tem 50 kg na Terra, na Lua ou em Marte, mas pesa 500 N na Terra e cerca de 80 N na Lua.`,
`A <b>lei da gravitação universal</b> de Newton diz que dois corpos se atraem com força <b>F = G·M·m/d²</b>, proporcional ao produto das massas e inversamente proporcional ao <b>quadrado da distância</b> entre os centros (G = 6,67·10⁻¹¹ N·m²/kg²). Dobrando a distância, a força cai a 1/4; triplicando, a 1/9.`,
`Na superfície de um planeta de massa M e raio R, o peso é G·M·m/R², então <b>g = G·M/R²</b>. Dobrar a massa do planeta dobra g; dobrar o raio divide g por 4. A uma altura igual a um raio terrestre acima da superfície (distância 2R do centro), g cai para 1/4 do valor da superfície. Balanças de mola (dinamômetros) medem o peso; balanças de pratos comparam massas e dariam o mesmo resultado em qualquer planeta.`],
k:`Massa (kg) não muda; peso P = m·g (N) muda. F = G·M·m/d². g = G·M/R²: ∝ M e ∝ 1/R².`,
x:[`Num planeta com o dobro da massa e o dobro do raio da Terra, quanto vale g? Qual a massa e o peso de uma saca de 50 kg lá? (g<sub>Terra</sub> = 10 m/s²)`,
`g = G·M/R²: com M × 2 e R × 2, g fica 2/2² = 2/4 = 1/2 do da Terra.`,
`g<sub>planeta</sub> = 5 m/s².`,
`Massa: continua 50 kg.`,
`Peso: P = 50 · 5 = 250 N, metade dos 500 N que teria na Terra.`],
d:`A balança de feira com mola mede peso, mas é calibrada para mostrar quilogramas na Terra. Num outro planeta, ela mostraria um número errado; já a balança de pratos (com pesos padrão) continuaria certa. No dia a dia, dizemos “pesa 50 kg”, mas na física o correto é “tem massa de 50 kg”.`,
r:[`Confundir massa com peso, ou dar o peso em quilogramas.`,
`Achar que g é proporcional a 1/R (é 1/R²).`,
`Usar a distância à superfície em vez da distância ao centro do planeta na lei da gravitação.`,
`Achar que no espaço a massa “some”.`],
v:`O Enem cobra a diferença entre massa e peso, a gravidade em outros astros (Lua, Marte), marés e satélites. Vestibulares pedem g = GM/R² com proporções, a variação de g com a altitude e a força entre dois corpos.`}
});
Object.assign(QN,{
'saca-em-outro-planeta':[
[`<span class="tb">Um planeta hipotético tem o dobro da massa da Terra e o dobro do raio terrestre. Na Terra, g = 10 m/s². Uma saca de milho tem massa de 50 kg.</span>Na superfície desse planeta, a massa e o peso da saca são, respectivamente,`,
[`50 kg e 250 N`,`25 kg e 250 N`,`50 kg e 500 N`,`100 kg e 1 000 N`,`50 kg e 1 000 N`],
`A massa não muda: 50 kg. g = GM/R²: 2/2² = 1/2, então g = 5 m/s² e P = 50 · 5 = 250 N. Supor g proporcional a M/R daria o mesmo g da Terra (500 N).`],
[`<span class="tb">Um astronauta leva à Lua uma balança de pratos com pesos padrão e uma balança de mola (dinamômetro) calibrada na Terra. Ele mede uma saca de 6 kg nas duas.</span>Na Lua, onde g é cerca de 1/6 do da Terra,`,
[`a balança de pratos indica 6 kg, e a de mola indica o equivalente a cerca de 1 kg`,`as duas indicam 1 kg`,`as duas indicam 6 kg`,`a balança de pratos indica 1 kg e a de mola, 6 kg`,`nenhuma funciona na Lua`],
`A balança de pratos compara massas (a gravidade age igualmente nos dois pratos), então indica 6 kg. A de mola mede o peso, que é 6 vezes menor; calibrada para a Terra, mostra cerca de 1 kg.`],
[`<span class="tb">Em Marte, a aceleração da gravidade é de aproximadamente 3,7 m/s².</span>O peso de um agricultor de 60 kg em Marte seria`,
[`222 N`,`60 N`,`600 N`,`16 N`,`22 kg`],
`P = m·g = 60 · 3,7 = 222 N, cerca de 37% do peso na Terra (600 N). A massa continua 60 kg; peso em kg é erro de unidade.`],
[`<span class="tb">Na superfície da Terra, g ≈ 10 m/s². Um satélite está a uma altitude igual a um raio terrestre.</span>A aceleração da gravidade nesse ponto é aproximadamente`,
[`2,5 m/s²`,`5 m/s²`,`10 m/s²`,`0`,`1,1 m/s²`],
`A distância ao centro da Terra é 2R. Como g ∝ 1/d², g = 10/2² = 2,5 m/s². Usar g ∝ 1/d dá 5 m/s².`],
[`<span class="tb">Dois corpos se atraem gravitacionalmente com força F. A massa de cada um é dobrada e a distância entre eles também é dobrada.</span>A nova força de atração é`,
[`F`,`4F`,`2F`,`F/2`,`8F`],
`F’ = G·(2M)(2m)/(2d)² = 4/4 · G·M·m/d² = F. O aumento das massas (×4) é compensado pelo aumento da distância (÷4).`]]
});
Object.assign(TEO,{
'escalas-termometricas':{c:[
`<b>Temperatura</b> mede o grau de agitação das partículas (átomos e moléculas) de um corpo: quanto mais rápido elas se movem, em média, maior a temperatura. Não confunda com <b>calor</b>, que é energia em trânsito de um corpo mais quente para um mais frio. Termômetros funcionam porque alguma propriedade (o volume do mercúrio ou do álcool, a resistência elétrica, a radiação infravermelha emitida) muda com a temperatura.`,
`Uma escala é construída escolhendo dois <b>pontos fixos</b>. Na <b>Celsius</b>: fusão do gelo a 0 °C e ebulição da água a 100 °C (ao nível do mar), com 100 divisões. Na <b>Fahrenheit</b>: 32 °F e 212 °F, com 180 divisões. Na <b>Kelvin</b>, a escala absoluta do SI: 273 K e 373 K; o zero (0 K = −273 °C) é o <b>zero absoluto</b>, a menor temperatura possível. Não existe temperatura negativa em kelvin, e não se escreve “grau kelvin”.`,
`A conversão vem da proporção entre os segmentos: <b>C/5 = (F − 32)/9 = (K − 273)/5</b>. Para <b>variações</b>, o deslocamento do zero não importa: <b>ΔC = ΔK</b> e <b>ΔF = 1,8·ΔC</b>. A mesma técnica (regra de três entre pontos fixos) serve para qualquer escala inventada.`],
k:`C/5 = (F − 32)/9 = (K − 273)/5. Variações: ΔC = ΔK = ΔF/1,8. 0 K = −273 °C (zero absoluto).`,
x:[`O termômetro importado marca 104 °F na axila de um bezerro. Isso é febre? (Temperatura normal de bovinos: 38 a 39,5 °C.) Quanto isso vale em kelvin?`,
`C/5 = (104 − 32)/9 = 72/9 = 8.`,
`C = 5 · 8 = 40 °C.`,
`Em kelvin: K = 40 + 273 = 313 K.`,
`40 °C está acima da faixa normal de 38 a 39,5 °C: o bezerro está com febre e precisa de atenção.`],
d:`Na lida com o gado, o termômetro retal é a forma mais rápida de detectar doença: a temperatura normal dos bovinos (cerca de 38,5 °C) é mais alta que a humana. Equipamentos e manuais importados dos Estados Unidos muitas vezes usam °F, e é preciso converter.`,
r:[`Esquecer de subtrair 32 antes de converter de Fahrenheit.`,
`Usar a fórmula de conversão de temperaturas para converter variações.`,
`Escrever “°K” ou dar valores negativos em kelvin.`,
`Confundir temperatura com calor.`],
v:`O Enem cobra conversões em contextos de viagem, febre e clima, e a construção de escalas a partir de pontos fixos. Vestibulares pedem escalas arbitrárias, a temperatura em que duas escalas coincidem (−40 °C = −40 °F) e conversões de variações.`}
});
Object.assign(QN,{
'escalas-termometricas':[
[`<span class="tb">Um termômetro importado, graduado em Fahrenheit, marca 104 °F ao medir a temperatura de um bezerro. A temperatura normal desses animais fica entre 38 °C e 39,5 °C.</span>Em graus Celsius, a temperatura do bezerro é`,
[`40 °C, indicando febre`,`72 °C, indicando erro na medida`,`58 °C, indicando febre muito alta`,`39 °C, dentro do normal`,`25 °C, indicando hipotermia`],
`C/5 = (104 − 32)/9 = 8, então C = 40 °C, acima do normal. Esquecer de subtrair 32 leva a cerca de 58 °C.`],
[`<span class="tb">A temperatura normal do corpo humano é cerca de 37 °C.</span>Na escala Kelvin, essa temperatura vale`,
[`310 K`,`236 K`,`37 K`,`98,6 K`,`−236 K`],
`K = C + 273 = 37 + 273 = 310 K. 98,6 é o valor em °F. Subtrair 273 em vez de somar dá −236.`],
[`<span class="tb">Num dia de verão no sertão, a temperatura do ar sobe de 22 °C às 6 h para 37 °C às 14 h.</span>Essa variação de temperatura, expressa em Fahrenheit e em kelvin, vale, respectivamente,`,
[`27 °F e 15 K`,`59 °F e 288 K`,`15 °F e 15 K`,`27 °F e 288 K`,`8,3 °F e 15 K`],
`ΔC = 15 °C. ΔF = 1,8 · 15 = 27 °F. ΔK = ΔC = 15 K. Converter 15 °C como se fosse uma temperatura (e não uma variação) dá 59 °F e 288 K.`],
[`<span class="tb">Existe um valor de temperatura em que os termômetros Celsius e Fahrenheit indicam o mesmo número.</span>Esse valor é`,
[`−40`,`0`,`32`,`100`,`−273`],
`Fazendo C = F = x: x/5 = (x − 32)/9, então 9x = 5x − 160, 4x = −160 e x = −40. Assim, −40 °C = −40 °F.`],
[`<span class="tb">Uma estudante construiu um termômetro com uma escala própria, X. Ele marca 10 °X quando mergulhado em gelo fundente e 60 °X em água fervente, ao nível do mar.</span>Quando esse termômetro marca 30 °X, a temperatura em graus Celsius é`,
[`40 °C`,`30 °C`,`60 °C`,`20 °C`,`50 °C`],
`Proporção entre os pontos fixos: (C − 0)/(100 − 0) = (X − 10)/(60 − 10). Com X = 30: C/100 = 20/50, então C = 40 °C. Esquecer o deslocamento de 10 °X dá 60 °C.`]]
});
Object.assign(TEO,{
'arame-da-cerca':{c:[
`Ao receber calor, as partículas de um sólido vibram com mais amplitude e, em média, ficam mais afastadas: o corpo <b>dilata</b>. Ao esfriar, <b>contrai</b>. Para corpos longos e finos (fios, trilhos, canos), interessa a <b>dilatação linear</b>: <b>ΔL = L₀·α·ΔT</b>, em que α é o <b>coeficiente de dilatação linear</b> do material (em °C⁻¹). O aço tem α ≈ 1,2·10⁻⁵ °C⁻¹; o alumínio, cerca do dobro (2,4·10⁻⁵ °C⁻¹).`,
`Para superfícies, a <b>dilatação superficial</b> usa β = 2α: ΔA = A₀·β·ΔT. Para volumes, γ = 3α: ΔV = V₀·γ·ΔT. Um <b>furo</b> numa chapa dilata como se fosse feito do próprio material: aquecer uma chapa furada <b>aumenta</b> o furo. Líquidos só têm dilatação volumétrica e, em geral, dilatam mais que os recipientes: um tanque cheio até a boca transborda ao esquentar (dilatação aparente).`,
`Para não haver deformações, trilhos, pontes e calçadas têm <b>juntas de dilatação</b>, e fios de rede elétrica ficam com folga (mais “barriga” no calor). Uma <b>lâmina bimetálica</b>, feita de dois metais de α diferentes soldados, se curva ao ser aquecida, para o lado do metal que dilata menos; é usada em termostatos de ferro de passar e pisca-piscas. A água é uma exceção importante: entre 0 °C e 4 °C ela se contrai ao ser aquecida.`],
k:`ΔL = L₀·α·ΔT; β = 2α; γ = 3α. Furos dilatam como o material. Lâmina bimetálica curva para o lado de menor α.`,
x:[`Um lance de arame de aço tem 200 m. De madrugada está a 20 °C e ao meio-dia a 50 °C. Quanto ele aumenta? E se fosse de alumínio? (α<sub>aço</sub> = 1,2·10⁻⁵ °C⁻¹, α<sub>Al</sub> = 2,4·10⁻⁵ °C⁻¹)`,
`ΔT = 50 − 20 = 30 °C.`,
`Aço: ΔL = 200 · 1,2·10⁻⁵ · 30 = 0,072 m = 7,2 cm.`,
`Alumínio: o dobro, 14,4 cm.`,
`Por isso o arame bem esticado de manhã fica bambo ao meio-dia, e um arame esticado no calor pode arrebentar ou arrancar os mourões na madrugada fria.`],
d:`Quem faz cerca sabe que o arame estica e afrouxa conforme a hora do dia. Tampas de metal de vidros de conserva emperradas se soltam com água quente (o metal dilata mais que o vidro). Copos de vidro grosso trincam com água fervendo porque a parte de dentro dilata antes da de fora.`,
r:[`Esquecer de converter o resultado para centímetros (ou de usar o comprimento em metros).`,
`Achar que o furo de uma chapa aquecida diminui.`,
`Usar α para volumes em vez de γ = 3α.`,
`Achar que a dilatação depende só da temperatura final, e não da variação ΔT.`],
v:`O Enem cobra juntas de dilatação, fios elétricos, lâminas bimetálicas, transbordamento de combustível e o comportamento anômalo da água (lagos que congelam só na superfície). Vestibulares pedem cálculos de ΔL, ΔV e dilatação aparente.`}
});
Object.assign(QN,{
'arame-da-cerca':[
[`<span class="tb">Um lance de arame de aço de uma cerca tem 200 m de comprimento. A temperatura do arame passa de 20 °C, de madrugada, para 50 °C, ao meio-dia. O coeficiente de dilatação linear do aço é 1,2·10⁻⁵ °C⁻¹.</span>O aumento do comprimento do arame é de`,
[`7,2 cm`,`0,72 cm`,`72 cm`,`12 cm`,`2,4 cm`],
`ΔL = L₀·α·ΔT = 200 · 1,2·10⁻⁵ · 30 = 0,072 m = 7,2 cm. Usar a temperatura final (50 °C) em vez da variação dá 12 cm.`],
[`<span class="tb">Um fazendeiro pode usar fio de aço (α = 1,2·10⁻⁵ °C⁻¹) ou de alumínio (α = 2,4·10⁻⁵ °C⁻¹) numa cerca elétrica, com o mesmo comprimento e a mesma variação de temperatura.</span>Comparando os dois, o fio de alumínio`,
[`dilata o dobro do de aço`,`dilata a metade do de aço`,`dilata o mesmo, pois a variação de temperatura é a mesma`,`não dilata, pois é mais leve`,`dilata quatro vezes mais`],
`ΔL é proporcional a α. Com α duas vezes maior, a dilatação é o dobro.`],
[`<span class="tb">Uma chapa de ferro tem um furo circular por onde passa, com folga mínima, um parafuso. A chapa é aquecida uniformemente, mas o parafuso não.</span>Após o aquecimento, o furo`,
[`aumenta, e o parafuso passa com mais folga`,`diminui, e o parafuso não passa mais`,`permanece do mesmo tamanho`,`fica elíptico`,`diminui, mas o parafuso ainda passa`],
`O furo dilata como se fosse preenchido pelo próprio material da chapa: todas as dimensões aumentam, inclusive o diâmetro do furo.`],
[`<span class="tb">Uma lâmina bimetálica é formada por uma tira de latão (α = 1,9·10⁻⁵ °C⁻¹) soldada a uma tira de aço (α = 1,2·10⁻⁵ °C⁻¹). Ela está reta na temperatura ambiente e é aquecida.</span>Ao ser aquecida, a lâmina`,
[`curva-se, ficando o latão do lado de fora da curva`,`curva-se, ficando o aço do lado de fora da curva`,`permanece reta, só aumentando de comprimento`,`contrai-se`,`curva-se para o lado do latão`],
`O latão dilata mais, então fica mais comprido e ocupa o lado externo (maior) da curva. A lâmina se curva para o lado do aço, que dilata menos. Esse movimento abre ou fecha contatos em termostatos.`],
[`<span class="tb">Um tanque de aço de 50 L é completamente cheio de gasolina a 20 °C, pela manhã. À tarde, o conjunto chega a 40 °C. Coeficientes de dilatação volumétrica: gasolina, 9,6·10⁻⁴ °C⁻¹; aço, 3,6·10⁻⁵ °C⁻¹.</span>O volume de gasolina que transborda é aproximadamente`,
[`0,92 L`,`0,96 L`,`0,036 L`,`1,0 L`,`9,6 L`],
`Gasolina: 50 · 9,6·10⁻⁴ · 20 = 0,96 L. Tanque: 50 · 3,6·10⁻⁵ · 20 = 0,036 L. Transborda a diferença (dilatação aparente): 0,96 − 0,036 ≈ 0,92 L.`]]
});
Object.assign(TEO,{
'cafe-no-fogao':{c:[
`<b>Calor</b> é energia térmica em trânsito, que flui espontaneamente do corpo mais quente para o mais frio. Quando o calor recebido muda apenas a temperatura, sem mudança de estado, ele se chama <b>calor sensível</b> e vale <b>Q = m·c·ΔT</b>. A unidade prática é a <b>caloria</b>: 1 cal aquece 1 g de água em 1 °C; 1 cal ≈ 4,2 J. A “Caloria” dos alimentos é a quilocaloria (1 kcal = 1 000 cal).`,
`O <b>calor específico</b> c indica quanta energia cada grama de um material precisa para subir 1 °C. A água tem c = 1 cal/(g·°C), um dos mais altos da natureza; o ferro tem cerca de 0,11 e a areia, cerca de 0,2. Por isso a areia da praia queima o pé ao meio-dia e esfria rápido à noite, enquanto o mar varia pouco. A <b>capacidade térmica</b> de um corpo inteiro é <b>C = m·c</b> (cal/°C).`,
`A rapidez do aquecimento depende da <b>potência útil</b> da fonte: <b>P = Q/Δt</b>, logo Δt = m·c·ΔT/P<sub>útil</sub>. Só uma parte da energia do combustível chega à água: o fogão a lenha aberto aproveita cerca de 10 a 15%; o fogão a gás, cerca de 40 a 50%; a chaleira elétrica, mais de 80%.`],
k:`Q = m·c·ΔT (c<sub>água</sub> = 1 cal/g·°C ≈ 4,2 J/g·°C). Δt = Q/P<sub>útil</sub>. C = m·c.`,
x:[`Quanto tempo uma boca de fogão a gás com potência útil de 1,5 kW leva para levar 1 L de água de 25 °C a 100 °C para o café?`,
`Calor: Q = 1 000 g · 1 cal/(g·°C) · 75 °C = 75 000 cal.`,
`Em joules: 75 000 · 4,2 = 315 000 J.`,
`Tempo: Δt = 315 000/1 500 = 210 s = 3,5 min.`,
`Numa boca pequena, com 0,75 kW úteis, levaria o dobro: 7 min.`],
d:`No fogão a lenha, a água do café demora mais e se gasta mais lenha porque boa parte do calor escapa pelos lados. Fogões ecológicos, com câmara fechada e chaminé, aproveitam muito mais a lenha e tiram a fumaça de dentro de casa.`,
r:[`Esquecer de converter litros para gramas (1 L de água ≈ 1 000 g).`,
`Misturar calorias e joules na mesma conta.`,
`Confundir calor específico (do material) com capacidade térmica (do corpo inteiro).`,
`Usar a potência total do combustível em vez da potência útil.`],
v:`O Enem cobra calor específico (brisas, clima de regiões costeiras, areia × água), energia dos alimentos e aquecimento de água em chuveiros e chaleiras. Vestibulares pedem Q = m·c·ΔT com potência, rendimento e gráficos temperatura × tempo.`}
});
Object.assign(QN,{
'cafe-no-fogao':[
[`<span class="tb">Para passar o café, uma pessoa aquece 1 L de água de 25 °C até 100 °C numa boca de fogão que transfere à água uma potência útil de 1,5 kW. Use c = 4,2 J/(g·°C) e densidade da água 1 g/mL.</span>O tempo de aquecimento é`,
[`3,5 min`,`1,5 min`,`210 min`,`35 min`,`50 s`],
`Q = 1 000 · 4,2 · 75 = 315 000 J. Δt = 315 000/1 500 = 210 s = 3,5 min. Ler os 210 s como minutos é um erro de unidade.`],
[`<span class="tb">Ao meio-dia, a areia da beira de um açude está muito quente, enquanto a água está apenas morna. À noite, a areia fica fria e a água continua morna. Ambas recebem praticamente a mesma energia do Sol por área.</span>Essa diferença se deve principalmente ao fato de a água ter`,
[`calor específico muito maior que o da areia`,`calor específico menor que o da areia`,`maior condutividade térmica que a areia`,`temperatura de fusão maior`,`menor massa que a areia`],
`Com c maior, a água precisa de mais energia para variar a temperatura e também perde temperatura mais devagar. A areia, de c pequeno, esquenta e esfria rapidamente.`],
[`<span class="tb">Uma panela de ferro de 2 kg (c = 0,11 cal/g·°C) e uma porção de água de massa m (c = 1 cal/g·°C) têm a mesma capacidade térmica.</span>O valor de m é`,
[`220 g`,`2 000 g`,`22 g`,`18 g`,`110 g`],
`Capacidade da panela: C = 2 000 · 0,11 = 220 cal/°C. Para a água: m · 1 = 220, então m = 220 g. Uma panela pesada “equivale”, termicamente, a pouca água.`],
[`<span class="tb">Um pão fornece 250 kcal (250 000 cal) de energia ao organismo.</span>Se toda essa energia fosse usada para aquecer água de 20 °C a 70 °C, poderia aquecer`,
[`5 L`,`12,5 L`,`3,6 L`,`250 L`,`50 L`],
`Cada grama precisa de 1 · 50 = 50 cal. m = 250 000/50 = 5 000 g = 5 L. Usar a temperatura final (70) em vez da variação (50) dá cerca de 3,6 L.`],
[`<span class="tb">Para ferver água, uma família usa um fogão a lenha aberto, com rendimento de 10%. Para aquecer uma chaleira são necessários 315 kJ, e a lenha fornece 15 MJ por kg ao queimar.</span>A massa de lenha queimada para aquecer essa chaleira é aproximadamente`,
[`210 g`,`21 g`,`2,1 kg`,`31,5 g`,`1,5 kg`],
`Energia que a lenha precisa liberar: 315 kJ/0,10 = 3 150 kJ. Massa: 3 150 kJ/15 000 kJ/kg = 0,21 kg = 210 g. Sem considerar o rendimento, seriam só 21 g.`]]
});
Object.assign(TEO,{
'banho-de-cuia':{c:[
`Quando corpos a temperaturas diferentes são postos em contato, o mais quente <b>cede</b> calor e o mais frio <b>recebe</b>, até todos atingirem a mesma temperatura: o <b>equilíbrio térmico</b>. A <b>lei zero da termodinâmica</b> diz que, se A está em equilíbrio com B e B com C, então A está em equilíbrio com C; é por isso que o termômetro funciona.`,
`Num recipiente isolado (sem perdas para o ambiente), a energia se conserva: o calor cedido pelos corpos quentes é igual ao recebido pelos frios. Escrevendo com sinais (ΔT negativo para quem esfria): <b>ΣQ = Σm·c·ΔT = 0</b>. Quando todos os corpos são da mesma substância, o c se cancela e a temperatura final é uma <b>média ponderada pelas massas</b>: <b>T<sub>eq</sub> = (m₁·T₁ + m₂·T₂)/(m₁ + m₂)</b>.`,
`Com substâncias diferentes, quem tem maior capacidade térmica (m·c) “puxa” o equilíbrio para perto da sua temperatura. Uma barra de ferro quente jogada num balde de água esquenta pouco a água, porque o ferro tem c pequeno. Se houver mudança de estado (gelo derretendo, por exemplo), é preciso incluir o calor latente. Na prática há perdas, e a temperatura real fica um pouco abaixo da calculada.`],
k:`ΣQ = 0 (cedido = recebido). Mesma substância: T<sub>eq</sub> = (m₁T₁ + m₂T₂)/(m₁ + m₂).`,
x:[`Para o banho de cuia, mistura-se 3 L de água a 80 °C com 9 L de água do pote a 24 °C. Qual a temperatura final? Quanta água fria seria necessária para chegar a 40 °C?`,
`Média ponderada: T = (3 · 80 + 9 · 24)/(3 + 9) = (240 + 216)/12 = 38 °C.`,
`Para 40 °C, o calor cedido pela quente é igual ao recebido pela fria: 3 · (80 − 40) = m · (40 − 24).`,
`120 = 16 · m, então m = 7,5 L.`,
`Com menos água fria (7,5 L em vez de 9 L), a mistura fica mais quente, como esperado.`],
d:`Esquentar um pouco de água no fogão e misturar com a água fria do pote para o banho de cuia é um cálculo de equilíbrio térmico feito “no olho”. O mesmo raciocínio serve para dar banho em recém-nascido (cerca de 37 °C) e para preparar a mamadeira.`,
r:[`Calcular a média simples das temperaturas quando as massas são diferentes.`,
`Esquecer os sinais: calor cedido e recebido têm sinais opostos.`,
`Achar que o “frio” passa do corpo frio para o quente. Quem flui é o calor, do quente para o frio.`,
`Esquecer o calor específico quando as substâncias são diferentes.`],
v:`O Enem cobra misturas de água para banho, bebidas com gelo e o conceito de equilíbrio térmico. Vestibulares pedem calorímetros com várias substâncias, mudanças de estado e o equivalente em água do recipiente.`}
});
Object.assign(QN,{
'banho-de-cuia':[
[`<span class="tb">Para o banho de cuia, uma mãe mistura 3 L de água aquecida a 80 °C com 9 L de água do pote a 24 °C, num balde. Despreze as trocas de calor com o balde e o ambiente.</span>A temperatura final da água é`,
[`38 °C`,`52 °C`,`44 °C`,`32 °C`,`56 °C`],
`T = (3 · 80 + 9 · 24)/12 = 456/12 = 38 °C. A média simples das temperaturas, (80 + 24)/2 = 52 °C, ignora que há três vezes mais água fria.`],
[`<span class="tb">Há 4 L de água a 85 °C numa chaleira. Quer-se obter água a 40 °C, adicionando água do pote a 25 °C. Despreze perdas.</span>O volume de água do pote necessário é`,
[`12 L`,`4 L`,`3 L`,`9 L`,`1,3 L`],
`Calor cedido = recebido: 4 · (85 − 40) = V · (40 − 25). 180 = 15·V, então V = 12 L. Inverter a razão dá cerca de 1,3 L.`],
[`<span class="tb">Um ferreiro mergulha uma peça de ferro de 500 g, a 200 °C, em 1 kg de água a 20 °C, num recipiente isolado. Calores específicos: ferro, 0,11 cal/(g·°C); água, 1 cal/(g·°C).</span>A temperatura de equilíbrio é aproximadamente`,
[`29 °C`,`80 °C`,`110 °C`,`20 °C`,`140 °C`],
`500 · 0,11 · (200 − T) = 1 000 · 1 · (T − 20). 11 000 − 55T = 1 000T − 20 000, então T = 31 000/1 055 ≈ 29 °C. A média ponderada só pelas massas (80 °C) ignora que o ferro tem c muito menor.`],
[`<span class="tb">Uma criança diz que, ao colocar gelo num copo de suco, “o frio do gelo passa para o suco”.</span>Do ponto de vista da física, o correto é dizer que`,
[`o suco cede calor ao gelo até que ambos atinjam a mesma temperatura`,`o gelo cede frio ao suco até que ambos atinjam a mesma temperatura`,`o gelo e o suco trocam frio e calor na mesma quantidade`,`o calor passa do gelo para o suco`,`não há troca de energia, apenas mistura`],
`Calor é energia que flui do corpo de maior temperatura para o de menor. Não existe “frio” como forma de energia: o suco esfria porque perde calor.`],
[`<span class="tb">Um estudante mistura água quente e fria num balde de plástico aberto e calcula a temperatura de equilíbrio. Ao medir com um termômetro, encontra um valor um pouco menor que o calculado.</span>A explicação mais provável é que`,
[`parte do calor foi perdida para o balde e para o ar durante a mistura`,`a lei da conservação da energia não vale para líquidos`,`a água fria cedeu calor à quente`,`o termômetro mede calor, e não temperatura`,`o calor específico da água muda ao misturar`],
`O cálculo supõe um sistema isolado. Na prática, a água perde energia para o recipiente e para o ar (por condução, convecção e evaporação), e a temperatura real fica um pouco menor.`]]
});
Object.assign(TEO,{
'engenho-rapadura':{c:[
`Uma substância pura, sob pressão constante, muda de estado a uma <b>temperatura fixa</b> (a água ferve a 100 °C ao nível do mar). Durante a mudança, todo o calor recebido é usado para afastar as partículas e romper as interações entre elas, e a <b>temperatura não sobe</b>. Esse calor é o <b>calor latente</b>: <b>Q = m·L</b>.`,
`Para a água: fusão, L<sub>F</sub> ≈ 80 cal/g; vaporização, L<sub>V</sub> ≈ 540 cal/g. Vaporizar 1 g de água exige 540 cal, mais de cinco vezes o necessário para aquecê-la de 0 °C a 100 °C (100 cal). Na <b>curva de aquecimento</b> (temperatura × calor fornecido), os trechos inclinados são aquecimentos (calor sensível) e os <b>patamares</b> são as mudanças de estado (calor latente).`,
`No caminho inverso, a substância <b>libera</b> a mesma quantidade de calor: ao condensar, cada grama de vapor libera 540 cal. Por isso uma queimadura com vapor é pior que com água fervente. Misturas como a garapa (água com açúcar) não são substâncias puras: ela ferve a pouco mais de 100 °C, e a temperatura sobe aos poucos à medida que a água evapora e o caldo engrossa até o ponto da rapadura, a cerca de 115 a 120 °C.`],
k:`Q = m·L, com temperatura constante na mudança de estado. Água: L<sub>F</sub> = 80 cal/g, L<sub>V</sub> = 540 cal/g. Patamares da curva = mudanças de estado.`,
x:[`No engenho, é preciso evaporar 100 kg de água da garapa, que já está fervendo. Quanta energia isso exige? Quanto tempo leva uma fornalha que entrega 60 kW ao tacho? (L = 540 cal/g, 1 cal = 4,2 J)`,
`Energia: Q = m·L = 100 000 g · 540 cal/g = 5,4·10⁷ cal.`,
`Em joules: 5,4·10⁷ · 4,2 ≈ 2,27·10⁸ J.`,
`Tempo: Δt = 2,27·10⁸/6·10⁴ ≈ 3 780 s ≈ 63 min.`,
`Aquecer essa mesma água de 25 °C a 100 °C custaria só 7,5·10⁶ cal, sete vezes menos que evaporá-la.`],
d:`Nos engenhos de rapadura do Cariri e da serra, a garapa passa por uma sequência de tachos, perdendo água até virar melado e rapadura. A fornalha consome muito bagaço de cana justamente porque evaporar água exige uma enorme quantidade de energia. O ponto da rapadura é reconhecido pela temperatura e pela consistência do melado.`,
r:[`Achar que a temperatura sobe durante a ebulição da água pura.`,
`Usar Q = m·c·ΔT durante uma mudança de estado.`,
`Esquecer o calor latente ao calcular o calor total para derreter gelo e aquecer a água.`,
`Achar que a garapa se comporta como água pura (ela ferve um pouco acima de 100 °C, e a temperatura sobe à medida que engrossa).`],
v:`O Enem cobra curvas de aquecimento, panela de pressão, suor, destilação e queimaduras por vapor. Vestibulares pedem o calor total em várias etapas (gelo a −10 °C até vapor, por exemplo) e a leitura de gráficos.`}
});
Object.assign(QN,{
'engenho-rapadura':[
[`<span class="tb">Num engenho, é preciso evaporar 100 kg de água da garapa, que já está em ebulição. A fornalha transfere ao tacho uma potência útil de 60 kW. Use L<sub>V</sub> = 540 cal/g e 1 cal = 4,2 J.</span>O tempo necessário é aproximadamente`,
[`63 min`,`15 min`,`6,3 min`,`3,8 h`,`9 min`],
`Q = 100 000 · 540 = 5,4·10⁷ cal ≈ 2,27·10⁸ J. Δt = 2,27·10⁸/6·10⁴ ≈ 3 780 s ≈ 63 min. Esquecer a conversão de calorias para joules dá cerca de 15 min.`],
[`<span class="tb">O gráfico da temperatura de uma amostra de água pura, aquecida a pressão constante desde −10 °C até 110 °C, apresenta trechos inclinados e dois trechos horizontais.</span>Os trechos horizontais correspondem`,
[`às mudanças de estado (fusão a 0 °C e ebulição a 100 °C), em que o calor recebido não altera a temperatura`,`a momentos em que a fonte de calor foi desligada`,`ao aquecimento do gelo e do vapor`,`ao resfriamento da água`,`a erros do termômetro`],
`Nos patamares, o calor é latente: usado para mudar o estado, sem variar a temperatura. Nos trechos inclinados, o calor é sensível (Q = m·c·ΔT).`],
[`<span class="tb">Para a água: calor específico 1 cal/(g·°C) e calor latente de vaporização 540 cal/g.</span>A energia necessária para vaporizar 1 g de água a 100 °C é quantas vezes a necessária para aquecer 1 g de água de 0 °C a 100 °C?`,
[`5,4 vezes`,`540 vezes`,`1,0 vez`,`100 vezes`,`0,19 vez`],
`Aquecer de 0 a 100 °C: 1 · 1 · 100 = 100 cal. Vaporizar: 540 cal. Razão: 540/100 = 5,4.`],
[`<span class="tb">Num copo, há 200 g de gelo a 0 °C. Deseja-se obter água líquida a 20 °C. Use L<sub>F</sub> = 80 cal/g e c<sub>água</sub> = 1 cal/(g·°C).</span>A quantidade de calor que o gelo precisa receber é`,
[`20 000 cal`,`16 000 cal`,`4 000 cal`,`100 cal`,`12 000 cal`],
`Fusão: 200 · 80 = 16 000 cal. Aquecimento de 0 a 20 °C: 200 · 1 · 20 = 4 000 cal. Total: 20 000 cal. Esquecer uma das etapas leva a 16 000 ou 4 000 cal.`],
[`<span class="tb">No engenho, os trabalhadores sabem que uma queimadura com o vapor que sai do tacho costuma ser mais grave do que um respingo de água fervente, ambos a cerca de 100 °C.</span>A explicação física é que o vapor,`,
[`ao condensar na pele, libera o calor latente de vaporização, além do calor sensível`,`está a uma temperatura muito maior que 100 °C`,`tem calor específico maior que o da água líquida`,`é invisível e por isso não é percebido`,`conduz calor melhor que a água líquida`],
`Cada grama de vapor que condensa na pele libera cerca de 540 cal antes mesmo de começar a esfriar. A água a 100 °C só libera calor sensível ao esfriar.`]]
});
Object.assign(TEO,{
'telhado-quente':{c:[
`O calor se propaga de três maneiras. Na <b>condução</b>, a energia passa de partícula para partícula, sem que a matéria se desloque; é o principal processo nos sólidos. Metais são bons condutores (têm elétrons livres); ar parado, madeira, palha e cerâmica são maus condutores (<b>isolantes</b>). A <b>lei de Fourier</b> dá o fluxo de calor por condução através de uma parede: <b>Φ = k·A·ΔT/e</b>, em watts, em que k é a condutividade, A a área e e a espessura.`,
`Na <b>convecção</b>, o próprio fluido (ar ou água) se desloca: a parte aquecida fica menos densa e sobe; a fria desce, formando <b>correntes de convecção</b>. Ela explica por que o ar-condicionado fica no alto e o aquecedor embaixo, as brisas do litoral e o refresco que o lanternim (abertura no alto do telhado) traz ao deixar o ar quente sair.`,
`Na <b>radiação</b>, a energia viaja como onda eletromagnética, principalmente infravermelho, e atravessa até o vácuo: é assim que o calor do Sol chega à Terra. Superfícies escuras e foscas absorvem e emitem mais; claras e brilhantes refletem mais. Uma telha de zinco, fina e boa condutora, esquenta e repassa calor quase sem barreira, e ainda irradia para dentro; telha de barro e palha de carnaúba, mais espessas e isolantes, retardam a entrada de calor.`],
k:`Condução: Φ = k·A·ΔT/e (sólidos). Convecção: movimento do fluido (ar quente sobe). Radiação: ondas eletromagnéticas, inclusive no vácuo; claro reflete, escuro absorve.`,
x:[`Uma parede de tijolo (k = 0,7 W/m·K) tem 10 m², 14 cm de espessura, e a diferença de temperatura entre o lado do sol e o de dentro é de 10 °C. Qual o fluxo de calor? E se a parede tivesse o dobro da espessura?`,
`Φ = k·A·ΔT/e = 0,7 · 10 · 10/0,14.`,
`Φ = 70/0,14 = 500 W, como cinco lâmpadas incandescentes de 100 W aquecendo a casa.`,
`Com o dobro da espessura (28 cm), o fluxo cai pela metade: 250 W.`,
`Uma camada de material com k menor (isopor, palha, ar preso) reduziria ainda mais.`],
d:`As casas de taipa, com paredes grossas, e os telhados de palha de carnaúba são frescos porque usam materiais isolantes. Casas com telha de zinco ou de fibrocimento ficam quentíssimas à tarde. Pé-direito alto, lanternim, cobogós e telhados pintados de branco são soluções simples de conforto térmico.`,
r:[`Achar que o metal está “mais frio” ao toque porque tem menos calor. Ele conduz o calor da mão mais rápido.`,
`Achar que a convecção acontece em sólidos.`,
`Achar que a radiação precisa de um meio para se propagar.`,
`Esquecer que dobrar a espessura reduz o fluxo à metade (e não o contrário).`],
v:`O Enem cobra muito os processos de propagação: garrafa térmica, estufas, geladeira (congelador no alto), brisas marítimas, inversão térmica, roupas para o frio, coletores solares. Vestibulares pedem a lei de Fourier e associações de paredes.`}
});
Object.assign(QN,{
'telhado-quente':[
[`<span class="tb">Uma parede de tijolos tem 10 m² de área e 14 cm de espessura. A face externa está a 40 °C e a interna, a 30 °C. A condutividade térmica do tijolo é 0,7 W/(m·K).</span>O fluxo de calor que atravessa a parede, por condução, é`,
[`500 W`,`5 W`,`50 000 W`,`9,8 W`,`5 000 W`],
`Φ = k·A·ΔT/e = 0,7 · 10 · 10/0,14 = 500 W. Usar e = 14 (em cm) dá 5 W; multiplicar pela espessura em vez de dividir dá 9,8 W.`],
[`<span class="tb">Numa casa no sertão, ao meio-dia: (1) o Sol aquece as telhas; (2) o calor atravessa as telhas e chega à face interna; (3) o ar quente sobe e sai pelo lanternim, no alto do telhado, enquanto o ar mais fresco entra pelas janelas.</span>Os processos de propagação de calor em (1), (2) e (3) são, respectivamente,`,
[`radiação, condução e convecção`,`condução, radiação e convecção`,`convecção, condução e radiação`,`radiação, convecção e condução`,`condução, convecção e radiação`],
`O calor do Sol chega por ondas eletromagnéticas (radiação), atravessa o material sólido da telha (condução) e o ar aquecido, menos denso, sobe e circula (convecção).`],
[`<span class="tb">Uma prefeitura do semiárido pintou de branco os telhados de uma escola. A temperatura nas salas caiu alguns graus.</span>A principal razão é que superfícies brancas`,
[`refletem a maior parte da radiação solar, absorvendo menos energia`,`conduzem melhor o calor para fora`,`produzem correntes de convecção mais fortes`,`emitem frio por radiação`,`impedem a passagem do ar quente`],
`A tinta branca reflete grande parte da luz e do infravermelho do Sol. Com menos energia absorvida, a telha esquenta menos e transmite menos calor para dentro.`],
[`<span class="tb">Uma garrafa térmica tem paredes duplas de vidro, com vácuo entre elas, e as faces internas espelhadas. A tampa é de plástico grosso.</span>O vácuo e o espelhamento servem, respectivamente, para reduzir as perdas de calor por`,
[`condução e convecção; radiação`,`radiação; condução`,`convecção; condução`,`radiação; convecção`,`condução; convecção`],
`Sem matéria entre as paredes, não há condução nem convecção. As superfícies espelhadas refletem o infravermelho, reduzindo a radiação. A tampa grossa limita a convecção e a condução pela boca.`],
[`<span class="tb">Para isolar o teto de um galpão, pode-se usar uma camada de 2 cm de isopor (k = 0,04 W/m·K) ou uma laje de concreto de 10 cm (k = 1,0 W/m·K), com a mesma área e a mesma diferença de temperatura.</span>Comparando os fluxos de calor, o do isopor é`,
[`5 vezes menor que o do concreto`,`5 vezes maior que o do concreto`,`25 vezes menor que o do concreto`,`igual ao do concreto`,`125 vezes menor que o do concreto`],
`Φ ∝ k/e. Isopor: 0,04/0,02 = 2. Concreto: 1,0/0,10 = 10. O fluxo pelo isopor é 10/2 = 5 vezes menor, apesar de ser bem mais fino.`]]
});
Object.assign(TEO,{
'panela-de-pressao':{c:[
`O estado de um gás é descrito por três grandezas: <b>pressão</b> (P), <b>volume</b> (V) e <b>temperatura absoluta</b> (T, sempre em kelvin). Para uma quantidade fixa de gás ideal, vale a <b>equação geral</b>: <b>P·V/T = constante</b>, ou a <b>equação de Clapeyron</b>: <b>P·V = n·R·T</b> (n em mols, R ≈ 8,31 J/mol·K ou 0,082 atm·L/mol·K).`,
`Casos particulares: na <b>transformação isotérmica</b> (T constante), P·V = constante (lei de Boyle): comprimindo o gás à metade, a pressão dobra. Na <b>isobárica</b> (P constante), V/T = constante. Na <b>isovolumétrica</b> ou isocórica (V constante, como a panela fechada), <b>P/T = constante</b>: a pressão cresce na proporção da temperatura absoluta. Usar graus Celsius nessas razões é o erro mais comum.`,
`A temperatura de <b>ebulição</b> da água depende da pressão externa: ela ferve quando a pressão do seu vapor iguala a pressão sobre a superfície. Ao nível do mar (1 atm), isso ocorre a 100 °C. Na panela de pressão, a válvula mantém a pressão em cerca de 2 atm, e a água só ferve a cerca de 120 °C: os alimentos cozinham bem mais rápido. Em lugares altos, onde a pressão atmosférica é menor, a água ferve abaixo de 100 °C e o feijão demora mais.`],
k:`P·V/T = constante (T em kelvin!). Volume fixo: P₁/T₁ = P₂/T₂. Mais pressão → maior temperatura de ebulição.`,
x:[`O ar de uma panela de pressão fechada está a 27 °C e 1 atm. Se for aquecido a 127 °C, sem escapar, qual a pressão?`,
`Converter para kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.`,
`Volume constante: P₂ = P₁·T₂/T₁ = 1 · 400/300.`,
`P₂ ≈ 1,33 atm.`,
`Usar Celsius daria 127/27 ≈ 4,7 atm, um erro grave. Na panela real, o vapor de água eleva bastante a pressão, até a válvula começar a liberar.`],
d:`A panela de pressão é indispensável para cozinhar feijão de corda, mocotó e carne de bode. A válvula precisa estar limpa: se entupir, a pressão sobe sem controle, e por isso a panela tem também a válvula de segurança. Nas serras de Guaramiranga ou da Ibiapaba, a água ferve um pouco abaixo de 100 °C.`,
r:[`Usar temperaturas em Celsius nas leis dos gases.`,
`Achar que a panela de pressão cozinha mais rápido porque “a pressão amolece” o alimento. É a temperatura mais alta.`,
`Achar que a água sempre ferve a 100 °C.`,
`Esquecer qual grandeza está constante e aplicar a relação errada.`],
v:`O Enem cobra a panela de pressão, a ebulição em altitude, pneus que esquentam, latas de spray que não devem ir ao fogo e o balão de ar quente. Vestibulares pedem as transformações gasosas com gráficos P × V e a equação de Clapeyron.`}
});
Object.assign(QN,{
'panela-de-pressao':[
[`<span class="tb">Uma panela de pressão contém ar a 27 °C e 1,0 atm quando é fechada. O ar é aquecido até 127 °C, sem escapar e sem variação de volume. Considere o ar como gás ideal.</span>A pressão do ar dentro da panela passa a ser aproximadamente`,
[`1,33 atm`,`4,7 atm`,`0,75 atm`,`1,0 atm`,`2,0 atm`],
`Volume constante: P₂ = P₁·T₂/T₁ = 1,0 · 400/300 ≈ 1,33 atm, com temperaturas em kelvin. Usar Celsius (127/27) dá cerca de 4,7 atm, valor errado.`],
[`<span class="tb">Na panela de pressão, a válvula mantém a pressão interna em cerca de 2 atm. O feijão cozinha em cerca de um terço do tempo de uma panela comum.</span>A principal razão para o cozimento mais rápido é que`,
[`a pressão maior eleva a temperatura de ebulição da água, e o alimento cozinha a cerca de 120 °C`,`a pressão maior esmaga as fibras do alimento`,`a água ferve a uma temperatura menor dentro da panela`,`o vapor não sai, e a panela usa menos energia`,`a pressão impede a água de ferver, mantendo-a a 100 °C`],
`A água ferve quando a pressão do vapor iguala a pressão sobre ela. Com 2 atm, isso ocorre a cerca de 120 °C. A temperatura mais alta acelera as reações do cozimento.`],
[`<span class="tb">Uma família que morava no litoral se mudou para uma cidade a 1 000 m de altitude. Ela percebeu que, ao cozinhar em panela comum, o feijão passou a demorar mais.</span>Isso ocorre porque, na cidade mais alta,`,
[`a pressão atmosférica é menor, e a água ferve abaixo de 100 °C`,`a pressão atmosférica é maior, e a água ferve acima de 100 °C`,`o ar é mais frio e a chama esquenta menos`,`a gravidade é menor e a água demora a ferver`,`a água tem mais sais minerais`],
`Com menos ar acima, a pressão atmosférica cai e a água entra em ebulição a uma temperatura menor (cerca de 97 °C a 1 000 m). Cozinhando a uma temperatura mais baixa, o feijão demora mais.`],
[`<span class="tb">De manhã, a 17 °C, o ar de um pneu de moto tem pressão absoluta de 2,9 atm. Ao meio-dia, depois de rodar no asfalto quente, o ar chega a 47 °C. Considere o volume do pneu constante.</span>A nova pressão absoluta é aproximadamente`,
[`3,2 atm`,`8,0 atm`,`2,6 atm`,`2,9 atm`,`4,7 atm`],
`P₂ = 2,9 · (47 + 273)/(17 + 273) = 2,9 · 320/290 = 3,2 atm. Usar Celsius (2,9 · 47/17) dá cerca de 8,0 atm. Por isso a calibragem deve ser feita com os pneus frios.`],
[`<span class="tb">Uma seringa tem a ponta tampada e contém 30 mL de ar a 1 atm. O êmbolo é empurrado lentamente, sem variação de temperatura, até o volume chegar a 10 mL.</span>A pressão do ar dentro da seringa passa a ser`,
[`3 atm`,`1/3 atm`,`1 atm`,`9 atm`,`20 atm`],
`Isotérmica (lei de Boyle): P₁·V₁ = P₂·V₂. 1 · 30 = P₂ · 10, então P₂ = 3 atm. O volume caiu a um terço e a pressão triplicou.`]]
});
Object.assign(TEO,{
'motor-do-trator':{c:[
`Uma <b>máquina térmica</b> transforma calor em trabalho operando em ciclos: recebe calor Q<sub>q</sub> de uma <b>fonte quente</b> (a combustão do diesel), realiza trabalho τ (move o pistão e o trator) e rejeita calor Q<sub>f</sub> para uma <b>fonte fria</b> (o ar, pelo escapamento e pelo radiador). Pela <b>1ª lei da termodinâmica</b> (conservação da energia), em cada ciclo: <b>τ = Q<sub>q</sub> − Q<sub>f</sub></b>.`,
`O <b>rendimento</b> é a fração do calor recebido que vira trabalho: <b>η = τ/Q<sub>q</sub> = 1 − Q<sub>f</sub>/Q<sub>q</sub></b>. A <b>2ª lei da termodinâmica</b> diz que é impossível uma máquina que transforme integralmente calor em trabalho: sempre é preciso rejeitar calor para uma fonte fria. Calor flui espontaneamente só do quente para o frio.`,
`O rendimento máximo possível entre duas temperaturas é o do <b>ciclo de Carnot</b>, uma máquina ideal: <b>η<sub>Carnot</sub> = 1 − T<sub>f</sub>/T<sub>q</sub></b>, com temperaturas em <b>kelvin</b>. Quanto maior a diferença entre as fontes, maior o rendimento possível. Motores reais ficam bem abaixo: motores a diesel chegam a 35–45%; a gasolina, 25–30%; o resto é calor jogado fora.`],
k:`τ = Q<sub>q</sub> − Q<sub>f</sub>; η = τ/Q<sub>q</sub>. Nunca 100% (2ª lei). Máximo: η<sub>Carnot</sub> = 1 − T<sub>f</sub>/T<sub>q</sub> (kelvin).`,
x:[`No motor de um trator, a combustão ocorre a cerca de 927 °C e o ambiente está a 27 °C. Qual o rendimento máximo teórico? Se o motor real tem 30% e recebe 1 000 J por ciclo, quanto rejeita?`,
`Temperaturas em kelvin: T<sub>q</sub> = 1 200 K; T<sub>f</sub> = 300 K.`,
`Carnot: η = 1 − 300/1 200 = 0,75 = 75%.`,
`Motor real: τ = 0,30 · 1 000 = 300 J por ciclo.`,
`Rejeitado: Q<sub>f</sub> = 1 000 − 300 = 700 J, que saem como calor pelo escapamento e pelo radiador.`],
d:`O trator aquece muito porque mais da metade da energia do diesel vira calor rejeitado; o radiador e a ventoinha existem para tirar esse calor. Motores bem regulados, com filtros limpos e bicos em bom estado, se aproximam mais do rendimento de projeto e gastam menos combustível.`,
r:[`Usar Celsius na fórmula de Carnot.`,
`Achar que um motor perfeito, sem atrito, teria 100% de rendimento.`,
`Esquecer que o calor rejeitado é Q<sub>q</sub> − τ.`,
`Achar que o rendimento de Carnot é o rendimento real dos motores.`],
v:`O Enem cobra máquinas térmicas (motores de carro, usinas termelétricas e nucleares, geladeiras), rendimento e a 2ª lei. Vestibulares pedem Carnot, ciclos em gráficos P × V (trabalho = área do ciclo) e a 1ª lei com trabalho e energia interna.`}
});
Object.assign(QN,{
'motor-do-trator':[
[`<span class="tb">Num motor a diesel, a temperatura dos gases da combustão chega a cerca de 927 °C, e o calor é rejeitado para o ambiente a 27 °C.</span>O rendimento máximo teórico de uma máquina térmica operando entre essas temperaturas é`,
[`75%`,`97%`,`25%`,`3%`,`100%`],
`η = 1 − T<sub>f</sub>/T<sub>q</sub> = 1 − 300/1 200 = 0,75 (temperaturas em kelvin). Usar Celsius dá 1 − 27/927 ≈ 97%, valor errado.`],
[`<span class="tb">Em cada ciclo, um motor recebe 1 000 J de calor da combustão e realiza 300 J de trabalho.</span>O calor rejeitado por ciclo e o rendimento do motor são, respectivamente,`,
[`700 J e 30%`,`1 300 J e 30%`,`300 J e 70%`,`700 J e 70%`,`1 000 J e 30%`],
`Pela 1ª lei: Q<sub>f</sub> = Q<sub>q</sub> − τ = 1 000 − 300 = 700 J. η = τ/Q<sub>q</sub> = 300/1 000 = 30%.`],
[`<span class="tb">Um inventor diz ter criado um motor que, em cada ciclo, transforma em trabalho todo o calor recebido da combustão, sem rejeitar calor algum.</span>A proposta é impossível porque viola`,
[`a segunda lei da termodinâmica`,`a primeira lei da termodinâmica`,`a lei da gravitação universal`,`a terceira lei de Newton`,`a lei de Ohm`],
`A 1ª lei (conservação da energia) seria respeitada, pois τ = Q<sub>q</sub>. Mas a 2ª lei proíbe converter integralmente calor em trabalho num ciclo: é preciso rejeitar calor para uma fonte fria.`],
[`<span class="tb">Uma empresa anuncia um motor que opera entre 327 °C e 27 °C com rendimento de 60%.</span>Essa informação é`,
[`falsa, pois o rendimento máximo possível entre essas temperaturas é 50%`,`verdadeira, pois 60% é menor que 100%`,`verdadeira, pois o rendimento de Carnot é 92%`,`falsa, pois nenhum motor passa de 30%`,`verdadeira, pois depende apenas do combustível`],
`η<sub>Carnot</sub> = 1 − 300/600 = 50%. Nenhum motor real pode superar o de Carnot entre as mesmas temperaturas. Usar Celsius (1 − 27/327 ≈ 92%) leva ao erro.`],
[`<span class="tb">Um trator desenvolve potência útil de 30 kW. O motor tem rendimento de 30% e o diesel libera 36 MJ por litro na combustão.</span>O consumo de diesel em 1 hora de trabalho é`,
[`10 L`,`3 L`,`1 L`,`30 L`,`0,83 L`],
`Energia útil em 1 h: 30 000 W · 3 600 s = 108 MJ. Energia do combustível: 108/0,30 = 360 MJ. Volume: 360/36 = 10 L. Sem o rendimento, seriam 3 L.`]]
});
Object.assign(TEO,{
'camara-escura':{c:[
`Num meio <b>homogêneo e transparente</b>, a luz se propaga em <b>linha reta</b>. Representamos isso por <b>raios de luz</b>. Esse princípio, somado à independência dos raios (raios que se cruzam não se perturbam) e à reversibilidade (o caminho de ida serve de volta), é a base da óptica geométrica.`,
`Na <b>câmara escura de orifício</b>, cada ponto do objeto envia raios em todas as direções, mas só um estreito feixe passa pelo furo. Os raios do topo do objeto chegam embaixo no fundo da câmara e os de baixo chegam em cima: a imagem é <b>invertida</b>. Por semelhança de triângulos: <b>i/o = d/D</b> (imagem sobre objeto = comprimento da câmara sobre distância do objeto ao furo). Furo maior deixa a imagem mais clara, porém mais borrada.`,
`A propagação retilínea também explica as <b>sombras</b>: a sombra de um poste e a de uma pessoa, no mesmo instante, são proporcionais às suas alturas (semelhança de triângulos, o método usado por Tales para medir pirâmides). Fontes extensas produzem <b>sombra</b> e <b>penumbra</b>. Num <b>eclipse solar</b>, a Lua fica entre o Sol e a Terra e projeta sombra sobre nós; num <b>eclipse lunar</b>, a Terra fica entre o Sol e a Lua.`],
k:`Luz em linha reta. Câmara escura: i/o = d/D, imagem invertida. Sombras: alturas proporcionais às sombras.`,
x:[`Um juazeiro de 6 m está a 30 m de uma lata usada como câmara escura, com 20 cm de comprimento. Qual o tamanho da imagem no fundo da lata?`,
`Semelhança de triângulos: i/o = d/D.`,
`i = o · d/D = 6 · 0,20/30.`,
`i = 1,2/30 = 0,04 m = 4 cm, invertida.`,
`Se o furo for alargado, a imagem fica mais clara, mas cada ponto vira uma manchinha e a imagem fica borrada.`],
d:`Uma lata de leite em pó com um furinho de prego e papel vegetal no fundo vira uma câmara escura. É o princípio das primeiras máquinas fotográficas. Sob uma árvore em dia de sol, as manchas de luz no chão são pequenas imagens circulares do Sol formadas pelas frestas entre as folhas; durante um eclipse parcial, elas viram “meias-luas”.`,
r:[`Achar que a imagem da câmara escura é direita.`,
`Inverter a proporção, dividindo D por d.`,
`Esquecer de usar as mesmas unidades (cm e m) na razão.`,
`Confundir eclipse solar (Lua no meio) com eclipse lunar (Terra no meio).`],
v:`O Enem cobra a câmara escura, sombras (medição de alturas), fases da Lua e eclipses. Vestibulares pedem semelhança de triângulos com câmara escura e sombra e penumbra com fontes extensas.`}
});
Object.assign(QN,{
'camara-escura':[
[`<span class="tb">Estudantes fazem uma câmara escura com uma lata de 20 cm de comprimento. Apontando o furo para um juazeiro de 6 m de altura, a 30 m de distância, eles observam a imagem no papel vegetal colado no fundo.</span>A imagem do juazeiro tem altura de`,
[`4 cm, e é invertida`,`4 cm, e é direita`,`9 m, e é invertida`,`40 cm, e é invertida`,`0,4 cm, e é direita`],
`i = o·d/D = 6 · 0,2/30 = 0,04 m = 4 cm. Os raios se cruzam no furo, então a imagem é invertida.`],
[`<span class="tb">Na câmara escura de orifício, a imagem de uma pessoa aparece de cabeça para baixo.</span>Isso acontece porque`,
[`a luz se propaga em linha reta, e os raios vindos da cabeça e dos pés se cruzam no orifício`,`a luz é refletida no fundo da câmara`,`a luz sofre refração ao passar pelo furo`,`o papel vegetal inverte a imagem`,`o olho humano inverte a imagem projetada`],
`Raios do alto do objeto passam pelo furo e seguem em linha reta até a parte de baixo do anteparo, e vice-versa. Não há lente nem espelho: é pura propagação retilínea.`],
[`<span class="tb">No fim da tarde, um poste de 3 m projeta uma sombra de 2 m no chão plano. No mesmo instante, a sombra de um pé de algaroba mede 10 m.</span>A altura da algaroba é`,
[`15 m`,`6,7 m`,`20 m`,`5 m`,`30 m`],
`Os raios do Sol chegam paralelos, formando triângulos semelhantes: 3/2 = h/10, então h = 15 m. Inverter a proporção dá cerca de 6,7 m.`],
[`<span class="tb">Num eclipse solar total, o dia escurece por alguns minutos em certas regiões da Terra.</span>A configuração dos astros nesse momento é`,
[`Lua entre o Sol e a Terra, com a sombra da Lua atingindo a Terra`,`Terra entre o Sol e a Lua, com a sombra da Terra atingindo a Lua`,`Sol entre a Terra e a Lua`,`Lua e Terra lado a lado, à mesma distância do Sol`,`Lua atrás do Sol`],
`No eclipse solar, a Lua bloqueia a luz do Sol, e sua sombra se projeta numa faixa da Terra. No eclipse lunar, é a sombra da Terra que encobre a Lua.`],
[`<span class="tb">Um estudante alarga o furo da sua câmara escura de 1 mm para 5 mm.</span>A imagem formada no fundo da câmara fica`,
[`mais clara e menos nítida`,`mais escura e mais nítida`,`maior e direita`,`menor e direita`,`igual, pois o tamanho do furo não influencia`],
`Com furo maior entra mais luz (imagem mais clara), mas cada ponto do objeto passa a iluminar uma manchinha do tamanho do furo, borrando a imagem. O tamanho da imagem depende de d/D, que não mudou.`]]
});
Object.assign(TEO,{
'espelho-do-quarto':{c:[
`Na <b>reflexão</b>, a luz volta ao meio de onde veio, obedecendo a duas leis: o raio incidente, o refletido e a normal estão no mesmo plano; e o <b>ângulo de incidência é igual ao de reflexão</b>. Num espelho plano, os raios que saem de um ponto do objeto refletem e divergem; nosso olho prolonga esses raios para trás, e eles se encontram num ponto atrás do espelho: a imagem.`,
`A imagem num espelho plano é <b>virtual</b> (formada por prolongamentos, não pode ser projetada numa tela), <b>direita</b>, do <b>mesmo tamanho</b> do objeto e <b>simétrica</b> em relação ao espelho: está à mesma distância dele, do outro lado. Ela troca direita com esquerda (é <b>enantiomorfa</b>): levante a mão direita e a imagem levanta a “esquerda”. Por isso a palavra AMBULÂNCIA vem escrita ao contrário no capô, para ser lida pelo retrovisor.`,
`Consequências práticas: se você se aproxima do espelho com velocidade v, a imagem também se aproxima do espelho com v, e se aproxima <b>de você</b> com 2v. Para se ver de corpo inteiro, basta um espelho com <b>metade da sua altura</b>, colocado na posição certa, a qualquer distância. Dois espelhos formando um ângulo α produzem <b>n = 360°/α − 1</b> imagens (quando 360/α é inteiro).`],
k:`Espelho plano: imagem virtual, direita, mesmo tamanho, simétrica (mesma distância). Espelho mínimo: metade da altura. Dois espelhos: n = 360°/α − 1.`,
x:[`Uma menina de 1,60 m está a 1,5 m do espelho. A que distância está sua imagem dela? Se ela anda até o espelho a 0,5 m/s, com que velocidade se aproxima da imagem? Qual a altura mínima do espelho para ela se ver inteira?`,
`A imagem está 1,5 m atrás do espelho: distância menina-imagem = 1,5 + 1,5 = 3,0 m.`,
`A imagem se aproxima do espelho a 0,5 m/s, como ela.`,
`Velocidade relativa entre menina e imagem: 0,5 + 0,5 = 1,0 m/s.`,
`Espelho mínimo: 1,60/2 = 0,80 m, com a borda de baixo na metade da distância entre os olhos e os pés.`],
d:`Pequenos espelhos em salões e quartos dão a impressão de ambientes maiores. Retrovisores internos de carros são planos; os externos e os de esquinas e ônibus são convexos, para ampliar o campo de visão. O caleidoscópio, brinquedo de três espelhos, usa as imagens múltiplas.`,
r:[`Achar que a imagem está “no espelho” (na superfície). Ela está atrás, à mesma distância do objeto.`,
`Achar que, afastando-se do espelho, a pessoa consegue se ver inteira num espelho pequeno.`,
`Achar que o espelho plano inverte de cima para baixo.`,
`Esquecer que a velocidade relativa entre objeto e imagem é o dobro.`],
v:`O Enem cobra a escrita invertida de ambulâncias, o tamanho mínimo de espelhos, a associação de espelhos e a reflexão em retrovisores. Vestibulares pedem campo visual, rotação de espelhos (a imagem gira o dobro) e imagens múltiplas.`}
});
Object.assign(QN,{
'espelho-do-quarto':[
[`<span class="tb">Uma menina está de pé a 1,5 m de um espelho plano vertical, olhando para sua imagem.</span>A distância entre a menina e sua imagem é`,
[`3,0 m`,`1,5 m`,`0,75 m`,`2,25 m`,`6,0 m`],
`A imagem fica atrás do espelho, à mesma distância que a menina está à frente: 1,5 m + 1,5 m = 3,0 m.`],
[`<span class="tb">A menina caminha em direção ao espelho plano com velocidade constante de 0,5 m/s.</span>A velocidade com que sua imagem se aproxima dela é`,
[`1,0 m/s`,`0,5 m/s`,`0,25 m/s`,`zero`,`2,0 m/s`],
`Em relação ao espelho, a imagem se move a 0,5 m/s em direção a ele, simetricamente à menina. A distância entre as duas diminui 0,5 + 0,5 = 1,0 m a cada segundo.`],
[`<span class="tb">Um rapaz de 1,80 m quer comprar um espelho plano para pendurar na parede do quarto e se ver de corpo inteiro.</span>A altura mínima do espelho é`,
[`0,90 m, independentemente da distância em que ele fique`,`1,80 m`,`0,90 m, mas apenas se ele ficar a 1 m do espelho`,`0,45 m`,`depende da distância: quanto mais longe, menor o espelho`],
`Pela simetria, os raios que vão dos pés e da cabeça até os olhos refletem em pontos do espelho separados por metade da altura. O resultado não depende da distância.`],
[`<span class="tb">Na frente das ambulâncias, a palavra AMBULÂNCIA aparece escrita “de trás para a frente”.</span>Isso é feito porque`,
[`o espelho plano retrovisor inverte esquerda e direita, e o motorista da frente lê a palavra corretamente`,`o espelho inverte de cima para baixo`,`as letras invertidas refletem mais luz`,`a imagem do retrovisor é real e projetada no para-brisa`,`a escrita invertida aumenta o efeito Doppler da sirene`],
`A imagem no espelho plano é enantiomorfa (troca lados). Escrita espelhada, a palavra aparece normal no retrovisor do carro da frente.`],
[`<span class="tb">Dois espelhos planos são unidos por uma aresta, formando um ângulo de 60°. Um objeto é colocado entre eles.</span>O número de imagens formadas é`,
[`5`,`6`,`3`,`2`,`7`],
`n = 360°/α − 1 = 360/60 − 1 = 5. Com 90° seriam 3; com espelhos paralelos (α → 0), infinitas imagens.`]]
});
Object.assign(TEO,{
'pesca-de-zagaia':{c:[
`A luz é mais lenta na água do que no ar. O <b>índice de refração</b> de um meio é <b>n = c/v</b>: no vácuo e no ar, n ≈ 1; na água, n ≈ 1,33 (4/3), ou seja, a luz anda a cerca de 2,25·10⁸ m/s. Ao passar obliquamente de um meio para outro, a luz muda de direção: é a <b>refração</b>, regida pela <b>lei de Snell</b>: <b>n₁·sen θ₁ = n₂·sen θ₂</b> (ângulos medidos em relação à normal).`,
`Ao sair da água para o ar (do meio mais refringente para o menos), o raio <b>se afasta da normal</b>. O olho do pescador interpreta que a luz veio em linha reta e “vê” o peixe numa posição mais alta e mais próxima da superfície: a <b>imagem virtual</b> do peixe. Para visada quase vertical, a <b>profundidade aparente</b> é <b>h′ = h·n<sub>ar</sub>/n<sub>água</sub> ≈ h/1,33</b>: um peixe a 1,2 m parece estar a 0,9 m. Por isso a zagaia deve mirar <b>abaixo</b> de onde o peixe parece estar.`,
`Quando a luz vai da água para o ar, há um ângulo de incidência a partir do qual não existe mais refração: a luz é toda refletida, a <b>reflexão total</b>. Esse <b>ângulo limite</b> é dado por <b>sen L = n<sub>menor</sub>/n<sub>maior</sub></b>; para água e ar, sen L = 1/1,33 ≈ 0,75, L ≈ 49°. A reflexão total é a base das <b>fibras ópticas</b> da internet e do brilho dos diamantes.`],
k:`Snell: n₁·sen θ₁ = n₂·sen θ₂. Saindo da água, o raio se afasta da normal: o peixe parece mais raso (h′ ≈ h/n). Reflexão total: sen L = n<sub>menor</sub>/n<sub>maior</sub>.`,
x:[`Um peixe está a 1,2 m de profundidade, e o pescador olha quase de cima. A que profundidade ele parece estar? Qual o ângulo limite água-ar? (n<sub>água</sub> = 4/3)`,
`Profundidade aparente: h′ = h/n = 1,2/(4/3) = 1,2 · 3/4 = 0,9 m.`,
`O peixe parece 30 cm mais raso do que está: é preciso mirar abaixo.`,
`Ângulo limite: sen L = 1/(4/3) = 0,75.`,
`L ≈ 49°: um raio vindo do fundo com ângulo maior que esse com a normal não sai da água, é todo refletido para baixo.`],
d:`Pescadores de zagaia e de arpão aprendem na prática a mirar abaixo do peixe. Pelo mesmo motivo, o açude parece mais raso do que é, e é perigoso pular achando que dá pé. A colher no copo d’água parece quebrada, e uma moeda no fundo de uma xícara “aparece” quando se coloca água.`,
r:[`Achar que o peixe parece mais fundo do que está. Ele parece mais raso.`,
`Medir os ângulos em relação à superfície, em vez de em relação à normal.`,
`Achar que a reflexão total ocorre quando a luz passa do ar para a água. Só ocorre do meio de maior n para o de menor n.`,
`Achar que a frequência (cor) da luz muda na refração.`],
v:`O Enem cobra profundidade aparente (piscinas, açudes, pesca), o lápis “quebrado” no copo, miragens, fibras ópticas e reflexão total. Vestibulares pedem Snell com números, ângulo limite e dioptro plano.`}
});
Object.assign(QN,{
'pesca-de-zagaia':[
[`<span class="tb">Um pescador vê um peixe parado sob a água do açude, olhando quase verticalmente. O peixe está, na verdade, a 1,2 m de profundidade. O índice de refração da água é 4/3 e o do ar, 1.</span>A profundidade em que o pescador vê o peixe é`,
[`0,9 m`,`1,6 m`,`1,2 m`,`0,4 m`,`0,75 m`],
`h′ = h·n<sub>ar</sub>/n<sub>água</sub> = 1,2 · 3/4 = 0,9 m. Multiplicar por 4/3 em vez de dividir dá 1,6 m, como se o peixe parecesse mais fundo.`],
[`<span class="tb">Ao tentar acertar um peixe com uma zagaia, um pescador inexperiente mira exatamente no ponto onde vê o peixe e erra.</span>Para acertar, ele deveria mirar`,
[`abaixo da posição aparente, pois a refração faz o peixe parecer mais raso`,`acima da posição aparente, pois a refração faz o peixe parecer mais fundo`,`exatamente na posição aparente, pois a luz não se desvia na água`,`ao lado do peixe, por causa da reflexão total`,`na sombra do peixe no fundo do açude`],
`A luz que vem do peixe se afasta da normal ao sair da água; o olho a prolonga em linha reta e localiza a imagem acima da posição real. O peixe está mais fundo do que parece.`],
[`<span class="tb">O índice de refração da água é 4/3 e a velocidade da luz no vácuo é 3·10⁸ m/s.</span>A velocidade da luz na água é`,
[`2,25·10⁸ m/s`,`4,0·10⁸ m/s`,`3,0·10⁸ m/s`,`1,33·10⁸ m/s`,`2,25·10⁶ m/s`],
`v = c/n = 3·10⁸/(4/3) = 3·10⁸ · 3/4 = 2,25·10⁸ m/s. Multiplicar c por n dá 4·10⁸ m/s, maior que a velocidade no vácuo, o que é impossível.`],
[`<span class="tb">Um mergulhador, dentro da água (n = 4/3), olha para cima. Ele percebe que, olhando em direções muito inclinadas, vê o reflexo do fundo do açude na superfície, como num espelho, em vez de ver o céu. Use sen 49° ≈ 0,75.</span>Isso ocorre para raios que chegam à superfície com ângulo de incidência`,
[`maior que cerca de 49°, por reflexão total`,`menor que cerca de 49°, por reflexão total`,`maior que cerca de 49°, por difração`,`igual a 90°, por refração`,`qualquer, pois a água sempre reflete toda a luz`],
`sen L = n<sub>ar</sub>/n<sub>água</sub> = 3/4 = 0,75, então L ≈ 49°. Acima desse ângulo, a luz não consegue sair para o ar e é totalmente refletida de volta para a água.`],
[`<span class="tb">Um raio de luz, dentro da água (n = 4/3), incide na superfície com ângulo de 30° em relação à normal e sai para o ar (n = 1). Use sen 30° = 0,5.</span>O seno do ângulo de refração no ar e o comportamento do raio são`,
[`0,67; o raio se afasta da normal`,`0,375; o raio se aproxima da normal`,`0,5; o raio não se desvia`,`0,67; o raio se aproxima da normal`,`1,5; o raio sofre reflexão total`],
`Snell: (4/3) · 0,5 = 1 · sen θ₂, então sen θ₂ ≈ 0,67 (θ₂ ≈ 42°). Como 42° > 30°, o raio se afasta da normal ao passar para o meio menos refringente.`]]
});
Object.assign(TEO,{
'lupa-na-folha':{c:[
`Uma <b>lente convergente</b> (mais grossa no meio, como a lupa) desvia os raios de luz por refração de modo que raios paralelos ao eixo principal se cruzam num ponto, o <b>foco</b>, a uma distância f da lente. Uma <b>lente divergente</b> (mais fina no meio) espalha os raios, que parecem vir de um foco virtual. A <b>vergência</b> V = 1/f, em <b>dioptrias</b> (di) quando f está em metros, é o “grau” das lentes; é positiva para convergentes e negativa para divergentes.`,
`A posição e o tamanho da imagem seguem a <b>equação de Gauss</b>: <b>1/f = 1/p + 1/p′</b>, e o <b>aumento</b>: <b>A = i/o = −p′/p</b>. Com p′ positivo, a imagem é <b>real</b> (do outro lado da lente, pode ser projetada) e invertida; com p′ negativo, é <b>virtual</b> (do mesmo lado do objeto) e direita.`,
`Para a lente convergente: objeto <b>além do foco</b> → imagem real e invertida (projetor, câmera fotográfica, olho humano); objeto <b>no foco</b> → imagem no infinito; objeto <b>entre o foco e a lente</b> → imagem virtual, direita e ampliada: o uso como <b>lupa</b>. Para queimar uma folha com o Sol, coloca-se a folha no foco, onde os raios paralelos do Sol se concentram.`],
k:`1/f = 1/p + 1/p′; A = −p′/p; V = 1/f (dioptrias, f em metros). Objeto entre F e a lente → imagem virtual, direita, maior (lupa).`,
x:[`Uma lupa tem distância focal de 10 cm. Uma bula é posta a 5 cm da lente. Onde se forma a imagem e qual o aumento? E se a bula estiver a 15 cm?`,
`Bula a 5 cm: 1/p′ = 1/10 − 1/5 = −1/10, então p′ = −10 cm (virtual, do lado da bula).`,
`Aumento: A = −(−10)/5 = +2: imagem direita, duas vezes maior.`,
`Bula a 15 cm: 1/p′ = 1/10 − 1/15 = 1/30, então p′ = +30 cm (real).`,
`Aumento: A = −30/15 = −2: imagem real, invertida e duas vezes maior, que pode ser projetada numa parede.`],
d:`Com uma lupa, os mais velhos leem bulas e letras miúdas; com a mesma lupa ao sol, as crianças queimam folhas secas, o que pode iniciar incêndios no mato seco. Garrafas PET cheias de água e cacos de vidro abandonados no campo funcionam como lentes e também podem provocar queimadas.`,
r:[`Achar que a lupa sempre aumenta. Com o objeto além do foco, ela forma imagem real e invertida.`,
`Esquecer o sinal negativo de p′ para imagens virtuais.`,
`Calcular a vergência com f em centímetros: V = 1/f exige f em metros.`,
`Confundir lente convergente (bordas finas, no ar) com divergente.`],
v:`O Enem cobra lupas, câmeras, projetores, garrafas que causam incêndios, e a correção de defeitos da visão. Vestibulares pedem a equação de Gauss, aumento, associação de lentes e vergência.`}
});
Object.assign(QN,{
'lupa-na-folha':[
[`<span class="tb">Uma avó usa uma lupa de distância focal 10 cm para ler a bula de um remédio, colocando a bula a 5 cm da lente.</span>A imagem da bula vista por ela é`,
[`virtual, direita e duas vezes maior`,`real, invertida e duas vezes maior`,`virtual, invertida e duas vezes menor`,`real, direita e do mesmo tamanho`,`inexistente, pois a bula está no foco`],
`1/p′ = 1/10 − 1/5 = −1/10, então p′ = −10 cm (virtual). A = −p′/p = 10/5 = +2: direita e ampliada duas vezes.`],
[`<span class="tb">Num dia de sol, um menino quer concentrar a luz solar numa folha seca usando uma lupa de distância focal 10 cm.</span>Para obter o maior aquecimento, a folha deve ser posicionada`,
[`a 10 cm da lente, no foco, pois os raios solares chegam praticamente paralelos`,`a 5 cm da lente, na metade da distância focal`,`a 20 cm da lente, no dobro da distância focal`,`encostada na lente`,`a qualquer distância, pois o efeito é o mesmo`],
`Raios paralelos ao eixo de uma lente convergente se concentram no foco. Os raios do Sol chegam paralelos, então a energia fica concentrada num ponto a f = 10 cm da lente.`],
[`<span class="tb">Uma lente convergente de distância focal 10 cm é usada para projetar numa parede a imagem de uma lâmpada colocada a 15 cm da lente.</span>A parede deve ficar a que distância da lente, e como é a imagem?`,
[`30 cm; real, invertida e duas vezes maior`,`30 cm; virtual, direita e duas vezes maior`,`6 cm; real, invertida e menor`,`25 cm; real, direita e maior`,`15 cm; real, invertida e do mesmo tamanho`],
`1/p′ = 1/10 − 1/15 = 1/30, então p′ = 30 cm (real, pode ser projetada). A = −30/15 = −2: invertida e duas vezes maior.`],
[`<span class="tb">Uma lente convergente tem distância focal de 25 cm.</span>A vergência dessa lente, em dioptrias (“graus”), é`,
[`+4 di`,`+0,04 di`,`+25 di`,`−4 di`,`+0,25 di`],
`V = 1/f, com f em metros: 1/0,25 = 4 di, positiva por ser convergente. Usar f em centímetros (1/25 = 0,04) é erro de unidade.`],
[`<span class="tb">Um objeto é colocado exatamente no foco de uma lente convergente.</span>Nessa situação, a imagem`,
[`se forma no infinito (imprópria), pois os raios saem paralelos`,`é real, invertida e do mesmo tamanho`,`é virtual e direita, do mesmo tamanho`,`se forma no próprio foco`,`se forma no centro óptico da lente`],
`Com p = f: 1/p′ = 1/f − 1/f = 0, logo p′ → infinito. Os raios saem paralelos e não convergem nem parecem divergir de um ponto: a imagem é imprópria. É o princípio do farol e da lanterna.`]]
});
Object.assign(TEO,{
'oculos-da-vovo':{c:[
`O olho funciona como uma câmera: a <b>córnea</b> e o <b>cristalino</b> formam uma lente convergente que projeta na <b>retina</b> uma imagem real e invertida (o cérebro a “desvira”). Para focalizar objetos a distâncias diferentes, os músculos ciliares mudam a curvatura do cristalino: é a <b>acomodação visual</b>. O olho normal enxerga nitidamente do <b>ponto próximo</b> (cerca de 25 cm) até o <b>ponto remoto</b> (no infinito).`,
`Na <b>miopia</b>, o olho é “longo” ou converge demais: a imagem de objetos distantes se forma <b>antes</b> da retina, e a pessoa não enxerga bem de longe; o ponto remoto fica a uma distância finita. A correção usa <b>lente divergente</b>, que forma, de um objeto no infinito, uma imagem virtual no ponto remoto: <b>V = −1/PR</b> (PR em metros). Exemplo: PR = 50 cm → V = −2 di.`,
`Na <b>hipermetropia</b> (olho “curto”) e na <b>presbiopia</b> (vista cansada, perda da acomodação com a idade), a imagem de objetos próximos se forma <b>depois</b> da retina, e o ponto próximo se afasta. A correção usa <b>lente convergente</b>, que leva a imagem de um objeto a 25 cm para o ponto próximo da pessoa: <b>V = 1/0,25 − 1/PP = 4 − 1/PP</b>. Exemplo: PP = 1 m → V = +3 di. O <b>astigmatismo</b>, por irregularidade na curvatura da córnea, é corrigido com lentes cilíndricas.`],
k:`Miopia: não vê de longe, lente divergente, V = −1/PR. Hipermetropia e presbiopia: não veem de perto, lente convergente, V = 4 − 1/PP (metros).`,
x:[`Um jovem míope só vê nitidamente até 50 cm. Sua avó só lê com o papel a 1 m de distância. Quais lentes eles precisam?`,
`Neto (miopia): V = −1/PR = −1/0,5 = −2 di, lente divergente (“2 graus de miopia”).`,
`Avó (presbiopia): V = 1/0,25 − 1/PP = 4 − 1/1 = +3 di, lente convergente.`,
`Distâncias focais: neto, f = −0,5 m; avó, f = 1/3 m ≈ 33 cm.`,
`Os óculos da avó funcionam como lupa; os do neto diminuem as letras quando colocados sobre um texto.`],
d:`A vista cansada atinge quase todo mundo depois dos 40 anos: a pessoa estica o braço para ler o celular. No campo, muitas crianças têm miopia não diagnosticada e acham que “são ruins na leitura do quadro”. Campanhas de saúde ocular nas escolas e consultas no SUS fazem diferença no aprendizado.`,
r:[`Trocar os tipos de lente: miopia usa divergente; hipermetropia e presbiopia usam convergente.`,
`Calcular a vergência com distâncias em centímetros.`,
`Achar que a presbiopia é o mesmo que a hipermetropia. Os sintomas se parecem, mas a causa é a perda de acomodação com a idade.`,
`Esquecer o sinal negativo da vergência da lente divergente.`],
v:`O Enem cobra muito defeitos da visão, o tipo de lente que corrige cada um e a leitura de receitas de óculos. Vestibulares pedem o cálculo da vergência a partir do ponto próximo e do ponto remoto.`}
});
Object.assign(QN,{
'oculos-da-vovo':[
[`<span class="tb">Um estudante só enxerga com nitidez objetos que estão a até 50 cm de seus olhos; o quadro da sala fica borrado.</span>Para corrigir o problema, ele precisa de lentes`,
[`divergentes de −2 di`,`convergentes de +2 di`,`divergentes de −0,5 di`,`convergentes de +4 di`,`divergentes de −50 di`],
`É miopia, com ponto remoto de 0,5 m. V = −1/PR = −1/0,5 = −2 di (lente divergente). Usar 50 cm diretamente (−1/50) daria −0,02 di.`],
[`<span class="tb">Uma senhora de 60 anos só consegue ler com o papel a 1 m de distância dos olhos. A distância ideal de leitura é 25 cm.</span>A vergência das lentes de leitura de que ela precisa é`,
[`+3 di`,`+4 di`,`+1 di`,`−3 di`,`+5 di`],
`V = 1/0,25 − 1/PP = 4 − 1/1 = +3 di (lente convergente). Ignorar o ponto próximo dela e usar só 1/0,25 dá +4 di.`],
[`<span class="tb">Na receita de óculos de um adolescente está escrito: esférico −1,50 di nos dois olhos.</span>O sinal negativo indica que ele tem`,
[`miopia, corrigida com lente divergente`,`hipermetropia, corrigida com lente divergente`,`presbiopia, corrigida com lente convergente`,`miopia, corrigida com lente convergente`,`astigmatismo, corrigido com lente esférica positiva`],
`Vergência negativa corresponde a lente divergente, que corrige a miopia (imagem formada antes da retina).`],
[`<span class="tb">Na hipermetropia, o olho é mais curto que o normal ou tem pouca capacidade de convergir a luz.</span>No olho hipermetrope sem correção, a imagem de um objeto próximo se forma`,
[`depois da retina, e a correção usa lente convergente`,`antes da retina, e a correção usa lente divergente`,`na retina, mas invertida`,`antes da retina, e a correção usa lente convergente`,`depois da retina, e a correção usa lente divergente`],
`O olho hipermetrope é “curto” (ou pouco convergente): a imagem de objetos próximos cairia atrás da retina. A lente convergente adiciona convergência e traz a imagem para a retina.`],
[`<span class="tb">Os óculos de leitura comprados na farmácia por um agricultor indicam +2,5 di.</span>A distância focal dessas lentes é`,
[`40 cm`,`2,5 cm`,`25 cm`,`4 cm`,`−40 cm`],
`f = 1/V = 1/2,5 = 0,4 m = 40 cm, positiva por ser convergente.`]]
});
Object.assign(TEO,{
'cano-e-la':{c:[
`A matéria é formada por átomos com prótons (positivos) no núcleo e elétrons (negativos) ao redor. Um corpo está <b>neutro</b> quando tem o mesmo número de prótons e elétrons; fica <b>eletrizado</b> quando ganha ou perde elétrons (os prótons não saem do núcleo). Quem <b>ganha</b> elétrons fica <b>negativo</b>; quem <b>perde</b>, <b>positivo</b>. A carga é quantizada (múltipla da carga elementar e = 1,6·10⁻¹⁹ C) e se <b>conserva</b>: o que um corpo ganha, outro perde.`,
`Há três processos de eletrização. No <b>atrito</b>, dois materiais diferentes trocam elétrons e ficam com cargas <b>opostas</b> (o cano de PVC esfregado na lã fica negativo e a lã, positiva). No <b>contato</b>, um condutor carregado divide a carga com outro; esferas condutoras <b>idênticas</b> ficam com cargas iguais à média. Na <b>indução</b>, um corpo carregado aproximado de outro separa as cargas dele; por isso o cano carregado atrai papeizinhos neutros.`,
`Cargas de mesmo sinal se repelem e de sinais opostos se atraem. A <b>lei de Coulomb</b> dá a intensidade da força entre duas cargas puntiformes: <b>F = k·|q₁·q₂|/d²</b>, com k = 9·10⁹ N·m²/C² (no vácuo). A força é proporcional ao produto das cargas e inversamente proporcional ao <b>quadrado da distância</b>: dobrando a distância, a força cai a 1/4; pela metade, fica 4 vezes maior.`],
k:`Atrito: cargas opostas. Contato (esferas iguais): média das cargas. Indução: atrai neutros. F = k·|q₁q₂|/d²; d × 2 → F ÷ 4.`,
x:[`Duas bolinhas com cargas de 2 μC e −3 μC estão a 30 cm. Qual a força entre elas? E se a distância cair para 15 cm? (k = 9·10⁹ N·m²/C²)`,
`Converter: 2 μC = 2·10⁻⁶ C; 3 μC = 3·10⁻⁶ C; 30 cm = 0,3 m.`,
`F = 9·10⁹ · 2·10⁻⁶ · 3·10⁻⁶/0,3² = 0,054/0,09 = 0,6 N.`,
`Como os sinais são opostos, a força é de atração.`,
`Com 15 cm (metade), F = 4 · 0,6 = 2,4 N.`],
d:`No tempo seco do sertão, levar choque ao encostar no carro, na maçaneta ou em outra pessoa é comum: o corpo acumula carga pelo atrito com roupas e bancos, e no ar seco ela não escapa. Tanques de combustível são aterrados durante o abastecimento para evitar faíscas. Raios são descargas gigantes entre nuvens eletrizadas e o solo.`,
r:[`Achar que prótons se transferem na eletrização. Só elétrons se movem.`,
`Esquecer de converter μC para C (10⁻⁶) e cm para m.`,
`Achar que a força cai pela metade quando a distância dobra. Cai a 1/4.`,
`Achar que só corpos carregados podem ser atraídos. Neutros são atraídos por indução.`],
v:`O Enem cobra eletrização no dia a dia (choques em tempo seco, raios, para-raios, abastecimento de combustível) e o comportamento de cargas. Vestibulares pedem a lei de Coulomb, contato entre esferas e equilíbrio de cargas.`}
});
Object.assign(QN,{
'cano-e-la':[
[`<span class="tb">Duas pequenas esferas eletrizadas, com cargas de +2 μC e −3 μC, estão a 30 cm uma da outra, no ar. Considere k = 9·10⁹ N·m²/C².</span>A força elétrica entre elas é de`,
[`0,6 N, de atração`,`0,6 N, de repulsão`,`0,18 N, de atração`,`6·10³ N, de atração`,`1,8 N, de atração`],
`F = 9·10⁹ · 2·10⁻⁶ · 3·10⁻⁶/(0,3)² = 0,054/0,09 = 0,6 N. Sinais opostos: atração. Esquecer o quadrado da distância dá 0,18 N.`],
[`<span class="tb">Duas cargas puntiformes se atraem com força F. A distância entre elas é reduzida à metade, sem alterar as cargas.</span>A nova força de atração é`,
[`4F`,`2F`,`F/2`,`F/4`,`F`],
`F é inversamente proporcional a d². Com d/2, a força fica (1/(1/2))² = 4 vezes maior.`],
[`<span class="tb">Três esferas condutoras idênticas: A tem carga de +8 μC; B e C estão neutras. A toca B e é separada; depois, A toca C e é separada.</span>As cargas finais de A, B e C são, respectivamente,`,
[`+2 μC, +4 μC e +2 μC`,`+4 μC, +4 μC e +4 μC`,`+8/3 μC em cada uma`,`+2 μC, +2 μC e +4 μC`,`0, +4 μC e +4 μC`],
`A e B, idênticas, dividem +8 μC: +4 μC cada. Depois A (+4) e C (0) dividem: +2 μC cada. Total final: 2 + 4 + 2 = +8 μC (a carga se conserva). As cargas só seriam todas iguais se as três se tocassem ao mesmo tempo.`],
[`<span class="tb">Um menino esfrega um cano de PVC num pedaço de lã de carneiro e aproxima o cano de pedacinhos de papel neutros, que são atraídos e grudam nele.</span>Os papeizinhos são atraídos porque`,
[`o cano eletrizado induz uma separação de cargas no papel, e a parte de sinal oposto fica mais próxima`,`o papel estava eletrizado com carga oposta à do cano`,`o cano está neutro e o papel, carregado`,`o atrito com a lã magnetizou o cano`,`a gravidade do cano atrai o papel`],
`O cano carregado polariza o papel neutro: cargas de sinal oposto ficam mais perto do cano e as de mesmo sinal, mais longe. Como a força diminui com a distância, a atração supera a repulsão.`],
[`<span class="tb">Após o atrito entre o cano de PVC e a lã, verifica-se que o cano ficou com carga negativa.</span>É correto concluir que`,
[`o cano recebeu elétrons da lã, que ficou com carga positiva de mesmo módulo`,`o cano perdeu prótons para a lã`,`a lã ficou negativa, como o cano`,`a lã permaneceu neutra`,`foram criadas cargas negativas no cano pelo atrito`],
`Na eletrização por atrito, os corpos ficam com cargas opostas e de mesmo módulo, pois só há transferência de elétrons e a carga total se conserva. Prótons não saem do núcleo.`]]
});
Object.assign(TEO,{
'lampadas-do-terreiro':{c:[
`Num circuito em <b>série</b>, os componentes ficam um depois do outro, num único caminho: a <b>mesma corrente</b> passa por todos e a tensão da fonte se <b>divide</b> entre eles. A resistência equivalente é a soma: <b>R<sub>eq</sub> = R₁ + R₂ + ...</b>. Se um componente queima (abre o circuito), a corrente para em todos.`,
`Num circuito em <b>paralelo</b>, cada componente fica ligado diretamente aos dois polos da fonte: todos recebem a <b>mesma tensão</b>, e a corrente total se <b>divide</b> entre os ramos. A resistência equivalente é menor que a menor delas: <b>1/R<sub>eq</sub> = 1/R₁ + 1/R₂ + ...</b>; para n resistores iguais, R<sub>eq</sub> = R/n. Se um ramo queima, os outros continuam funcionando. É assim que as tomadas e lâmpadas de uma casa são ligadas.`,
`O brilho de uma lâmpada depende da potência que ela realmente dissipa: <b>P = U·i = U²/R = R·i²</b>. Uma lâmpada de “60 W – 220 V” só dissipa 60 W se receber 220 V. Quatro dessas em série recebem 55 V cada e brilham com só 1/16 da potência nominal. Em série, a lâmpada de <b>maior resistência</b> (menor potência nominal) brilha <b>mais</b>, porque P = R·i² com corrente igual.`],
k:`Série: mesma corrente, tensões somam, R<sub>eq</sub> = ΣR. Paralelo: mesma tensão, correntes somam, 1/R<sub>eq</sub> = Σ1/R. Brilho = potência dissipada (P = U²/R ou R·i²).`,
x:[`Quatro lâmpadas de 60 W – 220 V iluminam o terreiro. Qual a potência total ligadas em paralelo na rede de 220 V? E ligadas em série?`,
`Resistência de cada uma: R = U²/P = 220²/60 ≈ 807 Ω.`,
`Paralelo: cada uma recebe 220 V e dissipa 60 W; total 240 W, corrente 240/220 ≈ 1,1 A.`,
`Série: R<sub>eq</sub> = 4 · 807 ≈ 3 227 Ω; cada uma recebe 220/4 = 55 V.`,
`Potência de cada uma em série: 55²/807 ≈ 3,75 W (1/16 de 60 W). Total: 15 W: as lâmpadas ficam quase apagadas.`],
d:`Nas festas juninas, as gambiarras de lâmpadas penduradas no terreiro são ligadas em paralelo. Já os antigos pisca-piscas de Natal eram em série: uma lampadinha queimada apagava o cordão inteiro. Na casa, todas as tomadas estão em paralelo, por isso ligar muitos aparelhos na mesma tomada (benjamim) aumenta a corrente no fio e pode esquentá-lo.`,
r:[`Achar que em série todas as lâmpadas recebem a tensão da rede.`,
`Somar resistências em paralelo como se estivessem em série.`,
`Achar que a lâmpada de maior potência nominal sempre brilha mais. Em série, brilha mais a de menor potência nominal.`,
`Achar que em paralelo a corrente é a mesma em todos os ramos.`],
v:`O Enem cobra muito circuitos residenciais (tudo em paralelo), lâmpadas em série e paralelo, queima de lâmpadas, disjuntores e benjamins. Vestibulares pedem resistência equivalente de circuitos mistos, leis de Kirchhoff e potência dissipada.`}
});
Object.assign(QN,{
'lampadas-do-terreiro':[
[`<span class="tb">Para uma festa, quatro lâmpadas idênticas, com especificação 60 W – 220 V, são ligadas em série e o conjunto é conectado à rede de 220 V. Considere a resistência das lâmpadas constante.</span>A potência dissipada por cada lâmpada é`,
[`3,75 W`,`60 W`,`15 W`,`240 W`,`7,5 W`],
`Cada lâmpada recebe 220/4 = 55 V. Como P = U²/R, a potência cai na razão (55/220)² = 1/16: 60/16 = 3,75 W. Supor que a potência cai só proporcionalmente à tensão dá 15 W.`],
[`<span class="tb">Num cordão de lâmpadas ligadas em série, uma lâmpada queima. Em outro cordão, com lâmpadas ligadas em paralelo, também uma lâmpada queima.</span>O que acontece com as demais lâmpadas em cada cordão?`,
[`Em série, todas apagam; em paralelo, as outras continuam acesas`,`Em série, as outras continuam acesas; em paralelo, todas apagam`,`Nos dois casos, todas apagam`,`Nos dois casos, as outras continuam acesas`,`Em série, as outras brilham mais; em paralelo, apagam`],
`Em série há um único caminho para a corrente: ao queimar uma lâmpada, o circuito se abre. Em paralelo, cada lâmpada tem seu próprio ramo ligado à fonte.`],
[`<span class="tb">Três resistores de 30 Ω cada são associados.</span>As resistências equivalentes nas associações em série e em paralelo são, respectivamente,`,
[`90 Ω e 10 Ω`,`10 Ω e 90 Ω`,`90 Ω e 30 Ω`,`30 Ω e 10 Ω`,`90 Ω e 0,1 Ω`],
`Série: 30 + 30 + 30 = 90 Ω. Paralelo de resistores iguais: R/n = 30/3 = 10 Ω. 0,1 é o valor de 1/R<sub>eq</sub>, antes de inverter.`],
[`<span class="tb">Um pisca-pisca tem 50 lampadinhas idênticas ligadas em série, conectado a uma tomada de 220 V.</span>A tensão em cada lampadinha é`,
[`4,4 V`,`220 V`,`11 000 V`,`2,2 V`,`44 V`],
`Em série, a tensão da fonte se divide igualmente entre resistências iguais: 220/50 = 4,4 V.`],
[`<span class="tb">Uma lâmpada de 100 W – 220 V e outra de 40 W – 220 V são ligadas em série e o conjunto é conectado à rede de 220 V.</span>Nessa situação,`,
[`a lâmpada de 40 W brilha mais, pois tem maior resistência e, com a mesma corrente, dissipa mais potência`,`a lâmpada de 100 W brilha mais, pois tem maior potência nominal`,`as duas brilham igualmente, pois a corrente é a mesma`,`a lâmpada de 100 W brilha mais, pois tem maior resistência`,`nenhuma acende, pois a ligação em série não funciona`],
`R = U²/P: a de 40 W tem R = 1 210 Ω e a de 100 W, 484 Ω. Em série a corrente é igual, e P = R·i² é maior na de maior resistência: a de 40 W brilha mais.`]]
});
Object.assign(TEO,{
'extensao-do-curral':{c:[
`A <b>corrente elétrica</b> é o movimento ordenado de cargas; num fio metálico, de elétrons. A <b>resistência</b> mede a dificuldade que o condutor oferece a esse movimento. A <b>1ª lei de Ohm</b> diz que, para condutores ôhmicos, a tensão é proporcional à corrente: <b>U = R·i</b>. A resistência é medida em ohms (Ω).`,
`A <b>2ª lei de Ohm</b> relaciona a resistência às características do fio: <b>R = ρ·L/A</b>, em que ρ é a <b>resistividade</b> do material, L o comprimento e A a área da seção transversal (a “bitola”, em mm²). Fio mais longo, mais resistência; fio mais grosso, menos. O cobre (ρ ≈ 0,017 Ω·mm²/m) e o alumínio são bons condutores. Lembre que a corrente vai e volta: uma extensão de 50 m tem 100 m de fio no circuito.`,
`Num fio com resistência R e corrente i, parte da tensão “fica no fio”: a <b>queda de tensão</b> ΔU = R·i. O aparelho no fim da extensão recebe menos tensão e funciona pior (motor fraco, lâmpada fraca). A potência perdida vira calor no próprio fio: <b>P<sub>perdida</sub> = R·i²</b> (efeito Joule). Extensões longas e finas com aparelhos potentes esquentam e podem derreter a capa e causar incêndio.`],
k:`U = R·i; R = ρ·L/A (L = ida e volta). Queda de tensão = R·i; perda = R·i². Fio grosso e curto = menos perda.`,
x:[`Uma extensão de 50 m, com fio de cobre de 1,5 mm², alimenta uma máquina de 2 200 W em 220 V. Qual a resistência do fio, a queda de tensão e a potência perdida?`,
`Comprimento de fio no circuito: 2 · 50 = 100 m.`,
`R = 0,017 · 100/1,5 ≈ 1,13 Ω.`,
`Corrente: i = 2 200/220 = 10 A. Queda de tensão: 1,13 · 10 ≈ 11 V; a máquina recebe cerca de 209 V.`,
`Perda: R·i² = 1,13 · 100 ≈ 113 W virando calor na extensão. Com fio de 4 mm², a perda cairia para cerca de 43 W.`],
d:`Puxar energia da casa até o curral, a bomba ou a máquina de fazer ração com uma extensão comprida e fina é comum no campo. Motor que “não tem força” no fim da linha e fio quente são sinais de bitola insuficiente. A regra é usar fio mais grosso quanto maior a distância e a potência.`,
r:[`Esquecer que a corrente percorre o fio na ida e na volta.`,
`Achar que fio mais grosso tem mais resistência.`,
`Confundir a queda de tensão no fio com a tensão total da rede.`,
`Achar que a perda R·i² é pequena por ser só o “fio”. Com correntes altas ela é grande.`],
v:`O Enem cobra a escolha de fios (bitola) em instalações, aquecimento de extensões, perdas na transmissão e as leis de Ohm. Vestibulares pedem R = ρL/A, gráficos U × i e associação de resistores.`}
});
Object.assign(QN,{
'extensao-do-curral':[
[`<span class="tb">Uma extensão de 50 m é feita com dois fios de cobre de 1,5 mm² (ida e volta). A resistividade do cobre é 0,017 Ω·mm²/m.</span>A resistência total dos fios da extensão é aproximadamente`,
[`1,1 Ω`,`0,57 Ω`,`0,026 Ω`,`4,4 Ω`,`113 Ω`],
`O circuito tem 100 m de fio: R = ρL/A = 0,017 · 100/1,5 ≈ 1,13 Ω. Considerar só 50 m dá 0,57 Ω.`],
[`<span class="tb">Um eletricista troca a extensão de uma bomba por outra do mesmo material, com o dobro do comprimento e o dobro da área de seção do fio.</span>A resistência da nova extensão, em relação à antiga, é`,
[`igual`,`o dobro`,`a metade`,`quatro vezes maior`,`quatro vezes menor`],
`R = ρL/A: L dobra (R dobraria) e A dobra (R cairia à metade). Os efeitos se cancelam.`],
[`<span class="tb">Uma máquina de 2 200 W – 220 V é ligada por uma extensão com resistência total de 1,1 Ω.</span>A potência dissipada na própria extensão é aproximadamente`,
[`110 W`,`11 W`,`2 200 W`,`242 W`,`1,1 W`],
`i = P/U = 2 200/220 = 10 A. P<sub>perdida</sub> = R·i² = 1,1 · 100 = 110 W. Multiplicar R pela corrente, sem elevar ao quadrado, dá 11 (que é a queda de tensão, em volts).`],
[`<span class="tb">Um agricultor nota que a extensão que liga a forrageira fica quente durante o uso e que o motor parece mais fraco do que quando ligado direto na tomada.</span>A medida mais eficaz para resolver o problema é`,
[`trocar a extensão por uma com fio de maior bitola (mais grosso)`,`usar uma extensão mais longa, para dissipar melhor o calor`,`trocar por um fio mais fino, que esquenta menos`,`enrolar a extensão para ocupar menos espaço`,`ligar mais aparelhos na mesma extensão`],
`Fio mais grosso tem menor resistência, reduzindo a queda de tensão (motor com mais força) e a potência perdida em calor (R·i²). Extensão enrolada dissipa pior o calor e é mais perigosa.`],
[`<span class="tb">Um resistor ôhmico de 10 Ω é percorrido por uma corrente de 2 A.</span>A tensão entre seus terminais e a potência dissipada são, respectivamente,`,
[`20 V e 40 W`,`5 V e 20 W`,`20 V e 20 W`,`0,2 V e 40 W`,`12 V e 24 W`],
`U = R·i = 10 · 2 = 20 V. P = U·i = 20 · 2 = 40 W (ou R·i² = 10 · 4 = 40 W).`]]
});
Object.assign(TEO,{
'chuveiro-eletrico':{c:[
`Quando a corrente atravessa um resistor, os elétrons colidem com os átomos do material e transferem energia, que vira calor: é o <b>efeito Joule</b>. Chuveiros, ferros de passar, torradeiras, fornos elétricos e lâmpadas incandescentes funcionam por esse efeito.`,
`A potência dissipada pode ser escrita de três formas: <b>P = U·i = U²/R = R·i²</b>. Em casa, a tensão é fixa (127 V ou 220 V); então a forma útil é P = U²/R: <b>menor resistência, maior potência</b>. No chuveiro, a posição <b>inverno</b> liga um trecho menor do resistor (R menor), e a posição <b>verão</b>, um trecho maior. Um chuveiro de 220 V ligado em 127 V dissipa só (127/220)² ≈ 1/3 da potência.`,
`A potência aquece a água que passa: <b>P = (m/Δt)·c·ΔT</b>, ou seja, ΔT = P/(vazão em massa × c). Com menos vazão, a água sai mais quente. Para 4 400 W e 3 L/min (50 g/s), ΔT = 4 400/(50 · 4,2) ≈ 21 °C. A energia consumida é <b>E = P·Δt</b>: banhos longos no inverno pesam bastante na conta.`],
k:`Efeito Joule. P = U·i = U²/R = R·i². Tensão fixa: R menor → P maior (inverno). ΔT = P/(vazão·c).`,
x:[`Um chuveiro de 220 V tem 11 Ω na posição inverno. Qual a potência e a corrente? Com vazão de 3 L/min, quanto a água esquenta? (c = 4,2 J/g·°C)`,
`Potência: P = U²/R = 220²/11 = 48 400/11 = 4 400 W.`,
`Corrente: i = U/R = 220/11 = 20 A (exige disjuntor de 25 A ou mais e fio adequado).`,
`Vazão em massa: 3 L/min = 3 000 g/60 s = 50 g/s.`,
`ΔT = 4 400/(50 · 4,2) ≈ 21 °C: água a 22 °C sai a cerca de 43 °C.`],
d:`Nas serras de Guaramiranga, Ubajara e Viçosa do Ceará, onde faz frio à noite, o chuveiro no inverno é o maior consumo de energia da casa. Fechar um pouco o registro deixa a água mais quente; banhos curtos economizam. Aquecedores solares de água, que podem ser feitos com garrafas PET, reduzem muito esse gasto.`,
r:[`Achar que a posição inverno tem resistência maior.`,
`Usar P = R·i² com a corrente de outra situação, em vez de recalcular.`,
`Achar que um chuveiro de 220 V em 127 V funciona com metade da potência. É cerca de um terço (P ∝ U²).`,
`Esquecer de converter a vazão de L/min para g/s.`],
v:`O Enem cobra muito o chuveiro: posições verão/inverno, troca de tensão, consumo de energia, disjuntor e fiação. Vestibulares pedem aquecimento de água com potência e vazão e o cálculo de resistências.`}
});
Object.assign(QN,{
'chuveiro-eletrico':[
[`<span class="tb">Na posição inverno, um chuveiro ligado em 220 V tem resistência de 11 Ω.</span>A potência do chuveiro e a corrente que o percorre são, respectivamente,`,
[`4 400 W e 20 A`,`2 420 W e 20 A`,`4 400 W e 2 420 A`,`20 W e 4 400 A`,`2 200 W e 10 A`],
`P = U²/R = 48 400/11 = 4 400 W. i = U/R = 220/11 = 20 A. Multiplicar U por R dá 2 420, valor sem sentido físico aqui.`],
[`<span class="tb">Um chuveiro de 4 400 W aquece a água que passa com vazão de 3 L/min. Use c = 4,2 J/(g·°C) e 1 L de água = 1 000 g.</span>O aumento de temperatura da água é aproximadamente`,
[`21 °C`,`0,35 °C`,`349 °C`,`35 °C`,`10 °C`],
`Vazão: 3 000 g/60 s = 50 g/s. ΔT = P/(vazão·c) = 4 400/(50 · 4,2) ≈ 21 °C. Usar 3 000 g por segundo daria cerca de 0,35 °C; usar 3 g/s daria 349 °C.`],
[`<span class="tb">Uma família se muda para uma casa com rede de 127 V e instala o chuveiro antigo, de 220 V, com resistência de 11 Ω.</span>A nova potência do chuveiro é aproximadamente`,
[`1 470 W, cerca de um terço da original`,`2 540 W, cerca de 58% da original`,`4 400 W, a mesma da original`,`7 600 W, maior que a original`,`11 550 W`],
`P = U²/R = 127²/11 ≈ 16 129/11 ≈ 1 466 W. A potência cai com o quadrado da tensão: (127/220)² ≈ 0,33. A água sairá pouco aquecida.`],
[`<span class="tb">Uma pessoa toma banho de 15 minutos por dia num chuveiro de 4,4 kW. A tarifa é R$ 0,80/kWh. Considere 30 dias.</span>O custo mensal desses banhos é`,
[`R$ 26,40`,`R$ 52,80`,`R$ 1 584,00`,`R$ 3,30`,`R$ 13,20`],
`Energia diária: 4,4 kW · 0,25 h = 1,1 kWh. Mensal: 33 kWh. Custo: 33 · 0,80 = R$ 26,40. Usar 15 h no lugar de 15 min dá valores absurdos.`],
[`<span class="tb">No inverno, mesmo com o chuveiro na posição mais quente, a água sai morna. Uma pessoa fecha um pouco o registro.</span>Com isso, a água sai mais quente porque`,
[`a potência é a mesma, mas aquece uma quantidade menor de água por segundo`,`a resistência do chuveiro diminui`,`a tensão da rede aumenta`,`a corrente elétrica dobra`,`o efeito Joule deixa de existir`],
`ΔT = P/(vazão·c). A potência do chuveiro não muda com o registro; reduzindo a vazão, a mesma energia por segundo é dividida por menos água, e ΔT aumenta.`]]
});
Object.assign(TEO,{
'choque-na-bomba':{c:[
`O que machuca no choque é a <b>corrente</b> que atravessa o corpo, e não a tensão em si. Pela lei de Ohm, <b>i = U/R</b>: com a mesma tensão, a corrente depende da <b>resistência</b> do caminho pelo corpo, que varia enormemente. Pele seca e calçado de borracha somam mais de 100 000 Ω; pele molhada, pé descalço e chão úmido podem baixar para 1 000 Ω ou menos.`,
`Efeitos aproximados da corrente alternada atravessando o tronco: cerca de 1 mA é o limiar de percepção; a partir de 10 mA há contração muscular e a pessoa pode não conseguir soltar o fio; de 30 a 50 mA em diante, dificuldade respiratória e risco de <b>fibrilação</b> do coração; correntes maiores causam queimaduras graves. Com 220 V e 1 000 Ω, a corrente seria 220 mA: potencialmente fatal.`,
`Para proteger as pessoas existem o <b>aterramento</b> (um fio que liga a carcaça metálica dos equipamentos à terra, oferecendo à fuga de corrente um caminho de resistência muito menor que o corpo) e o <b>disjuntor DR</b> (diferencial residual), que compara a corrente que vai com a que volta e desliga o circuito se a diferença passar de 30 mA, em milissegundos. O disjuntor comum protege a fiação contra sobrecarga, não as pessoas.`],
k:`Perigo = corrente: i = U/R. Corpo molhado → R pequena → i grande. Acima de cerca de 30 mA, risco de morte. Aterramento e DR protegem.`,
x:[`Com a mão na carcaça energizada de uma bomba em 220 V, qual a corrente pelo corpo de alguém com pele seca e bota de borracha (100 000 Ω) e de alguém molhado e descalço no barro (1 000 Ω)?`,
`Pele seca e bota: i = 220/100 000 = 0,0022 A = 2,2 mA: formigamento, sem grande risco.`,
`Molhado e descalço: i = 220/1 000 = 0,22 A = 220 mA.`,
`220 mA está muito acima de 30–50 mA: risco sério de fibrilação e morte.`,
`Um DR de 30 mA desligaria o circuito no segundo caso em poucos milissegundos.`],
d:`Mexer na bomba do poço, no motor da forrageira ou na cerca elétrica com o pé no chão molhado é uma das causas de morte por choque no campo. Desligar o disjuntor antes de qualquer reparo, usar bota de borracha, aterrar as carcaças metálicas e instalar DR salvam vidas. Pássaros pousados num único fio não levam choque porque não há diferença de potencial entre seus pés.`,
r:[`Achar que só a tensão importa. O que mata é a corrente, que depende da resistência.`,
`Achar que 127 V não oferece perigo.`,
`Achar que o disjuntor comum protege contra choques.`,
`Tocar numa pessoa presa ao fio antes de desligar a energia.`],
v:`O Enem cobra choque elétrico, resistência do corpo molhado, aterramento, DR e os pássaros nos fios. Vestibulares pedem i = U/R com valores de resistência do corpo e a análise de circuitos de proteção.`}
});
Object.assign(QN,{
'choque-na-bomba':[
[`<span class="tb">A carcaça de uma bomba d’água está energizada com 220 V por um defeito. Uma pessoa molhada, descalça no barro, encosta nela; a resistência do caminho pelo seu corpo até o chão é de cerca de 1 000 Ω.</span>A corrente que atravessa o corpo da pessoa é`,
[`220 mA`,`2,2 mA`,`0,22 mA`,`220 A`,`4,5 mA`],
`i = U/R = 220/1 000 = 0,22 A = 220 mA, muito acima do limite perigoso de 30 a 50 mA. Com pele seca e bota (100 000 Ω), seriam 2,2 mA.`],
[`<span class="tb">Um disjuntor diferencial residual (DR) de 30 mA é instalado no circuito da bomba do poço.</span>Esse dispositivo protege as pessoas porque`,
[`desliga o circuito quando a corrente que sai pela fase difere em mais de 30 mA da que retorna, indicando fuga, por exemplo, por um corpo`,`limita a tensão da rede a 30 V`,`desliga o circuito apenas quando a corrente total passa de 30 A`,`aumenta a resistência do corpo da pessoa`,`transforma a corrente alternada em contínua`],
`Se parte da corrente escapa pelo corpo para a terra, a corrente de retorno fica menor que a de ida. O DR detecta essa diferença e desarma em milissegundos, antes de haver dano grave.`],
[`<span class="tb">O eletricista ligou um fio verde da carcaça metálica da bomba até uma haste de cobre enterrada no chão úmido.</span>Esse fio de aterramento aumenta a segurança porque`,
[`oferece à corrente de fuga um caminho de resistência muito menor que o do corpo humano`,`impede a carcaça de ficar quente`,`aumenta a tensão da rede`,`elimina o consumo de energia da bomba`,`faz a bomba funcionar com corrente contínua`],
`Se a carcaça for energizada por um defeito, a corrente escoa quase toda pelo fio terra, de baixíssima resistência, e normalmente aciona a proteção do circuito. Quem tocar a carcaça fica sujeito a uma tensão muito menor.`],
[`<span class="tb">Um passarinho pousa num fio de alta tensão desencapado e não leva choque.</span>A explicação é que`,
[`entre seus dois pés praticamente não há diferença de potencial, e quase nenhuma corrente passa pelo corpo dele`,`as aves são isolantes perfeitos`,`a corrente no fio é contínua`,`a tensão nos fios de alta tensão é baixa`,`as penas absorvem a eletricidade`],
`Para haver corrente pelo corpo, é preciso uma diferença de potencial entre dois pontos de contato. Com os dois pés no mesmo fio, a diferença é minúscula. Se a ave encostasse em dois fios ou num fio e no poste, levaria choque.`],
[`<span class="tb">Uma pessoa diz que em sua casa, com rede de 127 V, “não há perigo de choque fatal, pois a tensão é baixa”. Considere uma resistência do corpo molhado de 1 000 Ω.</span>Essa afirmação é`,
[`falsa, pois a corrente seria de cerca de 127 mA, muito acima do limite perigoso`,`verdadeira, pois só tensões acima de 220 V são perigosas`,`verdadeira, pois a corrente seria de cerca de 1,27 mA`,`falsa, pois a corrente seria de 127 A`,`verdadeira, pois a resistência do corpo aumenta com a umidade`],
`i = 127/1 000 = 0,127 A = 127 mA, várias vezes acima do valor que pode causar fibrilação. Qualquer tensão da rede doméstica pode matar em condições de baixa resistência.`]]
});
Object.assign(TEO,{
'bussola-e-fio':{c:[
`Em 1820, Hans Christian <b>Oersted</b> notou que a agulha de uma bússola se movia quando passava corrente num fio próximo. Foi a descoberta de que <b>corrente elétrica cria campo magnético</b>: eletricidade e magnetismo são aspectos de um mesmo fenômeno, o <b>eletromagnetismo</b>.`,
`Em volta de um fio reto e longo, as linhas do campo magnético são <b>círculos concêntricos</b> ao fio. O sentido é dado pela <b>regra da mão direita</b>: o polegar aponta no sentido da corrente e os dedos curvados indicam o sentido do campo. A intensidade diminui com a distância: <b>B = μ₀·i/(2π·d)</b>, com μ₀ = 4π·10⁻⁷ T·m/A, ou seja, B = 2·10⁻⁷·i/d (em tesla). Corrente maior, campo maior; distância dobrada, campo pela metade.`,
`Uma bússola alinha-se com o campo magnético total no lugar onde está. Longe de correntes, ela segue o campo da Terra (cerca de 25 μT no Ceará). Perto de um fio com corrente forte, o campo do fio pode ser maior e desviar a agulha. Invertendo o sentido da corrente, o campo do fio inverte e a agulha vira para o outro lado. Enrolando o fio em espiras (bobina ou solenoide), os campos se somam: é o <b>eletroímã</b>.`],
k:`Corrente cria campo magnético (Oersted). Fio reto: linhas circulares, regra da mão direita, B = 2·10⁻⁷·i/d.`,
x:[`O fio de uma bomba conduz 20 A. Qual o campo magnético a 4 cm do fio? Compare com o campo da Terra (25 μT).`,
`B = 2·10⁻⁷ · i/d = 2·10⁻⁷ · 20/0,04.`,
`B = 4·10⁻⁶/0,04 = 1·10⁻⁴ T = 100 μT.`,
`É 4 vezes o campo da Terra: a bússola se desvia bastante.`,
`A 16 cm (4 vezes mais longe), o campo cai para 25 μT, igual ao da Terra.`],
d:`Celulares, caixas de som e fios com corrente podem desviar a bússola, por isso, em trilhas e navegação, ela deve ser usada longe deles. Os eletroímãs estão em campainhas, relés de bombas d’água e guindastes de ferro-velho. A corrente alternada da casa cria um campo que oscila 60 vezes por segundo, e a agulha nem consegue acompanhar.`,
r:[`Achar que o campo do fio aponta para fora, radialmente. Ele circula em volta do fio.`,
`Esquecer de converter a distância para metros.`,
`Achar que B diminui com o quadrado da distância (para o fio reto, é 1/d).`,
`Confundir a regra da mão direita (campo do fio) com a regra da força sobre o fio.`],
v:`O Enem cobra a experiência de Oersted, eletroímãs, bússolas e o campo magnético terrestre. Vestibulares pedem B = μ₀i/(2πd), campos de espiras e solenoides e a superposição de campos de dois fios.`}
});
Object.assign(QN,{
'bussola-e-fio':[
[`<span class="tb">Um fio retilíneo longo, que alimenta uma bomba, é percorrido por corrente de 20 A. Use B = 2·10⁻⁷·i/d (B em tesla, i em ampères, d em metros).</span>O campo magnético a 4 cm do fio é`,
[`1·10⁻⁴ T`,`1·10⁻⁶ T`,`1,6·10⁻⁷ T`,`1·10⁻² T`,`4·10⁻⁶ T`],
`B = 2·10⁻⁷ · 20/0,04 = 1·10⁻⁴ T (100 μT). Usar d = 4 (em cm) dá 1·10⁻⁶ T; multiplicar por d em vez de dividir dá 1,6·10⁻⁷ T.`],
[`<span class="tb">Uma bússola é colocada logo acima de um fio horizontal. Quando a corrente é ligada, a agulha gira; quando o sentido da corrente é invertido, a agulha gira para o lado oposto.</span>Esse experimento mostra que`,
[`a corrente elétrica produz um campo magnético cujo sentido depende do sentido da corrente`,`a bússola produz corrente no fio`,`o campo magnético da Terra desaparece quando há corrente`,`o fio fica imantado permanentemente`,`a corrente elétrica produz apenas campo elétrico`],
`É a experiência de Oersted. O campo do fio se soma ao da Terra e desvia a agulha; invertendo a corrente, inverte-se o campo do fio.`],
[`<span class="tb">A 2 cm de um fio com corrente, o campo magnético vale B.</span>A 8 cm do mesmo fio, o campo vale`,
[`B/4`,`B/16`,`4B`,`B/2`,`B`],
`Para o fio reto longo, B é inversamente proporcional a d (e não a d²). Com d 4 vezes maior, o campo fica 4 vezes menor.`],
[`<span class="tb">A descoberta de Oersted, em 1820, foi um marco na história da ciência.</span>Sua principal importância foi mostrar que`,
[`fenômenos elétricos e magnéticos estão relacionados`,`a Terra é um grande ímã`,`a luz é uma onda eletromagnética`,`os ímãs sempre têm dois polos`,`a corrente elétrica é formada por prótons`],
`Até então, eletricidade e magnetismo eram estudados separadamente. Oersted mostrou que uma corrente gera campo magnético, abrindo caminho para motores, geradores e a teoria eletromagnética de Maxwell.`],
[`<span class="tb">Um fio vertical conduz corrente de baixo para cima. Uma pessoa olha o fio de cima para baixo.</span>De acordo com a regra da mão direita, as linhas de campo magnético em volta do fio, vistas de cima,`,
[`são círculos no sentido anti-horário`,`são círculos no sentido horário`,`são retas que saem do fio`,`são retas paralelas ao fio`,`não existem, pois a corrente é vertical`],
`Polegar para cima (sentido da corrente), dedos curvados: vistos de cima, os dedos giram no sentido anti-horário. As linhas são círculos centrados no fio.`]]
});
Object.assign(TEO,{
'motor-eletrico':{c:[
`Um fio percorrido por corrente dentro de um campo magnético sofre uma <b>força magnética</b>: <b>F = B·i·L·sen θ</b>, em que B é o campo (em tesla), i a corrente, L o comprimento do fio dentro do campo e θ o ângulo entre o fio e o campo. A força é máxima com o fio perpendicular ao campo e <b>nula com o fio paralelo</b>. A direção é perpendicular ao fio e ao campo, dada pela <b>regra da mão esquerda</b> (ou regra do tapa com a mão direita).`,
`Numa espira retangular entre os polos de um ímã, os dois lados que cortam o campo têm correntes em sentidos opostos e recebem forças opostas: forma-se um <b>binário</b> que faz a espira girar. Com N espiras (uma bobina), a força em cada lado é N vezes maior. Esse é o princípio do <b>motor elétrico</b>, que transforma energia elétrica em energia mecânica de rotação.`,
`Para o giro continuar sempre no mesmo sentido, a cada meia volta a corrente na espira precisa ser invertida; nos motores de corrente contínua, isso é feito pelo <b>comutador</b> (anel dividido com escovas). Motores de corrente alternada, como os de forrageiras e bombas, usam campos que giram. A força, e portanto o torque, cresce com o campo do ímã, com a corrente e com o número de espiras.`],
k:`F = B·i·L·sen θ (máxima com fio ⟂ campo, nula com fio ∥ campo). Espira em campo: binário → rotação. Motor: elétrica → mecânica.`,
x:[`Uma bobina de 100 espiras tem lados de 20 cm dentro de um campo de 0,5 T e corrente de 4 A, perpendicular ao campo. Qual a força em cada lado da bobina?`,
`Força em um fio (uma espira): F = B·i·L = 0,5 · 4 · 0,2 = 0,4 N.`,
`Com 100 espiras, cada lado tem 100 fios: F = 100 · 0,4 = 40 N.`,
`Os dois lados recebem 40 N em sentidos opostos, formando o binário que gira o rotor.`,
`Dobrando a corrente para 8 A, a força dobra para 80 N; invertendo a corrente, o giro inverte.`],
d:`Motores elétricos estão na forrageira, na bomba do poço, no ventilador, no liquidificador e na máquina de lavar. Quando um motor “queima”, geralmente é o verniz que isola as espiras que se danifica por aquecimento, causando curto entre elas. Motores rebobinados são reformados trocando esses fios.`,
r:[`Achar que o fio paralelo ao campo também sofre força.`,
`Esquecer de multiplicar pelo número de espiras.`,
`Confundir a regra da força sobre o fio com a do campo criado pelo fio.`,
`Achar que o motor transforma toda a energia elétrica em mecânica. Parte vira calor (efeito Joule).`],
v:`O Enem cobra o funcionamento do motor elétrico, alto-falantes (bobina num ímã) e transformações de energia. Vestibulares pedem F = BiL sen θ, regra da mão esquerda e força magnética sobre cargas (F = q·v·B·sen θ).`}
});
Object.assign(QN,{
'motor-eletrico':[
[`<span class="tb">No motor de uma forrageira, cada lado da bobina tem 20 cm dentro de um campo magnético de 0,5 T, perpendicular a ele. A bobina tem 100 espiras e é percorrida por corrente de 4 A.</span>A força magnética em cada lado da bobina é`,
[`40 N`,`0,4 N`,`4 000 N`,`10 N`,`400 N`],
`Por espira: F = B·i·L = 0,5 · 4 · 0,2 = 0,4 N. Com 100 espiras: 40 N. Esquecer o número de espiras dá 0,4 N; usar L = 20 (em cm) dá 4 000 N.`],
[`<span class="tb">Um motor elétrico de bomba d’água recebe energia da rede e movimenta a água.</span>A principal transformação de energia que ocorre no motor é de`,
[`energia elétrica em energia mecânica, com parte dissipada como calor`,`energia mecânica em energia elétrica`,`energia térmica em energia elétrica`,`energia química em energia elétrica`,`energia elétrica em energia luminosa`],
`O motor faz o inverso do gerador: usa a força magnética sobre a corrente para produzir rotação. Uma parte da energia se perde por efeito Joule nas espiras e por atrito.`],
[`<span class="tb">Num motor de corrente contínua, existe um comutador (anel dividido em duas partes com escovas) ligado à bobina.</span>A função do comutador é`,
[`inverter o sentido da corrente na bobina a cada meia volta, mantendo o giro sempre no mesmo sentido`,`transformar corrente contínua em alternada na rede`,`aumentar o campo do ímã`,`impedir que a bobina gire`,`medir a velocidade do motor`],
`Sem o comutador, após meia volta as forças passariam a frear a bobina, que ficaria oscilando. Invertendo a corrente no momento certo, o binário continua no mesmo sentido.`],
[`<span class="tb">Num motor simples, dobra-se a corrente na bobina e inverte-se seu sentido, sem mudar o ímã.</span>Com isso, a força em cada lado da bobina`,
[`dobra de intensidade e inverte de sentido, e o motor passa a girar ao contrário`,`dobra e mantém o sentido`,`cai pela metade e inverte o sentido`,`fica igual, pois o ímã não mudou`,`quadruplica e mantém o sentido`],
`F = B·i·L é proporcional a i: dobrando a corrente, a força dobra. O sentido da força depende do sentido da corrente: invertendo-a, o motor gira ao contrário.`],
[`<span class="tb">Um fio com corrente é colocado dentro do campo magnético de um ímã, primeiro perpendicular às linhas de campo e depois paralelo a elas.</span>A força magnética sobre o fio`,
[`é máxima na posição perpendicular e nula na paralela`,`é nula na perpendicular e máxima na paralela`,`é igual nas duas posições`,`é nula nas duas posições`,`depende apenas do comprimento do fio`],
`F = B·i·L·sen θ: com θ = 90°, sen θ = 1 (máxima); com θ = 0°, sen θ = 0 (nula).`]]
});
Object.assign(TEO,{
'dinamo-da-bicicleta':{c:[
`Em 1831, Michael <b>Faraday</b> descobriu o inverso da experiência de Oersted: um campo magnético que <b>varia</b> através de uma bobina produz nela uma tensão elétrica, chamada <b>força eletromotriz induzida</b>. É a <b>indução eletromagnética</b>. O que importa é a variação: um ímã parado dentro da bobina não induz nada; um ímã entrando ou saindo, sim.`,
`A grandeza que mede “quanto campo atravessa a bobina” é o <b>fluxo magnético</b>: <b>Φ = B·A·cos θ</b> (em weber, Wb). A <b>lei de Faraday</b> diz que a tensão induzida é proporcional à rapidez com que o fluxo varia e ao número de espiras: <b>ε = −N·ΔΦ/Δt</b>. O sinal negativo é a <b>lei de Lenz</b>: a corrente induzida cria um campo que se <b>opõe</b> à variação que a produziu. Por isso, ao ligar o farol, pedalar fica um pouco mais pesado: a energia elétrica vem do seu trabalho.`,
`Num <b>gerador</b>, um ímã gira perto de bobinas (ou bobinas giram num campo). O fluxo varia periodicamente e a tensão induzida é <b>alternada</b>, com pico <b>ε<sub>máx</sub> = N·B·A·ω</b>: girando mais rápido, mais tensão e maior frequência. O dínamo da bicicleta, o alternador do carro e os geradores das usinas hidrelétricas, eólicas e termelétricas funcionam assim.`],
k:`Fluxo variável → tensão induzida (Faraday): ε = −N·ΔΦ/Δt. Lenz: a corrente induzida se opõe à variação. Gerador: ε<sub>máx</sub> = N·B·A·ω.`,
x:[`Uma bobina de 500 espiras está num campo cujo fluxo por espira cai de 0,002 Wb para zero em 0,1 s. Qual a tensão média induzida? E se a variação ocorrer em 0,05 s?`,
`Variação de fluxo por espira: ΔΦ = 0 − 0,002 = −0,002 Wb.`,
`ε = −N·ΔΦ/Δt = −500 · (−0,002)/0,1 = 10 V.`,
`Em 0,05 s (variação duas vezes mais rápida): ε = 20 V.`,
`Se o fluxo não variasse, por maior que fosse o ímã, a tensão seria zero.`],
d:`O farol de dínamo da bicicleta acende mais forte quanto mais rápido se pedala e apaga quando a bicicleta para. Lanternas de manivela e de sacudir, usadas em emergências, carregam pela indução. Fogões de indução e carregadores de celular sem fio também usam campos magnéticos variáveis.`,
r:[`Achar que basta haver campo magnético para haver corrente. É preciso variação do fluxo.`,
`Esquecer de multiplicar pelo número de espiras.`,
`Achar que a energia elétrica do dínamo “aparece do nada”. Ela vem do trabalho de quem pedala (lei de Lenz).`,
`Confundir indução (gera tensão) com a força magnética (gera movimento).`],
v:`O Enem cobra geradores em usinas, transformadores, dínamos, freios magnéticos e a lei de Lenz como conservação de energia. Vestibulares pedem cálculo de fluxo, de força eletromotriz e o sentido da corrente induzida.`}
});
Object.assign(QN,{
'dinamo-da-bicicleta':[
[`<span class="tb">Uma bobina de 500 espiras está numa região em que o fluxo magnético por espira diminui uniformemente de 0,002 Wb para zero em 0,1 s.</span>O módulo da força eletromotriz média induzida na bobina é`,
[`10 V`,`0,02 V`,`0,1 V`,`100 V`,`1 V`],
`ε = N·|ΔΦ|/Δt = 500 · 0,002/0,1 = 10 V. Sem o número de espiras: 0,02 V.`],
[`<span class="tb">O farol de uma bicicleta é alimentado por um dínamo encostado no pneu. Quando o ciclista acelera, o farol fica mais brilhante.</span>Isso acontece porque`,
[`o ímã do dínamo gira mais rápido, e o fluxo magnético nas bobinas varia mais rapidamente, induzindo maior tensão`,`a resistência do farol diminui com a velocidade`,`o ar frio resfria o farol`,`a bateria do dínamo se recarrega`,`o campo do ímã fica mais forte com a velocidade`],
`Pela lei de Faraday, a tensão induzida depende da rapidez da variação do fluxo. Girando mais rápido (maior ω), o pico de tensão (N·B·A·ω) aumenta.`],
[`<span class="tb">Um ímã é colocado parado dentro de uma bobina ligada a uma lâmpada pequena. Depois, ele é movimentado para dentro e para fora da bobina.</span>A lâmpada acende`,
[`apenas enquanto o ímã se move`,`apenas enquanto o ímã está parado dentro da bobina`,`nas duas situações, com o mesmo brilho`,`em nenhuma situação`,`apenas quando o ímã está fora da bobina`],
`Só há tensão induzida quando o fluxo magnético varia. Com o ímã parado, o fluxo é constante e não há corrente.`],
[`<span class="tb">Ao ligar o farol de dínamo, o ciclista percebe que precisa pedalar com um pouco mais de força para manter a mesma velocidade.</span>Essa observação está de acordo com`,
[`a lei de Lenz e a conservação da energia: a corrente induzida cria forças que se opõem ao movimento, e a energia elétrica vem do trabalho do ciclista`,`a lei de Coulomb`,`a primeira lei de Newton, apenas`,`a lei de Ohm, apenas`,`o efeito fotoelétrico`],
`A corrente induzida gera um campo que se opõe à variação de fluxo, freando o giro do dínamo. O ciclista realiza trabalho extra, que se transforma na energia elétrica do farol.`],
[`<span class="tb">Considere os dispositivos: I. gerador de usina hidrelétrica; II. transformador de poste; III. ferro de passar roupa; IV. carregador de celular sem fio.</span>Funcionam com base na indução eletromagnética`,
[`I, II e IV, apenas`,`I e III, apenas`,`II e III, apenas`,`I, II, III e IV`,`III e IV, apenas`],
`O gerador, o transformador e o carregador sem fio dependem de fluxo magnético variável induzindo tensão. O ferro de passar funciona por efeito Joule.`]]
});
Object.assign(TEO,{
'transformador-do-poste':{c:[
`Um <b>transformador</b> tem duas bobinas, o <b>primário</b> (N<sub>p</sub> espiras) e o <b>secundário</b> (N<sub>s</sub> espiras), enroladas num mesmo núcleo de ferro, sem contato elétrico entre elas. A <b>corrente alternada</b> no primário cria um fluxo magnético que varia o tempo todo; o núcleo leva esse fluxo ao secundário, onde ele <b>induz</b> uma tensão (lei de Faraday).`,
`Como o mesmo fluxo atravessa cada espira das duas bobinas, as tensões são proporcionais ao número de espiras: <b>U<sub>p</sub>/U<sub>s</sub> = N<sub>p</sub>/N<sub>s</sub></b>. Com menos espiras no secundário, a tensão <b>abaixa</b> (transformador rebaixador, como o do poste); com mais, <b>eleva</b>. Num transformador ideal, a potência se conserva: <b>U<sub>p</sub>·i<sub>p</sub> = U<sub>s</sub>·i<sub>s</sub></b>. Abaixando a tensão, a corrente aumenta na mesma proporção.`,
`Isso explica a transmissão em <b>alta tensão</b>. Para levar uma potência P = U·i, quanto maior U, menor a corrente na linha. A perda por efeito Joule nos cabos é R·i²: com tensão 100 vezes maior, a corrente cai 100 vezes e a perda cai <b>10 000 vezes</b>. O transformador <b>não funciona com corrente contínua</b>, pois o fluxo seria constante e não haveria indução; por isso a rede elétrica usa corrente alternada.`],
k:`U<sub>p</sub>/U<sub>s</sub> = N<sub>p</sub>/N<sub>s</sub>; U<sub>p</sub>·i<sub>p</sub> = U<sub>s</sub>·i<sub>s</sub> (ideal). Alta tensão → corrente baixa → perda R·i² pequena. Só funciona com corrente alternada.`,
x:[`O transformador do poste recebe 13 200 V no primário, com 3 000 espiras. Quantas espiras deve ter o secundário para fornecer 220 V? Se a comunidade consome 33 kW, quais as correntes?`,
`Espiras: N<sub>s</sub> = N<sub>p</sub>·U<sub>s</sub>/U<sub>p</sub> = 3 000 · 220/13 200 = 50 espiras.`,
`Corrente no secundário: i<sub>s</sub> = 33 000/220 = 150 A.`,
`Corrente no primário: i<sub>p</sub> = 33 000/13 200 = 2,5 A.`,
`Por isso o fio que chega ao poste (alta tensão) é mais fino que os da rede de baixa tensão que vai às casas.`],
d:`O transformador do poste leva a energia de 13,8 kV (média tensão) para os 220 V das casas. No interior, quando muitas casas ligam chuveiros e bombas ao mesmo tempo, um transformador pequeno sobrecarrega, a tensão cai e pode queimar. Carregadores de celular também têm um pequeno transformador (ou um circuito equivalente) que abaixa a tensão.`,
r:[`Inverter a proporção entre espiras e tensões.`,
`Achar que o transformador “cria” potência ao elevar a tensão. A corrente diminui na mesma proporção.`,
`Achar que o transformador funciona com pilhas ou baterias (corrente contínua).`,
`Esquecer que a perda na linha depende do quadrado da corrente.`],
v:`O Enem cobra transformadores, a razão da transmissão em alta tensão, perdas por efeito Joule e a rede elétrica. Vestibulares pedem cálculos com espiras, tensões, correntes e perdas na linha.`}
});
Object.assign(QN,{
'transformador-do-poste':[
[`<span class="tb">O transformador do poste que atende uma comunidade rural recebe 13 200 V no primário, que tem 3 000 espiras, e deve fornecer 220 V às casas. Considere o transformador ideal.</span>O número de espiras do secundário é`,
[`50`,`180 000`,`3 000`,`60`,`500`],
`N<sub>s</sub> = N<sub>p</sub>·U<sub>s</sub>/U<sub>p</sub> = 3 000 · 220/13 200 = 50. Inverter a razão dá 180 000 espiras, o que elevaria a tensão.`],
[`<span class="tb">O mesmo transformador ideal (13 200 V → 220 V) fornece 33 kW à comunidade.</span>As correntes no primário e no secundário são, respectivamente,`,
[`2,5 A e 150 A`,`150 A e 2,5 A`,`2,5 A e 2,5 A`,`150 A e 150 A`,`0,4 A e 6,7 A`],
`Potência igual nos dois lados: i<sub>p</sub> = 33 000/13 200 = 2,5 A e i<sub>s</sub> = 33 000/220 = 150 A. Onde a tensão é menor, a corrente é maior.`],
[`<span class="tb">A energia elétrica gerada nas usinas é transportada por longas distâncias em tensões de centenas de milhares de volts e só é rebaixada perto dos consumidores.</span>A principal razão para usar alta tensão na transmissão é`,
[`reduzir a corrente nas linhas e, assim, a perda de energia por efeito Joule`,`aumentar a potência entregue às casas`,`permitir o uso de corrente contínua`,`aumentar a velocidade da energia nos cabos`,`tornar as linhas mais seguras para as pessoas`],
`Para a mesma potência P = U·i, tensão maior significa corrente menor. Como a perda é R·i², ela cai com o quadrado da corrente.`],
[`<span class="tb">Uma linha de resistência total 5 Ω transmite 110 kW. Compare a transmissão em 11 000 V com uma hipotética transmissão em 1 100 V.</span>A perda na linha em 1 100 V é quantas vezes maior que em 11 000 V?`,
[`100 vezes`,`10 vezes`,`1 000 vezes`,`igual`,`2 vezes`],
`A 11 000 V: i = 10 A e perda = 5 · 100 = 500 W. A 1 100 V: i = 100 A e perda = 5 · 10 000 = 50 000 W. A tensão 10 vezes menor dá corrente 10 vezes maior e perda 10² = 100 vezes maior.`],
[`<span class="tb">Um estudante liga uma bateria de 12 V (corrente contínua) ao primário de um transformador e mede a tensão no secundário.</span>Após o instante da ligação, ele mede no secundário`,
[`tensão nula, pois a corrente contínua produz fluxo constante, sem indução`,`uma tensão maior que 12 V, se o secundário tiver mais espiras`,`exatamente 12 V`,`uma tensão alternada`,`uma tensão que cresce sem parar`],
`A indução exige fluxo variável. Com corrente contínua constante, o fluxo no núcleo não varia (exceto no instante de ligar ou desligar), e nenhuma tensão é induzida.`]]
});
Object.assign(TEO,{
'luz-arrancando-eletrons':{c:[
`Quando luz incide sobre certos metais, elétrons podem ser arrancados da superfície: é o <b>efeito fotoelétrico</b>. Os experimentos mostravam fatos que a teoria ondulatória da luz não explicava: abaixo de uma certa frequência, nenhum elétron sai, por mais intensa que seja a luz; acima dela, os elétrons saem imediatamente, mesmo com luz fraca; e a energia dos elétrons depende da frequência, não da intensidade.`,
`Em 1905, <b>Einstein</b> explicou: a luz é formada por pacotes de energia, os <b>fótons</b>, cada um com energia <b>E = h·f</b> (h = 6,6·10⁻³⁴ J·s = 4,1·10⁻¹⁵ eV·s). Cada elétron absorve <b>um fóton</b> inteiro. Para escapar, precisa de pelo menos a <b>função trabalho</b> W do metal; o que sobra vira energia cinética: <b>E<sub>c,máx</sub> = h·f − W</b>. Se h·f < W, nenhum elétron sai. Uma conta prática: E (em eV) ≈ 1 240/λ (em nm).`,
`Aumentar a <b>intensidade</b> da luz aumenta o <b>número de fótons</b> por segundo, portanto o número de elétrons arrancados (a corrente), mas não a energia de cada elétron. Aumentar a <b>frequência</b> aumenta a energia de cada fóton e, portanto, a energia cinética dos elétrons. Esse trabalho rendeu a Einstein o Nobel de 1921 e fundou a ideia da <b>dualidade onda-partícula</b> da luz. Sensores de luz, portas automáticas, células fotoelétricas e, de forma relacionada, as placas solares dependem dessa física.`],
k:`E<sub>fóton</sub> = h·f ≈ 1 240/λ(nm) eV. E<sub>c,máx</sub> = h·f − W. Frequência decide se sai elétron; intensidade decide quantos saem.`,
x:[`Luz violeta de 400 nm incide em sódio (W = 2,3 eV). Saem elétrons? Com que energia máxima? E com luz vermelha de 700 nm?`,
`Violeta: E = 1 240/400 = 3,1 eV.`,
`Como 3,1 eV > 2,3 eV, saem elétrons com E<sub>c,máx</sub> = 3,1 − 2,3 = 0,8 eV.`,
`Vermelha: E = 1 240/700 ≈ 1,77 eV, menor que 2,3 eV.`,
`Com luz vermelha, nenhum elétron sai, mesmo que a luz seja muito intensa.`],
d:`O sensor que acende sozinho a lâmpada do poste ao anoitecer, as portas automáticas e os alarmes de feixe de luz usam efeitos fotoelétricos. As placas solares dos sítios usam um efeito parecido (fotovoltaico), em que os fótons liberam elétrons dentro de um semicondutor e criam corrente.`,
r:[`Achar que luz mais intensa arranca elétrons mais rápidos.`,
`Achar que luz de qualquer cor arranca elétrons, desde que forte.`,
`Somar a função trabalho em vez de subtrair.`,
`Esquecer que um elétron absorve um único fóton.`],
v:`O Enem cobra a natureza da luz (onda e partícula), placas solares, sensores e a ideia de fóton. Vestibulares pedem E = hf, E<sub>c</sub> = hf − W, frequência de corte e gráficos E<sub>c</sub> × f.`}
});
Object.assign(QN,{
'luz-arrancando-eletrons':[
[`<span class="tb">Luz violeta de comprimento de onda 400 nm incide sobre uma placa de sódio, cuja função trabalho é 2,3 eV. Use E (eV) ≈ 1 240/λ (nm).</span>A energia cinética máxima dos elétrons arrancados é`,
[`0,8 eV`,`3,1 eV`,`5,4 eV`,`2,3 eV`,`nenhum elétron é arrancado`],
`Energia do fóton: 1 240/400 = 3,1 eV. E<sub>c,máx</sub> = 3,1 − 2,3 = 0,8 eV. Somar W dá 5,4 eV.`],
[`<span class="tb">Uma placa de sódio (W = 2,3 eV) é iluminada com um potente holofote de luz vermelha (λ = 700 nm, fótons de cerca de 1,8 eV). Nenhum elétron é emitido.</span>Para conseguir arrancar elétrons, deve-se`,
[`usar luz de maior frequência, como azul ou violeta`,`aumentar muito a intensidade da luz vermelha`,`aproximar o holofote da placa`,`iluminar por mais tempo`,`usar luz infravermelha`],
`Cada elétron absorve um único fóton. Fótons vermelhos têm energia menor que W, e nenhum deles sozinho consegue arrancar um elétron, não importa quantos sejam. É preciso fótons mais energéticos (maior frequência).`],
[`<span class="tb">Num experimento de efeito fotoelétrico em que já há emissão de elétrons, dobra-se a intensidade da luz, sem mudar sua cor.</span>Com isso,`,
[`o número de elétrons emitidos por segundo aumenta, mas a energia cinética máxima de cada um não muda`,`a energia cinética máxima dos elétrons dobra`,`a emissão de elétrons cessa`,`a função trabalho do metal diminui`,`a frequência da luz dobra`],
`Mais intensidade significa mais fótons por segundo, cada um com a mesma energia h·f. Mais elétrons saem, mas a energia máxima de cada um (h·f − W) é a mesma.`],
[`<span class="tb">O zinco tem função trabalho de 4,3 eV. Use E (eV) ≈ 1 240/λ (nm).</span>O maior comprimento de onda capaz de arrancar elétrons do zinco é aproximadamente`,
[`288 nm, na faixa do ultravioleta`,`540 nm, na faixa do verde`,`700 nm, na faixa do vermelho`,`4 300 nm, no infravermelho`,`124 nm, nos raios X`],
`No limite, 1 240/λ = 4,3, então λ ≈ 288 nm. Comprimentos maiores têm fótons menos energéticos. Como 288 nm está no ultravioleta, a luz visível não arranca elétrons do zinco.`],
[`<span class="tb">A explicação do efeito fotoelétrico por Einstein, em 1905, teve grande impacto na física do século XX.</span>Ela contribuiu principalmente para estabelecer que`,
[`a luz pode se comportar como partícula (fóton), com energia proporcional à frequência`,`a luz é apenas uma onda mecânica`,`os elétrons não têm carga elétrica`,`a velocidade da luz depende do observador`,`os metais emitem luz quando aquecidos`],
`A ideia de que a energia luminosa vem em pacotes E = h·f mostrou que a luz tem comportamento corpuscular além do ondulatório (dualidade onda-partícula), base da física quântica.`]]
});
Object.assign(TEO,{
'fogos-de-sao-joao':{c:[
`No início do século XX, o modelo de Rutherford (elétrons orbitando um núcleo) tinha um problema: pela física clássica, o elétron giraria emitindo energia e cairia no núcleo. Em 1913, Niels <b>Bohr</b> propôs que o elétron só pode ocupar certas órbitas permitidas, com <b>energias definidas</b> (níveis de energia), e que nessas órbitas não emite radiação. No hidrogênio, <b>E<sub>n</sub> = −13,6/n² eV</b> (n = 1, 2, 3...).`,
`Ao receber energia (calor, descarga elétrica, luz), o elétron pode saltar para um nível mais alto: o átomo fica <b>excitado</b>. Ao voltar para um nível mais baixo, ele emite um fóton com energia exatamente igual à diferença entre os níveis: <b>E<sub>fóton</sub> = E<sub>inicial</sub> − E<sub>final</sub> = h·f</b>. Como os níveis são discretos, só certas cores são emitidas: o <b>espectro de emissão</b> é formado por <b>linhas</b>, e não por um arco-íris contínuo.`,
`Cada elemento químico tem seus próprios níveis de energia e, portanto, um conjunto próprio de linhas: é a sua “impressão digital”. Por isso, nos fogos de artifício, sais de <b>estrôncio</b> dão vermelho, de <b>sódio</b> amarelo, de <b>bário</b> verde e de <b>cobre</b> azul-esverdeado. Analisando a luz das estrelas, os astrônomos descobrem do que elas são feitas; o hélio foi descoberto assim no Sol antes de ser encontrado na Terra.`],
k:`Níveis de energia discretos (Bohr). Fóton emitido: E = E<sub>i</sub> − E<sub>f</sub> = h·f. Hidrogênio: E<sub>n</sub> = −13,6/n² eV. Cada elemento, suas cores.`,
x:[`No hidrogênio, um elétron passa do nível 3 para o nível 2. Qual a energia do fóton emitido e sua cor? (E (eV) ≈ 1 240/λ (nm))`,
`E₃ = −13,6/9 ≈ −1,51 eV; E₂ = −13,6/4 = −3,40 eV.`,
`Fóton: E = −1,51 − (−3,40) ≈ 1,89 eV.`,
`λ ≈ 1 240/1,89 ≈ 656 nm.`,
`Isso é luz vermelha: a famosa linha vermelha do hidrogênio. A transição de 2 para 1 (10,2 eV, cerca de 122 nm) é ultravioleta, invisível.`],
d:`Nas festas de São João, os fogos coloridos são uma aula de física atômica. A chama do fogão fica amarela quando cai sal (sódio) nela. As lâmpadas amarelas de vapor de sódio dos postes e os letreiros de néon (vermelho-alaranjado) também emitem as linhas características de cada gás.`,
r:[`Achar que o elétron emite luz ao subir de nível. Ele absorve ao subir e emite ao descer.`,
`Achar que qualquer cor pode ser emitida por qualquer elemento.`,
`Esquecer que os níveis do hidrogênio têm sinal negativo ao calcular a diferença.`,
`Confundir espectro de linhas (gás excitado) com espectro contínuo (corpo sólido muito quente, como o filamento).`],
v:`O Enem cobra cores de fogos de artifício, teste de chama, lâmpadas de vapor e a análise espectral de estrelas. Vestibulares pedem cálculos com o modelo de Bohr, transições e a relação E = hf.`}
});
Object.assign(QN,{
'fogos-de-sao-joao':[
[`<span class="tb">No modelo de Bohr para o hidrogênio, E<sub>n</sub> = −13,6/n² eV. Um elétron passa do nível n = 3 para o nível n = 2. Use E (eV) ≈ 1 240/λ (nm).</span>O fóton emitido tem energia e comprimento de onda aproximados de`,
[`1,9 eV e 656 nm (vermelho)`,`3,4 eV e 365 nm (ultravioleta)`,`1,5 eV e 827 nm (infravermelho)`,`4,9 eV e 253 nm (ultravioleta)`,`13,6 eV e 91 nm (ultravioleta)`],
`E₃ ≈ −1,51 eV e E₂ = −3,40 eV. Diferença: 1,89 eV. λ ≈ 1 240/1,89 ≈ 656 nm, luz vermelha. Somar os módulos (1,51 + 3,40 = 4,9 eV) é um erro de sinal.`],
[`<span class="tb">Nos fogos de São João, sais de estrôncio produzem luz vermelha, de bário, verde, e de sódio, amarela.</span>Cada elemento emite cores características porque`,
[`seus elétrons ocupam níveis de energia próprios, e as transições entre eles emitem fótons de energias específicas`,`cada elemento tem uma temperatura de queima diferente`,`os sais refletem a luz da pólvora de formas diferentes`,`os núcleos de cada elemento emitem luz ao se quebrarem`,`a cor depende apenas da quantidade de sal`],
`As diferenças de energia entre os níveis eletrônicos são características de cada elemento. Ao voltar de níveis excitados, os elétrons emitem fótons com essas energias, isto é, com cores definidas.`],
[`<span class="tb">No átomo de hidrogênio, E<sub>n</sub> = −13,6/n² eV. Considere a transição do nível 2 para o nível 1. Use E (eV) ≈ 1 240/λ (nm).</span>O fóton emitido nessa transição pertence ao`,
[`ultravioleta, com cerca de 10,2 eV e 122 nm`,`vermelho, com cerca de 1,9 eV`,`infravermelho, com cerca de 0,7 eV`,`verde, com cerca de 2,3 eV`,`visível, com cerca de 13,6 eV`],
`E₂ = −3,4 eV e E₁ = −13,6 eV. Diferença: 10,2 eV. λ = 1 240/10,2 ≈ 122 nm, abaixo de 400 nm: ultravioleta, invisível ao olho humano.`],
[`<span class="tb">Afirmações sobre o modelo de Bohr:<br>I. O elétron só pode ocupar certas órbitas, com energias definidas.<br>II. Ao passar de um nível mais alto para um mais baixo, o elétron emite um fóton.<br>III. O elétron emite luz continuamente enquanto gira em sua órbita permitida.</span>Está correto o que se afirma em`,
[`I e II, apenas`,`I, apenas`,`II e III, apenas`,`III, apenas`,`I, II e III`],
`I e II são postulados de Bohr. III está errada: nas órbitas permitidas (estados estacionários), o elétron não emite radiação; só emite ao mudar de nível.`],
[`<span class="tb">Analisando a luz que vem de uma estrela distante com um espectroscópio, astrônomos observam linhas escuras em posições que coincidem com as linhas emitidas pelo hidrogênio e pelo hélio em laboratório.</span>Essa observação permite concluir que`,
[`a atmosfera da estrela contém hidrogênio e hélio, que absorvem luz nos mesmos comprimentos de onda que emitem`,`a estrela não emite luz`,`a estrela é feita apenas de ferro`,`as linhas escuras são sombras de planetas`,`a luz da estrela não tem relação com sua composição`],
`Cada elemento absorve exatamente as energias que pode emitir. Linhas escuras de absorção nas posições do hidrogênio e do hélio revelam a presença desses elementos. Foi assim que o hélio foi descoberto no Sol.`]]
});
Object.assign(TEO,{
'gemeos-viajantes':{c:[
`A <b>relatividade restrita</b> de Einstein (1905) parte de dois postulados: (1) as leis da física são as mesmas em todos os referenciais inerciais; (2) a <b>velocidade da luz no vácuo é a mesma para todos os observadores</b> (c ≈ 3·10⁸ m/s), não importa o movimento da fonte ou de quem mede. Esse segundo postulado, confirmado por experimentos, tem consequências surpreendentes.`,
`Uma delas é a <b>dilatação do tempo</b>: um relógio em movimento em relação a um observador marca o tempo mais devagar do que os relógios parados para ele. Se Δt₀ é o tempo medido pelo relógio do viajante (tempo próprio) e Δt o medido pelos que ficaram, <b>Δt = γ·Δt₀</b>, com o <b>fator de Lorentz</b> <b>γ = 1/√(1 − v²/c²)</b>. A 80% da velocidade da luz, γ = 1/0,6 ≈ 1,67: enquanto se passam 10 anos na Terra, só 6 anos passam para o viajante.`,
`No dia a dia, as velocidades são minúsculas perto de c, e γ é praticamente 1: o efeito existe, mas é imperceptível. Ele é medido com precisão em partículas rápidas (múons criados na alta atmosfera chegam ao chão porque “vivem mais” em nosso referencial) e em relógios atômicos em aviões. Os satélites de <b>GPS</b> precisam corrigir os efeitos da relatividade restrita e geral; sem isso, o erro de posição cresceria cerca de 10 km por dia.`],
k:`c é a mesma para todos. Δt = γ·Δt₀, γ = 1/√(1 − v²/c²). Quem viaja rápido envelhece menos. Só é notável perto de c.`,
x:[`Um gêmeo viaja numa nave a 0,8c e volta. Para o irmão que ficou no sítio, a viagem durou 10 anos. Quanto tempo passou para o viajante?`,
`γ = 1/√(1 − 0,8²) = 1/√(1 − 0,64) = 1/√0,36 = 1/0,6 ≈ 1,67.`,
`Tempo do viajante: Δt₀ = Δt/γ = 10 · 0,6 = 6 anos.`,
`Ao reencontrar o irmão, o viajante está 4 anos mais jovem que ele.`,
`A 0,99c, γ ≈ 7,1: em 10 anos na Terra, passariam só cerca de 1,4 ano na nave.`],
d:`Não percebemos a relatividade no dia a dia: um avião a 900 km/h tem γ = 1,0000000000003. Mas o GPS do celular que guia o caminhão de leite ou mostra a localização da propriedade no mapa só funciona porque os relógios dos satélites são corrigidos pela relatividade.`,
r:[`Achar que a dilatação do tempo é uma ilusão ou erro dos relógios. Os processos físicos e biológicos realmente transcorrem mais devagar.`,
`Inverter a fórmula: o tempo próprio (do viajante) é o menor.`,
`Achar que, somando velocidades, algo pode ultrapassar c.`,
`Achar que o efeito é perceptível em velocidades do dia a dia.`],
v:`O Enem cobra a relatividade de forma conceitual (GPS, velocidade da luz como limite, E = m·c²). Vestibulares pedem o fator γ, dilatação do tempo, contração do comprimento e o paradoxo dos gêmeos.`}
});
Object.assign(QN,{
'gemeos-viajantes':[
[`<span class="tb">Um gêmeo parte numa nave a 0,8c (80% da velocidade da luz), viaja e retorna. Para o irmão que ficou no sítio, a viagem durou 10 anos. Use Δt = Δt₀/√(1 − v²/c²).</span>Para o gêmeo viajante, a viagem durou`,
[`6 anos`,`16,7 anos`,`8 anos`,`10 anos`,`2 anos`],
`√(1 − 0,64) = 0,6. Δt₀ = Δt · 0,6 = 6 anos. Multiplicar por γ em vez de dividir dá 16,7 anos, como se o viajante envelhecesse mais.`],
[`<span class="tb">Um motorista de caminhão viaja a 100 km/h por um dia inteiro.</span>Ao final do dia, o efeito da dilatação do tempo sobre ele é`,
[`existente, mas tão pequeno que é imperceptível, porque sua velocidade é ínfima perto da velocidade da luz`,`grande, e ele envelhece horas a menos`,`inexistente, pois a relatividade só vale no espaço`,`o contrário: ele envelhece mais rápido`,`de alguns minutos`],
`100 km/h é cerca de 0,0000001c. O fator γ difere de 1 em cerca de uma parte em 10¹⁶: a diferença no dia seria de bilionésimos de segundo.`],
[`<span class="tb">Em 1905, Einstein formulou a relatividade restrita a partir de dois postulados.</span>Um desses postulados afirma que`,
[`a velocidade da luz no vácuo é a mesma para todos os observadores inerciais, independentemente do movimento da fonte`,`a velocidade da luz depende da velocidade da fonte`,`o tempo passa igual para todos os observadores`,`a massa de um corpo é sempre constante`,`nada se move mais rápido que o som`],
`Esse postulado, comprovado experimentalmente, leva à dilatação do tempo e à contração do comprimento, pois espaço e tempo precisam se ajustar para que c seja a mesma para todos.`],
[`<span class="tb">Uma nave viaja a 0,6c em relação à Terra (γ = 1,25). A tripulação mede 20 anos de viagem em seus relógios.</span>Para os observadores na Terra, a viagem durou`,
[`25 anos`,`16 anos`,`20 anos`,`12 anos`,`33 anos`],
`O tempo próprio é o da tripulação (Δt₀ = 20 anos). Δt = γ·Δt₀ = 1,25 · 20 = 25 anos. Dividir por γ dá 16 anos.`],
[`<span class="tb">Os satélites do sistema GPS carregam relógios atômicos muito precisos. Os engenheiros precisam corrigir esses relógios levando em conta a teoria da relatividade.</span>Sem essas correções,`,
[`o erro na localização calculada cresceria vários quilômetros por dia`,`os satélites cairiam na Terra`,`o GPS funcionaria igual, pois a relatividade não afeta relógios reais`,`os sinais dos satélites viajariam mais rápido que a luz`,`a localização ficaria mais precisa`],
`O GPS calcula a posição pelo tempo que os sinais levam para chegar. Diferenças de bilionésimos de segundo por dia nos relógios viram erros de cerca de 10 km por dia, pois a luz anda 30 cm por bilionésimo de segundo.`]]
});
