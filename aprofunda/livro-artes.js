var TEO=window.TEO=window.TEO||{};var LV=function(id,h){(TEO[id]=TEO[id]||{c:[]}).L=h};

LV('circulo-cromatico',`<h3>Cores que brigam e cores que combinam</h3>
<p>Quem vai pintar o mural da escola precisa decidir: quer cores que chamem atenção, com contraste forte, ou cores que combinem com suavidade? O <b>círculo cromático</b> organiza as cores em volta de uma roda e ajuda a fazer essas escolhas.</p>
[[fig:|Vermelho (0°): cor quente. No círculo da cor-luz, seu oposto é o ciano (180°).]]
<h3>As relações entre as cores</h3>
<ul><li><b>Complementares</b>: ficam em lados opostos do círculo (a 180°). Lado a lado, criam o maior contraste possível e parecem "vibrar".</li><li><b>Análogas</b>: ficam vizinhas no círculo. Juntas, produzem harmonia e suavidade.</li><li><b>Quentes</b> (vermelhos, laranjas, amarelos): parecem avançar e transmitem energia e calor.</li><li><b>Frias</b> (verdes, azuis, violetas): parecem recuar e transmitem calma e distância.</li></ul>
<div class="lveq">complementar = matiz + 180°</div>
<h3>Dois círculos: o da luz e o do pintor</h3>
<p>O experimento usa o círculo da <b>cor-luz</b>, o das telas, cujas primárias são vermelho, verde e azul. Nele, o oposto do vermelho é o <b>ciano</b>, e o do verde é o <b>magenta</b>. Já o círculo <b>tradicional dos pintores</b>, com primárias vermelho, amarelo e azul, coloca o vermelho em frente ao verde e o azul em frente ao laranja. Os dois servem para pensar contraste e harmonia.</p>
[[fig:h=120|Verde (120°): cor fria. No círculo da cor-luz, seu complementar é o magenta (300°).]]
<p>[[exp:h=60|Amarelo]] [[exp:h=240|Azul]] [[exp:h=30|Laranja]] [[exp:h=270|Violeta]]</p>
<div class="lva"><b>⚠ Atenção.</b> A "temperatura" da cor é uma sensação cultural e visual, não física. E contraste demais cansa a vista: muitos artistas usam uma cor dominante, uma de apoio e uma complementar só para os destaques.</div>
<h3>Exemplo resolvido</h3>
<p>Um cartaz da feira agroecológica quer destacar o título "Feira da Terra" sobre um fundo verde. Que cor usar para o título e por quê?</p>
<p><b>Resolução:</b></p>
<ul><li>No círculo da cor-luz, o complementar do verde é o magenta; no círculo dos pintores, é o vermelho. Os dois ficam no lado oposto ao verde. [[exp:h=120|Conferir]]</li><li>Cores complementares lado a lado criam o maior contraste, e o título "salta" aos olhos.</li><li>O vermelho ou o magenta, cores quentes, parecem avançar sobre o verde, frio, que parece recuar.</li><li>Para um visual calmo, cores análogas (verde e verde-amarelado) dariam harmonia, mas menos destaque.</li></ul>
<h3>No dia a dia do sertão</h3>
<p>A caatinga muda de cor com as estações: no verão, cinzas e marrons; no inverno, verdes intensos e flores amarelas e roxas. As fachadas coloridas das casas do interior e as bandeirinhas do São João também mostram o uso popular do contraste entre cores.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que tantas placas de alerta usam amarelo e preto, ou vermelho e branco? Que relação isso tem com o contraste?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Complementares: opostas, contraste máximo.</li><li>Análogas: vizinhas, harmonia.</li><li>Cores quentes avançam; frias recuam.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o uso expressivo das cores em pinturas, cartazes e propagandas e a leitura de obras de arte. Os vestibulares de Artes pedem a teoria das cores.</p>`);

LV('cor-luz-rgb',`<h3>Três luzes, milhões de cores</h3>
<p>A tela do celular não tem tinta amarela, mas mostra amarelo. Como? Cada ponto da tela, o <b>pixel</b>, tem três pequenas luzes: <b>vermelha (R)</b>, <b>verde (G)</b> e <b>azul (B)</b>. Variando a intensidade de cada uma, a tela produz praticamente todas as cores que vemos.</p>
[[fig:|Vermelho e verde no máximo, sem azul: RGB(255, 255, 0) = amarelo, código #FFFF00.]]
<h3>Síntese aditiva</h3>
<p>Na <b>cor-luz</b>, as cores se somam: quanto mais luz, mais clara a cor. Por isso se chama <b>síntese aditiva</b>.</p>
<ul><li>vermelho + verde = <b>amarelo</b></li><li>vermelho + azul = <b>magenta</b></li><li>verde + azul = <b>ciano</b></li><li>vermelho + verde + azul = <b>branco</b>; nenhuma luz = <b>preto</b></li></ul>
<div class="lveq">RGB: cada canal de 0 a 255 → 256 × 256 × 256 = 16 777 216 cores</div>
<h3>Cor-pigmento: o contrário</h3>
<p>Na tinta, acontece o oposto: cada pigmento <b>absorve</b> parte da luz. Misturando tintas, a cor fica mais escura: é a <b>síntese subtrativa</b>. As impressoras usam ciano, magenta, amarelo e preto (sistema <b>CMYK</b>).</p>
[[fig:r=255,g=255,b=255|As três luzes no máximo: branco. É a síntese aditiva.]]
<p>[[exp:r=0,g=255,b=255|Ciano]] [[exp:r=255,g=0,b=255|Magenta]] [[exp:r=105,g=105,b=105|Cinza]] [[exp:r=0,g=0,b=0|Preto]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na escola, aprende-se que misturar tintas amarela e azul dá verde. Na luz, misturar vermelho e verde dá amarelo! As regras são diferentes porque a luz se soma e o pigmento absorve.</div>
<h3>Exemplo resolvido</h3>
<p>Que cores aparecem na tela com (255, 255, 0), (0, 255, 255) e (255, 255, 255)? Quantas cores uma tela de 8 bits por canal pode mostrar?</p>
<p><b>Resolução:</b></p>
<ul><li>(255, 255, 0): vermelho + verde no máximo, sem azul = <b>amarelo</b>. [[exp:r=255,g=255,b=0|Conferir]]</li><li>(0, 255, 255): verde + azul = <b>ciano</b>. (255, 255, 255): as três no máximo = <b>branco</b>.</li><li>Canais iguais e intermediários, como (105, 105, 105), dão <b>cinza</b>.</li><li>Número de cores: 256 × 256 × 256 = <b>16 777 216</b> combinações.</li></ul>
<h3>No dia a dia</h3>
<p>Ao fazer o cartaz da festa da escola no celular, as cores aparecem pela síntese aditiva. Ao imprimir, a impressora usa a síntese subtrativa, e as cores podem sair diferentes da tela, sobretudo os tons muito vivos.</p>
<div class="lvq"><b>💭 Para refletir.</b> Olhe a tela do celular com uma lupa ou com uma gotinha de água sobre ela. O que você vê?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Cor-luz: RGB, síntese aditiva, soma clareia.</li><li>Cor-pigmento: CMYK, síntese subtrativa, mistura escurece.</li><li>Telas com 8 bits por canal: mais de 16 milhões de cores.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a diferença entre cor-luz e cor-pigmento em questões de Artes e de Física (óptica), e a percepção das cores pelo olho humano.</p>`);

