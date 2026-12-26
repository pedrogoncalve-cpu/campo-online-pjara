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