LV('perspectiva-ponto-de-fuga',`<h3>Uma estrada que some no horizonte</h3>
<p>Olhe uma estrada reta de terra: as duas bordas parecem se aproximar até se encontrarem num ponto no horizonte. Os artistas do <b>Renascimento</b>, nos séculos XV e XVI, transformaram essa observação num método matemático para criar a ilusão de profundidade numa superfície plana: a <b>perspectiva linear</b>.</p>
[[fig:|Horizonte a 40% da altura e ponto de fuga no centro: vista na altura dos olhos.]]
<h3>Os elementos da perspectiva</h3>
<ul><li><b>Linha do horizonte</b>: fica sempre na altura dos olhos de quem observa.</li><li><b>Ponto de fuga</b>: o ponto da linha do horizonte para onde convergem as linhas paralelas que se afastam do observador.</li><li><b>Diminuição</b>: objetos iguais parecem cada vez menores à medida que se afastam.</li></ul>
<div class="lveq">linhas paralelas que se afastam convergem para o ponto de fuga, na linha do horizonte</div>
<h3>Mudando o ponto de vista</h3>
<p>Com o horizonte baixo, a cena é vista de baixo, como uma "vista de formiga", e os objetos parecem grandiosos. Com o horizonte alto, é vista de cima, como do alto de uma serra. Mover o ponto de fuga para o lado muda a direção do olhar.</p>
[[fig:y=80|Horizonte em 80%, perto da base da imagem: pouco chão aparece, e a cena é vista de baixo ("vista de formiga").]]
<p>[[exp:y=20|Vista aérea]] [[exp:x=20|Ponto de fuga à esquerda]] [[exp:x=80,y=60|Ponto de fuga à direita]]</p>
<div class="lva"><b>⚠ Atenção.</b> No experimento, a altura do horizonte é medida a partir do topo da imagem: 20% significa horizonte perto do topo (muito chão visível, vista de cima). A perspectiva com um ponto de fuga é a mais simples; há também a de dois e de três pontos.</div>
<h3>Exemplo resolvido</h3>
<p>Um estudante desenha uma estrada reta que atravessa uma plantação de milho até o horizonte. Como usar a perspectiva com um ponto de fuga?</p>
<p><b>Resolução:</b></p>
<ul><li>Traçar a linha do horizonte na altura dos olhos de quem observa a paisagem.</li><li>Marcar um ponto de fuga sobre essa linha, onde a estrada parece terminar.</li><li>Desenhar as bordas da estrada e as fileiras de milho convergindo para o ponto de fuga.</li><li>Fazer os pés de milho cada vez menores perto do horizonte. O resultado é a ilusão de profundidade.</li></ul>
<h3>No dia a dia do sertão</h3>
<p>As cercas de arame que acompanham as estradas, as fileiras de palma e as linhas de postes são ótimos exemplos de perspectiva. Fotografar essas cenas e traçar as linhas por cima é um bom exercício.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a xilogravura de cordel e muitas pinturas populares não usam perspectiva? Isso é um "erro" ou uma escolha?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Perspectiva linear: ilusão de profundidade.</li><li>Linha do horizonte na altura dos olhos.</li><li>Linhas paralelas convergem para o ponto de fuga.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a perspectiva como marca do Renascimento e a sua ruptura nas vanguardas do século XX, como o Cubismo.</p>`);

LV('xilogravura-espelhada',`<h3>A arte do cordel na madeira</h3>
<p>As capas dos folhetos de cordel são ilustradas com <b>xilogravuras</b>: imagens entalhadas em madeira e impressas como carimbos. Mestres como <b>J. Borges</b>, de Bezerros (PE), e os xilógrafos de <b>Juazeiro do Norte</b> (CE) tornaram essa arte conhecida no mundo todo. Mas há um detalhe: a imagem sai <b>invertida</b> no papel.</p>
[[fig:|A letra R na matriz é talhada espelhada, para sair certa no papel.]]
<h3>Como se faz uma xilogravura</h3>
<ol><li>Desenha-se a imagem numa tábua de madeira, a <b>matriz</b>.</li><li>Com goivas e facas, escava-se a madeira em volta do desenho. As partes que ficam em <b>relevo</b> vão imprimir.</li><li>Passa-se tinta com um rolo sobre a matriz.</li><li>Coloca-se o papel por cima e pressiona-se. A imagem passa para o papel, como num carimbo.</li></ol>
<div class="lveq">matriz espelhada + impressão (carimbo) = imagem correta</div>
<h3>Por que a imagem se inverte</h3>
<p>Ao pressionar o papel sobre a matriz, o lado esquerdo da matriz fica à direita no papel. Por isso, textos e letras precisam ser entalhados <b>espelhados</b>. Letras simétricas em relação a um eixo vertical, como A, H, M, O, T e U, ficam iguais.</p>
[[fig:l=5|A letra A é simétrica: fica igual na matriz e no papel.]]
<p>[[exp:l=1|J]] [[exp:l=2|S]] [[exp:l=3|N]] [[exp:l=4|F]]</p>
<div class="lva"><b>⚠ Atenção.</b> A xilogravura é uma técnica de <b>gravura em relevo</b>: o que fica alto recebe tinta. Por isso, as imagens de cordel têm contrastes fortes de preto e branco, linhas grossas e formas simples.</div>
<h3>Exemplo resolvido</h3>
<p>Um estudante quer imprimir a palavra "SOL" com xilogravura. Como deve entalhar as letras na matriz?</p>
<p><b>Resolução:</b></p>
<ul><li>A impressão funciona como carimbo: a imagem da matriz sai invertida no papel.</li><li>A palavra deve ser escrita espelhada na madeira: a ordem das letras se inverte (L, O, S da esquerda para a direita) e cada letra é espelhada.</li><li>O "S" e o "L" espelhados ficam diferentes do normal; o "O", simétrico, fica igual.</li><li>As letras devem ficar em relevo, com a madeira em volta escavada, para receber a tinta.</li></ul>
<h3>No dia a dia do sertão</h3>
<p>A xilogravura nasceu ligada ao cordel, como forma barata de ilustrar os folhetos vendidos nas feiras. Hoje é reconhecida como arte e aparece em museus, livros e até em embalagens. Na escola, dá para fazer gravuras com isopor de bandeja e lápis, sem ferramentas cortantes.</p>
<div class="lvq"><b>💭 Para refletir.</b> Escreva seu nome espelhado, como se fosse entalhá-lo. Depois, olhe no espelho para conferir.</div>
<div class="lvr"><b>Em resumo</b><ul><li>Xilogravura: gravura em relevo na madeira.</li><li>A matriz é espelhada para a impressão sair certa.</li><li>Arte ligada ao cordel; J. Borges e Juazeiro do Norte.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem valoriza a cultura popular nordestina, com questões sobre o cordel e a xilogravura como patrimônio cultural e expressão artística.</p>`);

LV('ritmo-e-andamento',`<h3>O tempo da zabumba</h3>
<p>O zabumbeiro marca o baião com batidas regulares, como um relógio. Essa pulsação é o <b>tempo</b> da música. A velocidade dos tempos é o <b>andamento</b>, medido em <b>batidas por minuto (BPM)</b>. E cada nota dura um certo número de tempos, de acordo com a sua <b>figura musical</b>.</p>
[[fig:|A 120 BPM, cada tempo dura 0,5 s; a mínima (2 tempos) dura 1 s.]]
<h3>As figuras musicais</h3>
<ul><li><b>Semibreve</b>: 4 tempos.</li><li><b>Mínima</b>: 2 tempos.</li><li><b>Semínima</b>: 1 tempo.</li><li><b>Colcheia</b>: ½ tempo.</li><li><b>Semicolcheia</b>: ¼ de tempo.</li></ul>
<p>Cada figura vale a metade da anterior. As figuras dizem quantos tempos uma nota dura; o andamento diz quanto dura cada tempo, em segundos.</p>
<div class="lveq">1 tempo = 60 ÷ BPM (segundos) &nbsp;·&nbsp; duração da nota = 1 tempo × número de tempos da figura</div>
[[fig:b=60,f=1|A 60 BPM, como o tique-taque do relógio, cada semínima dura 1 s: andamento lento.]]
<p>[[exp:b=120,f=0.5|Colcheia a 120]] [[exp:b=180,f=0.25|Semicolcheia rápida]] [[exp:b=120,f=4|Semibreve a 120]]</p>
<div class="lva"><b>⚠ Atenção.</b> Os andamentos têm nomes italianos: <b>largo</b> e <b>adagio</b> (lentos), <b>andante</b> e <b>moderato</b> (moderados), <b>allegro</b> e <b>presto</b> (rápidos). O metrônomo é o aparelho que marca o BPM.</div>
<h3>Exemplo resolvido</h3>
<p>Um forró está a 120 BPM. Quanto duram, em segundos, uma semínima, uma colcheia e uma semibreve? E a 60 BPM?</p>
<p><b>Resolução:</b></p>
<ul><li>A 120 BPM: cada tempo dura 60 ÷ 120 = 0,5 s.</li><li>Semínima = <b>0,5 s</b>; colcheia = <b>0,25 s</b>; semibreve = <b>2 s</b>. [[exp:b=120,f=0.5|Conferir a colcheia]]</li><li>A 60 BPM: cada tempo dura 1 s. Semínima = 1 s; colcheia = 0,5 s; semibreve = 4 s. [[exp:b=60,f=4|Conferir a semibreve]]</li><li>Ao dobrar o andamento, todas as durações caem pela metade.</li></ul>
<h3>No dia a dia do sertão</h3>
<p>No trio pé de serra, a zabumba marca o tempo, o triângulo faz as subdivisões, como colcheias e semicolcheias, e a sanfona faz a melodia. O xote é mais lento, o baião é moderado e o forró de salão pode ser bem rápido.</p>
<div class="lvq"><b>💭 Para refletir.</b> Meça o andamento de uma música de que você gosta: conte as batidas em 15 segundos e multiplique por 4. Ela é lenta, moderada ou rápida?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Andamento: batidas por minuto (BPM).</li><li>Figuras: semibreve (4), mínima (2), semínima (1), colcheia (½), semicolcheia (¼).</li><li>1 tempo = 60 ÷ BPM segundos.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra elementos da linguagem musical, como ritmo, andamento e timbre, e a diversidade dos ritmos brasileiros, como baião, samba e maracatu.</p>`);

LV('notas-e-frequencias',`<h3>Afinar a viola</h3>
<p>Para afinar a viola ou o violão, usa-se uma nota de referência: o <b>Lá de 440 Hz</b>, ou seja, uma vibração de 440 vezes por segundo. A partir dele, todas as outras notas têm frequências bem definidas. A música tem uma matemática escondida.</p>
[[fig:|3 meios-tons acima do Lá 440: o Dó5, com cerca de 523,3 Hz.]]
<h3>Altura do som e frequência</h3>
<p>A <b>altura</b> de um som, se é grave ou agudo, depende da sua <b>frequência</b>: quanto maior a frequência, mais agudo o som. Na música ocidental, a <b>oitava</b> se divide em 12 <b>meios-tons</b>: Lá, Lá♯, Si, Dó, Dó♯, Ré, Ré♯, Mi, Fá, Fá♯, Sol, Sol♯, e volta o Lá.</p>
<h3>A progressão geométrica das notas</h3>
<p>Subir uma oitava <b>dobra</b> a frequência. Como a oitava tem 12 meios-tons iguais ao ouvido, cada meio-tom multiplica a frequência pelo mesmo fator, ¹²√2 ≈ 1,0595. É o <b>temperamento igual</b>.</p>
<div class="lveq">f = 440 × 2<sup>n/12</sup> &nbsp;(n = meios-tons a partir do Lá 440)</div>
[[fig:n=12|12 meios-tons acima: o Lá5, com 880 Hz. Uma oitava acima, a frequência dobra.]]
<p>[[exp:n=-12|Oitava abaixo]] [[exp:n=-9|Dó central]] [[exp:n=2|Si]] [[exp:n=0|Lá 440]]</p>
<div class="lva"><b>⚠ Atenção.</b> A mesma nota em instrumentos diferentes tem a mesma frequência, mas soa diferente: é o <b>timbre</b>, causado pelos harmônicos que acompanham a frequência principal.</div>
<h3>Exemplo resolvido</h3>
<p>Calcule a frequência do Lá uma oitava abaixo, do Dó central (9 meios-tons abaixo do Lá 440) e do Si (2 meios-tons acima).</p>
<p><b>Resolução:</b></p>
<ul><li>Lá uma oitava abaixo: 440 ÷ 2 = <b>220 Hz</b>. [[exp:n=-12|Conferir]]</li><li>Dó central: 440 × 2<sup>−9/12</sup> = 440 × 2<sup>−0,75</sup> ≈ 440 × 0,5946 ≈ <b>261,6 Hz</b>. [[exp:n=-9|Conferir]]</li><li>Si: 440 × 2<sup>2/12</sup> ≈ 440 × 1,1225 ≈ <b>493,9 Hz</b>. [[exp:n=2|Conferir]]</li><li>As frequências formam uma progressão geométrica de razão ¹²√2.</li></ul>
<h3>No dia a dia do sertão</h3>
<p>Os violeiros afinam as cordas de ouvido, comparando com uma corda já afinada, ou com aplicativos de afinação que medem a frequência pelo microfone do celular. A sanfona tem palhetas metálicas afinadas em frequências fixas.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se apertar a corda do violão deixa o som mais agudo, o que acontece com a frequência de vibração da corda?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Altura do som depende da frequência.</li><li>Oitava: frequência dobra; 12 meios-tons iguais.</li><li>f = 440 × 2<sup>n/12</sup>.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra as qualidades do som (altura, intensidade e timbre) em questões de Física e de Artes, e a relação entre notas e frequências.</p>`);

LV('proporcao-aurea',`<h3>O retângulo "perfeito"?</h3>
<p>Desde a Grécia antiga, artistas e arquitetos se interessaram por uma proporção especial, chamada <b>proporção áurea</b> ou <b>número de ouro</b>, representada pela letra grega φ (fi) e igual a cerca de <b>1,618</b>. Um retângulo cuja largura dividida pela altura dá φ é chamado de <b>retângulo áureo</b>.</p>
[[fig:|Razão 1,4: perto da folha A4 (√2 ≈ 1,414), mas ainda longe do número de ouro.]]
<h3>O número de ouro</h3>
<p>Dividir um segmento na razão áurea significa cortá-lo de modo que a parte inteira esteja para a maior assim como a maior está para a menor:</p>
<div class="lveq">φ = (1 + √5) ÷ 2 ≈ 1,618 &nbsp;·&nbsp; todo ÷ maior = maior ÷ menor = φ</div>
<p>Uma propriedade curiosa: se de um retângulo áureo se retira um quadrado, o retângulo que sobra também é áureo. Repetindo isso, obtém-se uma espiral.</p>
<h3>Fibonacci</h3>
<p>Na sequência de Fibonacci (1, 1, 2, 3, 5, 8, 13, 21...), cada termo é a soma dos dois anteriores. A razão entre termos vizinhos se aproxima de φ: 13 ÷ 8 = 1,625; 21 ÷ 13 ≈ 1,615.</p>
[[fig:r=1.62|Razão 1,62: retângulo áureo!]]
<p>[[exp:r=1|Quadrado]] [[exp:r=1.41|Folha A4]] [[exp:r=1.85|Tela de cinema]]</p>
<div class="lva"><b>⚠ Atenção.</b> Muitas afirmações populares sobre a proporção áurea, como a de que estaria em todas as obras de arte famosas ou no corpo humano, são exageradas ou não comprovadas. Ela é uma ferramenta de composição entre outras, não uma "lei da beleza".</div>
<h3>Exemplo resolvido</h3>
<p>Uma tela de pintura tem 50 cm de altura. Que largura ela deve ter para ser um retângulo áureo? E se dividirmos um segmento de 100 cm na razão áurea?</p>
<p><b>Resolução:</b></p>
<ul><li>Retângulo áureo: largura = 50 × 1,618 ≈ <b>80,9 cm</b>. [[exp:r=1.62|Conferir]]</li><li>Divisão do segmento: parte maior = 100 ÷ φ ≈ 100 × 0,618 ≈ <b>61,8 cm</b>; a menor, 100 − 61,8 = <b>38,2 cm</b>.</li><li>Conferindo: 100 ÷ 61,8 ≈ 1,618 e 61,8 ÷ 38,2 ≈ 1,618.</li><li>Num quadro, colocar o horizonte a cerca de 38% ou 62% da altura costuma gerar uma composição mais dinâmica do que no meio.</li></ul>
<h3>No dia a dia</h3>
<p>Fotógrafos usam a <b>regra dos terços</b>, uma simplificação da proporção áurea: dividir a imagem em três partes e colocar o horizonte ou o assunto principal sobre essas linhas, e não no centro.</p>
<div class="lvq"><b>💭 Para refletir.</b> Meça um cartão, uma janela e a tela do seu celular. Algum deles se aproxima do retângulo áureo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>φ = (1 + √5) ÷ 2 ≈ 1,618.</li><li>Retângulo áureo: largura ÷ altura = φ.</li><li>Fibonacci se aproxima de φ; regra dos terços na fotografia.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a proporção áurea em questões de Matemática (razão, sequência de Fibonacci) e de Artes (composição e arquitetura).</p>`);

LV('simetria-e-padroes',`<h3>Rendas, mandalas e flores</h3>
<p>A renda de bilro, os azulejos portugueses, as mandalas e muitas flores têm algo em comum: um mesmo motivo se repete em volta de um centro. É a <b>simetria radial</b>, ou de rotação, um dos princípios mais usados nas artes decorativas e muito presente na natureza.</p>
[[fig:|Padrão com 6 eixos: girando 60°, a figura coincide consigo mesma.]]
<h3>Tipos de simetria</h3>
<ul><li><b>Simetria por reflexão</b> (bilateral): um eixo divide a figura em duas metades espelhadas, como uma borboleta ou o rosto humano.</li><li><b>Simetria de rotação</b> (radial): a figura coincide consigo mesma quando girada um certo ângulo em torno de um centro, como uma flor ou uma estrela.</li><li><b>Simetria de translação</b>: um motivo se repete deslocado em linha, como nas barras de renda e nos frisos.</li></ul>
<div class="lveq">ângulo de repetição = 360° ÷ número de repetições</div>
[[fig:n=8|Padrão com 8 eixos: repetição a cada 45°.]]
<p>[[exp:n=5|Flor de 5 pétalas]] [[exp:n=4|Azulejo]] [[exp:n=12|12 eixos]]</p>
<div class="lva"><b>⚠ Atenção.</b> Uma figura com simetria de rotação de ordem n e motivos espelhados também tem n eixos de reflexão. Mas nem toda simetria de rotação tem eixos de reflexão: um cata-vento gira e coincide, mas não é espelhado.</div>
<h3>Exemplo resolvido</h3>
<p>Uma rendeira cria uma flor de renda com 6 pétalas iguais distribuídas em volta do centro. Analise a simetria.</p>
<p><b>Resolução:</b></p>
<ul><li>O motivo (pétala) se repete 6 vezes em torno de um centro: simetria radial de ordem 6.</li><li>Ângulo de rotação: 360° ÷ 6 = <b>60°</b>. Girando a flor 60°, ela coincide consigo mesma. [[exp:n=6|Conferir]]</li><li>Se cada pétala for espelhada em si, a flor terá também 6 eixos de reflexão.</li><li>Com 8 pétalas: rotação de 360° ÷ 8 = <b>45°</b>. [[exp:n=8|Conferir]]</li></ul>
<h3>No dia a dia do sertão</h3>
<p>A renda de bilro, tradicional no Ceará em cidades como Aquiraz e Beberibe, e o labirinto, bordado típico do Nordeste, usam padrões simétricos criados pelas rendeiras sem cálculos escritos, só com a experiência. É matemática e arte no saber popular.</p>
<div class="lvq"><b>💭 Para refletir.</b> Procure na sua casa ou na natureza três objetos com simetria radial. Quantas repetições cada um tem?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Simetria por reflexão, de rotação e de translação.</li><li>Ângulo de repetição = 360° ÷ número de repetições.</li><li>Presente na renda, nos azulejos, nas mandalas e na natureza.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra simetria em questões de Matemática (transformações geométricas, ângulos) com azulejos, rendas e arte indígena, e em Artes com padrões decorativos.</p>`);

LV('fotografia-exposicao',`<h3>Fotografar a festa à noite</h3>
<p>No sol forte do meio-dia, a foto pode sair "estourada", toda branca. Na festa junina à noite, pode sair escura e tremida. A <b>exposição</b> é a quantidade de luz que chega ao sensor da câmera, e o fotógrafo a controla com dois ajustes: a <b>abertura</b> e o <b>tempo de exposição</b>.</p>
[[fig:|f/8 a 1/125 s: EV de cerca de 13, bom para um dia claro.]]
<h3>Abertura e tempo</h3>
<ul><li><b>Abertura</b> (número f): o tamanho do orifício por onde a luz entra. Quanto <b>menor</b> o número f, maior o orifício e mais luz. A abertura também controla a <b>profundidade de campo</b>: aberturas grandes (f/2) desfocam o fundo; pequenas (f/16) deixam tudo nítido.</li><li><b>Tempo de exposição</b> (velocidade do obturador): quanto tempo o sensor recebe luz. Tempos curtos (1/1000 s) congelam o movimento; longos (1/15 s) mostram rastros e exigem tripé.</li></ul>
<h3>O valor de exposição</h3>
<p>O <b>EV</b> (valor de exposição) resume a combinação. Cada ponto de EV a mais significa metade da luz.</p>
<div class="lveq">EV = log₂(N² × x), com tempo = 1/x segundo</div>
[[fig:N=2,t=30|f/2 a 1/30 s: EV de cerca de 7, muita luz entrando, adequado para a festa à noite.]]
<p>[[exp:N=16,t=500|Sol forte do sertão]] [[exp:N=4,t=500|Congelar o movimento]] [[exp:N=16,t=15|Rastros de luz]]</p>
<div class="lva"><b>⚠ Atenção.</b> Duas combinações diferentes podem dar a mesma exposição: f/8 a 1/125 s e f/4 a 1/500 s deixam entrar a mesma luz. A escolha entre elas é <b>estética</b>: congelar ou não o movimento, desfocar ou não o fundo.</div>
<h3>Exemplo resolvido</h3>
<p>Compare: (a) f/8 a 1/125 s; (b) f/16 a 1/125 s; (c) f/4 a 1/500 s.</p>
<p><b>Resolução:</b></p>
<ul><li>(a) EV = log₂(8² × 125) = log₂(8 000) ≈ <b>12,97</b>. [[exp:N=8,t=125|Conferir]]</li><li>(b) EV = log₂(16² × 125) = log₂(32 000) ≈ <b>14,97</b>: 2 pontos a mais, ou 1/4 da luz de (a); a foto fica mais escura. [[exp:N=16,t=125|Conferir]]</li><li>(c) EV = log₂(4² × 500) = log₂(8 000) ≈ <b>12,97</b>: a mesma exposição de (a). [[exp:N=4,t=500|Conferir]]</li><li>(a) e (c) dão o mesmo brilho, mas (c) congela melhor o movimento e desfoca mais o fundo.</li></ul>
<h3>No dia a dia do sertão</h3>
<p>A luz do sertão é muito forte ao meio-dia e cria sombras duras. Fotógrafos preferem o começo da manhã e o fim da tarde, a chamada "hora dourada", quando a luz é suave e quente, ótima para fotografar a caatinga, os animais e as pessoas.</p>
<div class="lvq"><b>💭 Para refletir.</b> No celular, o modo "retrato" desfoca o fundo. Que ajuste de câmera ele imita?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Abertura: menor número f, mais luz e fundo desfocado.</li><li>Tempo curto congela; tempo longo mostra rastros.</li><li>EV = log₂(N² × x): combinações diferentes podem dar a mesma exposição.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a fotografia como linguagem artística e a óptica da câmera (lentes, câmara escura) em questões de Física. Os logaritmos aparecem em Matemática.</p>`);

LV('vanguardas-europeias',`<h3>Uma paisagem, sete olhares</h3>
<p>No início do século XX, num mundo transformado pela indústria, pela fotografia e pela guerra, artistas europeus romperam com a arte acadêmica, que buscava imitar fielmente a realidade. Esses movimentos, chamados de <b>vanguardas</b>, propuseram novas formas de ver e de representar o mundo.</p>
[[fig:|Cubismo (1907–1920): formas geométricas e vários pontos de vista ao mesmo tempo.]]
<h3>O ponto de partida</h3>
<p>O <b>Realismo</b> do século XIX representava a realidade com fidelidade, perspectiva e cores naturais. O <b>Impressionismo</b> (Monet, Renoir) já mudou esse caminho, com pinceladas soltas, luz e cor no instante e pintura ao ar livre.</p>
<h3>As vanguardas</h3>
<ul><li><b>Expressionismo</b> (Munch, Kirchner; no Brasil, Anita Malfatti): cores fortes e formas distorcidas; a emoção acima da aparência.</li><li><b>Cubismo</b> (Picasso, Braque): formas geométricas e vários pontos de vista simultâneos; influência das máscaras africanas.</li><li><b>Futurismo</b> (Marinetti, Boccioni): velocidade, máquinas e movimento; exaltação da técnica.</li><li><b>Dadaísmo</b> (Duchamp, Tzara): antiarte, acaso, colagem e <i>ready-made</i>; protesto contra a guerra.</li><li><b>Surrealismo</b> (Breton, Magritte, Dalí, Miró): o sonho, o inconsciente e imagens absurdas.</li></ul>
<div class="lveq">arte acadêmica (imitar o real) → vanguardas (emoção, forma, movimento, acaso, sonho)</div>
[[fig:e=6|Surrealismo (1924–1940): o sonho e o inconsciente, inspirados em Freud.]]
<p>[[exp:e=0|Realismo]] [[exp:e=1|Impressionismo]] [[exp:e=2|Expressionismo]] [[exp:e=4|Futurismo]] [[exp:e=5|Dadaísmo]]</p>
<div class="lva"><b>⚠ Atenção.</b> As vanguardas influenciaram diretamente o <b>Modernismo brasileiro</b>: a exposição expressionista de Anita Malfatti, em 1917, foi duramente criticada por Monteiro Lobato e ajudou a provocar a Semana de 22. Tarsila do Amaral estudou com mestres cubistas em Paris.</div>
<h3>Exemplo resolvido</h3>
<p>Uma pintura mostra um violão desmontado em planos geométricos, com a frente e a lateral visíveis ao mesmo tempo, em tons de ocre e cinza. A que vanguarda se associa?</p>
<p><b>Resolução:</b></p>
<ul><li>A decomposição em formas geométricas é a primeira pista.</li><li>Mostrar vários pontos de vista simultaneamente é a principal marca do <b>Cubismo</b>. [[exp:e=3|Conferir]]</li><li>As cores sóbrias (ocres, cinzas) lembram a fase analítica de Picasso e Braque.</li></ul>
<h3>No dia a dia</h3>
<p>Muitas imagens atuais herdam as vanguardas: a colagem dos memes lembra o Dadaísmo; as imagens absurdas de propagandas e clipes, o Surrealismo; os filtros de cores fortes, o Expressionismo.</p>
<div class="lvq"><b>💭 Para refletir.</b> Desenhe a mesma paisagem da sua comunidade em dois estilos diferentes. Qual comunica melhor o que você sente por ela?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Vanguardas: ruptura com a imitação da realidade.</li><li>Expressionismo, Cubismo, Futurismo, Dadaísmo, Surrealismo.</li><li>Influência no Modernismo brasileiro.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>As vanguardas europeias são muito cobradas no Enem, com reproduções de obras e trechos de manifestos, e sua relação com o Modernismo brasileiro.</p>`);

LV('arte-afro-indigena',`<h3>Padrões que contam histórias</h3>
<p>Os desenhos geométricos pintados no corpo, nos cestos e na cerâmica de muitos povos indígenas não são simples enfeites. Cada padrão tem nome, significado e função: liga-se a seres da natureza, a mitos, a rituais ou ao pertencimento a um grupo. O mesmo vale para muitas tradições artísticas africanas e afro-brasileiras.</p>
[[fig:|Grafismo Huni Kuin (kene), do Acre: padrões em labirinto em tecidos, cestos e pintura corporal; cada desenho tem nome e significado.]]
<h3>Tradições indígenas</h3>
<ul><li><b>Kene</b> dos Huni Kuin (Acre): padrões em labirinto em tecidos, cestos e pintura corporal.</li><li><b>Cerâmica marajoara</b> (Ilha de Marajó, Pará, séculos IV a XIV): urnas e vasos com espirais e linhas, uma das mais antigas tradições artísticas do território brasileiro.</li><li><b>Grafismo kadiwéu</b> (Mato Grosso do Sul): pinturas curvilíneas e simétricas, feitas principalmente pelas mulheres.</li></ul>
<h3>Tradições africanas e afro-brasileiras</h3>
<ul><li><b>Símbolos adinkra</b> (povos akan, Gana): estampados em tecidos, representam provérbios e valores, como sabedoria e união.</li><li><b>Rubem Valentim</b> (1922–1991): artista baiano que criou uma geometria inspirada nos símbolos das religiões de matriz africana.</li><li><b>Barro do Alto do Moura</b> (Caruaru, PE): herança de Mestre Vitalino, com bonecos que retratam o cotidiano do sertão.</li></ul>
<div class="lveq">forma (padrão geométrico) + função + significado = identidade cultural</div>
[[fig:k=3,n=6|Símbolos adinkra dos povos akan: cada símbolo representa um provérbio ou valor.]]
<p>[[exp:k=1|Cerâmica marajoara]] [[exp:k=2|Kadiwéu]] [[exp:k=4|Rubem Valentim]] [[exp:k=5|Barro de Caruaru]]</p>
<div class="lva"><b>⚠ Atenção.</b> Usar grafismos indígenas ou símbolos religiosos africanos apenas como estampa de moda, sem conhecer nem respeitar seu significado, é chamado de <b>apropriação cultural</b>. As Leis 10.639/2003 e 11.645/2008 tornaram obrigatório o ensino da história e da cultura afro-brasileira e indígena.</div>
<h3>Exemplo resolvido</h3>
<p>Por que é inadequado chamar um grafismo indígena de "simples enfeite"?</p>
<p><b>Resolução:</b></p>
<ul><li>Cada padrão tem nome e se liga a seres, mitos, rituais ou ao pertencimento a um grupo.</li><li>Cumpre funções sociais e espirituais, como marcar identidade, fases da vida ou cerimônias.</li><li>É uma linguagem visual com significado; reduzi-lo a enfeite é um olhar <b>etnocêntrico</b>.</li></ul>
<h3>No dia a dia do Ceará</h3>
<p>No Ceará vivem povos indígenas como os Tremembé, os Tapeba, os Pitaguary, os Jenipapo-Kanindé e os Anacé, e existem dezenas de comunidades quilombolas. Suas artes, como a cerâmica, o artesanato de palha e o toré, fazem parte do patrimônio cultural do estado.</p>
<div class="lvq"><b>💭 Para refletir.</b> Que padrões e símbolos aparecem no artesanato da sua região? Você conhece o significado deles?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Grafismos indígenas e símbolos africanos têm significado e função.</li><li>Kene, marajoara, kadiwéu, adinkra, Rubem Valentim, barro de Caruaru.</li><li>Respeitar o significado evita a apropriação cultural.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra muito a arte indígena e afro-brasileira, a crítica ao etnocentrismo e a valorização do patrimônio cultural, com imagens de cerâmicas, pinturas corporais e obras.</p>`);

LV('tropicalia-e-mpb',`<h3>A história no dial do rádio</h3>
<p>Entre o fim dos anos 1940 e os anos 1970, a música popular brasileira passou por transformações profundas, sempre em diálogo com o que acontecia no país: a urbanização, a chegada da televisão, a ditadura militar e a censura. Ouvir essas canções é também estudar história.</p>
[[fig:|1967, Tropicália: guitarra elétrica, ritmos regionais, rock e poesia de vanguarda; retomada da antropofagia de Oswald.]]
<h3>Da sanfona à guitarra</h3>
<ul><li><b>Baião</b> (a partir de 1946): Luiz Gonzaga e Humberto Teixeira levam a sanfona, a zabumba e o triângulo do sertão ao rádio de todo o país.</li><li><b>Bossa Nova</b> (1958): João Gilberto, Tom Jobim e Vinicius de Moraes; violão sincopado, harmonia sofisticada e canto intimista.</li><li><b>Jovem Guarda</b> (1965): Roberto e Erasmo Carlos; rock, guitarras e temas jovens na TV.</li><li><b>Festivais e MPB engajada</b> (1966): Chico Buarque, Elis Regina, Geraldo Vandré; canções de protesto.</li><li><b>Tropicália</b> (1967): Caetano Veloso, Gilberto Gil, Gal Costa, Tom Zé e Os Mutantes.</li><li><b>Censura e exílio</b> (após o AI-5, de 1968): Caetano e Gil são presos e exilados; compositores usam metáforas para driblar a censura.</li><li><b>Clube da Esquina e Movimento Armorial</b> (anos 1970): Milton Nascimento; e, no Nordeste, Ariano Suassuna e o Quinteto Armorial.</li></ul>
<div class="lveq">música = estética + contexto histórico e político</div>
[[fig:a=1946|1946: o baião de Luiz Gonzaga leva o sertão nordestino ao rádio de todo o país.]]
<p>[[exp:a=1958|Bossa Nova]] [[exp:a=1966|Festivais]] [[exp:a=1969|Censura e exílio]] [[exp:a=1972|Clube da Esquina e Armorial]]</p>
<div class="lva"><b>⚠ Atenção.</b> A Tropicália foi atacada dos dois lados: por nacionalistas que viam a guitarra elétrica como "imperialismo cultural" e por conservadores que a achavam provocadora. Sua proposta era "devorar" as influências estrangeiras e misturá-las às brasileiras, como na antropofagia modernista.</div>
<h3>Exemplo resolvido</h3>
<p>Por que a Tropicália foi criticada tanto por defensores da "música brasileira autêntica" quanto por setores conservadores?</p>
<p><b>Resolução:</b></p>
<ul><li>Os nacionalistas rejeitavam a guitarra elétrica e o rock como "imperialismo cultural".</li><li>Os conservadores viam nos tropicalistas comportamento e estética provocadores, ligados à contracultura.</li><li>A Tropicália, inspirada na antropofagia, propunha "devorar" influências estrangeiras e misturá-las às brasileiras, o que desagradava aos dois lados.</li></ul>
<h3>No dia a dia do sertão</h3>
<p>"Asa Branca" (1947), de Luiz Gonzaga e Humberto Teixeira, tornou-se uma espécie de hino do sertão, ao falar da seca e da saudade do retirante. O baião influenciou depois a Tropicália e muitos artistas nordestinos, como Alceu Valença, Fagner e Belchior.</p>
<div class="lvq"><b>💭 Para refletir.</b> Que músicas atuais falam dos problemas do país ou da sua região? Elas usam metáforas ou falam diretamente?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Baião, Bossa Nova, Jovem Guarda, MPB engajada, Tropicália.</li><li>A ditadura e a censura marcaram a música dos anos 1960 e 1970.</li><li>A Tropicália retomou a antropofagia modernista.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem traz com frequência letras de canções de Chico Buarque, Caetano, Gil e Luiz Gonzaga, relacionando-as ao contexto da ditadura, da migração nordestina e da cultura brasileira.</p>`);

LV('arte-urbana',`<h3>A cidade como tela</h3>
<p>Um muro cinza vira painel colorido; um poste ganha um cartaz com um poema; uma fachada inteira mostra o rosto de uma liderança local. A <b>arte urbana</b> leva a arte para fora dos museus e a coloca no espaço público, ao alcance de todos. Mas também provoca debates: o que é arte e o que é vandalismo?</p>
[[fig:|Grafite: arte com spray, com valor estético e muitas vezes crítico; exemplos são Os Gêmeos e Eduardo Kobra.]]
<h3>Formas de arte urbana</h3>
<ul><li><b>Grafite</b>: pintura com spray, com elaboração estética e muitas vezes mensagem crítica.</li><li><b>Pichação</b>: escrita de assinaturas (tags) e letras estilizadas; é transgressão e marca territorial, considerada crime ambiental quando feita sem autorização.</li><li><b>Muralismo</b>: grandes pinturas em empenas e muros, geralmente autorizadas ou encomendadas.</li><li><b>Lambe-lambe</b>: cartazes de papel colados com cola caseira; arte efêmera e de baixo custo.</li><li><b>Intervenção urbana</b>: ação artística temporária que altera um espaço público e provoca reflexão.</li></ul>
<div class="lveq">espaço público + expressão artística = arte urbana</div>
[[fig:y=2|Muralismo: grandes pinturas autorizadas que transformam a paisagem da cidade.]]
<p>[[exp:y=1|Pichação]] [[exp:y=3|Lambe-lambe]] [[exp:y=4|Intervenção urbana]]</p>
<div class="lva"><b>⚠ Atenção.</b> A Lei de Crimes Ambientais (Lei 9.605/1998), alterada em 2011, considera crime pichar edificações, mas deixa de considerar crime o grafite feito com autorização do proprietário, com o objetivo de valorizar o patrimônio.</div>
<h3>Exemplo resolvido</h3>
<p>Um muro da escola é pintado por alunos e artistas da comunidade, com autorização da direção, retratando agricultoras do município. Como classificar essa obra?</p>
<p><b>Resolução:</b></p>
<ul><li>É feita num espaço visível a todos, com técnica e elaboração estética.</li><li>Tem autorização do responsável pelo espaço, o que a diferencia legalmente da pichação.</li><li>Pode ser chamada de <b>grafite</b> ou <b>mural</b>: arte urbana que valoriza a identidade da comunidade. [[exp:y=2|Conferir]]</li></ul>
<h3>No dia a dia</h3>
<p>Murais em escolas, praças e associações das cidades do interior podem contar a história da comunidade, homenagear pessoas importantes e discutir temas como a água e o meio ambiente. Fazer um mural coletivo é também uma forma de participação.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se a sua comunidade fosse pintar um mural, quem ou o que deveria aparecer nele? Por quê?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Grafite, pichação, muralismo, lambe-lambe e intervenção.</li><li>A arte urbana democratiza o acesso à arte.</li><li>Debate: arte, transgressão e direito à cidade.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a arte urbana, o debate entre grafite e pichação e a arte como intervenção no espaço público, frequentemente com fotos de murais brasileiros.</p>`);

LV('pop-art',`<h3>Latas de sopa no museu</h3>
<p>Nos anos 1960, o artista norte-americano <b>Andy Warhol</b> expôs pinturas de 32 latas de sopa idênticas, lado a lado. Pouco depois, fez retratos de celebridades repetidos em cores berrantes. Era a <b>Pop Art</b>: um movimento que transformou os objetos de consumo e as imagens da cultura de massa em arte.</p>
[[fig:|O mesmo produto repetido 9 vezes, em cores primárias: a lógica da indústria vira linguagem artística.]]
<h3>Características da Pop Art</h3>
<ul><li><b>Repetição em série</b>, como na linha de produção.</li><li><b>Cores chapadas</b> e vibrantes, sem degradês.</li><li><b>Ícones do consumo</b>: produtos, embalagens, propagandas, histórias em quadrinhos e celebridades.</li><li>Técnicas industriais, como a <b>serigrafia</b>, e os pontos de impressão ampliados das HQs (Roy Lichtenstein).</li></ul>
<div class="lveq">repetição + cores chapadas + ícones do consumo = crítica (ou celebração) da cultura de massa</div>
<p>Os artistas pioneiros incluem <b>Richard Hamilton</b>, na Inglaterra, e <b>Warhol</b> e <b>Lichtenstein</b>, nos Estados Unidos. No Brasil, artistas dialogaram com a Pop Art de forma crítica, num contexto de ditadura.</p>
[[fig:n=5,p=1|25 repetições em cores neon: a imagem se torna padrão, como a prateleira do supermercado.]]
<p>[[exp:n=1|Obra única]] [[exp:n=2|4 repetições]] [[exp:n=3,p=2|Vermelho, dourado e preto]]</p>
<div class="lva"><b>⚠ Atenção.</b> A Pop Art é ambígua: critica a sociedade de consumo ou a celebra? Muitos críticos dizem que as duas coisas ao mesmo tempo. Ela também questiona a ideia da obra única e original, numa época de reprodução em massa.</div>
<h3>Exemplo resolvido</h3>
<p>Uma obra mostra 32 latas de sopa idênticas, lado a lado, pintadas de forma simples. Que reflexão ela provoca?</p>
<p><b>Resolução:</b></p>
<ul><li>A repetição lembra a produção industrial em série e a prateleira do supermercado.</li><li>Um objeto banal de consumo é elevado à condição de arte.</li><li>A obra faz refletir sobre o consumo de massa e sobre o que define uma obra de arte numa época de reprodução em série.</li></ul>
<h3>No dia a dia</h3>
<p>Os anúncios, as embalagens e os memes que vemos o tempo todo são herdeiros da estética pop. Até as vendas da agricultura familiar usam essa linguagem: rótulos coloridos e logotipos repetidos nas redes sociais.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se você fizesse uma obra pop sobre a sua região, que produto ou ícone repetiria? Rapadura, chapéu de couro, garrafa de cachaça, celular?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Pop Art: objetos de consumo e cultura de massa como arte.</li><li>Repetição, cores chapadas, serigrafia, HQs.</li><li>Warhol, Lichtenstein, Hamilton.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a Pop Art relacionada à indústria cultural e ao consumo, com imagens de obras de Warhol e Lichtenstein.</p>`);

LV('cinema-linguagem',`<h3>Você é o diretor</h3>
<p>Num filme, a câmera nunca é neutra. Mostrar o vaqueiro de longe, pequeno no meio da caatinga, ou de perto, com o rosto suado ocupando a tela inteira, produz sentidos diferentes. A <b>linguagem do cinema</b> é feita de escolhas de <b>plano</b> (distância), <b>ângulo</b> (ponto de vista) e <b>montagem</b> (sequência das imagens).</p>
[[fig:|Plano geral na altura dos olhos: o vaqueiro é pequeno na paisagem, o que sugere solidão ou a grandeza do cenário.]]
<h3>Os planos</h3>
<ul><li><b>Plano geral</b>: o ambiente amplo; a pessoa é pequena na paisagem.</li><li><b>Plano de conjunto</b>: a pessoa inteira e parte do ambiente.</li><li><b>Plano americano</b>: corta na altura dos joelhos; tradicional nos faroestes.</li><li><b>Plano médio</b>: da cintura para cima; diálogos.</li><li><b>Primeiro plano</b>: rosto e ombros; emoção.</li><li><b>Plano detalhe</b>: um pormenor, como olhos, mãos ou um objeto; tensão.</li></ul>
<h3>Os ângulos</h3>
<ul><li><b>Normal</b>: na altura dos olhos; neutralidade.</li><li><b>Plongée</b> (de cima para baixo): o personagem parece menor e frágil.</li><li><b>Contra-plongée</b> (de baixo para cima): o personagem parece maior e poderoso.</li></ul>
<div class="lveq">plano (distância) + ângulo (ponto de vista) + montagem = sentido</div>
[[fig:p=4,a=2|Primeiro plano em contra-plongée: o rosto do vaqueiro enche a tela, e ele parece forte e poderoso.]]
<p>[[exp:p=0,a=1|Plano geral em plongée]] [[exp:p=3|Plano médio]] [[exp:p=5|Plano detalhe]]</p>
<div class="lva"><b>⚠ Atenção.</b> O <b>Cinema Novo</b> brasileiro, nos anos 1960, filmou o sertão com câmera na mão e luz dura, recusando o cinema comercial. Filmes como <i>Vidas Secas</i> (1963), de Nelson Pereira dos Santos, e <i>Deus e o Diabo na Terra do Sol</i> (1964), de Glauber Rocha, são marcos dessa estética, chamada por Glauber de "estética da fome".</div>
<h3>Exemplo resolvido</h3>
<p>Num filme, o retirante é mostrado minúsculo no meio de uma imensa paisagem seca, filmado do alto. Que efeitos esse plano e esse ângulo produzem?</p>
<p><b>Resolução:</b></p>
<ul><li>O <b>plano geral</b> destaca a vastidão do ambiente e reduz o tamanho do personagem.</li><li>O <b>plongée</b> reforça a ideia de fragilidade e de domínio do ambiente sobre a pessoa. [[exp:p=0,a=1|Conferir]]</li><li>Juntos, sugerem a solidão e a opressão da seca sobre o retirante.</li></ul>
<h3>No dia a dia</h3>
<p>Com um celular, os estudantes podem fazer curtas-metragens sobre a comunidade, escolhendo planos e ângulos para contar histórias. Vídeos curtos nas redes sociais também usam essa linguagem: o primeiro plano para emocionar e o plano detalhe para mostrar um produto.</p>
<div class="lvq"><b>💭 Para refletir.</b> Como você filmaria uma agricultora mostrando sua horta para que o público sentisse orgulho e respeito por ela?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Planos: geral, conjunto, americano, médio, primeiro plano e detalhe.</li><li>Ângulos: normal, plongée e contra-plongée.</li><li>Cinema Novo: o sertão e a "estética da fome".</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a linguagem audiovisual, a leitura de imagens e o cinema brasileiro, especialmente o Cinema Novo e suas representações do sertão.</p>`);
