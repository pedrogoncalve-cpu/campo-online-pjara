// Textos no estilo livro didático (Física). Figuras e botões usam o próprio experimento.
var TEO=window.TEO=window.TEO||{};var LV=function(id,h){(TEO[id]=TEO[id]||{c:[]}).L=h};

LV('frenagem',`<h3>Quanto espaço a moto precisa para parar?</h3>
<p>Numa estrada de terra do interior, uma vaca atravessa a pista de repente. O motoqueiro vê o animal, aperta o freio, e mesmo assim a moto ainda percorre um bom trecho antes de parar. Se esse trecho for maior que a distância até a vaca, o acidente é inevitável. Calcular essa <b>distância de parada</b> é uma das aplicações mais importantes da Física no trânsito.</p>
[[fig:v=50,tr=1,D=40,mu=.5|Moto a 50 km/h na estrada de terra, com 1 s de reação: ela para antes de alcançar a vaca, a 40 m.]]
<h3>As duas etapas da parada</h3>
<p>A distância total de parada é a soma de dois trechos bem diferentes.</p>
<p>O primeiro é a <b>distância de reação</b>. Entre ver o perigo e apertar o freio passa um tempo, o <b>tempo de reação</b>, que numa pessoa atenta fica perto de 1 segundo. Durante esse tempo a moto continua com a mesma velocidade, em movimento uniforme:</p>
<div class="lveq">d<sub>reação</sub> = v · t<sub>r</sub><small>v = velocidade (m/s) · t<sub>r</sub> = tempo de reação (s)</small></div>
<p>O segundo é a <b>distância de frenagem</b>, percorrida com o freio acionado. Quem desacelera a moto é o atrito entre os pneus e o chão, e a distância depende do quadrado da velocidade e do tipo de piso, representado pelo coeficiente de atrito μ:</p>
<div class="lveq">d<sub>frenagem</sub> = v² / (2 · μ · g)<small>μ: asfalto seco ≈ 0,7 · estrada de terra ≈ 0,5 · lama ≈ 0,25 · g = 9,8 m/s²</small></div>
<p>Lembre-se de que as fórmulas usam a velocidade em metros por segundo. Para converter, divida o valor em km/h por 3,6: 72 km/h correspondem a 20 m/s.</p>
<h3>O peso do quadrado da velocidade</h3>
<p>A distância de reação é proporcional à velocidade, mas a de frenagem é proporcional ao seu <b>quadrado</b>. Isso tem uma consequência séria: ao dobrar a velocidade, a distância de reação dobra e a de frenagem fica <b>quatro vezes maior</b>. Compare no experimento o valor "Freando" nas duas situações:</p>
<p>[[exp:v=40,tr=1,D=80,mu=.5|Moto a 40 km/h]] [[exp:v=80,tr=1,D=80,mu=.5|Moto a 80 km/h (o dobro)]]</p>
<p>O piso também conta muito. Na lama, o atrito cai à metade do da terra seca, e a distância de frenagem dobra. A Figura 2 mostra a mesma situação da Figura 1, agora com o chão enlameado.</p>
[[fig:v=50,tr=1,D=40,mu=.25|Mesma velocidade e mesmo tempo de reação da Figura 1, mas na lama: a moto não consegue parar a tempo.]]
<h3>A distração também freia mais tarde</h3>
<p>O tempo de reação aumenta muito com o uso do celular, o sono e a bebida alcoólica. Se ele passa de 1 s para 2 s, a distância de reação dobra antes mesmo de o freio ser tocado.</p>
<p>[[exp:v=60,tr=1,D=60,mu=.5|Reação de 1 s a 60 km/h]] [[exp:v=60,tr=2,D=60,mu=.5|Reação de 2 s (distraído)]]</p>
<div class="lva"><b>⚠ Atenção.</b> Um erro comum é calcular só a frenagem e esquecer a distância de reação. Outro é achar que, dobrando a velocidade, toda a distância de parada dobra: a frenagem quadruplica.</div>
<h3>Exemplo resolvido</h3>
<p>Uma moto a 90 km/h trafega numa estrada de terra (μ = 0,5). O piloto vê uma vaca e reage em 1,0 s. Qual é a distância total até parar? E se ele estivesse a 45 km/h? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Conversão: 90 km/h ÷ 3,6 = 25 m/s.</li>
<li>Reação: d<sub>r</sub> = 25 · 1,0 = 25 m.</li>
<li>Frenagem: d<sub>f</sub> = 25² / (2 · 0,5 · 9,8) = 625 / 9,8 ≈ 63,8 m.</li>
<li>Total: 25 + 63,8 ≈ <b>89 m</b>.</li>
<li>A 45 km/h (12,5 m/s): 12,5 + 156,25/9,8 ≈ 12,5 + 15,9 ≈ <b>28 m</b>.</li></ul>
<p><b>Interpretação:</b> com a velocidade pela metade, a moto para em menos de um terço da distância. Reduzir a velocidade é a medida mais eficaz de segurança.</p>
<p>[[exp:v=90,tr=1,D=80,mu=.5|Conferir: 90 km/h com a vaca a 80 m]]</p>
<h3>No dia a dia do campo</h3>
<p>Animais soltos, buracos e areia são causas frequentes de acidentes de moto nas estradas do interior. A Física explica as placas de velocidade reduzida, a distância de segurança e o cuidado redobrado na quadra chuvosa. O freio ABS ajuda porque impede o travamento das rodas: o pneu que rola sem deslizar aproveita o atrito estático, maior que o de deslizamento.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a distância de segurança recomendada entre veículos aumenta com a velocidade, e não é sempre a mesma?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Distância de parada = distância de reação (v·t<sub>r</sub>) + distância de frenagem (v²/2μg).</li><li>Use a velocidade em m/s (km/h ÷ 3,6).</li><li>Dobrar a velocidade quadruplica a frenagem.</li><li>Piso escorregadio e distração aumentam muito a distância de parada.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra distância de parada em contextos de segurança no trânsito, uso do celular ao volante e lei seca, muitas vezes com gráficos de velocidade × tempo. Os vestibulares pedem a equação de Torricelli (v² = v₀² + 2·a·Δs) e a relação entre atrito e desaceleração.</p>`);

LV('onibus-escolar',`<h3>Será que a turma chega a tempo?</h3>
<p>Todos os dias, o ônibus escolar sai do sítio às 6h20 e a aula começa às 7h. Se a estrada estiver boa, ele chega com folga; se estiver esburacada e o motorista precisar ir devagar, a turma se atrasa. Para prever o horário de chegada, precisamos de um conceito central da Física: a <b>velocidade média</b>.</p>
[[fig:|O ônibus a 40 km/h para uma escola a 24 km: a viagem leva 36 minutos e a turma chega antes das 7h.]]
<h3>O que é velocidade média</h3>
<p>A velocidade média compara a distância percorrida com o tempo gasto para percorrê-la:</p>
<div class="lveq">v<sub>m</sub> = Δs / Δt<small>Δs = distância percorrida · Δt = intervalo de tempo</small></div>
<p>Se o ônibus percorre 24 km em 36 minutos (0,6 h), sua velocidade média é 24 ÷ 0,6 = 40 km/h. Isso não significa que o velocímetro marcou 40 km/h o tempo todo: houve trechos mais rápidos, curvas lentas e paradas para pegar alunos. A velocidade média é a velocidade constante que faria a mesma viagem no mesmo tempo.</p>
<p>No experimento, a relação também funciona ao contrário: conhecendo a velocidade média e a distância, descobrimos o tempo de viagem, Δt = Δs / v<sub>m</sub>. Observe o que acontece quando a estrada piora e a velocidade média cai:</p>
[[fig:v=25|Com a estrada ruim, a velocidade média cai para 25 km/h: a viagem passa a levar quase uma hora e a turma chega atrasada.]]
<h3>Unidades: cuidado com as conversões</h3>
<p>No dia a dia usamos km/h; nas fórmulas da Física, muitas vezes, m/s. A conversão é simples: 1 km/h = 1000 m ÷ 3600 s, então basta <b>dividir por 3,6</b> para passar de km/h para m/s (72 km/h = 20 m/s) e multiplicar por 3,6 para voltar. Com o tempo é preciso o mesmo cuidado: 0,75 h são 45 minutos, e não 75.</p>
<h3>O movimento uniforme</h3>
<p>Quando um corpo percorre distâncias iguais em tempos iguais, sua velocidade é constante e o movimento é chamado de <b>movimento uniforme</b>. Nesse caso, a posição em cada instante é dada por:</p>
<div class="lveq">s = s₀ + v · t<small>s₀ = posição inicial · v = velocidade · t = tempo</small></div>
<p>Essa equação permite prever onde o ônibus estará e, em problemas de encontro, descobrir quando dois veículos se cruzam: escreve-se a equação de cada um e igualam-se as posições.</p>
<div class="lva"><b>⚠ Atenção.</b> A velocidade média <b>não é a média das velocidades</b>. Se o ônibus faz metade do caminho a 60 km/h e a outra metade a 30 km/h, ele passa mais tempo no trecho lento, e a velocidade média fica abaixo de 45 km/h. O caminho seguro é sempre o mesmo: distância total ÷ tempo total.</div>
<h3>Exemplo resolvido</h3>
<p>O ônibus faz 20 km de asfalto a 40 km/h e depois 20 km de estrada de terra a 20 km/h. Qual é a velocidade média na viagem? Saindo às 6h20, a que horas chega?</p>
<p><b>Resolução:</b></p>
<ul><li>Tempo no asfalto: 20 ÷ 40 = 0,5 h.</li><li>Tempo na terra: 20 ÷ 20 = 1,0 h.</li><li>Tempo total: 1,5 h; distância total: 40 km.</li><li>Velocidade média: 40 ÷ 1,5 ≈ <b>26,7 km/h</b> (e não 30 km/h, a média das velocidades).</li><li>Chegada: 6h20 + 1h30 = <b>7h50</b>, com 50 minutos de atraso.</li></ul>
<p>[[exp:v=27,d=40|Conferir no experimento: 40 km a cerca de 27 km/h]]</p>
<h3>No dia a dia do campo</h3>
<p>O transporte escolar rural percorre dezenas de quilômetros de estrada de terra, e o tempo de viagem depende do estado da estrada, sobretudo na quadra chuvosa. Calcular a velocidade média e o horário de saída é o que o motorista faz, mesmo sem perceber, para que os estudantes cheguem a tempo.</p>
<div class="lvq"><b>💭 Para refletir.</b> Num dia de chuva, a velocidade média do ônibus cai de 40 para 30 km/h. Quantos minutos mais cedo ele precisa sair para manter o horário de chegada numa escola a 24 km?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Velocidade média = distância total ÷ tempo total.</li><li>Ela não é a média aritmética das velocidades dos trechos.</li><li>km/h ÷ 3,6 = m/s.</li><li>No movimento uniforme, s = s₀ + v·t.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem traz velocidade média em contextos de viagens, mapas, trens e radares, muitas vezes com leitura de gráficos ou tabelas. É comum a armadilha da média das velocidades e problemas de encontro entre dois veículos.</p>`);

LV('manga-caindo',`<h3>Quanto tempo a manga leva para cair?</h3>
<p>Uma manga madura se solta do galho e cai. No primeiro instante ela está praticamente parada; a cada fração de segundo, desce mais depressa. Quem a puxa é a <b>gravidade</b>, e quando somente ela atua sobre o corpo, sem a resistência do ar atrapalhar, chamamos o movimento de <b>queda livre</b>.</p>
[[fig:h=5,g=9.8|Manga caindo de um galho a 5 m de altura, na Terra.]]
<h3>A aceleração da gravidade</h3>
<p>Perto da superfície da Terra, a gravidade aumenta a velocidade de qualquer corpo em queda em cerca de <b>9,8 m/s a cada segundo</b>. Esse valor é a <b>aceleração da gravidade</b>, g = 9,8 m/s². Depois de 1 s de queda, a manga está a 9,8 m/s; depois de 2 s, a 19,6 m/s, e assim por diante.</p>
<p>Um fato surpreendente, descoberto por Galileu, é que essa aceleração é a mesma para corpos leves e pesados. Uma manga e uma jaca soltas juntas, da mesma altura, chegam ao chão ao mesmo tempo, desde que o ar não interfira de forma importante.</p>
<h3>As equações da queda livre</h3>
<p>A queda livre é um movimento uniformemente variado que parte do repouso. A velocidade e o tempo de queda são dados por:</p>
<div class="lveq">v = g · t &nbsp;&nbsp;·&nbsp;&nbsp; h = g · t² / 2 &nbsp;&nbsp;⇒&nbsp;&nbsp; t = √(2h / g)<small>h = altura (m) · g = aceleração da gravidade (m/s²) · t = tempo (s)</small></div>
<p>Repare na raiz quadrada: para o tempo de queda dobrar, a altura precisa ficar <b>quatro vezes maior</b>. Confira no experimento:</p>
<p>[[exp:h=5,g=9.8|Galho a 5 m]] [[exp:h=20,g=9.8|Galho a 20 m (4 vezes mais alto)]]</p>
<h3>E se o pé de manga estivesse na Lua?</h3>
<p>O valor de g depende do astro. Na Lua, a gravidade é cerca de seis vezes menor que na Terra (g ≈ 1,6 m/s²), e em Marte vale cerca de 3,7 m/s². Com gravidade menor, a manga ganha velocidade mais devagar, demora mais para cair e chega ao chão com menos violência.</p>
[[fig:h=5,g=1.6|A mesma queda de 5 m na Lua: a manga demora cerca de 2,5 s e chega bem mais devagar.]]
<div class="lva"><b>⚠ Atenção.</b> Na queda livre, o tempo de queda <b>não depende da massa</b>. Também não é correto dizer que o corpo cai com velocidade constante: ela aumenta 9,8 m/s a cada segundo. Por fim, h = g·t²/2 vale apenas para corpos que partem do repouso.</div>
<h3>Exemplo resolvido</h3>
<p>Uma manga cai de um galho a 5 m de altura. Quanto tempo ela leva para chegar ao chão e com que velocidade bate? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Tempo: t = √(2 · 5 / 9,8) = √1,02 ≈ <b>1,0 s</b>.</li><li>Velocidade: v = 9,8 · 1,0 ≈ <b>9,9 m/s</b>, cerca de 36 km/h.</li></ul>
<p><b>Interpretação:</b> uma queda de apenas 5 m termina a quase 36 km/h. Por isso mangas que caem de galhos altos chegam amassadas, e por isso objetos em queda são perigosos em obras.</p>
<h3>No dia a dia do campo</h3>
<p>Na colheita de manga, caju ou coco, a altura do galho faz diferença: frutos que caem de mais alto chegam mais rápido e se machucam. É por isso que se usam varas com sacola ou lonas estendidas, que aumentam o tempo de frenagem do fruto e diminuem a força do impacto.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma folha seca e uma manga soltas juntas não chegam ao mesmo tempo ao chão. Isso contradiz Galileu? O que está atuando na folha que quase não atua na manga?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Na queda livre, só a gravidade atua e a velocidade aumenta g a cada segundo.</li><li>v = g·t e t = √(2h/g).</li><li>O tempo de queda não depende da massa.</li><li>Na Lua (g ≈ 1,6 m/s²), a queda é mais lenta.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra queda livre em situações de segurança (objetos caindo de prédios, uso de capacete), na comparação entre astros e em gráficos de velocidade × tempo. Os vestibulares combinam queda livre com lançamentos horizontal e oblíquo.</p>`);

LV('moto-arrancando',`<h3>Por que as marcas ficam cada vez mais distantes?</h3>
<p>Na saída da feira, a moto do vizinho arranca do repouso. Se marcássemos no chão a posição dela a cada segundo, veríamos as marcas cada vez mais afastadas umas das outras: a cada segundo, a moto percorre mais chão que no anterior. Isso acontece porque a velocidade está aumentando, ou seja, a moto está <b>acelerada</b>.</p>
[[fig:|Moto acelerando a 2 m/s² durante 6 s: as marcas de cada segundo ficam cada vez mais distantes.]]
<h3>O que é aceleração</h3>
<p>A <b>aceleração</b> mede a rapidez com que a velocidade muda:</p>
<div class="lveq">a = Δv / Δt<small>Δv = variação da velocidade (m/s) · Δt = intervalo de tempo (s) · unidade: m/s²</small></div>
<p>Se a moto vai de 0 a 10 m/s em 5 s, sua aceleração é 10 ÷ 5 = 2 m/s². Lê-se: a velocidade aumenta 2 m/s a cada segundo. Quando a aceleração é constante, o movimento é chamado de <b>movimento uniformemente variado (MUV)</b>.</p>
<h3>As equações do MUV</h3>
<p>No MUV, a velocidade cresce de forma linear e a posição cresce com o quadrado do tempo:</p>
<div class="lveq">v = v₀ + a·t &nbsp;&nbsp;·&nbsp;&nbsp; s = s₀ + v₀·t + a·t²/2 &nbsp;&nbsp;·&nbsp;&nbsp; v² = v₀² + 2·a·Δs<small>a última, a equação de Torricelli, é útil quando o tempo não é dado</small></div>
<p>Partindo do repouso, as distâncias percorridas em segundos sucessivos seguem a proporção 1, 3, 5, 7..., os números ímpares, uma regularidade descoberta por Galileu. Ao dobrar a aceleração, a velocidade final e a distância percorrida no mesmo tempo também dobram:</p>
[[fig:a=4,tt=6|Mesmo tempo da Figura 1, com o dobro da aceleração: a moto passa do limite de 80 km/h.]]
<h3>O gráfico velocidade × tempo</h3>
<p>No MUV, o gráfico da velocidade em função do tempo é uma reta inclinada. A <b>inclinação</b> da reta é a aceleração: quanto mais inclinada, mais forte a arrancada. A <b>área</b> sob a reta é a distância percorrida. Uma aceleração negativa num movimento para a frente indica que o veículo está freando.</p>
<div class="lva"><b>⚠ Atenção.</b> Não use s = v·t no MUV: essa fórmula vale só para velocidade constante. Não esqueça o "÷ 2" em a·t²/2. E cuidado para não confundir a distância percorrida "em 3 s" com a distância percorrida "no 3º segundo".</div>
<h3>Exemplo resolvido</h3>
<p>Uma moto parte do repouso com aceleração de 2 m/s² durante 8 s. Qual é a velocidade final e a distância percorrida? Quanto ela anda só no 8º segundo?</p>
<p><b>Resolução:</b></p>
<ul><li>Velocidade: v = 0 + 2 · 8 = <b>16 m/s</b> (57,6 km/h).</li><li>Distância: s = 2 · 8² / 2 = <b>64 m</b>. Pelo gráfico, é a área do triângulo: 8 · 16 / 2 = 64 m.</li><li>Até 7 s: 2 · 7² / 2 = 49 m. No 8º segundo: 64 − 49 = <b>15 m</b>, o 8º número ímpar, como previu Galileu.</li></ul>
<p>[[exp:a=2,tt=8|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>As fichas técnicas de motos e carros informam o tempo de "0 a 100 km/h": é uma forma de dar a aceleração média. Na estrada de terra, com menos aderência, a roda patina se a aceleração for grande demais, e a moto perde tração.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma moto leva 10 s para ir de 0 a 100 km/h. Qual é sua aceleração média em m/s²?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Aceleração = variação da velocidade por unidade de tempo (a = Δv/Δt).</li><li>MUV: v = v₀ + a·t; s = v₀·t + a·t²/2; v² = v₀² + 2·a·Δs.</li><li>No gráfico v × t, a inclinação é a aceleração e a área é a distância.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra MUV na leitura de gráficos de velocidade × tempo, em arrancadas e frenagens e em situações de trânsito. Os vestibulares exigem as três equações do MUV e a interpretação de áreas e inclinações nos gráficos.</p>`);

LV('baladeira',`<h3>Como acertar o cajá com a baladeira?</h3>
<p>O menino quer derrubar um cajá a 25 m de distância. Ele estica o elástico, inclina a baladeira e solta a pedra, que sobe, para de subir e desce, descrevendo uma curva no ar. Essa curva é uma <b>parábola</b>, e o movimento é chamado de <b>lançamento oblíquo</b>. Para acertar o alvo, é preciso escolher bem a velocidade de saída e o ângulo.</p>
[[fig:v0=16,ang=45|Pedra lançada a 16 m/s, com ângulo de 45°: o alcance é de cerca de 26 m e ela acerta o cajá.]]
<h3>Um movimento, duas direções</h3>
<p>O segredo para entender o lançamento oblíquo é tratá-lo como <b>dois movimentos simultâneos e independentes</b>, um na horizontal e outro na vertical. Para isso, decompomos a velocidade inicial v₀, lançada com ângulo θ, em duas componentes:</p>
<div class="lveq">v<sub>x</sub> = v₀ · cos θ &nbsp;&nbsp;·&nbsp;&nbsp; v<sub>0y</sub> = v₀ · sen θ</div>
<p>Na <b>horizontal</b>, desprezando o ar, nenhuma força atua sobre a pedra: ela avança em movimento uniforme, sempre com a mesma velocidade v<sub>x</sub>. Na <b>vertical</b>, a gravidade a desacelera durante a subida até que a componente vertical se anule no ponto mais alto; depois a acelera para baixo, como numa queda livre.</p>
<h3>Altura máxima e alcance</h3>
<p>Combinando os dois movimentos, obtemos as expressões mais usadas, válidas quando a pedra sai e cai no mesmo nível:</p>
<div class="lveq">H = v₀² · sen²θ / (2g) &nbsp;&nbsp;·&nbsp;&nbsp; A = v₀² · sen(2θ) / g<small>H = altura máxima · A = alcance · g = 9,8 m/s²</small></div>
<p>Como sen(2θ) é máximo quando 2θ = 90°, o <b>maior alcance ocorre com 45°</b>. Ângulos complementares, que somam 90°, como 30° e 60°, levam a pedra à mesma distância; a diferença é que o lançamento a 60° sobe mais e demora mais no ar. Confira:</p>
<p>[[exp:v0=16,ang=30|Lançamento a 30°]] [[exp:v0=16,ang=60|Lançamento a 60°]]</p>
[[fig:v0=16,ang=30|Mesma velocidade da Figura 1, com ângulo de 30°: a pedra cai antes do cajá.]]
<div class="lva"><b>⚠ Atenção.</b> No ponto mais alto, a velocidade da pedra <b>não é zero</b>: só a componente vertical se anula, e ela continua avançando com v<sub>x</sub>. Também não troque seno por cosseno nas componentes: o seno vai com a vertical, o cosseno com a horizontal (para θ medido a partir do chão).</div>
<h3>Exemplo resolvido</h3>
<p>Uma baladeira lança uma pedra a 20 m/s, com ângulo de 30°. Calcule a altura máxima, o tempo de voo e o alcance. Use g = 9,8 m/s², sen 30° = 0,5 e cos 30° ≈ 0,87.</p>
<p><b>Resolução:</b></p>
<ul><li>Componentes: v<sub>x</sub> = 20 · 0,87 = 17,4 m/s; v<sub>0y</sub> = 20 · 0,5 = 10 m/s.</li><li>Altura máxima: H = 10² / (2 · 9,8) ≈ <b>5,1 m</b>.</li><li>Tempo de voo: subida de 10/9,8 ≈ 1,02 s, e a descida leva o mesmo tempo: t ≈ <b>2,0 s</b>.</li><li>Alcance: A = 17,4 · 2,04 ≈ <b>35,5 m</b>.</li></ul>
<p><b>Interpretação:</b> com a mesma velocidade, a 45° o alcance seria 20²/9,8 ≈ 40,8 m, o máximo possível; a 60°, voltaria a ser cerca de 35,5 m, mas a pedra subiria a 15 m.</p>
<p>[[exp:v0=20,ang=30|Conferir: 20 m/s a 30°]] [[exp:v0=20,ang=45|20 m/s a 45°]]</p>
<h3>No dia a dia do campo</h3>
<p>A pedra para derrubar manga, o chute de futebol, o jato da mangueira na horta e o aspersor da irrigação descrevem parábolas. Quem molha as plantas inclina a mangueira perto de 45° para que a água chegue mais longe. Na prática, a resistência do ar diminui o alcance, e o melhor ângulo fica um pouco abaixo de 45°.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se a pedra fosse lançada do alto de um barranco, o melhor ângulo para alcançar a maior distância continuaria sendo 45°? Por quê?</div>
<div class="lvr"><b>Em resumo</b><ul><li>O lançamento oblíquo é a combinação de um movimento uniforme na horizontal com um movimento uniformemente variado na vertical.</li><li>A = v₀²·sen 2θ/g, máximo a 45°.</li><li>Ângulos complementares têm o mesmo alcance.</li><li>No ponto mais alto, só a velocidade vertical é zero.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem traz lançamentos em esportes (futebol, basquete, salto em distância), jatos d'água e irrigação, cobrando a independência dos movimentos e a leitura de trajetórias. Os vestibulares pedem o cálculo de altura máxima, tempo de voo e alcance, inclusive em lançamentos horizontais de uma altura.</p>`);

LV('polias-forrageira',`<h3>Como a forrageira ajusta a rotação das facas?</h3>
<p>O motor elétrico de uma forrageira gira muito rápido, perto de 1 750 voltas por minuto. Se as facas girassem assim, o capim viraria pó e a máquina ficaria perigosa. A solução é ligar o motor às facas por uma <b>correia</b> que passa por duas <b>polias</b> de tamanhos diferentes. Esse sistema de transmissão está presente em muitas máquinas do campo.</p>
[[fig:|Polia de 5 cm no motor (1 750 rpm) ligada a uma polia de 20 cm nas facas: as facas giram a cerca de 440 rpm, uma rotação boa para picar capim.]]
<h3>Frequência, período e velocidade da borda</h3>
<p>Para descrever um movimento circular, usamos a <b>frequência</b> f, número de voltas por unidade de tempo, medida em rotações por minuto (rpm) ou em hertz (Hz, voltas por segundo; 60 rpm = 1 Hz). Um ponto na borda de uma polia de raio R percorre, a cada volta, o comprimento da circunferência, 2πR. Assim, sua velocidade é:</p>
<div class="lveq">v = 2π · R · f<small>R = raio (m) · f = frequência (Hz) · v = velocidade linear da borda (m/s)</small></div>
<h3>A regra da correia</h3>
<p>Uma correia que não escorrega anda com a mesma velocidade nas duas polias. Então as bordas das duas polias têm a <b>mesma velocidade linear</b>: 2πR₁f₁ = 2πR₂f₂. Cancelando 2π:</p>
<div class="lveq">R₁ · f₁ = R₂ · f₂</div>
<p>A polia maior precisa dar menos voltas para puxar a mesma quantidade de correia. Por isso, uma polia quatro vezes maior gira quatro vezes mais devagar. Veja o que acontece se a polia das facas for trocada por uma menor:</p>
[[fig:R2=10|Com a polia das facas reduzida para 10 cm, a rotação dobra (cerca de 875 rpm) e fica rápida demais.]]
<p>Polias presas ao <b>mesmo eixo</b> seguem outra regra: dão o mesmo número de voltas (mesma frequência), mas a borda da maior anda mais rápido.</p>
<h3>Menos rotação, mais força</h3>
<p>Por que reduzir a rotação ajuda a cortar? Porque a potência do motor é a mesma: girando mais devagar, as facas recebem mais <b>torque</b>, a "força de giro". É a mesma troca da bicicleta: na marcha leve você pedala muitas vezes, mas sobe a ladeira com menos esforço.</p>
<div class="lva"><b>⚠ Atenção.</b> Polias ligadas por correia <b>não</b> têm a mesma frequência: têm a mesma velocidade linear. Quem tem a mesma frequência são as polias do mesmo eixo. E não esqueça de converter rpm para Hz (÷ 60) antes de calcular a velocidade em m/s.</div>
<h3>Exemplo resolvido</h3>
<p>O motor de uma forrageira gira a 1 800 rpm, com polia de 5 cm de raio, ligada por correia a uma polia de 15 cm no eixo das facas. Qual é a rotação das facas e a velocidade da correia?</p>
<p><b>Resolução:</b></p>
<ul><li>Regra da correia: 5 · 1 800 = 15 · f₂ ⇒ f₂ = <b>600 rpm</b>.</li><li>Frequência do motor em Hz: 1 800 ÷ 60 = 30 Hz.</li><li>Velocidade da correia: v = 2π · 0,05 · 30 ≈ <b>9,4 m/s</b>.</li></ul>
<p><b>Interpretação:</b> as facas giram três vezes mais devagar que o motor e recebem cerca de três vezes mais torque.</p>
<p>[[exp:f1=1800,R1=5,R2=15|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>A forrageira que pica capim e palma, a debulhadora de milho, o motor de rabeta das canoas e a bicicleta usam polias, correias e engrenagens. Trocar uma polia é a forma mais simples de ajustar a máquina ao motor disponível.</p>
<div class="lvq"><b>💭 Para refletir.</b> Numa bicicleta, a coroa (dos pedais) tem 40 dentes e a catraca (da roda) tem 20. Quantas voltas a roda dá para cada pedalada completa?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Velocidade da borda: v = 2πRf.</li><li>Polias ligadas por correia: mesma velocidade linear, R₁f₁ = R₂f₂.</li><li>Polias no mesmo eixo: mesma frequência.</li><li>Polia maior gira mais devagar, com mais torque.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra transmissão de movimento em bicicletas (coroa e catraca), engrenagens de relógios, liquidificadores e máquinas agrícolas. Os vestibulares pedem a relação entre raios e frequências e a velocidade linear em correias e engrenagens.</p>`);

LV('carroca-jumento',`<h3>Por que a carroça às vezes nem sai do lugar?</h3>
<p>O jumento puxa a carroça carregada de lenha. Numa estrada boa, ela arranca sem muito esforço; com carga demais ou numa estrada de areia fofa, o animal faz força e a carroça não se move. Quem explica essas situações são as <b>três leis de Newton</b>, a base da Dinâmica.</p>
[[fig:|Jumento puxando com 500 N uma carroça com 300 kg de carga na estrada de terra: a carroça arranca, mas devagar.]]
<h3>Primeira lei: a inércia</h3>
<p>Todo corpo tende a manter seu estado: se está parado, continua parado; se está em movimento, continua em linha reta com velocidade constante. Essa tendência se chama <b>inércia</b>. A força não é necessária para manter o movimento, e sim para <b>mudá-lo</b>. Se a carroça segue com velocidade constante, é porque o puxão do jumento está apenas equilibrando o atrito.</p>
<h3>Segunda lei: força resultante e aceleração</h3>
<p>Quando as forças não se equilibram, sobra uma <b>força resultante</b>, que acelera o corpo:</p>
<div class="lveq">F<sub>R</sub> = m · a<small>F<sub>R</sub> = força resultante (N) · m = massa (kg) · a = aceleração (m/s²)</small></div>
<p>No caso da carroça, a resultante é o puxão do jumento menos o atrito. O atrito depende do piso e da massa: F<sub>at</sub> = μ · m · g. Se o atrito for maior que o puxão, não há resultante para a frente e a carroça não sai do lugar, como mostra a Figura 2.</p>
[[fig:mu=.2|Mesma força e mesma carga da Figura 1, agora na areia fofa: o atrito vence e a carroça não se move.]]
<p>Com a mesma força resultante, uma massa duas vezes maior tem metade da aceleração. Compare:</p>
<p>[[exp:F=900,m=100,mu=.04|Carga leve na estrada boa]] [[exp:F=900,m=500,mu=.04|Carga pesada na estrada boa]]</p>
<h3>Terceira lei: ação e reação</h3>
<p>As forças sempre aparecem aos pares: se um corpo exerce uma força sobre outro, recebe dele uma força de mesma intensidade e sentido oposto. O jumento puxa a carroça para a frente e a carroça puxa o jumento para trás. Então, como eles andam? Porque o jumento empurra o <b>chão</b> para trás com os cascos, e o chão o empurra para a frente. Na areia fofa, o casco escorrega e o chão não consegue empurrar tanto.</p>
<div class="lva"><b>⚠ Atenção.</b> Ação e reação <b>nunca se anulam</b>, porque atuam em corpos diferentes. E velocidade constante não exige força resultante: exige resultante nula.</div>
<h3>Exemplo resolvido</h3>
<p>Um jumento puxa com 900 N uma carroça de 150 kg carregada com 250 kg, numa estrada de terra (μ = 0,1). Qual é a aceleração? Partindo do repouso, qual é a velocidade após 5 s? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Massa total: 150 + 250 = 400 kg.</li><li>Atrito: 0,1 · 400 · 9,8 = 392 N.</li><li>Resultante: 900 − 392 = 508 N.</li><li>Aceleração: a = 508 ÷ 400 ≈ <b>1,27 m/s²</b>.</li><li>Velocidade após 5 s: v = 1,27 · 5 ≈ <b>6,4 m/s</b> (cerca de 23 km/h).</li></ul>
<p>[[exp:F=900,m=250,mu=.1|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Carroças puxadas por jumentos e burros ainda transportam água, lenha e mercadorias no sertão. Arrancar com carga é o mais difícil; depois de em movimento, basta compensar o atrito. Quando a carroça para de repente, a carga "continua" para a frente: é a inércia, a mesma que lança o passageiro sem cinto.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se a carroça e o jumento fazem forças iguais e opostas um sobre o outro, por que o conjunto consegue se mover para a frente?</div>
<div class="lvr"><b>Em resumo</b><ul><li>1ª lei: sem força resultante, o corpo mantém seu estado de repouso ou de movimento uniforme.</li><li>2ª lei: F<sub>R</sub> = m·a.</li><li>3ª lei: ação e reação têm mesma intensidade, sentidos opostos e atuam em corpos diferentes.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem explora as leis de Newton em situações cotidianas: cinto de segurança, airbag, foguetes, caminhadas e veículos puxando cargas. Os vestibulares pedem diagramas de forças e o cálculo da aceleração com atrito.</p>`);

LV('arrastar-saca',`<h3>Por que arrancar a saca é mais difícil que arrastá-la?</h3>
<p>Tente arrastar uma saca de milho pelo chão. No começo você puxa e ela não sai do lugar; de repente, ela desliza, e manter o movimento fica um pouco mais fácil. A força que se opõe ao deslizamento é o <b>atrito</b>, e ela se comporta de modo diferente antes e depois de a saca começar a andar.</p>
[[fig:|Saca de 60 kg na terra batida puxada com 250 N: o atrito estático segura e ela não sai do lugar.]]
<h3>De onde vem o atrito</h3>
<p>Nenhuma superfície é perfeitamente lisa. Vistos de muito perto, o chão e o tecido da saca têm pequenas saliências que se encaixam e se prendem. O atrito sempre atua <b>contra o deslizamento</b>, e é mais intenso quanto mais as superfícies são pressionadas uma contra a outra. Essa compressão é medida pela <b>força normal</b> N, que num chão plano é igual ao peso (N = m·g).</p>
<h3>Atrito estático: o atrito que se ajusta</h3>
<p>Com a saca parada, atua o <b>atrito estático</b>. Ele tem exatamente o valor necessário para impedir o movimento: se você puxa com 100 N, ele vale 100 N; se puxa com 200 N, vale 200 N. Mas há um limite máximo:</p>
<div class="lveq">F<sub>at,máx</sub> = μ<sub>e</sub> · N<small>μ<sub>e</sub> = coeficiente de atrito estático · N = força normal</small></div>
<h3>Atrito cinético: depois que desliza</h3>
<p>Quando o puxão ultrapassa esse limite, a saca começa a deslizar e passa a atuar o <b>atrito cinético</b>, constante e um pouco menor que o máximo estático:</p>
<div class="lveq">F<sub>at,c</sub> = μ<sub>c</sub> · N &nbsp;&nbsp;(μ<sub>c</sub> &lt; μ<sub>e</sub>)</div>
<p>É por isso que arrancar exige mais força que manter a saca andando. Se o puxão continuar maior que o atrito cinético, a diferença acelera a saca.</p>
[[fig:F=400|Com um puxão de 400 N, o limite do atrito estático é vencido: a saca desliza e acelera.]]
<p>Trocar a superfície muda os coeficientes. Sobre uma lona plástica, o atrito é bem menor:</p>
<p>[[exp:F=250,m=60,ch=0|Terra batida]] [[exp:F=250,m=60,ch=2|Sobre a lona plástica]]</p>
<div class="lva"><b>⚠ Atenção.</b> O atrito estático <b>não vale sempre μ<sub>e</sub>·N</b>: esse é só o valor máximo. Abaixo dele, o atrito é igual à força aplicada. Também não é verdade que o atrito depende da área de contato, no modelo usado no ensino médio.</div>
<h3>Exemplo resolvido</h3>
<p>Uma saca de 50 kg está no chão de terra batida (μ<sub>e</sub> = 0,6; μ<sub>c</sub> = 0,5). Qual é o atrito se ela for puxada com 200 N? Que força é necessária para arrancá-la e para mantê-la em velocidade constante? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Normal: N = 50 · 9,8 = 490 N.</li><li>Atrito estático máximo: 0,6 · 490 = 294 N. Com 200 N, a saca fica parada e o atrito vale <b>200 N</b>.</li><li>Para arrancar: mais de <b>294 N</b>.</li><li>Deslizando, o atrito cai para 0,5 · 490 = <b>245 N</b>, a força necessária para manter a velocidade constante.</li><li>Puxando com 300 N depois que desliza: a = (300 − 245) ÷ 50 = 1,1 m/s².</li></ul>
<p>[[exp:F=200,m=50,ch=0|Conferir: 200 N]] [[exp:F=300,m=50,ch=0|Conferir: 300 N]]</p>
<h3>No dia a dia do campo</h3>
<p>Arrastar sacas, troncos e caixas faz parte do trabalho rural. Colocar a carga sobre uma lona, usar rolos de madeira ou puxar a corda um pouco inclinada para cima reduzem o esforço. O atrito também é útil: sem ele, o calçado escorregaria, o pneu patinaria e o nó da corda não seguraria.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que puxar a corda inclinada para cima facilita arrastar a saca? O que acontece com a força normal?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Parada: o atrito estático iguala a força aplicada, até o máximo μ<sub>e</sub>·N.</li><li>Deslizando: atrito cinético μ<sub>c</sub>·N, constante e menor.</li><li>Quanto maior a força normal, maior o atrito.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra atrito em freios ABS, pneus, calçados e corpos arrastados, muitas vezes com gráficos da força de atrito em função da força aplicada. Os vestibulares exigem a distinção entre atrito estático e cinético e problemas com planos inclinados.</p>`);

LV('rampa',`<h3>Por que é mais fácil subir a saca pela rampa?</h3>
<p>Para colocar as sacas de feijão na carroceria do caminhão, é muito mais fácil empurrá-las por uma tábua inclinada do que erguê-las no braço. A rampa, ou <b>plano inclinado</b>, é uma das máquinas simples mais antigas: ela diminui a força necessária. Mas, como veremos, há um preço a pagar por essa vantagem.</p>
[[fig:|Saca de 60 kg empurrada por uma rampa de 20° com tábua lisa: a força necessária é cerca de metade do peso.]]
<h3>Decompondo o peso</h3>
<p>Sobre uma rampa de inclinação θ, o peso P = m·g da saca pode ser decomposto em duas partes. Uma é paralela à rampa e tende a fazer a saca escorregar para baixo; a outra é perpendicular à rampa e a pressiona contra a tábua:</p>
<div class="lveq">P<sub>x</sub> = P · sen θ &nbsp;&nbsp;·&nbsp;&nbsp; P<sub>y</sub> = P · cos θ = N<small>P<sub>x</sub> = componente ao longo da rampa · N = força normal</small></div>
<p>Para empurrar a saca rampa acima com velocidade constante, é preciso vencer P<sub>x</sub> e o atrito, que vale μ·N:</p>
<div class="lveq">F = P · sen θ + μ · P · cos θ</div>
<p>Quanto menor a inclinação, menor o seno, e menor a força. Compare:</p>
[[fig:th=10|Com a rampa a 10°, a força cai para pouco mais de um terço do peso.]]
<h3>O preço da vantagem</h3>
<p>Se a força diminui, algo precisa aumentar: o <b>caminho</b>. Para subir à mesma altura com uma rampa menos inclinada, a saca percorre uma distância maior. Sem atrito, o trabalho realizado, força vezes distância, é exatamente igual ao trabalho de erguer a saca na vertical, m·g·h. As máquinas simples não criam energia: trocam força por distância.</p>
<p>[[exp:th=20,m=60,mu=0|Rampa ideal, sem atrito]] [[exp:th=20,m=60,mu=.4|Tábua áspera]]</p>
<div class="lva"><b>⚠ Atenção.</b> A força normal num plano inclinado <b>não é igual ao peso</b>: vale P·cos θ. E a rampa não economiza energia; ela diminui a força à custa de um caminho maior. Com atrito, gasta-se até um pouco mais de energia do que erguendo na vertical.</div>
<h3>Exemplo resolvido</h3>
<p>Uma saca de 60 kg é empurrada, com velocidade constante, por uma rampa de 30° até a carroceria, a 1,2 m de altura. Qual é a força com atrito μ = 0,2? Qual é o comprimento da rampa? Use g = 9,8 m/s², sen 30° = 0,5 e cos 30° ≈ 0,87.</p>
<p><b>Resolução:</b></p>
<ul><li>Peso: P = 60 · 9,8 = 588 N.</li><li>Componente ao longo da rampa: 588 · 0,5 = 294 N.</li><li>Normal: 588 · 0,87 ≈ 509 N; atrito: 0,2 · 509 ≈ 102 N.</li><li>Força: 294 + 102 ≈ <b>396 N</b>, contra 588 N para erguer na vertical.</li><li>Comprimento: L = 1,2 ÷ sen 30° = <b>2,4 m</b>.</li></ul>
<p>[[exp:th=30,m=60,mu=.2|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Uma tábua apoiada na carroceria vira rampa na hora de carregar o caminhão. As rampas de acessibilidade têm inclinação máxima de cerca de 8% pela norma brasileira, justamente para que a força necessária seja pequena. Ladeiras íngremes cansam o jumento e quem pedala.</p>
<div class="lvq"><b>💭 Para refletir.</b> As estradas que sobem a serra fazem muitas curvas em zigue-zague. Que relação isso tem com o plano inclinado?</div>
<div class="lvr"><b>Em resumo</b><ul><li>No plano inclinado, a parte do peso que puxa para baixo é P·sen θ e a normal é P·cos θ.</li><li>Força para subir com velocidade constante: P·sen θ + μ·P·cos θ.</li><li>A rampa diminui a força, mas aumenta a distância; sem atrito, o trabalho é o mesmo.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem traz rampas de acessibilidade, escorregadores, estradas de serra e esteiras, cobrando a decomposição do peso e a ideia de trabalho. Os vestibulares pedem planos inclinados com atrito e blocos ligados por fios.</p>`);

LV('roldanas',`<h3>Como tirar um balde pesado do fundo do poço?</h3>
<p>Puxar um balde cheio do fundo da cacimba cansa. Uma roldana presa no alto já ajuda, porque permite puxar a corda para baixo, usando o próprio peso do corpo. Mas a grande economia de força vem das <b>roldanas móveis</b>, que se deslocam junto com a carga.</p>
[[fig:|Balde de 40 kg puxado com uma roldana móvel: a força necessária é metade do peso.]]
<h3>Roldana fixa e roldana móvel</h3>
<p>A <b>roldana fixa</b> não diminui a força: apenas muda a sua direção. A <b>roldana móvel</b> fica pendurada na própria corda e sustenta a carga com dois trechos de corda, cada um suportando metade do peso. Associando várias roldanas móveis, a força se divide por dois a cada roldana:</p>
<div class="lveq">F = P / 2ⁿ<small>P = peso da carga · n = número de roldanas móveis</small></div>
<p>Com uma roldana móvel, a força cai à metade; com duas, a um quarto; com três, a um oitavo.</p>
[[fig:n=3|Com três roldanas móveis, a força necessária cai para um oitavo do peso, mas a corda puxada fica oito vezes mais longa.]]
<h3>Nada é de graça: a corda mais longa</h3>
<p>Para subir a carga 1 metro com uma roldana móvel, é preciso puxar 2 metros de corda; com duas, 4 metros. O comprimento de corda puxado é L = h·2ⁿ. O <b>trabalho</b>, força vezes distância, continua igual ao trabalho de erguer a carga diretamente: a roldana troca força por distância, sem economizar energia.</p>
<p>[[exp:m=40,n=0,h=8|Sem roldana móvel]] [[exp:m=40,n=2,h=8|Com duas roldanas móveis]]</p>
<div class="lva"><b>⚠ Atenção.</b> A roldana <b>fixa</b> não reduz a força. E nenhuma combinação de roldanas reduz o trabalho: se a força diminui, a corda puxada aumenta na mesma proporção.</div>
<h3>Exemplo resolvido</h3>
<p>Um balde com água tem 40 kg e está a 12 m de profundidade. Com duas roldanas móveis, qual é a força para subi-lo com velocidade constante? Quanta corda é puxada? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Peso: P = 40 · 9,8 = 392 N.</li><li>Força: F = 392 ÷ 2² = <b>98 N</b>, o esforço de segurar cerca de 10 kg.</li><li>Corda puxada: 12 · 4 = <b>48 m</b>.</li><li>Trabalho: 98 · 48 ≈ 4 700 J, igual a 392 · 12 ≈ 4 700 J.</li></ul>
<p>[[exp:m=40,n=2,h=12|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Na cacimba e no poço amazonas, a carretilha com corda é usada há séculos. Em obras, talhas com várias roldanas sobem material para a laje, e guinchos e guindastes usam o mesmo princípio com cabos de aço.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que, mesmo sem reduzir a força, a roldana fixa torna o trabalho mais confortável para quem puxa?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Roldana fixa: muda a direção da força, sem reduzi-la.</li><li>Cada roldana móvel divide a força por 2: F = P/2ⁿ.</li><li>A corda puxada aumenta na mesma proporção: L = h·2ⁿ.</li><li>O trabalho não muda.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra associações de roldanas, talhas e guinchos, pedindo a força necessária ou o comprimento de corda. Os vestibulares combinam roldanas com equilíbrio de forças e trabalho.</p>`);

LV('alavanca',`<h3>Como uma pessoa move uma pedra que não conseguiria levantar?</h3>
<p>Limpar o roçado exige tirar pedras pesadas. Com uma barra comprida apoiada num toco, uma pessoa consegue mover uma pedra que sozinha nunca ergueria. "Deem-me uma alavanca e um ponto de apoio, e moverei o mundo", teria dito Arquimedes. O segredo está no <b>momento</b> das forças.</p>
[[fig:|Pedra de 150 kg a 0,3 m do apoio, com a mão a 1,5 m: a força necessária equivale a segurar uns 30 kg.]]
<h3>Momento de uma força</h3>
<p>A capacidade de uma força de fazer algo girar depende da força e da distância até o ponto de apoio. Essa grandeza é o <b>momento</b> (ou torque):</p>
<div class="lveq">M = F · d<small>F = força (N) · d = distância até o apoio, o "braço" (m)</small></div>
<h3>A condição de equilíbrio</h3>
<p>A alavanca fica em equilíbrio quando o momento da força aplicada iguala o momento do peso da pedra:</p>
<div class="lveq">F · d<sub>mão</sub> = P · d<sub>pedra</sub></div>
<p>Quanto maior o braço da mão em relação ao braço da pedra, menor a força. Dobrando o comprimento do lado da mão, a força cai à metade:</p>
[[fig:dp=3|Com a mão a 3 m do apoio, a força cai à metade da Figura 1.]]
<p>Aproximar o apoio da pedra tem o mesmo efeito:</p>
<p>[[exp:m=150,dr=.5,dp=1.5|Apoio longe da pedra]] [[exp:m=150,dr=.15,dp=1.5|Apoio perto da pedra]]</p>
<h3>O preço: um deslocamento maior</h3>
<p>Como em toda máquina simples, a alavanca troca força por distância. Se o braço da mão é cinco vezes maior, a mão precisa descer cinco vezes mais do que a pedra sobe. O trabalho realizado pela mão é igual ao trabalho sobre a pedra.</p>
<div class="lva"><b>⚠ Atenção.</b> O momento usa a distância <b>até o ponto de apoio</b>, e não o comprimento total da barra. E a alavanca não cria energia: reduz a força à custa de um deslocamento maior.</div>
<h3>Exemplo resolvido</h3>
<p>Para levantar uma pedra de 120 kg, um agricultor apoia uma barra num toco. A pedra fica a 0,4 m do apoio e ele empurra a 2,0 m. Qual é a força mínima? Se a mão descer 50 cm, quanto a pedra sobe? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Peso: P = 120 · 9,8 = 1 176 N.</li><li>Equilíbrio: F · 2,0 = 1 176 · 0,4 ⇒ F ≈ <b>235 N</b>, como segurar uns 24 kg.</li><li>Deslocamento: a pedra sobe 50 · (0,4 ÷ 2,0) = <b>10 cm</b>.</li><li>Trabalhos: 235 · 0,5 ≈ 118 J (mão) e 1 176 · 0,1 ≈ 118 J (pedra).</li></ul>
<p>[[exp:m=120,dr=.4,dp=2|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Pé de cabra, cavadeira usada para arrancar toco, carrinho de mão, tesoura de poda, alicate e a balança romana das feiras são alavancas. Quem carrega dois baldes num pau sobre o ombro também faz equilíbrio de momentos: o ombro deve ficar mais perto do balde mais pesado.</p>
<div class="lvq"><b>💭 Para refletir.</b> No carrinho de mão, é mais fácil levantar a carga quando ela está perto da roda ou perto dos braços? Por quê?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Momento: M = F·d, com d medido até o apoio.</li><li>Equilíbrio: F·d<sub>mão</sub> = P·d<sub>pedra</sub>.</li><li>Braço maior, força menor, mas deslocamento maior.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra alavancas no corpo humano (antebraço, pé), em ferramentas e em balanças, muitas vezes pedindo a classificação em interfixa, inter-resistente e interpotente. Os vestibulares pedem equilíbrio de corpos extensos, como gangorras e vigas apoiadas.</p>`);

LV('bate-estaca',`<h3>Quanta força tem a pancada do bate-estaca?</h3>
<p>Para fincar os mourões da cerca, um peso é erguido e solto sobre a estaca. A cada pancada, ela afunda alguns centímetros no chão. O bate-estaca é um ótimo exemplo de como a <b>energia</b> se transforma e de como uma força enorme pode surgir quando a energia é entregue numa distância muito curta.</p>
[[fig:|Peso de 60 kg solto de 1,5 m de altura, com a estaca afundando 5 cm: a força média da pancada passa de 17 000 N.]]
<h3>De energia potencial a energia cinética</h3>
<p>Ao erguer o peso a uma altura h, armazenamos nele <b>energia potencial gravitacional</b>. Durante a queda, essa energia se transforma em <b>energia cinética</b>, a energia do movimento:</p>
<div class="lveq">E<sub>p</sub> = m · g · h &nbsp;&nbsp;→&nbsp;&nbsp; E<sub>c</sub> = m · v² / 2 &nbsp;&nbsp;⇒&nbsp;&nbsp; v = √(2 · g · h)</div>
<p>Pelo princípio da <b>conservação da energia mecânica</b>, desprezando o atrito com o ar, toda a energia potencial vira cinética no momento do impacto.</p>
<h3>A força média do golpe</h3>
<p>No impacto, o peso para em poucos centímetros, e sua energia é gasta para empurrar a estaca contra o solo. O trabalho da força média ao longo do afundamento d é igual à energia entregue:</p>
<div class="lveq">F<sub>média</sub> · d = m · g · h &nbsp;&nbsp;⇒&nbsp;&nbsp; F<sub>média</sub> = m·g·h / d</div>
<p>Como d é pequeno, a força é enorme. E quanto mais duro o solo, menor o afundamento e maior a força:</p>
[[fig:d=1|Num solo duro, a estaca afunda só 1 cm: a força média fica cinco vezes maior.]]
<p>Erguer o peso ao dobro da altura dobra a energia de cada golpe:</p>
<p>[[exp:m=60,h=1.5,d=5|Altura de 1,5 m]] [[exp:m=60,h=3,d=5|Altura de 3 m]]</p>
<div class="lva"><b>⚠ Atenção.</b> A força do golpe <b>não é o peso</b> do bloco: é muito maior, porque a energia é entregue numa distância curta. A mesma ideia, ao contrário, explica o airbag e o colchão de ar: aumentando a distância de parada, a força diminui.</div>
<h3>Exemplo resolvido</h3>
<p>Um bate-estaca solta um peso de 80 kg de 2,0 m de altura e a estaca afunda 4 cm. Qual é a velocidade no impacto e a força média sobre a estaca? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Energia potencial: E = 80 · 9,8 · 2,0 = 1 568 J.</li><li>Velocidade no impacto: v = √(2 · 9,8 · 2,0) ≈ <b>6,3 m/s</b>.</li><li>Força média: F = 1 568 ÷ 0,04 ≈ <b>39 000 N</b>, cerca de 50 vezes o peso do bloco (784 N).</li></ul>
<p>[[exp:m=80,h=2,d=4|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Fazer cerca com estacas de sabiá ou aroeira exige firmá-las bem no chão. O bate-estaca manual, um peso que sobe e desce dentro de um tubo, ou a marreta fazem esse serviço. Na construção de casas e galpões, bate-estacas mecânicos fincam estacas de concreto para as fundações.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que é mais seguro cair numa caixa de areia do que no cimento, se a altura e a energia são as mesmas?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Energia potencial: m·g·h; na queda, vira energia cinética: m·v²/2.</li><li>Velocidade no impacto: v = √(2gh).</li><li>Força média = energia ÷ distância de parada: distância curta, força grande.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem explora a conservação da energia em quedas, usinas hidrelétricas, montanhas-russas e dispositivos de segurança como airbag e capacete. Os vestibulares relacionam trabalho, energia e força média em colisões.</p>`);

LV('ladeira',`<h3>Para onde vai a energia na descida?</h3>
<p>Solta no alto da ladeira, a carroça desce cada vez mais depressa, sem que ninguém a empurre. De onde vem essa velocidade? E por que, numa estrada de terra, ela chega lá embaixo mais devagar do que no asfalto? A resposta está num dos princípios mais importantes da Física: a <b>conservação da energia</b>.</p>
[[fig:|Carroça de 300 kg descendo uma ladeira de 8 m de desnível no asfalto: chega ao pé da ladeira a mais de 40 km/h.]]
<h3>Energia potencial e energia cinética</h3>
<p>No alto da ladeira, a carroça tem <b>energia potencial gravitacional</b>, que depende da altura. Ao descer, essa energia se transforma em <b>energia cinética</b>, a energia do movimento:</p>
<div class="lveq">E<sub>p</sub> = m · g · h &nbsp;&nbsp;·&nbsp;&nbsp; E<sub>c</sub> = m · v² / 2</div>
<p>Se não houvesse atrito, toda a energia potencial viraria cinética, e a velocidade no pé da ladeira seria v = √(2gh). Repare que a massa se cancela: sem atrito, uma carroça vazia e uma carregada chegariam com a mesma velocidade. O que importa é a altura:</p>
[[fig:h=16|Com o dobro do desnível, a carroça chega bem mais rápido, numa velocidade perigosa.]]
<h3>A energia que "some"</h3>
<p>Na prática, parte da energia é transformada em <b>calor e som</b> pelo atrito das rodas, dos eixos e do ar. Essa energia não desaparece: ela é dissipada, e a energia mecânica final fica menor que a inicial. Quanto mais áspera a estrada, maior a perda e menor a velocidade final:</p>
<p>[[exp:h=8,m=300,mu=0|Sem atrito (ideal)]] [[exp:h=8,m=300,mu=.12|Estrada de terra]]</p>
<div class="lva"><b>⚠ Atenção.</b> A energia <b>nunca é destruída</b>: no atrito, ela se transforma em formas menos aproveitáveis, como calor. E a velocidade final, sem atrito, não depende da massa nem do formato da ladeira, apenas do desnível.</div>
<h3>Exemplo resolvido</h3>
<p>Uma carroça de 300 kg desce, a partir do repouso, uma ladeira de 5 m de desnível. Qual seria a velocidade no pé da ladeira sem atrito? Se ela chega a 6 m/s, quanta energia se dissipou? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Sem atrito: v = √(2 · 9,8 · 5) ≈ <b>9,9 m/s</b> (cerca de 36 km/h).</li><li>Energia inicial: 300 · 9,8 · 5 = 14 700 J.</li><li>Energia final real: 300 · 6² / 2 = 5 400 J.</li><li>Dissipada: 14 700 − 5 400 = <b>9 300 J</b>, cerca de 63% da energia inicial.</li></ul>
<p>[[exp:h=5,m=300,mu=0|Conferir: 5 m sem atrito]]</p>
<h3>No dia a dia do campo</h3>
<p>Quem desce ladeira de carroça ou de bicicleta sente a velocidade aumentar sozinha: é energia potencial virando cinética. Os freios transformam essa energia em calor, e por isso as lonas esquentam. As áreas de escape das estradas de serra usam areia fofa para dissipar a energia de caminhões sem freio.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que os caminhões descem a serra com marcha reduzida, em vez de usar só o freio?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Na descida, a energia potencial (m·g·h) vira energia cinética (m·v²/2).</li><li>Sem atrito, v = √(2gh), independentemente da massa.</li><li>Com atrito, parte da energia é dissipada como calor e som.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra conservação e dissipação de energia em montanhas-russas, skates, escorregadores, freios e usinas. Os vestibulares pedem o cálculo da energia dissipada e da velocidade em diferentes pontos de uma trajetória.</p>`);

LV('roda-dagua',`<h3>Quantas casas a sangria do açude pode iluminar?</h3>
<p>Nos anos de chuva boa, o açude sangra e a água desce o sangradouro com força. Uma pequena turbina instalada nessa queda pode transformar o movimento da água em eletricidade para o sítio. É o mesmo princípio das grandes hidrelétricas, em escala reduzida.</p>
[[fig:|Vazão de 50 L/s numa queda de 6 m, com turbina de 70% de rendimento: cerca de 2 kW, o suficiente para umas 10 casas.]]
<h3>A energia da água que cai</h3>
<p>A cada segundo, uma certa massa de água desce uma altura h, transformando energia potencial gravitacional em energia cinética, que a turbina converte em energia elétrica. A <b>potência</b> é a energia transformada por segundo. Para uma vazão Q (em m³/s) de água, com densidade ρ = 1 000 kg/m³:</p>
<div class="lveq">P = η · ρ · Q · g · h<small>η = rendimento da turbina · Q = vazão (m³/s; 1 L/s = 0,001 m³/s) · h = altura da queda (m)</small></div>
<p>A potência é proporcional à vazão e à altura: dobrar qualquer uma delas dobra a energia gerada. Quando a vazão diminui no fim da quadra chuvosa, a geração cai junto:</p>
[[fig:Q=10|Com a vazão reduzida a 10 L/s, a potência cai a um quinto e atende apenas duas casas.]]
<h3>Rendimento: nem toda energia vira eletricidade</h3>
<p>Nenhuma máquina aproveita 100% da energia que recebe. Parte se perde por atrito e aquecimento na turbina e no gerador. O <b>rendimento</b> η é a fração aproveitada: uma turbina de 70% transforma 70% da energia da água em eletricidade.</p>
<p>[[exp:Q=50,h=6,e=50|Turbina de 50%]] [[exp:Q=50,h=6,e=85|Turbina de 85%]]</p>
<div class="lva"><b>⚠ Atenção.</b> Não confunda <b>potência</b> (watt, energia por segundo) com <b>energia</b> (joule ou kWh). A conta de luz cobra energia: kWh = potência em kW × tempo em horas.</div>
<h3>Exemplo resolvido</h3>
<p>A sangria de um açude tem vazão de 100 L/s e queda de 8 m. Uma microusina com 75% de rendimento é instalada. Quantas casas com consumo de 150 kWh por mês ela abastece? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Vazão: Q = 100 L/s = 0,1 m³/s.</li><li>Potência: P = 0,75 · 1 000 · 0,1 · 9,8 · 8 ≈ <b>5 900 W</b> (5,9 kW).</li><li>Energia em 30 dias: 5,88 kW · 24 h · 30 ≈ 4 230 kWh.</li><li>Casas: 4 230 ÷ 150 ≈ <b>28 casas</b>, desde que a sangria corra o mês inteiro.</li></ul>
<p>[[exp:Q=100,h=8,e=75|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>No Ceará, os açudes só sangram nos anos de boas chuvas, por isso microusinas no semiárido têm geração irregular. O Brasil tem uma das matrizes elétricas mais renováveis do mundo graças às hidrelétricas, mas as secas obrigam a ligar termelétricas, mais caras e poluentes, e encarecem a conta de luz.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que uma hidrelétrica numa serra, com grande queda, pode gerar muita energia mesmo com pouca vazão, enquanto uma no rio da planície precisa de muita água?</div>
<div class="lvr"><b>Em resumo</b><ul><li>A hidrelétrica transforma energia potencial da água em energia elétrica.</li><li>Potência: P = η·ρ·Q·g·h, proporcional à vazão e à altura.</li><li>Energia = potência × tempo (kWh).</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a potência de usinas como Itaipu e Belo Monte, o rendimento e os impactos ambientais das hidrelétricas. Os vestibulares pedem cálculos de potência a partir da vazão e da altura de queda.</p>`);

LV('catavento',`<h3>Quanta água o cata-vento consegue puxar?</h3>
<p>O cata-vento de ferro é um velho conhecido do sertão: com vento constante, ele bombeia água do poço o dia inteiro, sem gastar eletricidade nem combustível. A energia vem do movimento do ar, e o quanto ele rende depende muito do tamanho das pás e, principalmente, da força do vento.</p>
[[fig:|Cata-vento de 3 m de diâmetro com vento de 6 m/s e rendimento de 25%: cerca de 230 W de potência útil.]]
<h3>A potência do vento</h3>
<p>O vento é ar em movimento, e todo corpo em movimento tem energia cinética. A potência disponível no vento que atravessa a área A varrida pelas pás é:</p>
<div class="lveq">P = ½ · ρ · A · v³ · η<small>ρ = densidade do ar ≈ 1,2 kg/m³ · A = π·r² · v = velocidade do vento · η = rendimento</small></div>
<p>O detalhe mais importante é o <b>cubo da velocidade</b>. Se o vento dobra de velocidade, a potência fica <b>oito vezes maior</b>: chega o dobro de ar por segundo, e cada porção de ar traz quatro vezes mais energia.</p>
[[fig:v=12|Com o vento a 12 m/s, o dobro da Figura 1, a potência fica oito vezes maior.]]
<h3>O tamanho das pás</h3>
<p>A área varrida é A = π·r². Dobrando o diâmetro das pás, a área e a potência ficam quatro vezes maiores. Por isso os aerogeradores modernos têm pás enormes, com mais de 50 metros.</p>
<p>[[exp:v=6,d=2,e=25|Pás de 2 m]] [[exp:v=6,d=4,e=25|Pás de 4 m]]</p>
<div class="lva"><b>⚠ Atenção.</b> A potência cresce com o <b>cubo</b> da velocidade do vento, não com o quadrado. E nenhum cata-vento aproveita toda a energia do vento: pelo limite de Betz, no máximo cerca de 59%.</div>
<h3>Exemplo resolvido</h3>
<p>Um cata-vento tem pás de 4 m de diâmetro, rendimento de 30% e vento de 6 m/s. Qual é a potência útil? Quantos litros por hora ele eleva a 15 m de altura? Use ρ = 1,2 kg/m³ e g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Área: A = π · 2² ≈ 12,6 m².</li><li>Potência do vento: 0,5 · 1,2 · 12,6 · 6³ ≈ 1 630 W.</li><li>Potência útil: 0,30 · 1 630 ≈ <b>490 W</b>.</li><li>Água elevada: 490 ÷ (9,8 · 15) ≈ 3,3 kg por segundo, cerca de <b>12 000 litros por hora</b>.</li></ul>
<p>[[exp:v=6,d=4,e=30|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>O cata-vento de ferro, com uma cauda que o vira para o vento, ainda puxa água de poços profundos em fazendas sem energia elétrica. No litoral do Ceará e nas serras, os parques eólicos fizeram do estado um dos grandes produtores de energia eólica do Brasil, aproveitando ventos fortes e constantes.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que os aerogeradores são instalados em torres altas e no alto das serras, e não perto do chão?</div>
<div class="lvr"><b>Em resumo</b><ul><li>A energia eólica vem da energia cinética do ar em movimento.</li><li>Potência: P = ½·ρ·A·v³·η.</li><li>Dobrar o vento multiplica a potência por 8; dobrar o diâmetro, por 4.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra energia eólica na matriz energética brasileira, suas vantagens e impactos, e a relação entre velocidade do vento e potência. Os vestibulares pedem cálculos com a fórmula da potência do vento.</p>`);

LV('bomba-solar',`<h3>Quantos litros o sol consegue bombear por dia?</h3>
<p>No sertão, o sol forte pode encher a cisterna. As placas fotovoltaicas transformam a luz em eletricidade, que move uma bomba, que eleva a água do poço até a caixa no alto. Para saber quanta água sai por dia, seguimos o caminho da energia: do sol à placa, da placa à bomba, da bomba à água.</p>
[[fig:|Três placas de 550 W, 5,5 horas de sol pleno e bomba de 40% elevando a água a 25 m: mais de 40 mil litros por dia.]]
<h3>Da luz à eletricidade</h3>
<p>Cada placa tem uma potência nominal, como 550 W, que ela fornece sob sol pleno. A energia gerada no dia depende das <b>horas de sol pleno</b>, um número médio que no sertão cearense fica entre 5 e 6 horas, descontadas as perdas de cabos e do controlador (cerca de 20%):</p>
<div class="lveq">E = n · P<sub>placa</sub> · horas de sol · 0,8<small>em kWh; 1 kWh = 3,6 milhões de joules</small></div>
<h3>Da eletricidade à água elevada</h3>
<p>A bomba aproveita apenas uma parte dessa energia, dada pelo seu rendimento η. A energia útil eleva a água, ganhando energia potencial m·g·H. Assim, a massa de água bombeada por dia é:</p>
<div class="lveq">m = η · E / (g · H)<small>1 litro de água ≈ 1 kg · H = altura de bombeamento (m)</small></div>
<p>Quanto mais alto for preciso elevar a água, menos litros se consegue com a mesma energia: a quantidade é inversamente proporcional à altura.</p>
[[fig:H=60|Com a caixa a 60 m de altura, a mesma energia eleva menos da metade da água.]]
<p>[[exp:n=1,hsp=5.5,H=25,eta=40|Uma placa]] [[exp:n=6,hsp=5.5,H=25,eta=40|Seis placas]]</p>
<div class="lva"><b>⚠ Atenção.</b> A potência da placa, em watts, <b>não é</b> a energia do dia: é preciso multiplicar pelas horas de sol. E converta kWh para joules (× 3 600 000) antes de usar m·g·H.</div>
<h3>Exemplo resolvido</h3>
<p>Duas placas de 550 W recebem 5 h de sol pleno por dia e alimentam uma bomba de rendimento 30%. Considerando 20% de perdas elétricas, quantos litros por dia ela eleva até uma caixa 20 m acima do poço? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Energia elétrica: 2 · 0,55 kW · 5 h · 0,8 = 4,4 kWh = 4,4 · 3,6·10⁶ ≈ 1,58·10⁷ J.</li><li>Energia útil: 0,30 · 1,58·10⁷ ≈ 4,75·10⁶ J.</li><li>Massa elevada: 4,75·10⁶ ÷ (9,8 · 20) ≈ 24 000 kg, ou seja, cerca de <b>24 000 litros por dia</b>.</li></ul>
<p>[[exp:n=2,hsp=5,H=20,eta=30|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Bombas solares abastecem bebedouros de gado, cisternas e irrigação em lugares sem rede elétrica. Para dimensionar o sistema, o técnico considera a altura de bombeamento, o consumo diário de água e as horas de sol da região. Com sol abundante, o semiárido tem um grande potencial para essa tecnologia.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que, num sistema de bombeamento solar, é comum guardar a energia como água na caixa elevada, em vez de usar baterias?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Energia do dia = potência das placas × horas de sol × perdas.</li><li>A bomba transforma parte dessa energia em energia potencial da água.</li><li>Litros por dia = η·E/(g·H): quanto mais alto, menos água.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra energia solar fotovoltaica e térmica, rendimento e conversões entre kWh e joules. Os vestibulares combinam potência elétrica, rendimento e energia potencial gravitacional.</p>`);

LV('ovo-no-capim',`<h3>Por que o ovo que cai no capim não quebra?</h3>
<p>Um ovo escorrega do ninho e cai. Se bater no cimento, quebra; se cair num monte de capim ou palha, muitas vezes sai inteiro. A altura é a mesma, a velocidade de chegada é a mesma. O que muda é o <b>tempo</b> que o ovo leva para parar, e esse tempo decide o tamanho da força sobre a casca.</p>
[[fig:h=1,dt=.002|Ovo caindo de 1 m sobre o cimento: ele para em 2 milésimos de segundo e a força passa de 100 N. Quebra.]]
<h3>Quantidade de movimento</h3>
<p>Todo corpo em movimento tem uma <b>quantidade de movimento</b> (ou momento linear), que combina massa e velocidade:</p>
<div class="lveq">Q = m · v<small>m = massa (kg) · v = velocidade (m/s) · unidade: kg·m/s</small></div>
<p>Para fazer o ovo parar, é preciso retirar toda a sua quantidade de movimento. Quem faz isso é a força do chão sobre o ovo.</p>
<h3>Impulso: força e tempo</h3>
<p>A variação da quantidade de movimento é igual ao <b>impulso</b> da força, que é a força média multiplicada pelo tempo de atuação:</p>
<div class="lveq">F<sub>média</sub> · Δt = ΔQ &nbsp;&nbsp;⇒&nbsp;&nbsp; F<sub>média</sub> = ΔQ / Δt</div>
<p>A variação ΔQ é a mesma no cimento e no capim, porque o ovo chega com a mesma velocidade e para nos dois casos. O que muda é Δt: o capim cede, e o ovo leva muito mais tempo para parar. Com um tempo 25 vezes maior, a força fica 25 vezes menor:</p>
[[fig:h=1,dt=.05|A mesma queda sobre capim e palha: o tempo de parada é 25 vezes maior e a força cai para cerca de 5 N. O ovo aguenta.]]
<p>[[exp:h=1.2,dt=.002|Cimento]] [[exp:h=1.2,dt=.012|Terra fofa]] [[exp:h=1.2,dt=.05|Capim e palha]]</p>
<div class="lva"><b>⚠ Atenção.</b> O capim não diminui a quantidade de movimento que o ovo perde: diminui a <b>força</b>, porque aumenta o tempo da colisão. É o princípio do airbag, do capacete e do colchão de ar dos bombeiros.</div>
<h3>Exemplo resolvido</h3>
<p>Um ovo de 60 g cai de 1,2 m. Qual é sua quantidade de movimento ao chegar ao chão? Qual é a força média se ele parar em 0,002 s (cimento) ou em 0,05 s (capim)? Use g = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Velocidade no impacto: v = √(2 · 9,8 · 1,2) ≈ 4,85 m/s.</li><li>Quantidade de movimento: Q = 0,06 · 4,85 ≈ 0,29 kg·m/s.</li><li>Cimento: F = 0,29 ÷ 0,002 ≈ <b>145 N</b>, como apoiar 15 kg sobre a casca.</li><li>Capim: F = 0,29 ÷ 0,05 ≈ <b>5,8 N</b>, 25 vezes menos.</li></ul>
<h3>No dia a dia do campo</h3>
<p>Quem trabalha com ovos usa palha e caixas de papelão; quem pula do muro dobra os joelhos ao tocar o chão; o goleiro puxa a bola para junto do corpo. Em todos os casos, aumentar o tempo de parada reduz a força. Na moto, a espuma do capacete faz o mesmo pela cabeça do piloto.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que os carros modernos são feitos para amassar na frente numa batida, em vez de serem totalmente rígidos?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Quantidade de movimento: Q = m·v.</li><li>Impulso: F·Δt = ΔQ.</li><li>Para a mesma variação de Q, aumentar o tempo de parada diminui a força.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra impulso e quantidade de movimento em airbags, capacetes, cintos de segurança, barreiras de pneus e esportes. Os vestibulares pedem o cálculo da força média em colisões e a interpretação de gráficos de força × tempo.</p>`);

LV('carrinho-de-mao',`<h3>O que acontece quando dois carrinhos de mão se chocam?</h3>
<p>Na roça, um carrinho de mão cheio de esterco desce o caminho e bate num outro que estava parado. Às vezes os dois ficam engatados e seguem juntos; às vezes batem e se separam. Em qualquer caso, há uma grandeza que se mantém igual antes e depois da batida: a <b>quantidade de movimento total</b>.</p>
[[fig:|Carrinho de 80 kg a 2 m/s engata num carrinho parado de 40 kg: os dois seguem juntos a cerca de 1,3 m/s.]]
<h3>A conservação da quantidade de movimento</h3>
<p>Durante a batida, os carrinhos trocam forças muito intensas, mas essas forças são internas ao sistema: pela terceira lei de Newton, o que um carrinho empurra, o outro devolve. Se as forças externas forem desprezíveis, a quantidade de movimento total se conserva:</p>
<div class="lveq">m₁·v₁ + m₂·v₂ = m₁·v₁' + m₂·v₂'<small>valores antes (sem apóstrofo) e depois (com apóstrofo) da colisão</small></div>
<h3>Colisões elásticas e inelásticas</h3>
<p>A quantidade de movimento sempre se conserva numa colisão, mas a <b>energia cinética</b> nem sempre. Quando os corpos ficam grudados, a colisão é <b>perfeitamente inelástica</b>: a perda de energia cinética é máxima, e ela vira calor, som e deformação. Quando os corpos se separam sem perder energia cinética, a colisão é <b>elástica</b>.</p>
[[fig:el=1|Os mesmos carrinhos numa batida elástica: o carrinho parado sai disparado e o que vinha continua mais devagar.]]
<p>[[exp:m1=40,v1=2,m2=40,el=1|Massas iguais, batida elástica]] [[exp:m1=120,v1=2,m2=20,el=0|Carrinho pesado contra um leve]]</p>
<p>Na batida elástica entre massas iguais, os carrinhos trocam de velocidade: o que vinha para, e o parado sai com a velocidade do primeiro.</p>
<div class="lva"><b>⚠ Atenção.</b> Em toda colisão a quantidade de movimento total se conserva, mas a energia cinética só se conserva nas colisões elásticas. E lembre-se de que velocidade e quantidade de movimento são vetores: o sentido importa.</div>
<h3>Exemplo resolvido</h3>
<p>Um carrinho de mão de 60 kg a 2 m/s bate e engata num outro de 40 kg parado. Com que velocidade seguem? Quanta energia cinética se perde?</p>
<p><b>Resolução:</b></p>
<ul><li>Antes: Q = 60 · 2 + 40 · 0 = 120 kg·m/s.</li><li>Depois, juntos: (60 + 40)·v' = 120 ⇒ v' = <b>1,2 m/s</b>.</li><li>Energia antes: 60 · 2² / 2 = 120 J. Depois: 100 · 1,2² / 2 = 72 J.</li><li>Perda: 120 − 72 = <b>48 J</b> (40%), transformados em calor, som e deformação.</li></ul>
<p>[[exp:m1=60,v1=2,m2=40,el=0|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Carrinhos, carroças e animais esbarram uns nos outros na roça; no futebol de várzea, o choque entre jogadores segue as mesmas regras. Quem pula de uma canoa para a margem empurra a canoa para trás: se ela for leve, recua bastante, e a pessoa pode cair na água.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma espingarda dá um "coice" no ombro de quem atira. Como a conservação da quantidade de movimento explica isso?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Sem forças externas, a quantidade de movimento total se conserva em qualquer colisão.</li><li>Colisão perfeitamente inelástica: os corpos seguem juntos e a perda de energia cinética é máxima.</li><li>Colisão elástica: a energia cinética também se conserva.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra conservação da quantidade de movimento em colisões de veículos, perícia de acidentes, foguetes e recuo de armas. Os vestibulares pedem colisões unidimensionais, coeficiente de restituição e explosões.</p>`);

LV('saca-em-outro-planeta',`<h3>Quanto pesaria a saca de milho em outro planeta?</h3>
<p>Uma saca de milho tem 60 kg. Na Terra, carregá-la nas costas já cansa. Mas num planeta diferente ela pesaria mais ou menos? Para responder, precisamos distinguir duas grandezas que no dia a dia confundimos: <b>massa</b> e <b>peso</b>, e entender a <b>lei da gravitação universal</b>.</p>
[[fig:|Saca de 60 kg na Terra: peso de cerca de 590 N.]]
<h3>Massa e peso não são a mesma coisa</h3>
<p>A <b>massa</b> mede a quantidade de matéria e a inércia de um corpo; é medida em quilogramas e é a mesma em qualquer lugar. O <b>peso</b> é a força com que um planeta atrai o corpo; é medido em newtons e depende do lugar:</p>
<div class="lveq">P = m · g<small>m = massa (kg) · g = aceleração da gravidade do local (m/s²)</small></div>
<h3>De onde vem o valor de g</h3>
<p>Pela lei da gravitação universal de Newton, dois corpos se atraem com uma força proporcional às massas e inversamente proporcional ao quadrado da distância. Na superfície de um planeta de massa M e raio R, isso resulta em:</p>
<div class="lveq">g = G · M / R²<small>G = constante da gravitação universal ≈ 6,67·10⁻¹¹ N·m²/kg²</small></div>
<p>Assim, um planeta com mais massa tem gravidade maior, mas um planeta maior, com raio maior, tem gravidade menor na superfície, porque estamos mais longe do seu centro. O efeito do raio pesa mais, porque aparece ao quadrado:</p>
[[fig:M=2,R=2|Num planeta com o dobro da massa e o dobro do raio da Terra, a gravidade é a metade, e a saca pesa a metade.]]
<p>[[exp:M=1,R=.5,m=60|Mesma massa da Terra, metade do raio]] [[exp:M=10,R=3,m=60|Dez vezes a massa, triplo do raio]]</p>
<div class="lva"><b>⚠ Atenção.</b> A massa da saca é <b>60 kg em qualquer planeta</b>; o que muda é o peso. Dizer "pesa 60 kg" é um hábito do cotidiano; na Física, o correto é "tem massa de 60 kg" e "pesa cerca de 590 N" na Terra.</div>
<h3>Exemplo resolvido</h3>
<p>Num planeta com o dobro da massa e o dobro do raio da Terra, quanto vale g? Qual é a massa e o peso de uma saca de 50 kg lá? Use g<sub>Terra</sub> = 9,8 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>g = G·M/R²: com M × 2 e R × 2, g fica 2 ÷ 2² = 1/2 do valor da Terra, ou seja, <b>4,9 m/s²</b>.</li><li>Massa: continua <b>50 kg</b>.</li><li>Peso: P = 50 · 4,9 = <b>245 N</b>, metade dos 490 N que teria na Terra.</li></ul>
<p>[[exp:M=2,R=2,m=50|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>A balança de mola da feira mede o peso, mas é calibrada para mostrar quilogramas na Terra; em outro planeta, mostraria um número errado. Já a balança de pratos, que compara com pesos padrão, continuaria certa, porque os dois lados seriam atraídos da mesma forma.</p>
<div class="lvq"><b>💭 Para refletir.</b> Na Lua, um astronauta salta muito mais alto do que na Terra. A massa dele mudou? O que mudou?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Massa (kg) é a mesma em qualquer lugar; peso (N) depende da gravidade local.</li><li>P = m·g e g = G·M/R².</li><li>Dobrar o raio do planeta divide g por quatro; dobrar a massa dobra g.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a diferença entre massa e peso, a gravidade em outros astros e a lei da gravitação em satélites e marés. Os vestibulares pedem proporções com G·M/R² e a variação de g com a altitude.</p>`);

LV('parabolica-satelite',`<h3>Por que a antena parabólica nunca precisa se mexer?</h3>
<p>A antena parabólica do sítio fica apontada sempre para o mesmo ponto do céu, dia e noite. Isso só funciona porque o satélite com o qual ela se comunica parece parado no céu. Na verdade, ele se move a mais de 11 000 km/h; a explicação está nas leis da <b>gravitação</b> e no movimento dos satélites.</p>
[[fig:|Satélite a 20 000 km de altitude: ele dá uma volta na Terra em cerca de 12 horas e, visto do chão, se desloca no céu.]]
<h3>Por que o satélite não cai?</h3>
<p>O satélite está, de fato, caindo o tempo todo em direção à Terra, puxado pela gravidade. Mas ele também se move muito rápido para o lado. Enquanto cai, a superfície da Terra, que é curva, "foge" por baixo dele. O resultado é uma <b>órbita</b>: a gravidade faz o papel de força centrípeta. Igualando as duas, obtemos a velocidade orbital:</p>
<div class="lveq">G·M·m / r² = m·v² / r &nbsp;&nbsp;⇒&nbsp;&nbsp; v = √(G·M / r)<small>r = distância ao centro da Terra (raio da Terra + altitude)</small></div>
<p>Quanto mais alto o satélite, menor sua velocidade e maior o caminho a percorrer, então mais tempo ele leva para dar uma volta. Essa relação é a <b>terceira lei de Kepler</b>:</p>
<div class="lveq">T² / r³ = constante</div>
<h3>A órbita geoestacionária</h3>
<p>Existe uma altitude especial, cerca de <b>35 800 km</b> acima do equador, em que o satélite leva exatamente um dia para dar uma volta, o mesmo tempo que a Terra leva para girar em torno do seu eixo. Girando junto com a Terra, ele parece parado para quem está no chão: é o satélite <b>geoestacionário</b>.</p>
[[fig:h=35800|A cerca de 35 800 km de altitude, o período é de 24 horas: o satélite acompanha a rotação da Terra e parece parado no céu.]]
<p>[[exp:h=400|Órbita baixa (400 km, como a Estação Espacial)]] [[exp:h=35800|Órbita geoestacionária]]</p>
<div class="lva"><b>⚠ Atenção.</b> Um satélite em órbita <b>não está livre da gravidade</b>: é justamente ela que o mantém em órbita. E a velocidade orbital não depende da massa do satélite, apenas da distância ao centro da Terra.</div>
<h3>Exemplo resolvido</h3>
<p>Um satélite A orbita a uma distância r do centro da Terra com período de 3 h. Um satélite B orbita a 4r. Qual é o período de B? Qual é a razão entre as velocidades?</p>
<p><b>Resolução:</b></p>
<ul><li>Kepler: T<sub>B</sub>² / T<sub>A</sub>² = (r<sub>B</sub>/r<sub>A</sub>)³ = 4³ = 64.</li><li>T<sub>B</sub> / T<sub>A</sub> = √64 = 8 ⇒ T<sub>B</sub> = <b>24 h</b>: se estiver sobre o equador, é geoestacionário.</li><li>Velocidades: v ∝ 1/√r ⇒ v<sub>B</sub>/v<sub>A</sub> = 1/√4 = <b>1/2</b>.</li></ul>
<p><b>Interpretação:</b> o satélite mais alto anda com metade da velocidade numa órbita quatro vezes maior; por isso leva oito vezes mais tempo.</p>
<h3>No dia a dia do campo</h3>
<p>As antenas parabólicas espalhadas pelos sítios apontam fixas para satélites geoestacionários sobre o equador. Como o Ceará fica perto do equador, as antenas ficam bem inclinadas para cima. Já a internet por satélites de órbita baixa usa antenas que acompanham satélites que cruzam o céu em poucos minutos.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que os satélites geoestacionários precisam ficar sobre a linha do equador, e não sobre o Brasil inteiro?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Em órbita, a gravidade faz o papel de força centrípeta: v = √(GM/r).</li><li>Terceira lei de Kepler: T² é proporcional a r³.</li><li>O satélite geoestacionário fica a cerca de 35 800 km sobre o equador e tem período de 24 h.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra satélites geoestacionários, GPS, a Estação Espacial e a "ausência de peso" dos astronautas. Os vestibulares pedem velocidade orbital, período e a terceira lei de Kepler.</p>`);

LV('irrigacao',`<h3>Por que a caixa d'água fica no alto?</h3>
<p>Num sistema de irrigação por gotejamento sem bomba, a caixa d'água é colocada sobre uma torre. Não é por acaso: é o peso da própria água que empurra a água pela mangueira até cada gotejador do canteiro. Quanto mais alta a caixa, maior a <b>pressão</b> e mais água sai em cada gota. Para entender e projetar esse sistema, usamos a Hidrostática.</p>
[[fig:|Caixa sobre uma torre de 5 m alimentando uma linha de gotejadores: a pressão da coluna de água faz a água chegar a todos eles.]]
<h3>O que é pressão</h3>
<p><b>Pressão</b> é a força distribuída sobre uma área: p = F/A, medida em pascal (Pa = N/m²). Dentro de um líquido em repouso, a pressão aumenta com a profundidade, porque cada camada sustenta o peso da água que está acima dela.</p>
<h3>O teorema de Stevin</h3>
<p>A diferença de pressão entre dois pontos de um líquido depende apenas da diferença de altura entre eles:</p>
<div class="lveq">Δp = ρ · g · h<small>ρ = densidade da água (1 000 kg/m³) · g = 9,8 m/s² · h = desnível (m)</small></div>
<p>Cada 10 metros de coluna d'água correspondem a cerca de 1 atmosfera de pressão (aproximadamente 100 kPa). Na irrigação, é comum medir a pressão diretamente em <b>metros de coluna d'água (mca)</b>: uma caixa 8 m acima do gotejador fornece cerca de 8 mca. Note que o formato da caixa e a quantidade de água não importam, apenas o desnível.</p>
<h3>As perdas ao longo da mangueira</h3>
<p>Na prática, a água perde pressão por atrito ao correr pela mangueira. Por isso, numa linha longa com muitos gotejadores, os últimos recebem menos pressão e gotejam menos que os primeiros. Compare uma linha curta com uma longa:</p>
<p>[[exp:h=5,d=80,L=20,N=20|Linha curta]] [[exp:h=5,d=80,L=150,N=150|Linha longa com muitos gotejadores]]</p>
<p>E sem água na caixa, não há coluna, não há pressão, e nada sai:</p>
[[fig:d=0|Com a caixa vazia, não existe coluna d'água acima dos gotejadores: a pressão é nula e a irrigação para.]]
<div class="lva"><b>⚠ Atenção.</b> A pressão no fundo depende da <b>altura</b> da coluna, não do volume nem do formato do recipiente. Uma mangueira fina e uma caixa larga, com o mesmo desnível, dão a mesma pressão.</div>
<h3>Exemplo resolvido</h3>
<p>A superfície da água de uma caixa está 8 m acima de um gotejador. Qual é a pressão da água no gotejador (manométrica e absoluta)? Use ρ = 1 000 kg/m³, g = 9,8 m/s² e pressão atmosférica de 100 kPa.</p>
<p><b>Resolução:</b></p>
<ul><li>Pressão manométrica (a da coluna): p = 1 000 · 9,8 · 8 = 78 400 Pa ≈ <b>78 kPa</b>, ou 8 mca.</li><li>Pressão absoluta: 100 + 78 ≈ <b>178 kPa</b>.</li><li>Se a mangueira perder 1,5 mca por atrito, chegam só 6,5 mca ao gotejador.</li></ul>
<h3>No dia a dia do campo</h3>
<p>Quem sobe a caixa d'água para ganhar pressão está aplicando o teorema de Stevin. O pedreiro que nivela a obra com uma mangueira transparente usa os vasos comunicantes: a água fica na mesma altura nas duas pontas. E a parede de um açude é mais grossa embaixo porque lá a pressão é maior.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que o chuveiro do andar térreo de um prédio costuma ter mais pressão que o do último andar?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Pressão = força ÷ área.</li><li>Stevin: Δp = ρ·g·h; depende só do desnível.</li><li>10 m de coluna d'água ≈ 1 atm ≈ 100 kPa.</li><li>O atrito na mangueira reduz a pressão ao longo da linha.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o teorema de Stevin em caixas d'água, mergulho, barragens e vasos comunicantes. Os vestibulares pedem pressão absoluta e manométrica e o experimento de Torricelli.</p>`);

LV('prensa-hidraulica',`<h3>Como o macaco hidráulico ergue uma caminhonete?</h3>
<p>Na oficina, o mecânico ergue uma caminhonete de mais de uma tonelada com um macaco hidráulico, fazendo uma força pequena na alavanca. Parece mágica, mas é um princípio físico descoberto no século XVII pelo francês Blaise Pascal.</p>
[[fig:F=150,A=20,m=1500|Força de 150 N num macaco com razão de áreas 20: chegam 3 000 N ao pistão grande, pouco para erguer 1 500 kg.]]
<h3>O princípio de Pascal</h3>
<p>Num líquido em equilíbrio, um aumento de pressão aplicado em um ponto é <b>transmitido integralmente</b> a todos os pontos do líquido. Como os líquidos são praticamente incompressíveis, o óleo do macaco "passa adiante" a pressão que recebe.</p>
<h3>A multiplicação da força</h3>
<p>No macaco, um pistão pequeno, de área A₁, empurra o óleo, e a pressão chega igual a um pistão grande, de área A₂. Como pressão é força dividida por área:</p>
<div class="lveq">F₁ / A₁ = F₂ / A₂ &nbsp;&nbsp;⇒&nbsp;&nbsp; F₂ = F₁ · (A₂ / A₁)</div>
<p>Se o pistão grande tem área 20 vezes maior, a força sai 20 vezes maior. Aumentando a razão das áreas ou a força aplicada, o veículo sobe:</p>
[[fig:F=300,A=50,m=1500|Com força de 300 N e razão de áreas 50, o pistão grande recebe 15 000 N: o veículo sobe.]]
<h3>O preço: o deslocamento</h3>
<p>O volume de óleo que sai do pistão pequeno é o mesmo que entra no grande. Por isso, se a área é 20 vezes maior, o pistão grande sobe 20 vezes menos. O trabalho, força vezes deslocamento, é igual nos dois lados: o macaco multiplica a força, não a energia. É por isso que o mecânico precisa bombear muitas vezes.</p>
<p>[[exp:F=150,A=10,m=1000|Razão de áreas 10]] [[exp:F=150,A=40,m=1000|Razão de áreas 40]]</p>
<div class="lva"><b>⚠ Atenção.</b> A razão entre as <b>áreas</b> é o quadrado da razão entre os <b>diâmetros</b>: um pistão com diâmetro 5 vezes maior tem área 25 vezes maior. E a prensa não cria energia: o que ganha em força, perde em deslocamento.</div>
<h3>Exemplo resolvido</h3>
<p>Um macaco hidráulico tem pistões com diâmetros de 2 cm e 10 cm. Que força é preciso fazer para erguer um carro de 1 000 kg? Quanto o carro sobe se o pistão pequeno descer 25 cm? Use g = 10 m/s².</p>
<p><b>Resolução:</b></p>
<ul><li>Razão das áreas: (10 ÷ 2)² = 25.</li><li>Peso do carro: 1 000 · 10 = 10 000 N. Força necessária: 10 000 ÷ 25 = <b>400 N</b>.</li><li>Deslocamento do carro: 25 cm ÷ 25 = <b>1 cm</b>.</li><li>Trabalhos: 400 · 0,25 = 100 J e 10 000 · 0,01 = 100 J.</li></ul>
<p>[[exp:F=400,A=25,m=1000|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>O freio do carro e do trator é hidráulico: o pé faz uma força pequena no pedal, o fluido transmite a pressão às rodas e as pastilhas apertam o disco com uma força muito maior. Ar na tubulação do freio é perigoso porque o ar se comprime e a pressão não se transmite direito. Elevadores hidráulicos, retroescavadeiras e o levante do trator usam o mesmo princípio.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que o macaco hidráulico funcionaria mal se, no lugar do óleo, houvesse ar dentro dele?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Pascal: a pressão aplicada num líquido se transmite igualmente a todos os pontos.</li><li>F₂ = F₁·(A₂/A₁): a força é multiplicada pela razão das áreas.</li><li>O deslocamento é dividido pela mesma razão; o trabalho se conserva.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o princípio de Pascal em elevadores hidráulicos, freios e cadeiras de dentista, como na questão do elevador para cadeirantes. Os vestibulares pedem a relação entre forças, áreas e deslocamentos.</p>`);

LV('canoa-no-acude',`<h3>Quanto peixe cabe na canoa sem afundar?</h3>
<p>O pescador quer voltar do açude com a canoa cheia de peixe, mas sem afundá-la. Quanto mais carga, mais a canoa afunda na água, até o ponto em que a borda chega ao nível da água. Quem sustenta a canoa é uma força que a água exerce para cima: o <b>empuxo</b>.</p>
[[fig:|Canoa com 200 kg de carga: cerca de 40% do seu volume fica dentro d'água e ela navega com folga.]]
<h3>O princípio de Arquimedes</h3>
<p>Todo corpo mergulhado, total ou parcialmente, num líquido recebe uma força vertical para cima igual ao <b>peso do líquido deslocado</b>:</p>
<div class="lveq">E = ρ<sub>líquido</sub> · V<sub>submerso</sub> · g<small>ρ = densidade do líquido · V<sub>submerso</sub> = volume da parte que está dentro d'água</small></div>
<p>A canoa afunda até que o empuxo se iguale ao seu peso total. Por isso, quanto mais carga, maior o volume submerso. O limite é quando todo o volume da canoa está submerso: aí o empuxo é máximo e qualquer carga a mais a faz afundar.</p>
[[fig:ca=550|Com 550 kg de carga, a canoa fica quase toda dentro d'água: qualquer onda pode alagá-la.]]
<h3>Por que um barco de ferro flutua?</h3>
<p>O ferro é mais denso que a água, mas um barco de ferro é oco: seu formato faz com que ele desloque um grande volume de água. O que decide se um corpo flutua é sua <b>densidade média</b>, a massa total dividida pelo volume total, comparada com a do líquido.</p>
<p>A água salgada é mais densa que a doce; por isso, no mar, a mesma canoa afunda um pouco menos:</p>
<p>[[exp:V=.6,mc=40,ca=500,rho=1000|Água doce (açude)]] [[exp:V=.6,mc=40,ca=500,rho=1025|Água salgada (mar)]]</p>
<div class="lva"><b>⚠ Atenção.</b> O empuxo depende do volume <b>submerso</b> e da densidade do <b>líquido</b>, não da densidade do corpo. E um corpo que flutua em equilíbrio tem empuxo exatamente igual ao seu peso.</div>
<h3>Exemplo resolvido</h3>
<p>Uma canoa de 50 kg tem volume total de 0,6 m³. Na água doce (1 000 kg/m³), qual é a carga máxima? Que volume fica submerso com 250 kg de carga?</p>
<p><b>Resolução:</b></p>
<ul><li>Empuxo máximo: corresponde a 1 000 · 0,6 = 600 kg de água deslocada.</li><li>Carga máxima: 600 − 50 = <b>550 kg</b>.</li><li>Com 250 kg de carga, a massa total é 300 kg. Flutuando, o empuxo iguala o peso: 1 000 · V<sub>sub</sub> = 300 ⇒ V<sub>sub</sub> = <b>0,3 m³</b>, metade da canoa.</li><li>No mar: 1 025 · 0,6 − 50 = 565 kg de carga máxima.</li></ul>
<p>[[exp:V=.6,mc=50,ca=250,rho=1000|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Os pescadores dos açudes calculam "no olho" quanta gente e quanto peixe a canoa aguenta. O teste do ovo usa a mesma ideia: o ovo fresco afunda na água, e o velho, com mais ar dentro, flutua. Boias e coletes salva-vidas funcionam aumentando o volume sem aumentar muito a massa.</p>
<div class="lvq"><b>💭 Para refletir.</b> Um navio sai do rio e entra no mar. Ele afunda mais ou menos? Por quê?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Empuxo = peso do líquido deslocado: E = ρ·V<sub>sub</sub>·g.</li><li>O corpo flutua quando sua densidade média é menor que a do líquido.</li><li>Flutuando em equilíbrio, empuxo = peso.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra empuxo em navios, submarinos, balões, densímetros e no teste de ovos, além da questão clássica da escultura no fundo da piscina. Os vestibulares pedem o volume submerso e o peso aparente de corpos imersos.</p>`);

LV('escalas-termometricas',`<h3>O bezerro está com febre?</h3>
<p>O veterinário mediu a temperatura de um bezerro com um termômetro importado, que marcou 104. Isso é febre? Depende da escala: em graus Celsius seria impossível, mas o aparelho está em graus <b>Fahrenheit</b>. Para interpretar a medida, precisamos converter entre as escalas termométricas.</p>
[[fig:|40 °C, a temperatura de um bezerro com febre, equivalem a 104 °F e 313 K.]]
<h3>Temperatura e escalas</h3>
<p>A <b>temperatura</b> mede o grau de agitação das partículas de um corpo. Para medi-la, cada escala escolhe dois pontos de referência fáceis de reproduzir, os <b>pontos fixos</b>, geralmente a fusão do gelo e a ebulição da água ao nível do mar:</p>
<ul><li><b>Celsius:</b> gelo a 0 °C e água fervente a 100 °C, com 100 divisões.</li><li><b>Fahrenheit:</b> gelo a 32 °F e água fervente a 212 °F, com 180 divisões.</li><li><b>Kelvin:</b> escala absoluta, que começa no zero absoluto (−273 °C), a menor temperatura possível; o gelo funde a 273 K.</li></ul>
<h3>Convertendo entre as escalas</h3>
<p>Como as escalas são lineares, basta comparar as frações do intervalo entre os pontos fixos:</p>
<div class="lveq">C / 5 = (F − 32) / 9 = (K − 273) / 5<small>ou, de forma prática: F = 1,8·C + 32 · K = C + 273</small></div>
<p>Uma variação de 1 °C corresponde a 1,8 °F e a 1 K. Veja a água fervente nas três escalas:</p>
[[fig:C=100|A água fervendo ao nível do mar: 100 °C, 212 °F e 373 K.]]
<p>[[exp:C=0|Gelo fundindo (0 °C)]] [[exp:C=38.5|Temperatura normal do bezerro]] [[exp:C=-20|Freezer]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na escala Kelvin <b>não se usa o símbolo de grau</b>: escreve-se 313 K. E não existem temperaturas negativas em kelvin, porque o zero da escala é o zero absoluto.</div>
<h3>Exemplo resolvido</h3>
<p>O termômetro importado marca 104 °F na axila de um bezerro. A temperatura normal dos bovinos vai de 38 a 39,5 °C. O bezerro está com febre? Quanto isso vale em kelvin?</p>
<p><b>Resolução:</b></p>
<ul><li>C/5 = (104 − 32)/9 = 72/9 = 8 ⇒ C = <b>40 °C</b>.</li><li>Em kelvin: 40 + 273 = <b>313 K</b>.</li><li>40 °C está acima da faixa normal: o bezerro <b>está com febre</b> e precisa de atenção.</li></ul>
<p>[[exp:C=40|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Na lida com o gado, o termômetro é a forma mais rápida de detectar doença: a temperatura normal dos bovinos, perto de 38,5 °C, é mais alta que a humana. Manuais e equipamentos importados dos Estados Unidos costumam usar Fahrenheit, e é preciso converter.</p>
<div class="lvq"><b>💭 Para refletir.</b> Existe uma temperatura em que os termômetros Celsius e Fahrenheit marcam o mesmo número. Qual é?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Pontos fixos: gelo 0 °C = 32 °F = 273 K; água fervente 100 °C = 212 °F = 373 K.</li><li>C/5 = (F − 32)/9 = (K − 273)/5.</li><li>Kelvin é a escala absoluta: começa no zero absoluto.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra conversões em contextos de saúde, viagens ao exterior e equipamentos importados, além da criação de escalas novas a partir de pontos fixos. Os vestibulares pedem variações de temperatura em diferentes escalas.</p>`);

LV('arame-da-cerca',`<h3>Por que o arame da cerca bambeia ao meio-dia?</h3>
<p>De manhã cedo, o arame da cerca está bem esticado; ao meio-dia, sob o sol forte, ele fica bambo entre os mourões. Ninguém mexeu na cerca: o arame simplesmente ficou mais comprido. Esse fenômeno, a <b>dilatação térmica</b>, acontece com praticamente todos os materiais quando são aquecidos.</p>
[[fig:|Um lance de 200 m de arame de aço aquecido em 25 °C cresce cerca de 6 cm.]]
<h3>Por que os corpos dilatam</h3>
<p>Num sólido, os átomos estão presos em posições fixas, mas vibram sem parar. Quando a temperatura aumenta, eles vibram com mais intensidade e passam a ocupar, em média, um pouco mais de espaço. O resultado é um aumento das dimensões do corpo.</p>
<h3>A dilatação linear</h3>
<p>Num fio ou numa barra, interessa o aumento do comprimento. Ele é proporcional ao comprimento inicial e à variação de temperatura:</p>
<div class="lveq">ΔL = L₀ · α · ΔT<small>L₀ = comprimento inicial · α = coeficiente de dilatação linear (°C⁻¹) · ΔT = variação de temperatura</small></div>
<p>O coeficiente α depende do material. O alumínio dilata quase o dobro do aço:</p>
[[fig:al=.000023|O mesmo lance de 200 m, agora de alumínio: cresce quase o dobro e bambeia bastante.]]
<p>Como ΔL é proporcional ao comprimento, cercas longas acumulam mais folga:</p>
<p>[[exp:L=50,dT=25,al=.000012|Lance de 50 m]] [[exp:L=500,dT=25,al=.000012|Lance de 500 m]]</p>
<p>Em superfícies e volumes vale o mesmo raciocínio, com coeficientes aproximadamente iguais a 2α (dilatação superficial) e 3α (dilatação volumétrica).</p>
<div class="lva"><b>⚠ Atenção.</b> A dilatação é pequena para cada metro, mas não desprezível em estruturas longas. E o coeficiente vem multiplicado por uma potência de 10 negativa: confira bem os expoentes nas contas.</div>
<h3>Exemplo resolvido</h3>
<p>Um lance de arame de aço tem 200 m. De madrugada está a 20 °C e ao meio-dia a 50 °C. Quanto ele aumenta? E se fosse de alumínio? Use α<sub>aço</sub> = 1,2·10⁻⁵ °C⁻¹ e α<sub>Al</sub> = 2,3·10⁻⁵ °C⁻¹.</p>
<p><b>Resolução:</b></p>
<ul><li>ΔT = 50 − 20 = 30 °C.</li><li>Aço: ΔL = 200 · 1,2·10⁻⁵ · 30 = 0,072 m = <b>7,2 cm</b>.</li><li>Alumínio: ΔL = 200 · 2,3·10⁻⁵ · 30 ≈ <b>13,8 cm</b>.</li></ul>
<p><b>Interpretação:</b> o arame esticado de manhã fica bambo ao meio-dia; e um arame esticado no calor pode arrebentar ou arrancar os mourões na madrugada fria, quando encolhe.</p>
<p>[[exp:L=200,dT=30,al=.000012|Conferir: aço]] [[exp:L=200,dT=30,al=.000023|Conferir: alumínio]]</p>
<h3>No dia a dia do campo</h3>
<p>Quem faz cerca sabe que o arame estica e afrouxa conforme a hora do dia. Pontes e trilhos têm juntas de dilatação; fios da rede elétrica ficam mais baixos no calor. A tampa metálica emperrada de um vidro de conserva se solta com água quente, porque o metal dilata mais que o vidro.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que um copo de vidro grosso pode trincar quando recebe água fervendo de repente?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Aquecidos, os materiais dilatam porque seus átomos vibram mais.</li><li>Dilatação linear: ΔL = L₀·α·ΔT.</li><li>Cada material tem seu coeficiente: o alumínio dilata mais que o aço.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra dilatação em trilhos, pontes, fios, lâminas bimetálicas e na questão do álcool aquecido no posto de combustível. Os vestibulares pedem dilatação de líquidos e o comportamento anômalo da água.</p>`);

LV('cafe-no-fogao',`<h3>Quanto tempo a água do café leva para esquentar?</h3>
<p>A água do café precisa sair da temperatura ambiente e chegar perto de 90 °C. Uma chaleira grande demora mais que uma pequena, e no fogão a lenha a espera é maior que na boca grande do gás. Para prever esse tempo, precisamos de dois conceitos: <b>calor</b> e <b>potência</b>.</p>
[[fig:|1 litro de água de 25 °C a 90 °C numa boca pequena do fogão a gás: cerca de 3 minutos.]]
<h3>Calor sensível</h3>
<p><b>Calor</b> é energia que passa de um corpo mais quente para outro mais frio. Quando esse calor muda a temperatura de um corpo, sem mudar seu estado físico, é chamado de <b>calor sensível</b>:</p>
<div class="lveq">Q = m · c · ΔT<small>m = massa · c = calor específico (água: 1 cal/g·°C) · ΔT = variação de temperatura · 1 cal ≈ 4,18 J</small></div>
<p>O <b>calor específico</b> indica quanta energia é necessária para aquecer 1 g de uma substância em 1 °C. A água tem um dos maiores calores específicos da natureza: ela demora para esquentar e demora para esfriar.</p>
<h3>Potência e tempo</h3>
<p>A chama fornece energia a um certo ritmo, a <b>potência</b>, medida em watts (joules por segundo). O tempo necessário é:</p>
<div class="lveq">Δt = Q / P</div>
<p>Dobrar a quantidade de água dobra o calor necessário e, com a mesma chama, dobra o tempo:</p>
[[fig:m=3000|Com 3 litros de água, o calor necessário e o tempo ficam três vezes maiores.]]
<p>[[exp:m=1000,Tf=90,P=1000|Fogão a lenha]] [[exp:m=1000,Tf=90,P=2500|Boca grande do gás]]</p>
<div class="lva"><b>⚠ Atenção.</b> Calor e temperatura não são a mesma coisa: temperatura mede a agitação das partículas; calor é energia em trânsito. Um balde de água morna pode conter mais energia térmica que uma xícara de água fervendo.</div>
<h3>Exemplo resolvido</h3>
<p>Quanto tempo uma boca de fogão com potência útil de 1,5 kW leva para levar 1 litro de água de 25 °C a 100 °C? Use 1 cal = 4,18 J.</p>
<p><b>Resolução:</b></p>
<ul><li>Calor: Q = 1 000 · 1 · 75 = 75 000 cal.</li><li>Em joules: 75 000 · 4,18 ≈ 313 500 J.</li><li>Tempo: 313 500 ÷ 1 500 ≈ 209 s, cerca de <b>3,5 minutos</b>.</li><li>No fogão a lenha, com 1 kW útil, levaria cerca de 5 minutos.</li></ul>
<p>[[exp:m=1000,Tf=100,P=1500|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>No fogão a lenha, boa parte do calor escapa pelos lados, e por isso a água demora e se gasta mais lenha. Os fogões ecológicos, com câmara fechada e chaminé, aproveitam muito mais a lenha e tiram a fumaça de dentro de casa. Tampar a panela também ajuda, porque reduz a perda de calor.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a areia da praia fica quente ao meio-dia e a água do mar continua fresca, se as duas recebem o mesmo sol?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Calor sensível: Q = m·c·ΔT.</li><li>A água tem calor específico alto: 1 cal/g·°C.</li><li>Tempo de aquecimento = calor ÷ potência.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra calor específico em aquecedores, chuveiros, climas litorâneos e no resfriamento de motores, como na questão do aquário. Os vestibulares combinam calorimetria com potência elétrica e rendimento.</p>`);

LV('banho-de-cuia',`<h3>Quanto de água quente para um banho na temperatura certa?</h3>
<p>No inverno, a mãe esquenta água na panela e mistura com a água fria do pote para o banho de cuia do menino. Pouca água quente, e o banho fica gelado; muita, e pode queimar. Esse cálculo, que se faz "no olho" todos os dias, é um problema de <b>equilíbrio térmico</b>.</p>
[[fig:|3 L de água a 80 °C com 6 L a 24 °C: a mistura chega a quase 43 °C, quente demais para o banho.]]
<h3>O equilíbrio térmico</h3>
<p>Quando corpos com temperaturas diferentes entram em contato, o calor passa espontaneamente do mais quente para o mais frio, até que todos atinjam a mesma temperatura: o <b>equilíbrio térmico</b>. Se não houver perdas para o ambiente, toda a energia que a água quente perde é recebida pela fria:</p>
<div class="lveq">Q<sub>cedido</sub> + Q<sub>recebido</sub> = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; m<sub>q</sub>·c·(T<sub>q</sub> − T) = m<sub>f</sub>·c·(T − T<sub>f</sub>)</div>
<h3>Uma média ponderada</h3>
<p>Quando se misturam porções da mesma substância, como água com água, o calor específico se cancela, e a temperatura final é uma <b>média ponderada</b> das temperaturas, com pesos iguais às massas:</p>
<div class="lveq">T = (m<sub>q</sub>·T<sub>q</sub> + m<sub>f</sub>·T<sub>f</sub>) / (m<sub>q</sub> + m<sub>f</sub>)</div>
<p>A temperatura final fica sempre entre as duas iniciais, mais perto da porção que tem mais massa. Acrescentando água fria, a mistura fica no ponto:</p>
[[fig:mf=9|Com 9 L de água fria, a mistura chega a 38 °C: banho no ponto.]]
<p>[[exp:mq=3,Tq=80,mf=6,Tf=24|6 L de água fria]] [[exp:mq=3,Tq=80,mf=12,Tf=24|12 L de água fria]]</p>
<div class="lva"><b>⚠ Atenção.</b> A temperatura final <b>não é</b> a média simples das temperaturas, a não ser que as massas sejam iguais. E num problema real há sempre alguma perda de calor para o ambiente e para o recipiente.</div>
<h3>Exemplo resolvido</h3>
<p>Para o banho de cuia, misturam-se 3 L de água a 80 °C com 9 L de água do pote a 24 °C. Qual é a temperatura final? Quanta água fria seria necessária para chegar a 40 °C?</p>
<p><b>Resolução:</b></p>
<ul><li>Média ponderada: T = (3 · 80 + 9 · 24) ÷ (3 + 9) = 456 ÷ 12 = <b>38 °C</b>.</li><li>Para 40 °C: 3 · (80 − 40) = m · (40 − 24) ⇒ 120 = 16·m ⇒ m = <b>7,5 L</b>.</li></ul>
<p>[[exp:mq=3,Tq=80,mf=9,Tf=24|Conferir: 9 L de água fria]] [[exp:mq=3,Tq=80,mf=7.5,Tf=24|Conferir: 7,5 L]]</p>
<h3>No dia a dia do campo</h3>
<p>Esquentar um pouco de água e misturar com a do pote para o banho é um cálculo de equilíbrio térmico feito de cabeça. O mesmo raciocínio serve para o banho do recém-nascido, que deve ficar perto de 37 °C, e para amornar a mamadeira.</p>
<div class="lvq"><b>💭 Para refletir.</b> A água do pote de barro fica mais fria que a do balde de plástico. Por que isso ajuda a acertar a temperatura do banho no verão?</div>
<div class="lvr"><b>Em resumo</b><ul><li>O calor passa do corpo mais quente para o mais frio até o equilíbrio térmico.</li><li>Sem perdas: calor cedido = calor recebido.</li><li>Misturando água com água, a temperatura final é a média ponderada pelas massas.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra equilíbrio térmico em misturas de água, garrafas térmicas, calorímetros e no preparo de alimentos. Os vestibulares incluem a capacidade térmica do recipiente e as mudanças de estado na mistura.</p>`);

LV('engenho-rapadura',`<h3>Por que a garapa ferve tanto tempo sem esquentar mais?</h3>
<p>No engenho, a garapa vai para o tacho e esquenta até ferver. A partir daí, algo curioso acontece: a fornalha continua queimando bagaço, mas a temperatura quase não sobe. A energia está sendo usada para outra coisa: transformar a água em vapor, até sobrar o mel que vira rapadura. É o <b>calor latente</b>.</p>
[[fig:|Para evaporar 80 kg de água da garapa com uma fornalha de 60 kW: quase uma hora de fogo, a maior parte dela com a garapa fervendo.]]
<h3>Calor sensível e calor latente</h3>
<p>Enquanto o calor muda a temperatura de uma substância, falamos em <b>calor sensível</b> (Q = m·c·ΔT). Quando a substância muda de estado físico, como de líquido para vapor, a temperatura permanece constante, e toda a energia recebida é usada para romper as ligações entre as moléculas. Essa energia é o <b>calor latente</b>:</p>
<div class="lveq">Q = m · L<small>L = calor latente de vaporização da água ≈ 540 cal/g (cerca de 2 260 J/g)</small></div>
<h3>Evaporar custa muito mais que aquecer</h3>
<p>Aquecer 1 g de água de 30 °C a 100 °C exige 70 cal; transformar esse mesmo grama em vapor exige 540 cal, mais de sete vezes mais. Por isso a etapa da fervura é a mais longa, e por isso o engenho consome tanto bagaço. Uma fornalha mais potente encurta o tempo:</p>
[[fig:P=120|Com a fornalha de 120 kW, o dobro da potência, o tempo cai pela metade.]]
<p>[[exp:m=40,P=60|40 kg de água a evaporar]] [[exp:m=160,P=60|160 kg de água a evaporar]]</p>
<div class="lva"><b>⚠ Atenção.</b> Durante a mudança de estado de uma substância pura, a temperatura <b>não muda</b>, mesmo recebendo calor. Por isso aumentar o fogo debaixo de uma panela que já ferve não a deixa mais quente: só faz a água evaporar mais depressa.</div>
<h3>Exemplo resolvido</h3>
<p>No engenho, é preciso evaporar 100 kg de água da garapa, que já está fervendo. Quanta energia isso exige? Quanto tempo leva uma fornalha que entrega 60 kW ao tacho? Use L = 540 cal/g e 1 cal = 4,18 J.</p>
<p><b>Resolução:</b></p>
<ul><li>Energia: Q = 100 000 g · 540 cal/g = 5,4·10⁷ cal ≈ 2,26·10⁸ J.</li><li>Tempo: 2,26·10⁸ ÷ 60 000 ≈ 3 760 s, cerca de <b>63 minutos</b>.</li><li>Para comparar, aquecer essa água de 30 °C a 100 °C exigiria 7·10⁶ cal, quase oito vezes menos.</li></ul>
<p>[[exp:m=100,P=60|Ver no experimento (aquecimento + fervura)]]</p>
<h3>No dia a dia do campo</h3>
<p>Nos engenhos de rapadura do Cariri e das serras, a garapa passa por uma sequência de tachos, perdendo água até virar melado e rapadura. O ponto é reconhecido pela consistência: quando quase toda a água saiu, o açúcar começa a se concentrar e a temperatura do mel passa a subir acima de 100 °C.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que suar refresca o corpo? Que relação isso tem com o calor latente de vaporização?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Calor sensível muda a temperatura: Q = m·c·ΔT.</li><li>Calor latente muda o estado, a temperatura constante: Q = m·L.</li><li>Evaporar a água exige muito mais energia que aquecê-la.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra calor latente na produção de doces, na transpiração, em panelas de pressão e em gráficos de aquecimento com patamares de mudança de estado, como na questão do tacho de doce de leite. Os vestibulares combinam calor sensível e latente em problemas de calorimetria.</p>`);

LV('pote-de-barro',`<h3>Como o pote de barro mantém a água fresca?</h3>
<p>Muito antes da geladeira, o sertanejo já tinha água fresca no pote de barro. A água sai alguns graus abaixo da temperatura do ar, mesmo num dia de calor forte. O segredo não está no barro ser "frio", mas nos seus poros e num fenômeno físico: a <b>evaporação</b>, que retira calor da água.</p>
[[fig:|Pote de barro num dia de 34 °C com ar seco: a água fica vários graus mais fria que o ambiente.]]
<h3>A evaporação rouba calor</h3>
<p>O barro é poroso: um pouco de água atravessa a parede do pote e molha a superfície externa. Ali ela evapora. Para passar do estado líquido para o vapor, a água precisa de energia, o <b>calor latente de vaporização</b>, cerca de 2 400 J por grama na temperatura ambiente. Essa energia é retirada do próprio pote e da água que está dentro dele, que assim esfria.</p>
<div class="lveq">Q = m<sub>evaporada</sub> · L<small>L ≈ 2 400 J/g (calor latente de vaporização perto da temperatura ambiente)</small></div>
<p>A garrafa de plástico não tem poros: sem evaporação, a água fica na temperatura do ar.</p>
[[fig:rec=0|A mesma situação com uma garrafa de plástico: sem evaporação na parede, a água não esfria.]]
<h3>O papel da umidade e do vento</h3>
<p>A evaporação é mais intensa quando o ar está <b>seco</b>, porque ele ainda pode receber muito vapor, e quando há <b>vento</b>, que leva embora o ar úmido perto do pote. Por isso o pote funciona tão bem no sertão seco e ventilado, e quase não funciona num dia abafado de chuva:</p>
<p>[[exp:T=34,UR=20,ven=.75,rec=1|Ar seco e ventilado]] [[exp:T=34,UR=85,ven=.45,rec=1|Ar úmido e parado]]</p>
<div class="lva"><b>⚠ Atenção.</b> A evaporação acontece a qualquer temperatura, não só na fervura. E o pote não "produz frio": ele apenas transfere calor da água para o vapor que escapa.</div>
<h3>Exemplo resolvido</h3>
<p>Um pote contém 8 kg de água a 32 °C. Quanta água precisa evaporar para que ela chegue a 26 °C? Use c = 4,2 J/(g·°C) e L = 2 400 J/g, desprezando a troca de calor com o ar.</p>
<p><b>Resolução:</b></p>
<ul><li>Calor que a água precisa perder: Q = 8 000 · 4,2 · 6 = 201 600 J.</li><li>Água evaporada: 201 600 ÷ 2 400 = <b>84 g</b>.</li></ul>
<p><b>Interpretação:</b> basta evaporar cerca de 1% da água para baixar 6 °C. Na prática, o ar quente também cede calor ao pote, e a água se equilibra alguns graus abaixo da temperatura do ambiente.</p>
<h3>No dia a dia do campo</h3>
<p>O pote, a moringa e a quartinha funcionam melhor à sombra e em lugar ventilado. Pendurar um pano molhado na janela, molhar o chão num dia quente e o suor no corpo funcionam pelo mesmo princípio. O frio que se sente ao sair do banho numa ventania também é calor latente: a água que evapora da pele leva calor do corpo.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que o pote "sua" mais e esfria melhor em agosto, no sertão, do que em março, na quadra chuvosa?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Para evaporar, a água absorve calor latente, retirado do pote e da água.</li><li>Os poros do barro permitem a evaporação na superfície.</li><li>Ar seco e vento aumentam o resfriamento.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o resfriamento por evaporação em potes de barro, moringas, transpiração e climatizadores evaporativos. Os vestibulares combinam calor latente e calor sensível.</p>`);

LV('telhado-quente',`<h3>Por que a casa com telha de zinco vira um forno?</h3>
<p>No sol forte do sertão, a temperatura dentro de casa depende muito do telhado. A casa coberta de zinco fica abafada à tarde; a de telha de barro é mais fresca; e a coberta de palha de carnaúba é a mais agradável de todas. A diferença está na <b>condução de calor</b> através de cada material.</p>
[[fig:|Telhado de telha de barro sob o sol: uma quantidade grande de calor atravessa a cobertura e entra na casa.]]
<h3>Os três modos de transmissão do calor</h3>
<p>O calor pode passar de um lugar a outro de três maneiras: por <b>condução</b>, de partícula em partícula, através de um material; por <b>convecção</b>, carregado por correntes de ar ou de água; e por <b>radiação</b>, por ondas eletromagnéticas, como o calor do sol, que atravessa até o vácuo.</p>
<h3>A condução e a lei de Fourier</h3>
<p>No telhado, o sol aquece a face de cima, e o calor atravessa o material por condução até a face de baixo. A rapidez com que isso acontece, o <b>fluxo de calor</b>, é dada pela lei de Fourier:</p>
<div class="lveq">Φ = k · A · ΔT / e<small>k = condutividade térmica do material · A = área · ΔT = diferença de temperatura · e = espessura</small></div>
<p>Materiais com condutividade alta, como os metais, são <b>bons condutores</b>; materiais com condutividade baixa, como palha, madeira, isopor e ar parado, são <b>isolantes</b>. Aumentar a espessura também reduz o fluxo:</p>
[[fig:k=.06,e=10|Telhado de palha de carnaúba com 10 cm: um material isolante e espesso deixa passar muito menos calor.]]
<p>[[exp:k=50,e=.5,dT=25|Zinco]] [[exp:k=1,e=1.5,dT=25|Telha de barro]] [[exp:k=.06,e=10,dT=25|Palha]]</p>
<div class="lva"><b>⚠ Atenção.</b> Isolante não "produz frio": apenas dificulta a passagem do calor, nos dois sentidos. A mesma palha que mantém a casa fresca de dia retarda a perda de calor à noite.</div>
<h3>Exemplo resolvido</h3>
<p>Uma parede de tijolo (k = 0,7 W/m·K) tem 10 m² e 14 cm de espessura. A diferença de temperatura entre o lado do sol e o de dentro é de 10 °C. Qual é o fluxo de calor? E se a parede tivesse o dobro da espessura?</p>
<p><b>Resolução:</b></p>
<ul><li>Φ = 0,7 · 10 · 10 ÷ 0,14 = <b>500 W</b>, como cinco lâmpadas incandescentes de 100 W aquecendo a casa.</li><li>Com o dobro da espessura, o fluxo cai pela metade: <b>250 W</b>.</li></ul>
<h3>No dia a dia do campo</h3>
<p>As casas de taipa, com paredes grossas, e os telhados de palha de carnaúba são frescos porque usam materiais isolantes. Pé-direito alto, cobogós e lanternins favorecem a convecção, deixando o ar quente sair por cima. Pintar o telhado de branco reduz a absorção da radiação solar.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a cerâmica do chão parece mais fria que o tapete, se os dois estão na mesma temperatura?</div>
<div class="lvr"><b>Em resumo</b><ul><li>O calor se transmite por condução, convecção e radiação.</li><li>Condução: Φ = k·A·ΔT/e.</li><li>Metais conduzem bem; palha, madeira e ar parado são isolantes.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra os modos de transmissão de calor em garrafas térmicas, geladeiras, estufas, roupas de frio, ilhas de calor e conforto térmico nas casas. Os vestibulares pedem a lei de Fourier e a comparação entre materiais.</p>`);

LV('panela-de-pressao',`<h3>Por que o feijão cozinha mais rápido na panela de pressão?</h3>
<p>O feijão de corda que leva mais de uma hora numa panela comum fica pronto em poucos minutos na panela de pressão. A panela não usa mais fogo; ela muda a <b>temperatura em que a água ferve</b>. E isso tem a ver com o comportamento dos gases e com a relação entre pressão e ebulição.</p>
[[fig:|Panela fechada com o gás a 100 °C: a pressão interna passa de 1,2 atm e a água só ferve perto de 110 °C.]]
<h3>Os gases e a temperatura</h3>
<p>Num gás, as moléculas se movem em todas as direções e colidem com as paredes do recipiente. Essas colisões produzem a <b>pressão</b>. Aquecendo o gás, as moléculas ficam mais rápidas e batem com mais força e mais frequência. Num recipiente fechado, de volume constante, a pressão aumenta proporcionalmente à temperatura absoluta:</p>
<div class="lveq">P₁ / T₁ = P₂ / T₂<small>transformação isovolumétrica · T sempre em kelvin (K = °C + 273)</small></div>
<h3>Pressão maior, fervura mais quente</h3>
<p>A água ferve quando a pressão do seu vapor iguala a pressão sobre a superfície do líquido. Ao nível do mar, isso acontece a 100 °C. Dentro da panela de pressão, a pressão é maior, e a água precisa chegar a uma temperatura mais alta, entre 110 °C e 120 °C, para ferver. Como as reações de cozimento são mais rápidas a temperaturas maiores, o feijão cozinha em muito menos tempo.</p>
[[fig:val=0|Com a válvula aberta, a pressão fica em 1 atm e a água ferve a 100 °C, como numa panela comum.]]
<p>[[exp:Tc=60,val=1|Gás a 60 °C]] [[exp:Tc=120,val=1|Gás a 120 °C]]</p>
<div class="lva"><b>⚠ Atenção.</b> Nas leis dos gases, a temperatura deve estar <b>em kelvin</b>. Usar graus Celsius leva a resultados absurdos. E a temperatura de ebulição não é fixa: depende da pressão.</div>
<h3>Exemplo resolvido</h3>
<p>O ar de uma panela de pressão fechada está a 27 °C e 1 atm. Se for aquecido a 127 °C, sem escapar, qual será a pressão?</p>
<p><b>Resolução:</b></p>
<ul><li>Em kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.</li><li>Volume constante: P₂ = 1 · 400 ÷ 300 ≈ <b>1,33 atm</b>.</li></ul>
<p><b>Interpretação:</b> usar Celsius daria 127 ÷ 27 ≈ 4,7 atm, um erro grave. Na panela real, o vapor de água eleva bastante a pressão, até a válvula começar a liberar o excesso.</p>
<h3>No dia a dia do campo</h3>
<p>A panela de pressão é indispensável para cozinhar feijão de corda, mocotó e carne de bode. A válvula precisa estar sempre limpa: se entupir, a pressão sobe sem controle, e por isso existe também a válvula de segurança. Nas serras mais altas, como a da Ibiapaba, a pressão atmosférica é menor, e a água ferve um pouco abaixo de 100 °C.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que é difícil cozinhar feijão no alto de uma montanha muito elevada, mesmo com a água fervendo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Volume constante: P/T = constante, com T em kelvin.</li><li>A temperatura de ebulição aumenta com a pressão.</li><li>Na panela de pressão, a água ferve acima de 100 °C e os alimentos cozinham mais rápido.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a relação entre pressão e ebulição em panelas de pressão, altitude e na experiência da seringa com água quente. Os vestibulares pedem as transformações gasosas e a equação geral dos gases.</p>`);

LV('motor-do-trator',`<h3>Por que o motor do trator esquenta tanto?</h3>
<p>O motor do trator queima diesel e transforma parte dessa energia em trabalho para puxar o arado. Mas boa parte da energia sai pelo escapamento e pelo radiador, na forma de calor. Isso não é defeito: é uma lei da natureza. A <b>segunda lei da Termodinâmica</b> impõe um limite ao rendimento de qualquer motor.</p>
[[fig:|Combustão a 1 000 °C e ambiente a 30 °C: o rendimento máximo teórico é de cerca de 76%; o motor real, com 35%, é possível.]]
<h3>Máquinas térmicas</h3>
<p>Uma <b>máquina térmica</b> funciona em ciclos: recebe calor Q<sub>q</sub> de uma fonte quente (a combustão), transforma uma parte em trabalho τ e rejeita o restante Q<sub>f</sub> para uma fonte fria (o ambiente). Pela conservação da energia:</p>
<div class="lveq">Q<sub>q</sub> = τ + Q<sub>f</sub> &nbsp;&nbsp;·&nbsp;&nbsp; η = τ / Q<sub>q</sub><small>η = rendimento</small></div>
<h3>O limite de Carnot</h3>
<p>A segunda lei da Termodinâmica afirma que é impossível uma máquina transformar todo o calor recebido em trabalho: parte sempre precisa ser rejeitada. O engenheiro francês Sadi Carnot mostrou que o maior rendimento possível depende só das temperaturas das fontes, em kelvin:</p>
<div class="lveq">η<sub>máx</sub> = 1 − T<sub>f</sub> / T<sub>q</sub></div>
<p>Quanto maior a diferença entre a fonte quente e a fria, maior o rendimento possível. Se o motor real anunciar um rendimento acima desse limite, ele é impossível:</p>
[[fig:Tq=300,eta=50|Com combustão a apenas 300 °C, o limite cai para cerca de 47%: um motor de 50% seria impossível.]]
<p>[[exp:Tq=600,Tf=30,eta=35|Combustão a 600 °C]] [[exp:Tq=1500,Tf=30,eta=35|Combustão a 1 500 °C]]</p>
<div class="lva"><b>⚠ Atenção.</b> Use as temperaturas <b>em kelvin</b> na fórmula de Carnot. E nenhum motor real atinge o rendimento de Carnot: atritos e perdas o mantêm bem abaixo.</div>
<h3>Exemplo resolvido</h3>
<p>No motor de um trator, a combustão ocorre a cerca de 930 °C e o ambiente está a 27 °C. Qual é o rendimento máximo teórico? Se o motor real tem 30% e recebe 1 000 J por ciclo, quanto trabalho realiza e quanto calor rejeita?</p>
<p><b>Resolução:</b></p>
<ul><li>Em kelvin: T<sub>q</sub> = 1 203 K; T<sub>f</sub> = 300 K.</li><li>Carnot: η = 1 − 300 ÷ 1 203 ≈ <b>75%</b>.</li><li>Trabalho real: 0,30 · 1 000 = <b>300 J</b> por ciclo.</li><li>Calor rejeitado: 1 000 − 300 = <b>700 J</b>, que saem pelo escapamento e pelo radiador.</li></ul>
<p>[[exp:Tq=930,Tf=27,eta=30|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>O trator aquece muito porque mais da metade da energia do diesel vira calor rejeitado; o radiador e a ventoinha existem para retirar esse calor. Motores bem regulados, com filtros limpos e bicos em bom estado, aproximam-se mais do rendimento de projeto e gastam menos combustível.</p>
<div class="lvq"><b>💭 Para refletir.</b> A geladeira tira calor do interior frio e joga no ambiente quente. Isso contradiz a segunda lei? Do que ela precisa para funcionar?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Máquina térmica: Q<sub>q</sub> = τ + Q<sub>f</sub>; rendimento η = τ/Q<sub>q</sub>.</li><li>Nenhuma máquina converte todo o calor em trabalho (segunda lei).</li><li>Limite de Carnot: η<sub>máx</sub> = 1 − T<sub>f</sub>/T<sub>q</sub>, em kelvin.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a segunda lei da Termodinâmica em motores, usinas termelétricas e geladeiras, muitas vezes perguntando por que o rendimento é limitado. Os vestibulares pedem o ciclo de Carnot e o cálculo de rendimentos.</p>`);

LV('camara-escura',`<h3>Uma imagem de cabeça para baixo numa lata</h3>
<p>Faça um furinho de prego no fundo de uma lata de leite em pó, cubra a boca com papel manteiga e aponte para um pé de juazeiro. No papel aparece a imagem da árvore, pequena e <b>de cabeça para baixo</b>. Esse instrumento simples, a <b>câmara escura</b>, é o antepassado da máquina fotográfica e mostra uma propriedade fundamental da luz.</p>
[[fig:|Juazeiro de 6 m a 20 m de uma lata de 20 cm: a imagem invertida no fundo tem 6 cm.]]
<h3>A luz se propaga em linha reta</h3>
<p>Num meio homogêneo, como o ar, a luz caminha em <b>linha reta</b>. Esse é o princípio da propagação retilínea. Cada ponto da árvore envia luz em todas as direções, mas só um raio fino de cada ponto passa pelo furinho. O raio que vem do topo da árvore chega à parte de baixo do papel, e o que vem do pé chega à parte de cima: por isso a imagem sai invertida.</p>
<h3>Semelhança de triângulos</h3>
<p>Os raios que passam pelo furo formam dois triângulos semelhantes, um do lado de fora (com a árvore) e outro dentro da lata (com a imagem). Daí sai a relação:</p>
<div class="lveq">i / o = d / D<small>i = altura da imagem · o = altura do objeto · d = comprimento da lata · D = distância do objeto até o furo</small></div>
<p>Afastando a lata da árvore, a imagem diminui; usando uma lata mais comprida, ela aumenta:</p>
[[fig:D=60|Com a árvore a 60 m, a imagem cai para 2 cm: o triplo da distância dá um terço do tamanho.]]
<p>[[exp:o=6,D=10,d=20|Árvore a 10 m]] [[exp:o=6,D=20,d=40|Lata de 40 cm]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na fórmula, use as mesmas unidades dos dois lados da razão: metros com metros, centímetros com centímetros. Alargar o furo deixa a imagem mais clara, mas borrada, porque cada ponto do objeto vira uma mancha.</div>
<h3>Exemplo resolvido</h3>
<p>Um juazeiro de 6 m está a 30 m de uma lata usada como câmara escura, com 20 cm de comprimento. Qual é o tamanho da imagem?</p>
<p><b>Resolução:</b> i = o · d / D = 6 · 0,20 ÷ 30 = 0,04 m = <b>4 cm</b>, invertida.</p>
<p>[[exp:o=6,D=30,d=20|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Sob uma árvore, em dia de sol, as manchas redondas de luz no chão são pequenas imagens do Sol formadas pelas frestas entre as folhas, que funcionam como furinhos de câmara escura. Durante um eclipse parcial, essas manchas ficam em forma de meia-lua. A sombra nítida de um mourão ao meio-dia também é prova de que a luz anda em linha reta.</p>
<div class="lvq"><b>💭 Para refletir.</b> Usando a sombra de uma vara de 1 m e a sombra de um poste, medidas na mesma hora, como você descobriria a altura do poste sem subir nele?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Num meio homogêneo, a luz se propaga em linha reta.</li><li>A câmara escura forma imagem invertida.</li><li>Semelhança de triângulos: i/o = d/D.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a propagação retilínea em câmaras escuras, sombras, penumbras e eclipses. Os vestibulares pedem cálculos com semelhança de triângulos e as fases da Lua.</p>`);

LV('espelho-do-quarto',`<h3>Onde fica a imagem no espelho?</h3>
<p>Diante do espelho do quarto, a menina vê uma imagem que parece estar "dentro" do espelho, atrás do vidro. Quando ela se afasta, a imagem também se afasta. E existe uma pergunta prática: qual é o menor espelho que permite ver o corpo inteiro? A resposta vem das leis da reflexão.</p>
[[fig:|Menina de 1,50 m a 1,2 m do espelho: a imagem está 1,2 m atrás dele, a 2,4 m dela, e um espelho de 75 cm basta.]]
<h3>As leis da reflexão</h3>
<p>Quando a luz bate numa superfície lisa e volta, ocorre a <b>reflexão regular</b>. Ela obedece a duas leis: o raio incidente, o raio refletido e a reta normal (perpendicular ao espelho) estão no mesmo plano; e o <b>ângulo de incidência é igual ao ângulo de reflexão</b>.</p>
<h3>A imagem no espelho plano</h3>
<p>Os raios refletidos parecem vir de um ponto atrás do espelho. Ali o olho "vê" a imagem, que é <b>virtual</b> (não se forma de verdade atrás do vidro), <b>direita</b>, do <b>mesmo tamanho</b> do objeto e <b>simétrica</b> em relação ao espelho:</p>
<div class="lveq">distância da imagem ao espelho = distância do objeto ao espelho<small>a imagem troca a direita pela esquerda (reversão)</small></div>
<p>Como a imagem está tão atrás quanto a pessoa está na frente, quem se aproxima do espelho a 0,5 m/s vê a imagem também se aproximar a 0,5 m/s, e a distância entre as duas diminui a 1,0 m/s.</p>
<h3>O espelho mínimo</h3>
<p>Traçando os raios que saem dos pés e do alto da cabeça, refletem no espelho e chegam aos olhos, descobre-se que o espelho precisa ter apenas <b>metade da altura da pessoa</b>, qualquer que seja a distância:</p>
[[fig:d=2.5|A 2,5 m do espelho, a imagem fica a 5 m dela, e o espelho mínimo continua com 75 cm.]]
<p>[[exp:d=.5,H=1.5|Bem perto]] [[exp:d=3,H=1.5|Bem longe]] [[exp:d=1.2,H=1.9|Pessoa de 1,90 m]]</p>
<div class="lva"><b>⚠ Atenção.</b> Afastar-se do espelho não ajuda a se ver por inteiro: o tamanho mínimo do espelho não depende da distância. E a distância pedida pode ser até o espelho ou até a imagem; leia o enunciado com cuidado.</div>
<h3>Exemplo resolvido</h3>
<p>Uma menina de 1,60 m está a 1,5 m do espelho. A que distância está da sua imagem? Qual a altura mínima do espelho para ela se ver inteira?</p>
<p><b>Resolução:</b></p>
<ul><li>A imagem está 1,5 m atrás do espelho: distância menina–imagem = 1,5 + 1,5 = <b>3,0 m</b>.</li><li>Espelho mínimo: 1,60 ÷ 2 = <b>0,80 m</b>, com a borda de baixo na metade da altura entre os olhos e os pés.</li></ul>
<p>[[exp:d=1.5,H=1.6|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>Espelhos em salões e lojas dão a impressão de ambientes maiores. O retrovisor interno do carro é plano; os externos e os de ônibus e esquinas perigosas são convexos, para ampliar o campo de visão. A palavra AMBULÂNCIA escrita ao contrário na frente da viatura aparece correta no retrovisor de quem vai à frente.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que dois espelhos planos formando um ângulo de 90° mostram três imagens de um objeto colocado entre eles?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Reflexão: ângulo de incidência = ângulo de reflexão.</li><li>Espelho plano: imagem virtual, direita, do mesmo tamanho e simétrica.</li><li>Espelho mínimo para se ver inteiro: metade da altura da pessoa.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a reversão da imagem (como na palavra AMBULÂNCIA), o campo visual e a associação de espelhos. Os vestibulares pedem distâncias, velocidades da imagem e o tamanho mínimo do espelho.</p>`);

LV('fogao-solar',`<h3>Cozinhar só com a luz do sol</h3>
<p>No semiárido, o sol é forte quase o ano inteiro. Um <b>fogão solar</b>, feito com uma antena parabólica velha forrada de papel alumínio, junta os raios de sol num ponto onde se coloca a panela. Com ele dá para ferver água e cozinhar feijão sem lenha nem gás. O segredo é a forma do refletor: um <b>espelho côncavo</b>.</p>
[[fig:|Refletor de 1,2 m forrado com papel alumínio, sob 800 W/m²: cerca de 320 W chegam à panela, e 2 L de água fervem em uns 32 minutos.]]
<h3>Espelhos esféricos e parabólicos</h3>
<p>Um espelho curvo com a face espelhada voltada para dentro é <b>côncavo</b>. Os raios que chegam paralelos ao seu eixo, como os raios de sol, refletem e se cruzam num ponto chamado <b>foco</b>. No espelho em forma de parábola, todos os raios paralelos passam exatamente pelo foco; por isso a panela é colocada ali, onde a luz se concentra e o aquecimento é intenso.</p>
<h3>Quanta energia chega à panela?</h3>
<p>O sol entrega uma certa potência por metro quadrado, a <b>intensidade solar</b> I (cerca de 800 a 1 000 W/m² ao meio-dia). O refletor capta essa luz em toda a sua área e envia uma parte para a panela:</p>
<div class="lveq">P = I · A · η &nbsp;&nbsp; com &nbsp;&nbsp; A = π·r²<small>η = fração da energia captada que realmente aquece a água · r = metade do diâmetro</small></div>
<p>O tempo para aquecer vem do calor sensível: Q = m·c·ΔT e t = Q/P. Como a área cresce com o quadrado do raio, aumentar o refletor reduz muito o tempo:</p>
[[fig:d=2|Refletor de 2 m: a área quase triplica e a água ferve em menos de 12 minutos.]]
<p>[[exp:d=1.2,e=.35|Lata velha amassada]] [[exp:d=1.2,e=.7|Espelhinhos colados]] [[exp:I=400|Sol fraco]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na área do círculo, use o <b>raio</b>, que é metade do diâmetro. Usar o diâmetro multiplica a área por 4. E nunca olhe para o foco do fogão: a luz concentrada pode queimar a vista.</div>
<h3>Exemplo resolvido</h3>
<p>Um fogão solar de espelhinhos tem refletor de 1,2 m de diâmetro e aproveita, no total, 45,5% da luz que recebe (800 W/m²). Quanto tempo leva para aquecer 2 L de água de 25 °C a 100 °C? Use c = 4 186 J/(kg·°C).</p>
<p><b>Resolução:</b></p>
<ul><li>Área: A = 3,14 · 0,6² ≈ 1,13 m².</li><li>Potência útil: P = 800 · 1,13 · 0,455 ≈ 412 W.</li><li>Calor: Q = 2 · 4 186 · 75 ≈ 628 000 J.</li><li>Tempo: t ≈ 628 000 ÷ 412 ≈ 1 525 s, cerca de <b>25 minutos</b>.</li></ul>
<p>[[exp:d=1.2,I=800,m=2,e=.7|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Fogões solares feitos de antena parabólica velha são usados em comunidades do semiárido para cozinhar e ferver água, economizando lenha e gás e reduzindo o desmatamento da caatinga. O espelho côncavo também está no farol da moto, na lanterna e no espelho de aumento de fazer barba.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a panela do fogão solar deve ser escura por fora, e não brilhante?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Espelho côncavo concentra raios paralelos no foco.</li><li>Potência captada: P = I·A·η, com A = πr².</li><li>Tempo de aquecimento: t = m·c·ΔT / P.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra fogões e aquecedores solares, a escolha de cores e materiais e os cálculos de potência e energia. Os vestibulares pedem a formação de imagens em espelhos esféricos e a equação de Gauss.</p>`);

LV('pesca-de-zagaia',`<h3>Por que o pescador erra o peixe?</h3>
<p>No açude raso, o pescador mira a zagaia direto no peixe e erra: a ponta passa por cima dele. O peixe não está onde parece. A luz que sai do peixe muda de direção ao passar da água para o ar, e o olho, acostumado a seguir linhas retas, "vê" o peixe num lugar mais raso. Esse fenômeno é a <b>refração</b>.</p>
[[fig:|Peixe a 1 m de profundidade, visto a 35° da vertical: ele parece estar a apenas 68 cm.]]
<h3>A refração e o índice de refração</h3>
<p>A luz viaja mais devagar na água do que no ar. O <b>índice de refração</b> mede isso: n = c/v, em que c é a velocidade da luz no vácuo. Para a água, n ≈ 1,33. Quando a luz passa obliquamente de um meio para outro, ela muda de direção, seguindo a <b>lei de Snell</b>:</p>
<div class="lveq">n₁ · sen θ₁ = n₂ · sen θ₂<small>θ = ângulo do raio com a normal (a perpendicular à superfície)</small></div>
<p>Ao sair da água para o ar, o raio se afasta da normal. Prolongando esse raio para trás, em linha reta, chega-se a um ponto acima do peixe verdadeiro: a <b>imagem</b> que o pescador vê.</p>
<h3>A profundidade aparente</h3>
<p>Olhando quase de cima, a profundidade aparente é a profundidade real dividida pelo índice de refração. Olhando mais inclinado, o peixe parece ainda mais raso:</p>
<div class="lveq">h' ≈ h / n &nbsp;&nbsp; (visão quase vertical)</div>
[[fig:a=60|A 60° da vertical, o mesmo peixe parece estar a menos de 50 cm: quanto mais inclinada a visada, maior o engano.]]
<p>[[exp:a=0,n=1.33|Olhando de cima]] [[exp:a=35,n=1.47|No óleo de cozinha]]</p>
<div class="lva"><b>⚠ Atenção.</b> Os ângulos da lei de Snell são medidos em relação à <b>normal</b>, e não à superfície. E o objeto parece mais raso, e não mais fundo, quando quem olha está no ar.</div>
<h3>A reflexão total</h3>
<p>Se um raio vindo de dentro da água chega à superfície muito inclinado, com ângulo maior que o <b>ângulo limite</b> L, ele não sai: é todo refletido de volta. Para a água: sen L = 1/1,33 ≈ 0,75, ou seja, L ≈ 49°. É a <b>reflexão total</b>, usada nas fibras ópticas.</p>
<h3>Exemplo resolvido</h3>
<p>Um peixe está a 1,2 m de profundidade, e o pescador olha quase de cima. A que profundidade ele parece estar? (n<sub>água</sub> = 1,33)</p>
<p><b>Resolução:</b> h' = 1,2 ÷ 1,33 ≈ <b>0,90 m</b>. O peixe parece 30 cm mais raso: é preciso mirar abaixo de onde ele aparece.</p>
<p>[[exp:h=1.2,a=0,n=1.33|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Pescadores de zagaia aprendem na prática a mirar abaixo do peixe. Pelo mesmo motivo, o açude parece mais raso do que é, e é perigoso pular achando que dá pé. A colher no copo d'água parece quebrada, e uma moeda no fundo de uma xícara "aparece" quando se coloca água.</p>
<div class="lvq"><b>💭 Para refletir.</b> Do ponto de vista do peixe, olhando para cima, o pescador parece mais alto ou mais baixo do que realmente está?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Refração: mudança de direção da luz ao trocar de meio.</li><li>Lei de Snell: n₁·sen θ₁ = n₂·sen θ₂.</li><li>Visto do ar, o objeto na água parece mais raso: h' ≈ h/n.</li><li>Acima do ângulo limite, ocorre reflexão total.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a profundidade aparente, a reflexão total em fibras ópticas e a dispersão da luz. Os vestibulares pedem a lei de Snell e o cálculo do ângulo limite.</p>`);

LV('arco-iris',`<h3>De onde vêm as cores do arco-íris?</h3>
<p>Depois de uma pancada de chuva no fim da tarde, o arco-íris aparece no céu, sempre do lado oposto ao Sol. Ele nunca aparece ao meio-dia, e as cores vêm sempre na mesma ordem: vermelho por fora, violeta por dentro. Para entender, é preciso juntar três fenômenos que acontecem dentro de cada gota de chuva: <b>refração</b>, <b>reflexão</b> e <b>dispersão</b>.</p>
[[fig:|Sol a 15° de altura: o topo do arco-íris fica a cerca de 27° acima do horizonte.]]
<h3>A luz branca é uma mistura de cores</h3>
<p>A luz do Sol parece branca, mas é a mistura de todas as cores. O índice de refração da água é um pouco diferente para cada cor: maior para o violeta (≈ 1,343) e menor para o vermelho (≈ 1,331). Por isso, ao entrar na água, cada cor se desvia um pouco diferente e elas se separam. Essa separação é a <b>dispersão da luz</b>, a mesma que ocorre num prisma.</p>
<div class="lveq">n₁ · sen θ₁ = n₂ · sen θ₂<small>lei de Snell · n depende da cor: n<sub>violeta</sub> &gt; n<sub>vermelho</sub></small></div>
<h3>O caminho da luz na gota</h3>
<p>O raio de sol entra na gota (refração), bate no fundo dela e volta (reflexão), e sai de novo (outra refração). A luz sai concentrada num ângulo de cerca de <b>42° para o vermelho</b> e <b>40° para o violeta</b>, medidos a partir da direção da sombra da cabeça de quem observa. Cada pessoa vê o arco formado pelas gotas que estão exatamente nesse ângulo; por isso o arco-íris é um círculo centrado no ponto oposto ao Sol.</p>
<p>Se o Sol está alto, o centro desse círculo fica muito abaixo do horizonte, e o arco desaparece:</p>
[[fig:h=45|Sol a 45°: o arco ficaria abaixo do horizonte, por isso não se vê arco-íris perto do meio-dia.]]
<p>[[exp:h=0|Sol se pondo]] [[exp:h=30|Sol a 30°]] [[exp:h=42|Sol a 42°]]</p>
<div class="lva"><b>⚠ Atenção.</b> O arco-íris não está num lugar fixo do céu: cada observador vê o seu, formado por gotas diferentes. E é a <b>dispersão</b>, e não a reflexão, que separa as cores.</div>
<h3>Exemplo resolvido</h3>
<p>Um raio de luz passa do ar (n = 1,00) para a água (n = 1,33) com ângulo de incidência de 53° (sen 53° = 0,80). Qual é o ângulo de refração? (sen 37° = 0,60)</p>
<p><b>Resolução:</b></p>
<ul><li>Snell: 1,00 · 0,80 = 1,33 · sen θ₂, então sen θ₂ ≈ 0,60.</li><li>θ₂ ≈ <b>37°</b>: a luz se aproxima da normal ao entrar na água.</li><li>Velocidade na água: v = c/n = 3·10⁸ ÷ 1,33 ≈ 2,26·10⁸ m/s.</li></ul>
<h3>No dia a dia do campo</h3>
<p>No sertão, o arco-íris aparece no fim da tarde, depois da chuva, sempre do lado oposto ao Sol: a leste, quando o Sol se põe a oeste. Também se vê arco-íris no borrifo da mangueira ou do aspersor, com o Sol às costas. Às vezes surge um segundo arco, mais fraco e com as cores invertidas, formado por duas reflexões dentro da gota.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que, de dentro de um avião, às vezes se vê o arco-íris como um círculo completo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>A luz branca é a mistura das cores.</li><li>Dispersão: cada cor tem um índice de refração diferente.</li><li>Na gota: refração, reflexão e refração; o arco fica a cerca de 42° da sombra do observador.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a dispersão da luz em prismas e no arco-íris, a cor dos objetos e a lei de Snell. Os vestibulares pedem a ordem das cores e o desvio da luz em prismas.</p>`);

LV('lupa-na-folha',`<h3>A mesma lente que amplia e que queima</h3>
<p>Com a lupa, o menino lê a bula do remédio do gado, de letra miúda. Com a mesma lupa ao sol, ele queima uma folha seca. Uma única lente faz as duas coisas porque é uma <b>lente convergente</b>: o tipo de imagem que ela forma depende de onde está o objeto em relação ao seu <b>foco</b>.</p>
[[fig:|Lupa de foco 10 cm com a bula a 6 cm: imagem virtual, direita e 2,5 vezes maior.]]
<h3>Lentes convergentes</h3>
<p>Uma lente mais grossa no meio que nas bordas é <b>convergente</b>: os raios de sol, que chegam paralelos, saem dela e se cruzam no <b>foco</b>, a uma distância f da lente. Ali a energia se concentra, e a folha seca pega fogo.</p>
<h3>A equação das lentes</h3>
<p>A posição da imagem p' e o aumento A se calculam pela <b>equação de Gauss</b>:</p>
<div class="lveq">1/f = 1/p + 1/p' &nbsp;&nbsp;·&nbsp;&nbsp; A = −p'/p<small>p = distância do objeto · p' &gt; 0: imagem real · p' &lt; 0: imagem virtual · A &gt; 0: imagem direita</small></div>
<p>Com o objeto <b>entre o foco e a lente</b> (p &lt; f), a imagem é virtual, direita e maior: é a lupa. Com o objeto <b>além do foco</b> (p &gt; f), a imagem é real e invertida, e pode ser projetada numa parede:</p>
[[fig:p=15|Bula a 15 cm, além do foco: imagem real, invertida e 2 vezes maior, formada a 30 cm da lente.]]
<p>[[exp:f=10,p=9|Quase no foco]] [[exp:f=10,p=10|Exatamente no foco]] [[exp:f=10,p=30|Bem longe]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na equação de Gauss, o sinal de p' diz se a imagem é real ou virtual. E a lupa só funciona como lupa com o objeto <b>mais perto que o foco</b>.</div>
<h3>Exemplo resolvido</h3>
<p>Uma lupa tem distância focal de 10 cm. Uma bula é posta a 5 cm da lente. Onde se forma a imagem e qual é o aumento?</p>
<p><b>Resolução:</b></p>
<ul><li>1/p' = 1/10 − 1/5 = −1/10, então p' = <b>−10 cm</b> (virtual, do mesmo lado da bula).</li><li>A = −(−10) ÷ 5 = <b>+2</b>: imagem direita e duas vezes maior.</li></ul>
<p>[[exp:f=10,p=5|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Com uma lupa, os mais velhos leem bulas e letras miúdas. Ao sol, ela queima folhas secas, o que pode iniciar incêndios no mato seco do sertão. Garrafas PET cheias de água e cacos de vidro abandonados no pasto também funcionam como lentes e podem provocar queimadas.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que uma gota de água sobre a folha de uma planta, ao sol, pode deixar uma manchinha queimada?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Lente convergente concentra os raios de sol no foco.</li><li>Gauss: 1/f = 1/p + 1/p'; aumento A = −p'/p.</li><li>Objeto antes do foco: imagem virtual, direita e maior (lupa).</li><li>Objeto além do foco: imagem real e invertida.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra lupas, projetores, câmeras e o olho humano, quase sempre perguntando sobre o tipo de imagem. Os vestibulares pedem a equação de Gauss e o aumento linear.</p>`);

LV('oculos-da-vovo',`<h3>Por que a vovó estica o braço para ler?</h3>
<p>A vovó não consegue ler a Bíblia de perto e afasta o livro até o braço esticado. O neto, ao contrário, não enxerga o quadro da sala de aula de longe. Os dois precisam de óculos, mas de lentes opostas. Para entender por quê, é preciso olhar o <b>olho como um instrumento óptico</b>.</p>
[[fig:|Vovó que só lê a partir de 1 m: precisa de lente convergente de +3 di.]]
<h3>O olho e a acomodação</h3>
<p>O cristalino, atrás da pupila, é uma lente convergente que forma a imagem na retina. Para ver nitidamente objetos a diferentes distâncias, músculos mudam a sua curvatura: é a <b>acomodação</b>. O olho normal enxerga bem de cerca de 25 cm (o <b>ponto próximo</b>) até o infinito (o <b>ponto remoto</b>).</p>
<h3>Os defeitos da visão</h3>
<p>Na <b>miopia</b>, o olho é "comprido demais": a imagem de objetos distantes se forma antes da retina, e o ponto remoto fica perto. Corrige-se com lente <b>divergente</b>. Na <b>hipermetropia</b> e na <b>presbiopia</b> (vista cansada), o olho não consegue focalizar de perto, e o ponto próximo se afasta. Corrige-se com lente <b>convergente</b>. O "grau" dos óculos é a <b>vergência</b>, medida em dioptrias:</p>
<div class="lveq">V = 1/f &nbsp;&nbsp;(f em metros)<small>miopia: V = −1/PR · vista cansada: V = 1/0,25 − 1/PP · PR e PP em metros</small></div>
[[fig:tp=1,d=50|Neto míope que só vê bem até 50 cm: precisa de lente divergente de −2 di.]]
<p>[[exp:tp=0,d=50|Vista cansada leve]] [[exp:tp=0,d=200|Vista muito cansada]] [[exp:tp=1,d=200|Miopia leve]]</p>
<div class="lva"><b>⚠ Atenção.</b> Use as distâncias <b>em metros</b> para obter a vergência em dioptrias. Lente convergente tem vergência positiva; divergente, negativa.</div>
<h3>Exemplo resolvido</h3>
<p>Um jovem míope só vê nitidamente até 50 cm. Sua avó só lê com o papel a 1 m de distância. Quais lentes cada um precisa?</p>
<p><b>Resolução:</b></p>
<ul><li>Neto: V = −1/0,5 = <b>−2 di</b>, lente divergente ("2 graus de miopia").</li><li>Avó: V = 1/0,25 − 1/1 = 4 − 1 = <b>+3 di</b>, lente convergente.</li></ul>
<p><b>Interpretação:</b> os óculos da avó funcionam como lupa, aumentando as letras; os do neto diminuem as letras quando colocados sobre um texto.</p>
<p>[[exp:tp=0,d=100|Conferir: avó]] [[exp:tp=1,d=50|Conferir: neto]]</p>
<h3>No dia a dia do campo</h3>
<p>A vista cansada atinge quase todo mundo depois dos 40 anos. No campo, muitas crianças têm miopia não diagnosticada e acham que "são ruins na leitura do quadro". Campanhas de saúde ocular nas escolas e consultas pelo SUS fazem diferença no aprendizado.</p>
<div class="lvq"><b>💭 Para refletir.</b> Como você descobriria, só olhando através dos óculos de alguém para um texto, se a lente é para miopia ou para vista cansada?</div>
<div class="lvr"><b>Em resumo</b><ul><li>O cristalino é uma lente convergente que se acomoda.</li><li>Miopia: lente divergente, V = −1/PR.</li><li>Hipermetropia e presbiopia: lente convergente.</li><li>Vergência V = 1/f, em dioptrias ("graus").</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra os defeitos da visão e o tipo de lente que os corrige, muitas vezes com esquemas do olho. Os vestibulares pedem o cálculo da vergência a partir dos pontos próximo e remoto.</p>`);

LV('balanco',`<h3>O ritmo certo para empurrar o balanço</h3>
<p>O balanço de pneu pendurado no pé de manga sobe cada vez mais quando a gente empurra no ritmo certo. Fora do ritmo, os empurrões se atrapalham e ele quase não sai do lugar. Esse ritmo certo não depende da força de quem empurra: depende do <b>comprimento da corda</b>. E o fenômeno de crescer cada vez mais tem nome: <b>ressonância</b>.</p>
[[fig:|Corda de 2,5 m, empurrões a cada 3,2 s: o ritmo coincide com o período natural (3,17 s) e o balanço entra em ressonância.]]
<h3>O pêndulo simples</h3>
<p>Um peso preso a um fio, oscilando com pequenas amplitudes, é um <b>pêndulo simples</b>. O tempo de uma ida e volta completa é o <b>período</b> T. Para ângulos pequenos, ele não depende da massa nem da amplitude, só do comprimento L e da gravidade g:</p>
<div class="lveq">T = 2π · √(L/g) &nbsp;&nbsp;·&nbsp;&nbsp; f = 1/T</div>
<p>Esse é o período natural do balanço, o ritmo em que ele "gosta" de oscilar. Quadruplicando o comprimento, o período dobra.</p>
<h3>A ressonância</h3>
<p>Quando um sistema recebe impulsos periódicos com a mesma frequência da sua oscilação natural, cada empurrão chega no momento certo e acrescenta energia: a amplitude cresce. Isso é a <b>ressonância</b>. Com outro ritmo, alguns empurrões chegam a favor e outros contra:</p>
[[fig:Te=2|Empurrões a cada 2 s, fora do ritmo: os impulsos se anulam e o balanço quase não sobe.]]
<p>[[exp:L=1,Te=2|Corda de 1 m]] [[exp:L=4,Te=4|Corda de 4 m]] [[exp:L=2.5,Te=4.5|Ritmo lento demais]]</p>
<div class="lva"><b>⚠ Atenção.</b> O período do pêndulo <b>não depende da massa</b>: uma criança e um adulto no mesmo balanço oscilam no mesmo ritmo. E empurrar a cada duas oscilações (2T) também funciona, com menos ganho.</div>
<h3>Exemplo resolvido</h3>
<p>Um balanço de pneu tem corda de 2,5 m. Qual é o seu período? A cada quanto tempo convém empurrar? (g = 9,8 m/s²)</p>
<p><b>Resolução:</b></p>
<ul><li>T = 2π · √(2,5 ÷ 9,8) ≈ 6,28 · 0,505 ≈ <b>3,17 s</b>.</li><li>Frequência: f = 1 ÷ 3,17 ≈ 0,32 Hz.</li><li>Para ressonância, empurre a cada 3,17 s (ou a cada 6,34 s).</li></ul>
<p>[[exp:L=2.5,Te=3.2|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>O balanço no galho do cajueiro é um pêndulo, e quem empurra aprende sozinho o ritmo certo. Relógios de pêndulo usavam o período fixo para marcar o tempo. A ressonância também explica por que uma ponte pode balançar perigosamente com o passo cadenciado de uma tropa, e por que um cantor consegue quebrar uma taça com a voz.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se o balanço fosse levado para a Lua, onde a gravidade é seis vezes menor, o ritmo certo de empurrar ficaria mais rápido ou mais lento?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Pêndulo simples: T = 2π√(L/g), independente da massa.</li><li>Cada sistema tem uma frequência natural de oscilação.</li><li>Ressonância: impulsos na frequência natural aumentam a amplitude.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a ressonância em pontes, taças, micro-ondas e na sintonia do rádio, e o período do pêndulo. Os vestibulares pedem cálculos com T = 2π√(L/g) e comparações entre planetas.</p>`);

LV('ondas-no-acude',`<h3>Círculos na água do açude</h3>
<p>Bata o pé na beira do açude e pequenas ondas saem em círculos, afastando-se. A água não vai junto com a onda: uma folha boiando apenas sobe e desce no mesmo lugar. O que viaja é a <b>energia</b>. Esse é o conceito central de <b>onda</b>: uma perturbação que se propaga transportando energia, sem transportar matéria.</p>
[[fig:|Batidas de 1,5 Hz em água de 40 cm: as ondas andam a cerca de 2 m/s e ficam separadas por 1,32 m.]]
<h3>As grandezas de uma onda</h3>
<p>A distância entre duas cristas vizinhas é o <b>comprimento de onda</b> λ. O número de ondas produzidas por segundo é a <b>frequência</b> f, medida em hertz (Hz), e o tempo entre duas ondas é o <b>período</b> T = 1/f. Em um período, a onda avança exatamente um comprimento de onda; daí a equação fundamental:</p>
<div class="lveq">v = λ · f</div>
<p>A frequência é definida pela <b>fonte</b>, o pé que bate; a velocidade é definida pelo <b>meio</b>. Em água rasa, as ondas andam mais rápido onde a água é mais funda:</p>
<div class="lveq">v ≈ √(g · h)<small>ondas em água rasa · h = profundidade</small></div>
[[fig:h=.1|Mesma batida em água de 10 cm: a onda fica mais lenta e as cristas ficam mais próximas.]]
<p>[[exp:f=.5,h=.4|Batidas lentas]] [[exp:f=4,h=.4|Batidas rápidas]] [[exp:f=1.5,h=1.5|Água funda]]</p>
<div class="lva"><b>⚠ Atenção.</b> Quando a onda passa para outro meio (água mais rasa, por exemplo), a <b>frequência não muda</b>; mudam a velocidade e o comprimento de onda. E bater mais rápido não deixa a onda mais veloz: só a deixa mais curta.</div>
<h3>Exemplo resolvido</h3>
<p>Um menino bate na água 2 vezes por segundo, num trecho de 0,4 m de profundidade. Qual é o comprimento de onda? E num trecho de 0,1 m? (g = 9,8 m/s²)</p>
<p><b>Resolução:</b></p>
<ul><li>Trecho de 0,4 m: v = √(9,8 · 0,4) ≈ 1,98 m/s; λ = 1,98 ÷ 2 ≈ <b>0,99 m</b>.</li><li>Trecho de 0,1 m: v = √(9,8 · 0,1) ≈ 0,99 m/s; a frequência continua 2 Hz; λ ≈ <b>0,49 m</b>.</li></ul>
<p><b>Interpretação:</b> ao chegar na parte rasa, as ondas ficam mais lentas e mais curtas.</p>
<p>[[exp:f=2,h=.4|Conferir: 0,4 m]] [[exp:f=2,h=.1|Conferir: 0,1 m]]</p>
<h3>No dia a dia do campo</h3>
<p>Ao jogar uma pedra no açude, os círculos se afastam e ficam mais fracos, porque a energia se espalha por um anel cada vez maior. Na beira, a água rasa freia as ondas e as faz "se empilhar". O balanço da canoa ancorada permite medir a frequência: basta contar quantas vezes ela sobe e desce num certo tempo.</p>
<div class="lvq"><b>💭 Para refletir.</b> O som e a luz também são ondas. Qual delas precisa de um meio material para se propagar?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Onda transporta energia, não matéria.</li><li>v = λ·f; período T = 1/f.</li><li>A fonte define a frequência; o meio define a velocidade.</li><li>Ao mudar de meio, f se mantém e λ muda.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a equação v = λf em ondas na água, no som, no rádio e no celular, e a distinção entre ondas mecânicas e eletromagnéticas. Os vestibulares pedem a refração de ondas e os gráficos de ondas.</p>`);

LV('trovao',`<h3>Contar os segundos até o trovão</h3>
<p>Na quadra chuvosa, o sertanejo vê o clarão do relâmpago e começa a contar: "um, dois, três..." até ouvir o trovão. Quanto maior a conta, mais longe caiu o raio. A regra funciona porque o relâmpago e o trovão nascem juntos, mas a <b>luz</b> chega quase instantaneamente, e o <b>som</b> chega bem depois.</p>
[[fig:|Trovão 6 s depois do clarão, com o ar a 30 °C: o raio caiu a cerca de 2,1 km.]]
<h3>A velocidade do som</h3>
<p>O som é uma onda mecânica: precisa de um meio material, como o ar, para se propagar. No ar, ele anda cerca de 340 m/s, e um pouco mais rápido no ar quente. Uma boa aproximação é:</p>
<div class="lveq">v<sub>som</sub> ≈ 331 + 0,6 · T &nbsp;&nbsp;(m/s, T em °C)</div>
<p>A luz anda a 300 000 km/s, quase um milhão de vezes mais rápido que o som. Para distâncias de alguns quilômetros, o tempo da luz é desprezível, e a distância do raio é:</p>
<div class="lveq">d = v<sub>som</sub> · Δt<small>regra prática: d (km) ≈ segundos ÷ 3</small></div>
[[fig:dt=15|Trovão 15 s depois: o raio está a uns 5 km, mas a tempestade pode chegar em poucos minutos.]]
<p>[[exp:dt=3,T=30|3 segundos]] [[exp:dt=20,T=30|20 segundos]] [[exp:dt=6,T=10|Ar frio]]</p>
<div class="lva"><b>⚠ Atenção.</b> O som não se propaga no vácuo; a luz sim. E o trovão não é "o barulho do raio batendo no chão": é o ar aquecido de repente pelo raio, que se expande violentamente e gera a onda sonora.</div>
<h3>Exemplo resolvido</h3>
<p>Um agricultor vê o relâmpago e conta 12 segundos até ouvir o trovão. O ar está a 25 °C. A que distância caiu o raio?</p>
<p><b>Resolução:</b></p>
<ul><li>Velocidade do som: v ≈ 331 + 0,6 · 25 = 346 m/s.</li><li>Distância: d = 346 · 12 ≈ <b>4 150 m</b>, cerca de 4,2 km.</li><li>Pela regra prática (12 ÷ 3): 4 km, um valor bem próximo.</li></ul>
<p>[[exp:dt=12,T=25|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Se o intervalo entre o clarão e o trovão diminui, a tempestade está chegando. A regra de segurança 30-30 diz: com menos de 30 segundos entre clarão e trovão, procure abrigo; e espere 30 minutos depois do último trovão para sair. Nunca se abrigue embaixo de árvore isolada nem fique no meio do campo aberto ou dentro do açude.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que, num jogo de futebol visto de longe, a gente vê o chute antes de ouvir o barulho da bola?</div>
<div class="lvr"><b>Em resumo</b><ul><li>O som é uma onda mecânica: precisa de meio.</li><li>No ar, v ≈ 331 + 0,6·T (cerca de 340 m/s).</li><li>Distância do raio: d = v·Δt, ou segundos ÷ 3 em km.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a diferença entre as velocidades da luz e do som, a segurança em tempestades e o cálculo de distâncias. Os vestibulares pedem a velocidade do som em meios diferentes.</p>`);

LV('eco-na-serra',`<h3>A voz que volta da serra</h3>
<p>Grite de frente para a serra ou para o paredão do açude e, um instante depois, a voz volta: é o <b>eco</b>. Ele acontece porque o som, como qualquer onda, se <b>reflete</b> ao encontrar um obstáculo. Medindo o tempo que o eco demora, dá até para calcular a distância até a serra.</p>
[[fig:|Serra a 170 m, ar a 30 °C: o eco volta em quase 1 segundo, bem separado da voz.]]
<h3>A reflexão do som</h3>
<p>O som se propaga no ar a cerca de 340 m/s e, ao bater numa superfície grande e dura, como uma rocha ou uma parede, volta para trás. O tempo do eco corresponde ao caminho de <b>ida e volta</b>:</p>
<div class="lveq">Δt = 2d / v &nbsp;&nbsp;⇔&nbsp;&nbsp; d = v · Δt / 2<small>v ≈ 331 + 0,6·T (m/s)</small></div>
<h3>Eco ou reverberação?</h3>
<p>O ouvido humano só distingue dois sons como separados se houver um intervalo de pelo menos <b>0,1 segundo</b> entre eles. Se o obstáculo está a menos de uns 17 metros, o som refletido volta antes disso e se mistura com a voz, prolongando-a: é a <b>reverberação</b>, comum em salas vazias e igrejas.</p>
[[fig:d=15|Parede a 15 m: o som volta em menos de 0,1 s e vira reverberação, e não eco.]]
<p>[[exp:d=50,T=30|Paredão a 50 m]] [[exp:d=600,T=30|Serra a 600 m]] [[exp:d=17,T=20|O limite do eco]]</p>
<div class="lva"><b>⚠ Atenção.</b> O tempo do eco é de ida <b>e volta</b>: para achar a distância, divida o caminho total por 2. Esquecer isso é o erro mais comum nessas questões.</div>
<h3>Exemplo resolvido</h3>
<p>Um vaqueiro grita perto de um paredão e ouve o eco 2,5 s depois. O ar está a 25 °C. A que distância está o paredão?</p>
<p><b>Resolução:</b></p>
<ul><li>Velocidade do som: v ≈ 331 + 0,6 · 25 = 346 m/s.</li><li>Caminho total: 346 · 2,5 = 865 m.</li><li>Distância: 865 ÷ 2 ≈ <b>433 m</b>.</li></ul>
<p>[[exp:d=435,T=25|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Nas serras do Ceará, gritar e ouvir o eco é brincadeira antiga. Pescadores usam o sonar (ecobatímetro) para achar cardumes e medir a profundidade do açude, e morcegos caçam insetos pela ecolocalização. O ultrassom dos exames médicos e veterinários também é uma aplicação do eco.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma sala de aula com paredes nuas e piso de cerâmica tem muita reverberação. O que você mudaria nela para melhorar a acústica?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Eco é a reflexão do som num obstáculo.</li><li>Δt = 2d/v: o tempo é de ida e volta.</li><li>Abaixo de 0,1 s (cerca de 17 m), ocorre reverberação.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra sonar, ultrassom, ecolocalização de morcegos e golfinhos e a acústica de ambientes. Os vestibulares pedem o cálculo de distâncias pelo tempo do eco.</p>`);

LV('barulho-do-trator',`<h3>O barulho que cansa o ouvido</h3>
<p>O trator, a motosserra e a roçadeira fazem um barulho tão forte que, depois de anos de trabalho sem proteção, muitos agricultores perdem parte da audição. Essa perda é lenta, indolor e irreversível. Para entender o risco, é preciso conhecer a escala que mede a "força" do som: o <b>decibel</b>.</p>
[[fig:|Trator a 2 m de distância, sem protetor: cerca de 94 dB, o que permite pouco mais de 2 horas de exposição por dia.]]
<h3>Intensidade sonora e decibéis</h3>
<p>O som transporta energia. A <b>intensidade sonora</b> é a potência que atravessa cada metro quadrado. O ouvido percebe intensidades de valores muito diferentes, por isso se usa uma escala logarítmica, o <b>nível sonoro</b> em decibéis (dB):</p>
<div class="lveq">β = 10 · log (I / I₀)<small>I₀ = 10⁻¹² W/m² (limiar da audição) · +10 dB = intensidade 10 vezes maior</small></div>
<p>Ao se afastar da fonte, o som se espalha por uma área maior. Cada vez que a distância <b>dobra</b>, a intensidade cai para um quarto, e o nível cai cerca de <b>6 dB</b>.</p>
<h3>O limite seguro</h3>
<p>A norma de segurança no trabalho brasileira (NR-15) permite 85 dB por 8 horas diárias; a cada 5 dB a mais, o tempo permitido cai pela metade. O protetor auricular reduz o nível em cerca de 20 dB:</p>
[[fig:p=20|O mesmo trator com protetor: cerca de 74 dB no ouvido, seguro para a jornada inteira.]]
<p>[[exp:fo=110,r=2,p=0|Motosserra]] [[exp:fo=100,r=10,p=0|Trator a 10 m]] [[exp:fo=110,r=2,p=20|Motosserra com protetor]]</p>
<div class="lva"><b>⚠ Atenção.</b> Decibéis não se somam de forma simples: 90 dB não é "um pouco mais" que 80 dB, é uma intensidade <b>10 vezes maior</b>. E a perda auditiva por ruído não tem cura.</div>
<h3>Exemplo resolvido</h3>
<p>Um trator produz 100 dB a 1 m. O motorista fica a 2 m do motor. Qual o nível no seu ouvido? Quanto tempo pode trabalhar por dia? E com protetor de −20 dB?</p>
<p><b>Resolução:</b></p>
<ul><li>Dobrando a distância: 100 − 6 = <b>94 dB</b>.</li><li>Pela NR-15: 90 dB → 4 h; 95 dB → 2 h. Em 94 dB, cerca de <b>2,3 h</b>.</li><li>Com protetor: 94 − 20 = <b>74 dB</b>, abaixo do limite de 85 dB.</li></ul>
<p><b>Interpretação:</b> sem protetor, um dia inteiro no trator ultrapassa o limite; com protetor, a jornada fica segura.</p>
<p>[[exp:fo=100,r=2,p=0|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Motosserra (cerca de 110 dB), roçadeira (cerca de 105 dB) e trator sem cabine estão entre os ruídos mais fortes do trabalho rural. Muitos trabalhadores mais velhos têm perda auditiva por nunca terem usado protetor. Paredões de som em festas, com mais de 110 dB perto das caixas, também causam danos.</p>
<div class="lvq"><b>💭 Para refletir.</b> Duas motosserras iguais funcionando juntas produzem o dobro de decibéis de uma só? Quantos dB a mais?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Nível sonoro: β = 10·log(I/I₀), em dB.</li><li>+10 dB: intensidade 10 vezes maior; dobrar a distância: cerca de −6 dB.</li><li>Limite: 85 dB por 8 h; o protetor reduz cerca de 20 dB.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a escala de decibéis, a poluição sonora e a saúde auditiva, muitas vezes com tabelas de níveis sonoros. Os vestibulares pedem cálculos com logaritmos e a relação entre intensidade e distância.</p>`);

LV('viola',`<h3>Como a viola faz as notas?</h3>
<p>O violeiro aperta a tarraxa e o som fica mais agudo. Aperta a corda contra o braço da viola, encurtando a parte que vibra, e o som também fica mais agudo. Cada nota é uma <b>frequência</b> de vibração da corda, e essa frequência depende de três coisas: o comprimento, a tensão e a "grossura" da corda.</p>
[[fig:|Corda de 65 cm com tensão de 80 N vibrando no modo fundamental: cerca de 243 Hz.]]
<h3>Ondas estacionárias na corda</h3>
<p>Quando a corda é tocada, ondas correm até as pontas presas, refletem e voltam. A superposição das ondas que vão e voltam forma uma <b>onda estacionária</b>: pontos que não se movem (<b>nós</b>) e pontos que vibram ao máximo (<b>ventres</b>). As pontas presas são sempre nós. Por isso a corda só vibra em certos modos, os <b>harmônicos</b>, em que cabe um número inteiro de meios comprimentos de onda:</p>
<div class="lveq">f<sub>n</sub> = n · v / (2L) &nbsp;&nbsp;·&nbsp;&nbsp; v = √(T/μ)<small>n = 1, 2, 3... · T = tensão · μ = massa por metro da corda</small></div>
<p>Mais tensão deixa a onda mais rápida e o som mais agudo; corda mais curta também. Cordas mais grossas (μ maior) dão sons graves.</p>
[[fig:n=3|A mesma corda no 3º harmônico: três ventres, quatro nós e frequência três vezes maior, cerca de 730 Hz.]]
<p>[[exp:L=.65,T=150,n=1|Corda bem esticada]] [[exp:L=.33,T=80,n=1|Corda pela metade]] [[exp:L=.65,T=80,n=2|2º harmônico]]</p>
<div class="lva"><b>⚠ Atenção.</b> Encurtar a corda pela metade dobra a frequência (uma oitava acima). Mas, para dobrar a frequência só pela tensão, é preciso <b>quadruplicar</b> a tensão, por causa da raiz quadrada.</div>
<h3>Exemplo resolvido</h3>
<p>Uma corda de viola tem 0,5 m de comprimento vibrando, massa de 0,8 g por metro e tensão de 80 N. Qual é a frequência fundamental? E a do 3º harmônico?</p>
<p><b>Resolução:</b></p>
<ul><li>μ = 0,8 g/m = 0,0008 kg/m.</li><li>Velocidade: v = √(80 ÷ 0,0008) = √100 000 ≈ 316 m/s.</li><li>Fundamental: f₁ = 316 ÷ (2 · 0,5) ≈ <b>316 Hz</b>.</li><li>3º harmônico: f₃ = 3 · 316 ≈ <b>949 Hz</b>.</li></ul>
<p>[[exp:L=.5,T=80,n=1|Conferir: fundamental]] [[exp:L=.5,T=80,n=3|Conferir: 3º harmônico]]</p>
<h3>No dia a dia do campo</h3>
<p>Os violeiros e cantadores de repente afinam a viola de ouvido, ajustando a tensão das cordas. A rabeca, o violão, o cavaquinho e o berimbau usam o mesmo princípio. No berimbau, encostar a moeda na corda muda o comprimento que vibra e, com ele, a nota.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que as cordas mais graves do violão são mais grossas, se todas têm o mesmo comprimento?</div>
<div class="lvr"><b>Em resumo</b><ul><li>A corda presa forma ondas estacionárias, com nós nas pontas.</li><li>f<sub>n</sub> = n·v/(2L), com v = √(T/μ).</li><li>Mais tensão, corda mais curta ou mais fina: som mais agudo.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a relação entre altura do som e frequência, timbre e harmônicos em instrumentos musicais. Os vestibulares pedem cálculos com f = nv/2L e a fórmula de Taylor.</p>`);

LV('pifano',`<h3>O som que sai de um tubo</h3>
<p>O pífano das bandas cabaçais do Cariri, feito de taboca, e o berrante do vaqueiro não têm cordas: o som nasce do <b>ar vibrando dentro de um tubo</b>. Tubos mais compridos dão sons mais graves, e fechar uma das pontas muda completamente a nota. São os <b>tubos sonoros</b>.</p>
[[fig:|Tubo aberto de 40 cm (como o pífano): frequência fundamental de 425 Hz.]]
<h3>Ondas estacionárias no ar</h3>
<p>Ao soprar, o ar dentro do tubo vibra e forma ondas estacionárias de som. Numa ponta <b>aberta</b>, o ar vibra livremente: ali fica um <b>ventre</b>. Numa ponta <b>fechada</b>, o ar não pode se mover: ali fica um <b>nó</b>. Esse detalhe muda quais frequências o tubo consegue produzir:</p>
<div class="lveq">Tubo aberto: f<sub>n</sub> = n · v / (2L) &nbsp;&nbsp;(n = 1, 2, 3...)<small>v ≈ 340 m/s (velocidade do som no ar)</small></div>
<div class="lveq">Tubo fechado: f<sub>n</sub> = n · v / (4L) &nbsp;&nbsp;(n = 1, 3, 5... só ímpares)</div>
<p>Com o mesmo comprimento, o tubo fechado soa uma oitava abaixo do aberto, e só tem harmônicos ímpares:</p>
[[fig:tp=4|O mesmo tubo de 40 cm fechado numa ponta: a fundamental cai para cerca de 213 Hz.]]
<p>[[exp:L=.2,tp=2,k=1|Tubo curto]] [[exp:L=1.2,tp=2,k=1|Tubo longo (berrante)]] [[exp:L=.4,tp=4,k=2|Fechado, 2º modo (n = 3)]]</p>
<div class="lva"><b>⚠ Atenção.</b> No tubo fechado, os harmônicos são só os ímpares (1, 3, 5...); o "segundo harmônico" de um tubo fechado não existe. Leia com cuidado se a questão fala em "segundo modo" ou "segundo harmônico".</div>
<h3>Exemplo resolvido</h3>
<p>Um pífano funciona como tubo aberto de 34 cm. Qual é sua nota fundamental e quais são os três primeiros harmônicos? E se fosse fechado numa ponta? (v = 340 m/s)</p>
<p><b>Resolução:</b></p>
<ul><li>Aberto: f₁ = 340 ÷ (2 · 0,34) = <b>500 Hz</b>; harmônicos 500, 1 000 e 1 500 Hz.</li><li>Fechado: f₁ = 340 ÷ (4 · 0,34) = <b>250 Hz</b>; harmônicos 250, 750 e 1 250 Hz.</li></ul>
<p>[[exp:L=.34,tp=2,k=1|Conferir: aberto]] [[exp:L=.34,tp=4,k=1|Conferir: fechado]]</p>
<h3>No dia a dia do campo</h3>
<p>As bandas cabaçais tocam pífanos com furos abertos a fogo na taboca: tapar e destapar os furos muda o comprimento efetivo do tubo e, com ele, a nota. O berrante, o apito e a garrafa em que se sopra na boca também são tubos sonoros. Encher uma garrafa na torneira produz um som cada vez mais agudo, porque a coluna de ar diminui.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma garrafa com água pela metade soa mais grave ou mais aguda quando você sopra na boca do que quando bate nela com uma colher? Por quê?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Ponta aberta: ventre; ponta fechada: nó.</li><li>Tubo aberto: f = nv/2L, todos os harmônicos.</li><li>Tubo fechado: f = nv/4L, só harmônicos ímpares.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra instrumentos de sopro, garrafas e a relação entre comprimento e nota. Os vestibulares pedem harmônicos de tubos abertos e fechados.</p>`);

LV('batimento',`<h3>O "uá-uá-uá" de duas violas desafinadas</h3>
<p>Quando duas violas tocam a mesma nota, mas uma está um pouquinho desafinada, o som fica "ondulando": forte, fraco, forte, fraco. Os violeiros usam esse efeito para afinar um instrumento pelo outro: quando a ondulação some, estão afinados. Esse fenômeno se chama <b>batimento</b>.</p>
[[fig:|Violas a 440 Hz e 443 Hz: o som pulsa 3 vezes por segundo.]]
<h3>A superposição de ondas</h3>
<p>Quando duas ondas passam pelo mesmo lugar, elas se somam: é o <b>princípio da superposição</b>. Se as duas estão em fase (crista com crista), reforçam-se: <b>interferência construtiva</b>. Se estão em oposição (crista com vale), anulam-se: <b>interferência destrutiva</b>.</p>
<h3>O batimento</h3>
<p>Com frequências um pouco diferentes, as duas ondas ora estão em fase, ora em oposição, e alternam reforço e cancelamento. O ouvido percebe um som de frequência média cuja intensidade sobe e desce. O número de pulsos por segundo é a diferença entre as frequências:</p>
<div class="lveq">f<sub>bat</sub> = |f₁ − f₂| &nbsp;&nbsp;·&nbsp;&nbsp; f<sub>som</sub> = (f₁ + f₂) / 2</div>
<p>Quanto mais próximas as frequências, mais lento o batimento, até desaparecer na afinação:</p>
[[fig:f2=441|Viola 2 a 441 Hz: um batimento por segundo, quase afinadas.]]
<p>[[exp:f1=440,f2=448|Bem desafinadas]] [[exp:f1=440,f2=440.5|Quase afinadas]] [[exp:f1=440,f2=440|Afinadas]]</p>
<div class="lva"><b>⚠ Atenção.</b> A frequência do batimento mostra a <b>diferença</b> entre as frequências, mas não diz qual é a maior. Para saber, é preciso mudar uma delas e observar se o batimento acelera ou diminui.</div>
<h3>Exemplo resolvido</h3>
<p>Uma viola afinada toca 440 Hz, e outra produz, junto com ela, 3 batimentos por segundo. O violeiro aperta um pouco a segunda corda, e os batimentos passam a 5 por segundo. Qual era a frequência dela e o que ele deve fazer?</p>
<p><b>Resolução:</b></p>
<ul><li>Antes: f₂ = 440 ± 3, ou seja, 437 Hz ou 443 Hz.</li><li>Apertar a corda aumenta a frequência. Se fosse 437 Hz, iria para perto de 440 Hz e os batimentos diminuiriam.</li><li>Como aumentaram, f₂ era <b>443 Hz</b> e passou para 445 Hz. Ele deve <b>afrouxar</b> a corda.</li></ul>
<p>[[exp:f1=440,f2=443|Conferir: 443 Hz]] [[exp:f1=440,f2=445|Conferir: 445 Hz]]</p>
<h3>No dia a dia do campo</h3>
<p>Nas cantorias e forrós pé de serra, os violeiros afinam um instrumento pelo outro ouvindo o "uá-uá-uá" das cordas. O ronco pulsante de dois motores parecidos funcionando juntos, como duas motos ou dois motores de bomba, também é batimento.</p>
<div class="lvq"><b>💭 Para refletir.</b> Num show, duas caixas de som tocam o mesmo tom puro. Andando pelo terreiro, você passa por pontos de som forte e de som fraco. Isso também é batimento? O que é diferente?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Ondas superpostas se somam: interferência construtiva ou destrutiva.</li><li>Batimento: f<sub>bat</sub> = |f₁ − f₂|.</li><li>Instrumentos afinados não produzem batimento.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra interferência de ondas em fones com cancelamento de ruído, bolhas de sabão e afinação de instrumentos. Os vestibulares pedem a frequência de batimento e a superposição de ondas.</p>`);

LV('doppler',`<h3>Por que a voz do carro de som muda ao passar?</h3>
<p>Quando o carro de som anunciando a feira passa pela estrada, a voz fica mais aguda enquanto ele se aproxima e mais grave quando ele vai embora. A buzina não mudou: mudou o som que chega ao ouvido de quem está parado. Esse é o <b>efeito Doppler</b>, que acontece com todo tipo de onda.</p>
[[fig:|Carro a 60 km/h com buzina de 500 Hz: quem está parado ouve cerca de 526 Hz na chegada e 477 Hz na saída.]]
<h3>As ondas se comprimem e se esticam</h3>
<p>A fonte que se move emite cada onda de um ponto um pouco mais à frente que a anterior. À frente do carro, as cristas ficam mais juntas (comprimento de onda menor, frequência maior, som mais agudo). Atrás, ficam mais separadas (frequência menor, som mais grave). Para uma fonte em movimento e um ouvinte parado:</p>
<div class="lveq">f' = f · v / (v ∓ v<sub>f</sub>)<small>v = 340 m/s (som) · v<sub>f</sub> = velocidade da fonte · sinal − na aproximação, + no afastamento</small></div>
<p>Quanto mais rápido o carro, maior a diferença entre o som que chega e o que vai:</p>
[[fig:vs=120|Carro a 120 km/h: o som sobe para cerca de 554 Hz na chegada e cai para 455 Hz na saída.]]
<p>[[exp:vs=0,f0=500|Carro parado]] [[exp:vs=30,f0=500|Devagar]] [[exp:vs=100,f0=800|Rápido e agudo]]</p>
<div class="lva"><b>⚠ Atenção.</b> Converta a velocidade para <b>m/s</b> (divida km/h por 3,6). E lembre: a frequência emitida pela fonte não muda; o que muda é a frequência percebida.</div>
<h3>Exemplo resolvido</h3>
<p>O carro de som toca uma nota de 680 Hz e passa por você a 90 km/h. Que frequências você ouve na aproximação e no afastamento? (v = 340 m/s)</p>
<p><b>Resolução:</b></p>
<ul><li>90 km/h = 25 m/s.</li><li>Aproximação: f' = 680 · 340 ÷ (340 − 25) ≈ <b>734 Hz</b>.</li><li>Afastamento: f' = 680 · 340 ÷ (340 + 25) ≈ <b>633 Hz</b>.</li></ul>
<p><b>Interpretação:</b> a diferença de cerca de 100 Hz é bem perceptível: a "nota cai" quando o carro passa.</p>
<p>[[exp:vs=90,f0=680|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>O carro de som da festa, a moto na estrada e a sirene da ambulância mudam de tom ao passar. O radar de velocidade das estradas e o ultrassom Doppler, usado no pré-natal para ouvir o coração do bebê, usam o mesmo efeito. Os astrônomos usam o Doppler da luz para saber se as galáxias se aproximam ou se afastam.</p>
<div class="lvq"><b>💭 Para refletir.</b> E se a fonte estiver parada e for você quem corre em direção a ela, de moto? O som também fica mais agudo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Fonte se aproximando: som mais agudo; se afastando: mais grave.</li><li>f' = f·v/(v ∓ v<sub>f</sub>).</li><li>A frequência emitida não muda; muda a percebida.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o efeito Doppler em sirenes, radares, ultrassom médico e na expansão do Universo. Os vestibulares pedem o cálculo da frequência percebida.</p>`);

LV('duas-pedras',`<h3>Água agitada e água calma lado a lado</h3>
<p>Jogue duas pedras juntas no açude. Os dois conjuntos de ondas se cruzam, e algo curioso aparece: em algumas direções a água fica muito agitada, em outras quase não se mexe. As ondas não se destroem ao se cruzar; elas se <b>somam</b>. Esse fenômeno é a <b>interferência</b>, uma das marcas mais claras do comportamento ondulatório.</p>
[[fig:|Pedras a 1,2 m uma da outra, ondas de 40 cm: saem 7 faixas de água agitada, separadas por 1,67 m na margem a 5 m.]]
<h3>Construtiva e destrutiva</h3>
<p>Num ponto qualquer, chegam ondas das duas pedras, que percorreram distâncias d₁ e d₂. O que decide o efeito é a <b>diferença de caminho</b> Δ = |d₂ − d₁|:</p>
<div class="lveq">Construtiva: Δ = n · λ &nbsp;&nbsp;·&nbsp;&nbsp; Destrutiva: Δ = (n + ½) · λ<small>n = 0, 1, 2...</small></div>
<p>Se a diferença é um número inteiro de comprimentos de onda, crista encontra crista e a água se agita muito. Se é um número inteiro mais meio, crista encontra vale e a água fica calma.</p>
<h3>As faixas na margem</h3>
<p>As linhas de água agitada e de água calma se alternam. Na margem, a uma distância D das pedras, a separação entre duas faixas agitadas vizinhas é aproximadamente:</p>
<div class="lveq">Δy ≈ λ · D / d<small>d = distância entre as pedras</small></div>
[[fig:d=2.4|Pedras a 2,4 m: as faixas ficam mais próximas (0,83 m) e mais numerosas.]]
<p>[[exp:d=.6,L=.4|Pedras juntinhas]] [[exp:d=1.2,L=.8|Ondas mais longas]] [[exp:d=2.5,L=.2|Ondas curtas, pedras afastadas]]</p>
<div class="lva"><b>⚠ Atenção.</b> A interferência destrutiva não "destrói" energia: ela é redistribuída, ficando mais concentrada nas faixas construtivas. E a interferência só aparece com fontes de mesma frequência.</div>
<h3>Exemplo resolvido</h3>
<p>Duas pedras caem juntas a 1 m uma da outra, gerando ondas de λ = 0,5 m. Um ponto P está a 3,0 m de uma e a 4,0 m da outra; um ponto Q, a 3,0 m e a 3,75 m. O que ocorre em cada um? Qual a separação das faixas na margem a 5 m?</p>
<p><b>Resolução:</b></p>
<ul><li>Em P: Δ = 1,0 m = 2λ: <b>construtiva</b>, a água se agita muito.</li><li>Em Q: Δ = 0,75 m = 1,5λ: <b>destrutiva</b>, a água quase não se mexe.</li><li>Na margem: Δy ≈ 0,5 · 5 ÷ 1 = <b>2,5 m</b>.</li></ul>
<p>[[exp:d=1,L=.5|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>Num show com duas caixas de som, há lugares em que certas notas ficam mais fracas pelo mesmo motivo. O brilho colorido de uma mancha de óleo numa poça e das bolhas de sabão é interferência da luz. Os fones com cancelamento de ruído produzem uma onda oposta ao barulho para anulá-lo.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se as duas pedras fossem jogadas com um pequeno atraso uma da outra, as faixas de água calma continuariam no mesmo lugar?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Ondas que se cruzam se somam (superposição).</li><li>Construtiva: Δ = nλ; destrutiva: Δ = (n + ½)λ.</li><li>Separação das faixas: Δy ≈ λD/d.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a interferência em bolhas de sabão, CDs, fones antirruído e na experiência de Young. Os vestibulares pedem a diferença de caminho e a posição das franjas.</p>`);

LV('difracao',`<h3>Ouvir sem ver</h3>
<p>Do outro lado do muro do curral, dá para ouvir o vaqueiro chamando o gado, mas não dá para vê-lo. O som contorna o muro; a luz não. Os dois são ondas, mas se comportam de modo diferente diante do obstáculo. A explicação está no tamanho da onda comparado ao tamanho da abertura: é a <b>difração</b>.</p>
[[fig:|Chamado de 300 Hz passando por uma porteira de 1,2 m: o comprimento de onda (1,13 m) é parecido com a abertura, e o som se espalha atrás do muro.]]
<h3>O que é difração</h3>
<p><b>Difração</b> é a capacidade de uma onda contornar obstáculos e se espalhar ao passar por uma abertura. Ela é intensa quando o comprimento de onda é <b>comparável ou maior</b> que o tamanho da abertura ou do obstáculo, e fraca quando a onda é muito menor:</p>
<div class="lveq">λ = v / f &nbsp;&nbsp;·&nbsp;&nbsp; difração forte quando λ ≳ abertura<small>v ≈ 340 m/s (som no ar)</small></div>
<p>Os sons graves têm comprimentos de onda de metros, do tamanho de portas e muros, e se espalham muito. Os sons agudos têm ondas mais curtas e passam pela abertura mais como um feixe:</p>
[[fig:f=3000|Um assobio de 3 000 Hz: a onda tem só 11 cm, bem menor que a porteira, e quase não se espalha.]]
<p>[[exp:f=100,a=1.2|Som bem grave]] [[exp:f=300,a=.3|Fresta estreita]] [[exp:f=4000,a=3|Agudo e porteira larga]]</p>
<div class="lva"><b>⚠ Atenção.</b> A luz também sofre difração, mas o seu comprimento de onda é de cerca de 0,0000005 m. Só se nota difração da luz em aberturas muito estreitas, como uma fresta fina entre os dedos ou as trilhas de um CD.</div>
<h3>Exemplo resolvido</h3>
<p>Uma vaca muge com frequência de 170 Hz atrás de uma porteira de 1 m de largura. O som se espalha muito ao passar? E um assobio de 3 400 Hz? (v = 340 m/s)</p>
<p><b>Resolução:</b></p>
<ul><li>Mugido: λ = 340 ÷ 170 = <b>2 m</b>, maior que a porteira: difração intensa, o som se espalha para todos os lados.</li><li>Assobio: λ = 340 ÷ 3 400 = <b>0,1 m</b>, dez vezes menor que a porteira: difrata pouco, e quem está de lado ouve menos.</li></ul>
<p>[[exp:f=170,a=1|Conferir: mugido]] [[exp:f=3400,a=1|Conferir: assobio]]</p>
<h3>No dia a dia do campo</h3>
<p>Ouvir o chamado do vizinho atrás do muro, ouvir o radinho na cozinha estando na sala e ouvir a batida grave da festa do outro lado da rua são exemplos de difração. Por isso, de longe, a gente ouve mais o grave do paredão de som que o agudo. No mar, as ondas se espalham ao passar pela abertura de um quebra-mar.</p>
<div class="lvq"><b>💭 Para refletir.</b> As ondas de rádio AM têm centenas de metros de comprimento. Por que isso ajuda o sinal a chegar a um sítio atrás de uma serra?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Difração: a onda contorna obstáculos e se espalha em aberturas.</li><li>É intensa quando λ é comparável ou maior que a abertura.</li><li>Sons graves difratam mais; a luz difrata pouco no dia a dia.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a difração do som e das ondas de rádio, comparando-a com a da luz. Os vestibulares pedem a relação entre comprimento de onda e tamanho do obstáculo.</p>`);

LV('radio-do-sitio',`<h3>Como a rádio chega ao sítio sem fio nenhum?</h3>
<p>A rádio da cidade chega ao radinho do sítio, a dezenas de quilômetros, sem nenhum fio ligando os dois. A voz do locutor viaja pelo ar, e até pelo vácuo, como uma <b>onda eletromagnética</b>. Rádio AM, rádio FM, celular, wi-fi, luz e raio X são todos ondas desse mesmo tipo, que diferem só na frequência.</p>
[[fig:|Rádio FM de 88,1 MHz: o comprimento de onda é de cerca de 3,4 m, e o sinal leva só 100 microssegundos para percorrer 30 km.]]
<h3>Ondas eletromagnéticas</h3>
<p>Uma onda eletromagnética é formada por um campo elétrico e um campo magnético que oscilam juntos e se sustentam mutuamente. Ela é produzida por cargas elétricas que oscilam, como os elétrons na antena da rádio, e não precisa de meio material. No vácuo (e, quase igual, no ar), todas viajam à mesma velocidade, a da luz:</p>
<div class="lveq">c = λ · f ≈ 3 · 10⁸ m/s</div>
<p>Quanto maior a frequência, menor o comprimento de onda. As rádios AM operam em centenas de quilohertz, com ondas de centenas de metros; as FM, em torno de 100 MHz, com ondas de uns 3 m:</p>
[[fig:e=.6|Rádio AM de 600 kHz: onda de 500 m de comprimento, que contorna morros e chega mais longe.]]
<p>[[exp:e=1.2,d=30|AM 1 200 kHz]] [[exp:e=107.9,d=30|FM 107,9 MHz]] [[exp:e=850,d=30|Celular 4G]]</p>
<div class="lva"><b>⚠ Atenção.</b> Ondas de rádio não são som: são ondas eletromagnéticas, invisíveis, que o rádio converte em som. E todas as ondas eletromagnéticas têm a mesma velocidade no vácuo, qualquer que seja a frequência.</div>
<h3>Exemplo resolvido</h3>
<p>Qual é o comprimento de onda de uma rádio FM de 98,5 MHz? E o tamanho de uma antena de λ/4?</p>
<p><b>Resolução:</b></p>
<ul><li>λ = c/f = 3·10⁸ ÷ 98,5·10⁶ ≈ <b>3,05 m</b>.</li><li>Antena de λ/4: 3,05 ÷ 4 ≈ <b>0,76 m</b>, como a antena telescópica do radinho.</li></ul>
<p><b>Interpretação:</b> uma rádio AM de 600 kHz tem λ = 500 m; uma antena de λ/4 teria 125 m. Por isso os rádios AM usam bobinas de ferrite em vez de antenas longas.</p>
<p>[[exp:e=98.5|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>No interior, muita gente ainda ouve rádio AM porque o sinal chega a sítios longe da cidade, contornando serras. A FM tem som melhor, mas cobre uma área menor. O celular usa ondas de 700 MHz a 2,6 GHz: no alto do morro ou do telhado o sinal melhora porque há linha de visada até a torre.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que o sinal do celular some dentro de uma caixa-d'água de metal, mas não dentro de uma casa de taipa?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Ondas eletromagnéticas não precisam de meio e viajam a 3·10⁸ m/s.</li><li>c = λ·f: mais frequência, menor comprimento de onda.</li><li>AM: ondas longas, vão longe; FM e celular: ondas curtas, precisam de visada.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o espectro eletromagnético, rádio, TV, celular e antenas, com cálculos de λ = c/f. Os vestibulares pedem a classificação das ondas e suas aplicações.</p>`);

LV('espectro-sol',`<h3>O que vem junto com a luz do sol?</h3>
<p>Quem trabalha no roçado ao meio-dia sente o calor do sol na pele e enxerga tudo claro. Mas o sol envia também radiações que não vemos nem sentimos na hora e que podem queimar a pele. Todas elas são <b>ondas eletromagnéticas</b>, distribuídas no <b>espectro eletromagnético</b> conforme o comprimento de onda.</p>
[[fig:|Luz verde de 550 nm: cada fóton carrega 2,25 eV, e ao meio-dia o índice UV no sertão chega a 13, extremo.]]
<h3>O espectro do Sol</h3>
<p>A maior parte da energia solar chega em três faixas: a <b>luz visível</b>, de cerca de 400 nm (violeta) a 700 nm (vermelho); o <b>infravermelho</b>, acima de 700 nm, que sentimos como calor; e o <b>ultravioleta</b> (UV), abaixo de 400 nm, invisível, que causa bronzeamento, queimaduras e câncer de pele.</p>
<h3>A energia do fóton</h3>
<p>A luz é emitida e absorvida em pacotes de energia, os <b>fótons</b>. A energia de cada fóton depende só da frequência:</p>
<div class="lveq">E = h · f = h · c / λ<small>h = 6,6·10⁻³⁴ J·s · em elétron-volts: E (eV) ≈ 1 240 / λ (nm)</small></div>
<p>Quanto menor o comprimento de onda, mais energia tem cada fóton. Os fótons de UV têm energia suficiente para quebrar ligações das moléculas de DNA da pele; os de luz visível e infravermelho, não:</p>
[[fig:l=300|Ultravioleta de 300 nm: 4,13 eV por fóton, energia capaz de danificar o DNA das células da pele.]]
<p>[[exp:l=400,h=12|Violeta]] [[exp:l=700,h=12|Vermelho]] [[exp:l=1000,h=12|Infravermelho]] [[exp:l=300,h=8|UV às 8 h]]</p>
<div class="lva"><b>⚠ Atenção.</b> Uma luz mais intensa tem <b>mais fótons</b>, e não fótons mais energéticos. O perigo do UV está na energia de cada fóton, e o risco é maior ao meio-dia, mesmo em dias nublados.</div>
<h3>Exemplo resolvido</h3>
<p>Qual é a energia de um fóton de luz violeta (400 nm)? E de UV (300 nm)? (h = 6,6·10⁻³⁴ J·s, c = 3·10⁸ m/s)</p>
<p><b>Resolução:</b></p>
<ul><li>Violeta: E = 6,6·10⁻³⁴ · 3·10⁸ ÷ 4·10⁻⁷ ≈ <b>4,95·10⁻¹⁹ J</b> (cerca de 3,1 eV).</li><li>UV: E = 6,6·10⁻³⁴ · 3·10⁸ ÷ 3·10⁻⁷ = <b>6,6·10⁻¹⁹ J</b> (cerca de 4,1 eV).</li></ul>
<p><b>Interpretação:</b> o fóton UV tem cerca de 33% mais energia que o violeta.</p>
<p>[[exp:l=400|Conferir: violeta]] [[exp:l=300|Conferir: UV]]</p>
<h3>No dia a dia do campo</h3>
<p>No sertão cearense, o índice UV passa de 11 (extremo) em boa parte do ano. Trabalhar na roça entre 10 h e 16 h sem chapéu de aba larga, camisa de manga comprida e protetor solar aumenta muito o risco de câncer de pele, e os trabalhadores rurais estão entre os grupos mais afetados.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a gente se queima de sol na praia mesmo sentindo o vento fresco, mas não se queima perto de uma fogueira, que esquenta muito mais?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Espectro solar: UV (&lt; 400 nm), visível (400–700 nm) e infravermelho (&gt; 700 nm).</li><li>Energia do fóton: E = hc/λ.</li><li>O UV tem fótons energéticos que danificam o DNA.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o espectro eletromagnético, os efeitos do UV, filtros solares e a energia dos fótons. Os vestibulares pedem cálculos com E = hf e a ordem das faixas do espectro.</p>`);

LV('oculos-polarizados',`<h3>Como os óculos do pescador apagam o reflexo?</h3>
<p>Ao meio-dia, o reflexo do sol na água do açude é tão forte que esconde os peixes. Com óculos polarizados, o brilho some e o fundo raso aparece. Esses óculos não são simplesmente escuros: eles deixam passar só a luz que vibra numa certa direção. Isso só é possível porque a luz é uma <b>onda transversal</b>.</p>
[[fig:|Dois filtros a 30° entre si, sob luz de 800 W/m²: passam 300 W/m², pouco mais de um terço da luz.]]
<h3>Polarização da luz</h3>
<p>Na luz do sol, o campo elétrico vibra em todas as direções perpendiculares ao raio: é a <b>luz natural</b>, não polarizada. Um <b>polarizador</b> é um filtro que só deixa passar a vibração numa direção, o seu eixo. A luz que sai dele é <b>polarizada</b>, e tem metade da intensidade da luz natural.</p>
<h3>A lei de Malus</h3>
<p>Se a luz polarizada passa por um segundo filtro, a parte que atravessa depende do ângulo θ entre os eixos dos dois:</p>
<div class="lveq">I₁ = I₀ / 2 &nbsp;&nbsp;·&nbsp;&nbsp; I₂ = I₁ · cos²θ<small>lei de Malus · θ = ângulo entre os eixos dos filtros</small></div>
<p>Com os filtros alinhados, passa toda a luz polarizada. Girando o segundo, a luz diminui, até ser bloqueada com os eixos cruzados (90°):</p>
[[fig:th=80|Filtros a 80°: quase cruzados, passam só cerca de 12 W/m².]]
<p>[[exp:th=0|Alinhados]] [[exp:th=60|A 60°]] [[exp:th=90|Cruzados]]</p>
<div class="lva"><b>⚠ Atenção.</b> Só ondas transversais podem ser polarizadas: o som, que é uma onda longitudinal, não pode. E na lei de Malus o cosseno vai <b>ao quadrado</b>.</div>
<h3>Por que o reflexo some?</h3>
<p>A luz refletida numa superfície horizontal, como a água ou o asfalto, fica em boa parte polarizada na horizontal. As lentes dos óculos polarizados têm eixo vertical e bloqueiam essa luz refletida, deixando passar a luz que vem de dentro d'água.</p>
<h3>Exemplo resolvido</h3>
<p>Luz natural de 600 W/m² atravessa dois polarizadores com eixos a 45°. Qual é a intensidade final?</p>
<p><b>Resolução:</b></p>
<ul><li>Primeiro filtro: I₁ = 600 ÷ 2 = 300 W/m².</li><li>cos²45° = 0,5.</li><li>Intensidade final: I₂ = 300 · 0,5 = <b>150 W/m²</b>, um quarto da luz original.</li></ul>
<p>[[exp:th=45,I0=600|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Pescadores e motoristas usam óculos polarizados para reduzir o brilho do sol refletido na água do açude ou no asfalto. As telas de celular e de calculadora também usam polarizadores: por isso às vezes ficam escuras quando vistas com óculos polarizados de certo ângulo.</p>
<div class="lvq"><b>💭 Para refletir.</b> Como você testaria, numa loja, se uns óculos escuros são realmente polarizados ou apenas escuros?</div>
<div class="lvr"><b>Em resumo</b><ul><li>A luz é onda transversal e pode ser polarizada.</li><li>O primeiro polarizador deixa passar metade da luz natural.</li><li>Lei de Malus: I₂ = I₁·cos²θ.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a polarização em óculos de sol, telas de LCD e cinema 3D, e a distinção entre ondas transversais e longitudinais. Os vestibulares pedem a lei de Malus.</p>`);

LV('cano-e-la',`<h3>O cano que atrai papel</h3>
<p>Esfregue um cano de PVC na lã do carneiro e aproxime-o de pedacinhos de papel: eles pulam e grudam no cano. O atrito transferiu <b>cargas elétricas</b> de um material para o outro, e corpos carregados exercem forças uns sobre os outros. É a <b>eletrostática</b>, a parte da Física que estuda as cargas em repouso.</p>
[[fig:|Bolinhas de +2 μC e −3 μC a 20 cm: sinais opostos se atraem com força de 1,35 N.]]
<h3>Carga elétrica e eletrização</h3>
<p>Toda matéria tem prótons (carga positiva) e elétrons (carga negativa). Normalmente, as quantidades são iguais e o corpo é <b>neutro</b>. No atrito, elétrons passam de um corpo para o outro: quem ganha elétrons fica negativo; quem perde fica positivo. A carga total se conserva. A unidade de carga é o <b>coulomb</b> (C); cargas do dia a dia são de microcoulombs (μC = 10⁻⁶ C).</p>
<h3>A lei de Coulomb</h3>
<p>Cargas de <b>mesmo sinal se repelem</b> e de <b>sinais opostos se atraem</b>. A intensidade da força é dada pela lei de Coulomb:</p>
<div class="lveq">F = k · |q₁ · q₂| / d²<small>k = 9·10⁹ N·m²/C² · d em metros · q em coulombs</small></div>
<p>A força diminui com o quadrado da distância: afastando as cargas para o dobro da distância, a força cai para um quarto.</p>
[[fig:q2=3|Com as duas cargas positivas, a força tem o mesmo valor, mas agora é de repulsão.]]
<p>[[exp:q1=2,q2=-3,d=40|Dobro da distância]] [[exp:q1=-4,q2=-4,d=20|Duas negativas]] [[exp:q1=5,q2=0,d=20|Uma bolinha neutra]]</p>
<div class="lva"><b>⚠ Atenção.</b> Converta μC para C (×10⁻⁶) e cm para m antes de calcular. E a distância entra <b>ao quadrado</b>: metade da distância dá quatro vezes a força.</div>
<h3>Exemplo resolvido</h3>
<p>Duas bolinhas com cargas de 2 μC e −3 μC estão a 30 cm. Qual é a força entre elas? E se a distância cair para 15 cm? (k = 9·10⁹ N·m²/C²)</p>
<p><b>Resolução:</b></p>
<ul><li>F = 9·10⁹ · 2·10⁻⁶ · 3·10⁻⁶ ÷ 0,3² = 0,054 ÷ 0,09 = <b>0,6 N</b>, de atração.</li><li>Com 15 cm (metade): F = 4 · 0,6 = <b>2,4 N</b>.</li></ul>
<p>[[exp:q1=2,q2=-3,d=30|Conferir: 30 cm]] [[exp:q1=2,q2=-3,d=15|Conferir: 15 cm]]</p>
<h3>No dia a dia do campo</h3>
<p>No tempo seco do sertão, é comum levar choque ao encostar no carro, na maçaneta ou em outra pessoa: o corpo acumula carga pelo atrito com roupas e bancos, e no ar seco ela não escapa. Tanques de combustível são aterrados durante o abastecimento para evitar faíscas. Os raios são descargas gigantes entre nuvens carregadas e o solo.</p>
<div class="lvq"><b>💭 Para refletir.</b> Os pedacinhos de papel são neutros. Por que, então, são atraídos pelo cano carregado?</div>
<div class="lvr"><b>Em resumo</b><ul><li>No atrito, elétrons passam de um corpo para outro; a carga se conserva.</li><li>Sinais iguais se repelem; opostos se atraem.</li><li>Coulomb: F = k·|q₁q₂|/d².</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra os processos de eletrização, para-raios, choques em tempo seco e aterramento. Os vestibulares pedem a lei de Coulomb e a análise de forças entre várias cargas.</p>`);

LV('choque-na-bomba',`<h3>Por que o mesmo choque pode ser leve ou fatal?</h3>
<p>A bomba do poço está com um fio desencapado encostando na carcaça. Uma pessoa de bota de borracha encosta nela e sente só um formigamento; outra, molhada e descalça no barro, pode morrer. A tensão é a mesma, 220 V. O que muda é a <b>resistência</b> do corpo e, com ela, a <b>corrente elétrica</b> que o atravessa. E é a corrente que machuca.</p>
<div class="lva"><b>⚠ Segurança.</b> Este experimento é só para estudo. Nunca teste choque elétrico na vida real.</div>
[[fig:|Pele seca e chinelo, em 220 V: cerca de 11 mA pelo corpo, o suficiente para os músculos se contraírem e a pessoa não conseguir soltar.]]
<h3>Corrente, tensão e resistência</h3>
<p>A <b>tensão</b> (ou diferença de potencial, em volts) é o "empurrão" que faz as cargas se moverem. A <b>corrente</b> (em ampères) é a quantidade de carga que passa por segundo. A <b>resistência</b> (em ohms, Ω) mede a dificuldade que um corpo oferece à passagem da corrente. A relação entre as três é a <b>lei de Ohm</b>:</p>
<div class="lveq">U = R · i &nbsp;&nbsp;⇔&nbsp;&nbsp; i = U / R<small>1 mA = 0,001 A</small></div>
<h3>O corpo humano no circuito</h3>
<p>A pele seca tem resistência alta; a pele molhada ou suada, muito menor. Bota de borracha isola a pessoa do chão; pé descalço no barro faz o contrário. Correntes acima de cerca de 30 mA podem paralisar a respiração, e acima de 50 mA podem causar <b>fibrilação</b> do coração:</p>
[[fig:Rp=800|Molhado e descalço no barro: cerca de 275 mA, muito acima do limite de fibrilação.]]
<p>[[exp:Rp=100000,U=220,dr=0|Bota de borracha]] [[exp:Rp=3000,U=127,dr=0|Mão suada, 127 V]] [[exp:Rp=800,U=220,dr=1|Molhado, com DR]]</p>
<div class="lva"><b>⚠ Atenção.</b> Não é a tensão sozinha que mata, mas a corrente que passa pelo corpo. O disjuntor comum protege a fiação, não as pessoas; quem protege as pessoas é o <b>DR</b> (diferencial residual), que desliga o circuito ao detectar uma fuga de 30 mA.</div>
<h3>Exemplo resolvido</h3>
<p>Com a mão na carcaça energizada de uma bomba em 220 V, qual é a corrente pelo corpo de alguém com pele seca e bota de borracha (100 000 Ω)? E de alguém molhado e descalço no barro (800 Ω)?</p>
<p><b>Resolução:</b></p>
<ul><li>Bota de borracha: i = 220 ÷ 100 000 = 0,0022 A = <b>2,2 mA</b>: formigamento.</li><li>Molhado e descalço: i = 220 ÷ 800 ≈ 0,275 A = <b>275 mA</b>: risco sério de fibrilação e morte.</li></ul>
<p><b>Interpretação:</b> um DR de 30 mA desligaria o circuito no segundo caso em poucos milissegundos.</p>
<p>[[exp:Rp=100000,U=220,dr=0|Conferir: bota]] [[exp:Rp=800,U=220,dr=0|Conferir: molhado]]</p>
<h3>No dia a dia do campo</h3>
<p>Mexer na bomba do poço, no motor da forrageira ou na cerca elétrica com o pé no chão molhado é uma das causas de morte por choque no campo. Desligar o disjuntor antes de qualquer reparo, usar bota de borracha, aterrar as carcaças metálicas e instalar DR salvam vidas. Ao ver alguém preso a um fio, nunca puxe a pessoa com as mãos: desligue a energia ou afaste o fio com madeira seca.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que um passarinho pousado num fio de alta tensão não leva choque, mas morreria se encostasse em dois fios ao mesmo tempo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Lei de Ohm: U = R·i.</li><li>O perigo é a corrente; pele molhada e pé no chão diminuem a resistência.</li><li>Acima de 30 mA há risco grave; o DR protege as pessoas.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a lei de Ohm, os efeitos da corrente no corpo, o aterramento e o funcionamento de disjuntores e DR. Os vestibulares pedem cálculos de corrente e resistência.</p>`);

LV('extensao-do-curral',`<h3>Por que a forrageira fica fraca no fim da extensão?</h3>
<p>Para ligar a forrageira no curral, o vaqueiro puxa uma extensão comprida da casa. O motor fica fraco, demora a pegar velocidade, e o fio esquenta. O problema é que o próprio fio tem <b>resistência elétrica</b>: parte da tensão e da energia fica no caminho, antes de chegar à máquina.</p>
[[fig:|Extensão de 80 m com fio de 1,5 mm² e máquina de 2 200 W: a queda de tensão é de cerca de 8%, e o fio dissipa uns 180 W.]]
<h3>A resistência de um fio</h3>
<p>A resistência de um fio depende do material (pela <b>resistividade</b> ρ), aumenta com o comprimento e diminui com a área da seção, a "bitola". É a <b>segunda lei de Ohm</b>:</p>
<div class="lveq">R = ρ · L / A<small>cobre: ρ ≈ 0,017 Ω·mm²/m · L = comprimento total (ida e volta) · A = bitola em mm²</small></div>
<p>Numa extensão, a corrente vai por um fio e volta pelo outro: o comprimento total é o <b>dobro</b> do comprimento da extensão.</p>
<h3>Queda de tensão e perda por efeito Joule</h3>
<p>A corrente que a máquina puxa é i = P/U. Ao atravessar o fio, ela provoca uma queda de tensão ΔU = R·i, e a máquina recebe menos do que os 220 V da tomada. Além disso, o fio transforma energia em calor, pelo <b>efeito Joule</b>:</p>
<div class="lveq">ΔU = R · i &nbsp;&nbsp;·&nbsp;&nbsp; P<sub>perdida</sub> = R · i²</div>
<p>A recomendação técnica é manter a queda de tensão abaixo de 4%. Um fio mais grosso resolve:</p>
[[fig:A=6|A mesma extensão com fio de 6 mm²: a queda cai para cerca de 2%, e a perda, para uns 46 W.]]
<p>[[exp:L=20,A=1.5,P=2200|Extensão curta]] [[exp:L=200,A=1.5,P=2200|200 m de fio fino]] [[exp:L=80,A=2.5,P=4000|Máquina de 4 000 W]]</p>
<div class="lva"><b>⚠ Atenção.</b> Esquecer que o fio vai e volta é o erro mais comum: o comprimento na fórmula é o dobro da extensão. E a perda cresce com o <b>quadrado</b> da corrente: máquinas potentes exigem fios mais grossos.</div>
<h3>Exemplo resolvido</h3>
<p>Uma extensão de 50 m, com fio de cobre de 1,5 mm², alimenta uma máquina de 2 200 W em 220 V. Qual é a resistência do fio, a queda de tensão e a potência perdida? (ρ = 0,0172 Ω·mm²/m)</p>
<p><b>Resolução:</b></p>
<ul><li>Comprimento total: 2 · 50 = 100 m; R = 0,0172 · 100 ÷ 1,5 ≈ <b>1,15 Ω</b>.</li><li>Corrente: i = 2 200 ÷ 220 = 10 A; queda: 1,15 · 10 ≈ <b>11,5 V</b> (5,2%); a máquina recebe cerca de 208 V.</li><li>Perda: 1,15 · 10² ≈ <b>115 W</b> virando calor no fio.</li></ul>
<p><b>Interpretação:</b> com fio de 4 mm², a perda cairia para cerca de 43 W, e a queda, para 2%.</p>
<p>[[exp:L=50,A=1.5,P=2200|Conferir: 1,5 mm²]] [[exp:L=50,A=4,P=2200|Conferir: 4 mm²]]</p>
<h3>No dia a dia do campo</h3>
<p>Puxar energia da casa até o curral, a bomba ou a máquina de ração com uma extensão comprida e fina é comum no campo. Motor que "não tem força" no fim da linha e fio quente são sinais de bitola insuficiente, que podem causar incêndio. A regra é usar fio mais grosso quanto maior a distância e a potência.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que as linhas de transmissão que trazem energia das usinas usam tensões altíssimas, de centenas de milhares de volts?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Segunda lei de Ohm: R = ρL/A.</li><li>Na extensão, o comprimento do fio é o dobro.</li><li>Queda de tensão ΔU = R·i; perda P = R·i².</li><li>Fio mais grosso: menos resistência, menos perda.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a escolha da bitola de fios, o efeito Joule em chuveiros e extensões e as perdas na transmissão. Os vestibulares pedem a segunda lei de Ohm e a potência dissipada.</p>`);

LV('lampadas-do-terreiro',`<h3>Série ou paralelo: como ligar as lâmpadas da festa?</h3>
<p>Para a festa junina, a turma vai pendurar lâmpadas no terreiro. Ligadas de um jeito, ficam fracas e, se uma queimar, apagam todas. Ligadas de outro, cada uma brilha forte e funciona sozinha. A diferença está na forma de <b>associar</b> os resistores: em <b>série</b> ou em <b>paralelo</b>.</p>
[[fig:|Quatro lâmpadas de 60 W em série na rede de 220 V: cada uma recebe só 55 V e brilha com menos de 4 W.]]
<h3>A lâmpada como resistor</h3>
<p>Uma lâmpada de 60 W – 220 V é feita para dissipar 60 W quando recebe 220 V. Sua resistência é:</p>
<div class="lveq">P = U² / R &nbsp;⇒&nbsp; R = U² / P = 220² ÷ 60 ≈ 807 Ω</div>
<h3>Associação em série</h3>
<p>Em série, as lâmpadas ficam uma depois da outra, num único caminho. A <b>mesma corrente</b> passa por todas, e a tensão da rede se <b>divide</b> entre elas. A resistência equivalente é a soma: R<sub>eq</sub> = R₁ + R₂ + ... Se uma queima, o caminho se abre e todas se apagam.</p>
<h3>Associação em paralelo</h3>
<p>Em paralelo, cada lâmpada é ligada diretamente aos dois fios da rede. Todas recebem a <b>mesma tensão</b> (220 V) e brilham com a potência nominal. A corrente total é a soma das correntes de cada uma, e a resistência equivalente é menor que a menor delas:</p>
<div class="lveq">1/R<sub>eq</sub> = 1/R₁ + 1/R₂ + ...</div>
[[fig:lig=1|As mesmas quatro lâmpadas em paralelo: cada uma recebe 220 V e brilha com os 60 W de projeto.]]
<p>[[exp:n=4,lig=0,qm=1|Série, uma queimada]] [[exp:n=4,lig=1,qm=1|Paralelo, uma queimada]] [[exp:n=8,lig=0,qm=0|Oito em série]]</p>
<div class="lva"><b>⚠ Atenção.</b> Em série, dividir a tensão por 4 não divide a potência por 4: como P = U²/R, ela cai para 1/16. E em paralelo, cada nova lâmpada <b>aumenta</b> a corrente total no fio principal.</div>
<h3>Exemplo resolvido</h3>
<p>Quatro lâmpadas de 60 W – 220 V iluminam o terreiro. Qual é a potência total ligadas em paralelo? E em série?</p>
<p><b>Resolução:</b></p>
<ul><li>R de cada uma ≈ 807 Ω.</li><li>Paralelo: cada uma dissipa 60 W; total <b>240 W</b>; corrente 240 ÷ 220 ≈ 1,1 A.</li><li>Série: cada uma recebe 220 ÷ 4 = 55 V e dissipa 55² ÷ 807 ≈ 3,75 W; total <b>15 W</b>. As lâmpadas ficam quase apagadas.</li></ul>
<p>[[exp:n=4,lig=1,qm=0|Conferir: paralelo]] [[exp:n=4,lig=0,qm=0|Conferir: série]]</p>
<h3>No dia a dia do campo</h3>
<p>As gambiarras de lâmpadas no terreiro são ligadas em paralelo. Os antigos pisca-piscas de Natal eram em série: uma lampadinha queimada apagava o cordão inteiro. Em casa, todas as tomadas estão em paralelo; por isso ligar muitos aparelhos no mesmo benjamim aumenta a corrente no fio e pode esquentá-lo.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que os interruptores ficam em série com as lâmpadas que controlam, e não em paralelo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Série: mesma corrente, tensão dividida, R<sub>eq</sub> = soma; uma queima, todas apagam.</li><li>Paralelo: mesma tensão, correntes somadas; cada uma funciona sozinha.</li><li>Potência: P = U·i = U²/R = R·i².</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra instalações residenciais, associação de lâmpadas e o brilho em circuitos, quase sempre com esquemas. Os vestibulares pedem resistência equivalente, correntes e potências.</p>`);

LV('pilha-e-bateria',`<h3>A pilha que marca 3 V mas não acende a lanterna</h3>
<p>Uma lanterna com pilhas velhas fica fraca. Medindo com o voltímetro, as pilhas fora da lanterna ainda marcam quase a tensão de nova. O problema aparece quando a corrente começa a passar: a pilha "cansada" perde boa parte da tensão dentro dela mesma. Isso se explica pela <b>resistência interna</b> do gerador.</p>
[[fig:|Pilhas de 3 V com resistência interna de 0,5 Ω acendendo uma lâmpada de 6 Ω: a lâmpada recebe 2,77 V, com rendimento de 92%.]]
<h3>Força eletromotriz e resistência interna</h3>
<p>Um <b>gerador</b>, como uma pilha ou bateria, transforma outra forma de energia (química, no caso) em energia elétrica. A tensão que ele produziria sem perdas é a <b>força eletromotriz</b> ε. Mas todo gerador real tem uma <b>resistência interna</b> r, e parte da tensão fica dentro dele quando a corrente passa:</p>
<div class="lveq">U = ε − r · i &nbsp;&nbsp;·&nbsp;&nbsp; i = ε / (R + r)<small>U = tensão útil nos terminais · R = resistência externa (a lâmpada)</small></div>
<p>Com o circuito aberto (i = 0), o voltímetro marca U = ε, e a pilha parece boa. Com corrente, a tensão cai. Com o envelhecimento, a resistência interna aumenta muito:</p>
[[fig:r=3|A mesma pilha envelhecida, com r = 3 Ω: a lâmpada recebe só 2 V e o rendimento cai para 67%.]]
<p>[[exp:e=3,r=0,R=6|Gerador ideal]] [[exp:e=3,r=4,R=6|Pilha bem gasta]] [[exp:e=12,r=.5,R=1|Curto quase total]]</p>
<div class="lva"><b>⚠ Atenção.</b> A força eletromotriz não é uma força: é uma tensão, medida em volts. E medir a pilha sem carga engana: o teste correto é com o aparelho ligado.</div>
<h3>Rendimento do gerador</h3>
<p>O rendimento é a fração da tensão que chega ao circuito externo: η = U/ε. A potência perdida dentro do gerador, como calor, é r·i².</p>
<h3>Exemplo resolvido</h3>
<p>Uma bateria de ε = 12 V e r = 0,5 Ω alimenta um farol de 5,5 Ω. Calcule a corrente, a tensão no farol e o rendimento.</p>
<p><b>Resolução:</b></p>
<ul><li>Corrente: i = 12 ÷ (5,5 + 0,5) = <b>2 A</b>.</li><li>Tensão no farol: U = 12 − 0,5 · 2 = <b>11 V</b>.</li><li>Rendimento: η = 11 ÷ 12 ≈ <b>92%</b>; a bateria perde 0,5 · 2² = 2 W como calor.</li></ul>
<p>[[exp:e=12,r=.5,R=5.5|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>A bateria do trator ou da moto pode "marcar 12 volts" e mesmo assim não dar partida. O motor de arranque pede uma corrente enorme e, com a resistência interna alta de uma bateria velha, quase toda a tensão cai dentro dela. Pilhas e baterias usadas devem ser levadas a pontos de coleta, porque contêm metais tóxicos.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a luz do farol da moto diminui por um instante quando se aperta o botão de partida?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Gerador real: U = ε − r·i.</li><li>Corrente: i = ε/(R + r).</li><li>Rendimento: η = U/ε; a perda interna é r·i².</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra pilhas, baterias, a associação de pilhas e o descarte correto. Os vestibulares pedem a equação do gerador, gráficos U × i e rendimento.</p>`);

LV('chuveiro-eletrico',`<h3>A chave verão-inverno do chuveiro</h3>
<p>Na serra, a água do banho chega fria. Na posição "inverno", o chuveiro esquenta mais, e a conta de luz sobe. Fechando um pouco o registro, a água fica ainda mais quente. Por trás disso está o <b>efeito Joule</b>: a corrente elétrica, ao atravessar um resistor, transforma energia elétrica em calor.</p>
[[fig:|Chave inverno (11 Ω) em 220 V, vazão de 4 L/min: 4 400 W de potência, e a água sai a cerca de 34 °C.]]
<h3>Potência elétrica</h3>
<p>A potência dissipada num resistor pode ser calculada de três formas equivalentes:</p>
<div class="lveq">P = U · i = U² / R = R · i²</div>
<p>Com a tensão da casa fixa, a forma mais útil é P = U²/R: <b>menor resistência, maior potência</b>. Por isso a posição inverno usa uma resistência menor (ou um trecho menor do mesmo fio).</p>
<h3>Quanto a água esquenta</h3>
<p>O calor produzido por segundo aquece a água que passa. Se a vazão em massa é m/Δt, o aumento de temperatura é:</p>
<div class="lveq">P = (m/Δt) · c · ΔT &nbsp;⇒&nbsp; ΔT = P / [(m/Δt) · c]<small>c = 4 186 J/(kg·°C) · 1 L de água ≈ 1 kg</small></div>
<p>Com menos vazão, a mesma potência aquece menos água, e ela sai mais quente:</p>
[[fig:R=22|Chave verão (22 Ω): a potência cai à metade, 2 200 W, e a água sai a cerca de 26 °C.]]
<p>[[exp:R=11,U=220,q=2.5|Registro mais fechado]] [[exp:R=11,U=127,q=4|Chuveiro de 220 V em 127 V]] [[exp:R=11,U=220,q=8|Registro todo aberto]]</p>
<div class="lva"><b>⚠ Atenção.</b> Na posição inverno a resistência é <b>menor</b>, e não maior. E ligar um chuveiro de 220 V numa rede de 127 V reduz a potência para cerca de um terço, porque P depende de U².</div>
<h3>Exemplo resolvido</h3>
<p>Um chuveiro de 220 V tem 11 Ω na posição inverno. Qual é a potência e a corrente? Com vazão de 3 L/min e água entrando a 18 °C, a que temperatura ela sai?</p>
<p><b>Resolução:</b></p>
<ul><li>Potência: P = 220² ÷ 11 = <b>4 400 W</b>; corrente: i = 220 ÷ 11 = <b>20 A</b> (exige disjuntor e fio adequados).</li><li>Vazão: 3 L/min = 0,05 kg/s.</li><li>ΔT = 4 400 ÷ (0,05 · 4 186) ≈ 21 °C: a água sai a cerca de <b>39 °C</b>.</li></ul>
<p>[[exp:R=11,U=220,q=3|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>Nas serras de Guaramiranga, Ubajara e Viçosa do Ceará, onde faz frio à noite, o chuveiro no inverno é o maior consumo de energia da casa. Banhos curtos economizam. Aquecedores solares de água, que podem ser feitos com garrafas PET e caixas de leite, reduzem muito esse gasto.</p>
<div class="lvq"><b>💭 Para refletir.</b> Um banho de 10 minutos por dia no inverno, num chuveiro de 4 400 W, consome quantos kWh em um mês?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Efeito Joule: corrente em resistor gera calor.</li><li>P = U²/R: menor resistência, mais potência.</li><li>ΔT = P/[(m/Δt)·c]: menos vazão, água mais quente.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra chuveiros elétricos com muita frequência: chave verão-inverno, potência, disjuntores e consumo. Os vestibulares combinam efeito Joule e calorimetria.</p>`);

LV('conta-de-luz',`<h3>De onde vem o valor da conta de luz?</h3>
<p>No fim do mês, a conta de luz do sítio chega, e a dúvida é sempre a mesma: qual aparelho pesa mais? A resposta não depende só da potência de cada um, mas também de <b>quanto tempo</b> ele fica ligado. O que a distribuidora cobra é a <b>energia elétrica consumida</b>, medida em quilowatt-hora.</p>
[[fig:|Bomba 1 h por dia, ventilador 8 h, TV 4 h e 6 lâmpadas LED: cerca de 103 kWh por mês (com a geladeira), uns R$ 88.]]
<h3>Potência e energia</h3>
<p>A <b>potência</b> (em watts) diz quanta energia o aparelho usa a cada segundo. A <b>energia</b> consumida é a potência vezes o tempo de uso:</p>
<div class="lveq">E = P · Δt<small>E em kWh se P em kW e Δt em horas · 1 kWh = 3 600 000 J</small></div>
<p>O quilowatt-hora é a energia de um aparelho de 1 000 W funcionando por 1 hora. O valor da conta é o consumo vezes a tarifa: custo = E · tarifa.</p>
<h3>Quem pesa mais na conta</h3>
<p>Um aparelho de potência alta usado pouco tempo pode gastar menos que um de potência baixa ligado o dia todo. A bomba d'água, de 750 W, ligada por mais tempo, rapidamente passa a ser o maior gasto:</p>
[[fig:bo=4|Bomba ligada 4 h por dia: o consumo sobe para cerca de 171 kWh e a conta passa de R$ 145.]]
<p>[[exp:bo=0,ve=24,tv=4,la=6|Ventilador o dia todo]] [[exp:bo=1,ve=8,tv=4,la=15|15 lâmpadas]] [[exp:bo=1,ve=8,tv=4,la=6,ta=1.2|Tarifa mais cara]]</p>
<div class="lva"><b>⚠ Atenção.</b> Watt (W) é unidade de potência; quilowatt-hora (kWh) é unidade de energia. Para obter kWh, converta a potência para kW (divida por 1 000) e o tempo para horas.</div>
<h3>Exemplo resolvido</h3>
<p>Uma casa no sítio tem bomba de 750 W ligada 2 h por dia e 8 lâmpadas LED de 9 W acesas 6 h por dia. Quanto esses aparelhos consomem em 30 dias, e quanto custam com tarifa de R$ 0,80/kWh?</p>
<p><b>Resolução:</b></p>
<ul><li>Bomba: 0,75 kW · 2 h · 30 = <b>45 kWh</b>.</li><li>Lâmpadas: 8 · 0,009 kW · 6 h · 30 ≈ <b>13 kWh</b>.</li><li>Total: cerca de 58 kWh; custo: 58 · 0,80 ≈ <b>R$ 46</b>.</li></ul>
<p><b>Interpretação:</b> a bomba, ligada só 2 h por dia, responde por quase 80% desse valor. O experimento soma ainda cerca de 40 kWh da geladeira.</p>
<p>[[exp:bo=2,ve=0,tv=0,la=8,ta=.8|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>O selo Procel e a etiqueta do Inmetro informam o consumo mensal de cada aparelho. Trocar lâmpadas por LED, regular o chuveiro no "verão" e bombear água nos horários de tarifa mais barata são economias diretas. Para irrigação, a tarifa rural com desconto noturno existe justamente para isso.</p>
<div class="lvq"><b>💭 Para refletir.</b> Uma lâmpada incandescente de 60 W e uma LED de 9 W iluminam quase igual. Em um ano, acesas 6 h por dia, qual a diferença no consumo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Energia: E = P·Δt, em kWh.</li><li>A conta depende da potência e do tempo de uso.</li><li>Custo = consumo (kWh) × tarifa.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a leitura da conta de luz, tabelas de aparelhos e o cálculo do consumo e do custo, quase todo ano. Os vestibulares pedem conversões entre kWh e joules.</p>`);

LV('bussola-e-fio',`<h3>A bússola que enlouquece perto do fio</h3>
<p>O tropeiro percebeu que a bússola deixa de apontar para o norte quando chega perto do fio grosso que leva energia à bomba. Não há nenhum ímã ali, só um fio de cobre com corrente. Em 1820, o dinamarquês Hans Christian Oersted fez essa mesma descoberta: <b>corrente elétrica cria campo magnético</b>. Foi o nascimento do eletromagnetismo.</p>
[[fig:|Fio com 20 A a 5 cm da bússola: o campo do fio (80 μT) é mais de três vezes o da Terra, e a agulha desvia mais de 70°.]]
<h3>O campo magnético</h3>
<p>Em volta de um ímã existe um <b>campo magnético</b> B, que orienta a agulha da bússola. A própria Terra é um grande ímã, com um campo de cerca de 25 μT no Nordeste: é ele que faz a bússola apontar para o norte. A unidade de campo magnético é o <b>tesla</b> (T); 1 μT = 10⁻⁶ T.</p>
<h3>O campo de um fio reto</h3>
<p>Um fio longo com corrente cria um campo magnético em forma de <b>círculos</b> em volta dele. O sentido é dado pela <b>regra da mão direita</b>: o polegar no sentido da corrente, e os outros dedos curvados indicam o sentido do campo. A intensidade diminui com a distância:</p>
<div class="lveq">B = μ₀ · i / (2π · d) = 2·10⁻⁷ · i / d<small>B em tesla · i em ampères · d em metros</small></div>
<p>A bússola se orienta pela soma do campo da Terra com o do fio. Afastando-se, o campo do fio enfraquece e a agulha volta a apontar para o norte:</p>
[[fig:d=20|A 20 cm do fio, o campo cai para 20 μT e o desvio é menor, cerca de 39°.]]
<p>[[exp:i=0,d=5|Corrente desligada]] [[exp:i=40,d=2|Muita corrente, bem perto]] [[exp:i=5,d=30|Pouca corrente, longe]]</p>
<div class="lva"><b>⚠ Atenção.</b> O campo do fio é inversamente proporcional à distância, e não ao quadrado dela. E ele forma círculos em volta do fio: não aponta "para o fio" nem "para longe dele".</div>
<h3>Exemplo resolvido</h3>
<p>O fio de uma bomba conduz 20 A. Qual é o campo magnético a 4 cm do fio? Compare com o campo da Terra (25 μT).</p>
<p><b>Resolução:</b></p>
<ul><li>B = 2·10⁻⁷ · 20 ÷ 0,04 = 1·10⁻⁴ T = <b>100 μT</b>, quatro vezes o campo da Terra.</li><li>A 16 cm (quatro vezes mais longe), o campo cai para <b>25 μT</b>, igual ao da Terra, e a agulha desvia 45°.</li></ul>
<p>[[exp:i=20,d=4|Conferir: 4 cm]] [[exp:i=20,d=16|Conferir: 16 cm]]</p>
<h3>No dia a dia</h3>
<p>Celulares, caixas de som e fios com corrente podem desviar a bússola; por isso, em trilhas, ela deve ser usada longe deles. Enrolando o fio em bobina em volta de um prego, o campo fica forte: é o <b>eletroímã</b>, que está em campainhas, relés de bombas d'água e guindastes de ferro-velho.</p>
<div class="lvq"><b>💭 Para refletir.</b> Na corrente alternada da casa, que inverte de sentido 120 vezes por segundo, a bússola perto do fio também se desviaria? O que você esperaria ver?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Corrente elétrica cria campo magnético (Oersted).</li><li>Fio reto: campo em círculos, B = 2·10⁻⁷·i/d.</li><li>Sentido pela regra da mão direita.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a experiência de Oersted, eletroímãs, a bússola e o campo magnético da Terra. Os vestibulares pedem o campo de fios, espiras e solenoides.</p>`);

LV('motor-eletrico',`<h3>O que faz o motor girar?</h3>
<p>Ao ligar a forrageira, o motor começa a girar sozinho, só com a energia que chega pelo fio. Dentro dele há <b>ímãs</b> e uma <b>bobina</b> de fio de cobre. Quando a corrente passa na bobina, o campo dos ímãs empurra os fios, e a bobina gira. É a <b>força magnética</b> sobre correntes, o princípio de todos os motores elétricos.</p>
[[fig:|Ímã de 0,4 T, corrente de 5 A, bobina de 50 voltas com lados de 15 cm: força de 15 N em cada lado.]]
<h3>Força magnética sobre um fio</h3>
<p>Um fio com corrente dentro de um campo magnético sofre uma força. Quando o fio é perpendicular ao campo, a intensidade é:</p>
<div class="lveq">F = B · i · L<small>B = campo (T) · i = corrente (A) · L = comprimento do fio dentro do campo (m)</small></div>
<p>A direção da força é perpendicular ao fio e ao campo, dada pela <b>regra da mão esquerda</b> (ou do tapa, com a mão direita). Inverter a corrente inverte a força.</p>
<h3>Da força ao giro</h3>
<p>Numa espira retangular, os dois lados que atravessam o campo têm correntes em sentidos opostos e recebem forças opostas. Elas formam um <b>binário</b>, que faz a espira girar. Com N voltas de fio, a força em cada lado se multiplica por N. Um dispositivo chamado <b>comutador</b> inverte a corrente a cada meia volta, mantendo o giro sempre no mesmo sentido:</p>
[[fig:B=.8|Com um ímã duas vezes mais forte (0,8 T), a força dobra para 30 N.]]
<p>[[exp:B=.4,i=10,L=15,N=50|Dobro da corrente]] [[exp:B=.4,i=5,L=15,N=200|200 voltas]] [[exp:B=.1,i=1,L=5,N=10|Motor fraquinho]]</p>
<div class="lva"><b>⚠ Atenção.</b> A força só existe se o fio <b>cruza</b> o campo: um fio paralelo ao campo não sofre força. E a força depende do comprimento de fio <b>dentro</b> do campo.</div>
<h3>Exemplo resolvido</h3>
<p>Uma bobina de 100 voltas tem lados de 20 cm dentro de um campo de 0,5 T, com corrente de 4 A perpendicular ao campo. Qual é a força em cada lado da bobina?</p>
<p><b>Resolução:</b></p>
<ul><li>Em um fio: F = 0,5 · 4 · 0,2 = 0,4 N.</li><li>Com 100 voltas: F = 100 · 0,4 = <b>40 N</b> em cada lado, em sentidos opostos, formando o binário que gira o rotor.</li></ul>
<p>[[exp:B=.5,i=4,L=20,N=100|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>Motores elétricos estão na forrageira, na bomba do poço, no ventilador, no liquidificador e na máquina de lavar. Quando um motor "queima", geralmente é o verniz que isola as espiras que se danifica por aquecimento, causando curto entre elas. Os motores rebobinados são reformados trocando esses fios.</p>
<div class="lvq"><b>💭 Para refletir.</b> O motor transforma energia elétrica em energia mecânica. Qual aparelho faz exatamente o contrário, e onde ele aparece no campo?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Fio com corrente num campo magnético sofre força: F = B·i·L.</li><li>Na bobina, forças opostas formam um binário que a faz girar.</li><li>Mais campo, mais corrente ou mais voltas: motor mais forte.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o funcionamento de motores, alto-falantes e medidores, e as transformações de energia. Os vestibulares pedem a força magnética sobre fios e cargas e a regra da mão.</p>`);

LV('dinamo-da-bicicleta',`<h3>A luz que nasce do pedal</h3>
<p>Na estrada escura do sítio, o farol da bicicleta acende com o dínamo encostado no pneu: quanto mais rápido se pedala, mais forte a luz; quando a bicicleta para, o farol apaga. O dínamo não tem pilha. Ele gera energia elétrica a partir do movimento, por meio da <b>indução eletromagnética</b>, descoberta por Michael Faraday em 1831.</p>
[[fig:|Bicicleta a 15 km/h com bobina de 600 voltas: o dínamo fornece cerca de 7,4 V eficazes ao farol.]]
<h3>Fluxo magnético</h3>
<p>O <b>fluxo magnético</b> Φ mede quanto campo magnético atravessa uma espira: Φ = B · A · cos θ, em webers (Wb). Ele muda se o campo muda, se a área muda ou se a espira gira em relação ao campo.</p>
<h3>A lei de Faraday</h3>
<p>Faraday descobriu que, sempre que o fluxo magnético numa bobina <b>varia</b>, surge nela uma tensão induzida, e, com o circuito fechado, uma corrente. Quanto mais rápida a variação, maior a tensão:</p>
<div class="lveq">ε = −N · ΔΦ / Δt<small>N = número de voltas · o sinal indica que a corrente induzida se opõe à variação (lei de Lenz)</small></div>
<p>No dínamo, um ímã gira junto com a roldana encostada no pneu, e o fluxo na bobina muda o tempo todo. Pedalando mais rápido, a variação é mais rápida, e a tensão aumenta:</p>
[[fig:v=30|A 30 km/h, a tensão dobra para cerca de 15 V: um farol de 6 V pode queimar.]]
<p>[[exp:v=5,N=600|Pedalando devagar]] [[exp:v=15,N=1200|Bobina com o dobro de voltas]] [[exp:v=0,N=600|Bicicleta parada]]</p>
<div class="lva"><b>⚠ Atenção.</b> Um ímã parado perto da bobina, por mais forte que seja, <b>não</b> gera tensão: é preciso que o fluxo varie. E a tensão gerada por um ímã girando é alternada, mudando de sentido a cada meia volta.</div>
<h3>Exemplo resolvido</h3>
<p>Uma bobina de 500 voltas está num campo cujo fluxo por espira cai de 0,002 Wb para zero em 0,1 s. Qual é a tensão média induzida? E se a variação ocorrer em 0,05 s?</p>
<p><b>Resolução:</b></p>
<ul><li>ΔΦ = 0 − 0,002 = −0,002 Wb.</li><li>ε = −500 · (−0,002) ÷ 0,1 = <b>10 V</b>.</li><li>Em 0,05 s, com variação duas vezes mais rápida: ε = <b>20 V</b>.</li></ul>
<h3>No dia a dia</h3>
<p>Lanternas de manivela, usadas em emergências, carregam pela indução. As usinas hidrelétricas, eólicas e termelétricas usam geradores com o mesmo princípio: turbinas giram ímãs dentro de bobinas enormes. Fogões de indução e carregadores de celular sem fio também usam campos magnéticos variáveis.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que fica mais pesado pedalar quando o farol de dínamo está aceso? Para onde vai essa energia a mais?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Fluxo magnético: Φ = B·A·cos θ.</li><li>Faraday: fluxo variando induz tensão, ε = −N·ΔΦ/Δt.</li><li>Variação mais rápida ou mais voltas: mais tensão.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a indução em geradores, usinas, dínamos, lanternas e carregadores sem fio, e as transformações de energia. Os vestibulares pedem as leis de Faraday e de Lenz.</p>`);

LV('transformador-do-poste',`<h3>Dos 13 800 V da linha aos 220 V da tomada</h3>
<p>A energia chega à comunidade por fios de alta tensão, a 13 800 V. Mas em casa a tomada é de 220 V. Quem faz essa mudança é o <b>transformador</b>, aquela caixa cinza pendurada no poste. Ele não tem nenhuma parte móvel: funciona só com bobinas e indução eletromagnética.</p>
[[fig:|Primário com 2 700 voltas e secundário com 43: a tensão nas casas fica em cerca de 220 V.]]
<h3>Como funciona o transformador</h3>
<p>O transformador tem duas bobinas enroladas no mesmo núcleo de ferro: o <b>primário</b>, ligado à linha, e o <b>secundário</b>, ligado às casas. A corrente alternada no primário cria um campo magnético que varia o tempo todo, e o núcleo leva esse fluxo variável até o secundário, onde ele induz uma tensão. A razão entre as tensões é a razão entre os números de voltas:</p>
<div class="lveq">U<sub>s</sub> / U<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub><small>só funciona com corrente alternada</small></div>
<h3>Conservação da energia</h3>
<p>Num transformador ideal, a potência que entra é igual à que sai: U<sub>p</sub> · i<sub>p</sub> = U<sub>s</sub> · i<sub>s</sub>. Se a tensão é abaixada, a corrente aumenta na mesma proporção. Por isso a linha de alta tensão leva pouca corrente e pode usar fios finos, com pouca perda:</p>
[[fig:Ns=60|Com 60 voltas no secundário, a tensão sobe para cerca de 307 V, alta demais: queimaria os aparelhos.]]
<p>[[exp:Np=2700,Ns=30,P=30|Poucas voltas no secundário]] [[exp:Np=2700,Ns=43,P=75|Comunidade consumindo 75 kW]]</p>
<div class="lva"><b>⚠ Atenção.</b> O transformador não funciona com corrente contínua (de pilhas e baterias), porque o fluxo precisa variar. E ele não "cria" energia: se a tensão sobe, a corrente desce.</div>
<h3>Exemplo resolvido</h3>
<p>O transformador do poste recebe 13 800 V no primário, com 3 450 voltas. Quantas voltas deve ter o secundário para fornecer 220 V? Se a comunidade consome 30 kW, quais são as correntes?</p>
<p><b>Resolução:</b></p>
<ul><li>Voltas: N<sub>s</sub> = 3 450 · 220 ÷ 13 800 = <b>55 voltas</b>.</li><li>Corrente no secundário: i<sub>s</sub> = 30 000 ÷ 220 ≈ <b>136 A</b>.</li><li>Corrente no primário: i<sub>p</sub> = 30 000 ÷ 13 800 ≈ <b>2,2 A</b>.</li></ul>
<p><b>Interpretação:</b> por isso o fio de alta tensão que chega ao poste é mais fino que os da rede que vai às casas.</p>
<p>[[exp:Np=3450,Ns=55,P=30|Conferir no experimento]]</p>
<h3>No dia a dia do campo</h3>
<p>No interior, quando muitas casas ligam chuveiros e bombas ao mesmo tempo, um transformador pequeno sobrecarrega, a tensão cai e ele pode queimar, deixando a comunidade sem luz. Carregadores de celular, fontes de rádio e de computador também usam transformadores para baixar a tensão da tomada.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que as usinas elevam a tensão para centenas de milhares de volts antes de enviar a energia por longas distâncias?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Transformador: duas bobinas num núcleo de ferro, funciona por indução.</li><li>U<sub>s</sub>/U<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>.</li><li>Potência se conserva: U<sub>p</sub>·i<sub>p</sub> = U<sub>s</sub>·i<sub>s</sub>.</li><li>Só funciona com corrente alternada.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a transmissão de energia em alta tensão, os transformadores e por que a rede usa corrente alternada. Os vestibulares pedem a relação de espiras, tensões e correntes.</p>`);

LV('canoa-no-rio',`<h3>Para onde apontar a canoa?</h3>
<p>No inverno, o rio enche e a correnteza fica forte. O canoeiro quer atravessar até a outra margem, bem em frente ao ponto de saída. Se apontar a canoa reto, a correnteza o arrasta rio abaixo. Para chegar em frente, ele precisa apontar um pouco contra a correnteza. O problema é de <b>composição de velocidades</b>.</p>
[[fig:|Canoa a 3 m/s apontando reto num rio de 60 m com correnteza de 2 m/s: atravessa em 20 s, mas chega 40 m rio abaixo.]]
<h3>Velocidade relativa</h3>
<p>A canoa se move <b>em relação à água</b> com a velocidade do remo, e a água se move <b>em relação à margem</b> com a velocidade da correnteza. Para quem está na margem, a velocidade da canoa é a <b>soma vetorial</b> das duas:</p>
<div class="lveq">v⃗<sub>resultante</sub> = v⃗<sub>canoa</sub> + v⃗<sub>correnteza</sub></div>
<h3>Apontando reto</h3>
<p>Se a canoa aponta perpendicular à margem, as duas velocidades são perpendiculares. A travessia depende só da velocidade da canoa (t = L/v<sub>canoa</sub>), e enquanto isso a correnteza a desloca rio abaixo (deriva = v<sub>correnteza</sub> · t). A velocidade resultante, pelo teorema de Pitágoras, é √(v<sub>canoa</sub>² + v<sub>correnteza</sub>²).</p>
<h3>Corrigindo para chegar em frente</h3>
<p>Para não derivar, a canoa aponta inclinada contra a correnteza, de modo que a componente rio acima anule a correnteza. A velocidade útil de travessia fica menor, e a travessia demora mais:</p>
<div class="lveq">v<sub>travessia</sub> = √(v<sub>canoa</sub>² − v<sub>correnteza</sub>²) &nbsp;&nbsp;·&nbsp;&nbsp; sen α = v<sub>correnteza</sub> / v<sub>canoa</sub></div>
[[fig:mo=1|Corrigindo a direção: a canoa aponta cerca de 42° contra a correnteza, chega em frente, mas leva quase 27 s.]]
<p>[[exp:vb=3,vc=0,L=60,mo=0|Rio parado]] [[exp:vb=3,vc=4,L=60,mo=1|Correnteza mais forte que a canoa]] [[exp:vb=5,vc=2,L=200,mo=0|Rio largo]]</p>
<div class="lva"><b>⚠ Atenção.</b> Apontando reto, a correnteza <b>não muda o tempo</b> de travessia, só a deriva: os movimentos perpendiculares são independentes. E se a correnteza for mais rápida que a canoa, é impossível chegar exatamente em frente.</div>
<h3>Exemplo resolvido</h3>
<p>Um barco desenvolve 5 m/s na água parada e quer atravessar um rio de 120 m cuja correnteza é de 3 m/s. Calcule o tempo e a deriva apontando reto, e o tempo para chegar em frente.</p>
<p><b>Resolução:</b></p>
<ul><li>Apontando reto: t = 120 ÷ 5 = <b>24 s</b>; deriva = 3 · 24 = <b>72 m</b> rio abaixo.</li><li>Para chegar em frente: v = √(25 − 9) = 4 m/s; t = 120 ÷ 4 = <b>30 s</b>.</li><li>Ângulo contra a correnteza: sen α = 3/5, logo α ≈ <b>37°</b>.</li></ul>
<p>[[exp:vb=5,vc=3,L=120,mo=0|Conferir: reto]] [[exp:vb=5,vc=3,L=120,mo=1|Conferir: corrigindo]]</p>
<h3>No dia a dia do campo</h3>
<p>Quem atravessa um açude de canoa num dia de vento forte faz esse cálculo de olho: aponta a proa um pouco contra o vento para não ser arrastado. Aviões fazem o mesmo com o vento lateral, e pássaros que migram também corrigem a direção do voo.</p>
<div class="lvq"><b>💭 Para refletir.</b> Num barco a motor descendo o rio a favor da correnteza e depois subindo contra ela, a viagem de ida e volta demora mais ou menos que num lago parado?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Velocidades se somam como vetores.</li><li>Apontando reto: t = L/v<sub>canoa</sub>, com deriva v<sub>correnteza</sub>·t.</li><li>Para chegar em frente: v = √(v<sub>c</sub>² − v<sub>r</sub>²) e sen α = v<sub>r</sub>/v<sub>c</sub>.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a composição de movimentos em barcos, aviões, chuva vista de um carro e esteiras. Os vestibulares pedem a travessia de rios e o cálculo de velocidades relativas.</p>`);

LV('luz-arrancando-eletrons',`<h3>A luz fraca que vence a luz forte</h3>
<p>Ilumine uma placa de sódio com uma luz vermelha fortíssima: nada acontece. Troque por uma luz violeta fraquinha: elétrons saltam da placa na hora. Pela física clássica, a luz forte, que carrega mais energia, deveria arrancar elétrons mais facilmente. Esse enigma, o <b>efeito fotoelétrico</b>, foi explicado por Albert Einstein em 1905 e lhe rendeu o Prêmio Nobel.</p>
[[fig:|Luz azul de 450 nm sobre sódio: cada fóton tem 2,76 eV, mais que os 2,3 eV necessários, e os elétrons saem com até 0,46 eV.]]
<h3>A luz em pacotes</h3>
<p>Einstein propôs que a luz é formada por pacotes de energia, os <b>fótons</b>. Cada fóton carrega uma energia que depende só da frequência (ou da cor) da luz, e não da intensidade:</p>
<div class="lveq">E = h · f = h · c / λ<small>h = 6,63·10⁻³⁴ J·s · em elétron-volts: E (eV) ≈ 1 240 / λ (nm)</small></div>
<p>Uma luz mais intensa tem <b>mais fótons</b>, cada um com a mesma energia.</p>
<h3>A explicação de Einstein</h3>
<p>Cada elétron absorve um único fóton. Para escapar do metal, ele precisa de uma energia mínima, a <b>função trabalho</b> W, característica do metal. Se o fóton tem energia menor que W, nenhum elétron sai, por mais fótons que cheguem. Se tem mais, o excesso vira energia cinética:</p>
<div class="lveq">E<sub>c,máx</sub> = h·f − W</div>
[[fig:l=650|Luz vermelha de 650 nm: cada fóton tem só 1,91 eV, menos que 2,3 eV, e nenhum elétron sai.]]
<p>[[exp:l=650,I=100,W=2.3|Vermelha no máximo]] [[exp:l=300,I=10,W=2.3|UV fraquinho]] [[exp:l=250,I=50,W=4.7|UV sobre cobre]]</p>
<div class="lva"><b>⚠ Atenção.</b> A intensidade da luz muda a <b>quantidade</b> de elétrons arrancados, mas não a energia de cada um. Quem decide se o elétron sai e com que energia é a <b>frequência</b> da luz.</div>
<h3>Exemplo resolvido</h3>
<p>Luz violeta de 400 nm incide em sódio (W = 2,3 eV). Saem elétrons? Com que energia máxima? E com luz vermelha de 700 nm?</p>
<p><b>Resolução:</b></p>
<ul><li>Violeta: E = 1 240 ÷ 400 = 3,1 eV &gt; 2,3 eV: saem elétrons com E<sub>c,máx</sub> = 3,1 − 2,3 = <b>0,8 eV</b>.</li><li>Vermelha: E = 1 240 ÷ 700 ≈ 1,77 eV &lt; 2,3 eV: <b>nenhum elétron sai</b>, mesmo com luz muito intensa.</li></ul>
<p>[[exp:l=400,I=50,W=2.3|Conferir: violeta]] [[exp:l=700,I=100,W=2.3|Conferir: vermelha]]</p>
<h3>No dia a dia do campo</h3>
<p>O sensor que acende sozinho a lâmpada do poste ao anoitecer, as portas automáticas e os alarmes de feixe de luz usam efeitos fotoelétricos. As placas solares dos sítios e das bombas solares usam um efeito parecido, o fotovoltaico, em que os fótons liberam elétrons dentro de um semicondutor e criam corrente.</p>
<div class="lvq"><b>💭 Para refletir.</b> Por que a luz infravermelha de um ferro quente nunca produz efeito fotoelétrico, mas uma lâmpada de luz negra (UV) produz?</div>
<div class="lvr"><b>Em resumo</b><ul><li>A luz é formada por fótons de energia E = hf.</li><li>Elétron só sai se hf &gt; W (função trabalho).</li><li>E<sub>c,máx</sub> = hf − W; a intensidade só muda a quantidade de elétrons.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o efeito fotoelétrico em células solares, sensores e na dualidade onda-partícula. Os vestibulares pedem a equação de Einstein e gráficos de energia × frequência.</p>`);

LV('fogos-de-sao-joao',`<h3>De onde vêm as cores dos fogos?</h3>
<p>Nas festas de São João, os fogos pintam o céu de vermelho, amarelo, verde e azul. Cada cor vem de um elemento químico diferente: estrôncio dá vermelho, sódio dá amarelo, bário dá verde, cobre dá azul. Por que cada elemento tem a sua cor? A resposta está dentro do átomo, nos <b>saltos dos elétrons</b> entre níveis de energia.</p>
[[fig:|Elétron do hidrogênio saltando do nível 3 para o 2: emite um fóton de 656 nm, luz vermelha.]]
<h3>Os níveis de energia</h3>
<p>Em 1913, Niels Bohr propôs que os elétrons só podem ocupar certas órbitas, com energias bem definidas: os <b>níveis de energia</b>. No átomo de hidrogênio, a energia do nível n é:</p>
<div class="lveq">E<sub>n</sub> = −13,6 / n² &nbsp;(eV)</div>
<p>Ao receber energia (do calor da explosão, por exemplo), o elétron salta para um nível mais alto. Ao voltar, emite um <b>fóton</b> com energia exatamente igual à diferença entre os níveis:</p>
<div class="lveq">E<sub>fóton</sub> = E<sub>inicial</sub> − E<sub>final</sub> &nbsp;&nbsp;·&nbsp;&nbsp; λ (nm) ≈ 1 240 / E (eV)</div>
<p>Como os níveis de cada elemento são diferentes, cada um emite um conjunto próprio de cores, como uma impressão digital: o <b>espectro de linhas</b>. Saltos que terminam no nível 1 liberam muita energia e emitem ultravioleta, invisível:</p>
[[fig:ni=2,nf=1|Salto do nível 2 para o 1: fóton de 10,2 eV e cerca de 122 nm, ultravioleta invisível.]]
<p>[[exp:ni=4,nf=2|Do 4 para o 2]] [[exp:ni=6,nf=2|Do 6 para o 2]] [[exp:ni=5,nf=3|Do 5 para o 3]]</p>
<div class="lva"><b>⚠ Atenção.</b> O elétron só <b>emite</b> luz quando desce de nível; para subir, ele absorve energia. E só existem saltos entre níveis permitidos, por isso o espectro é de linhas, e não contínuo.</div>
<h3>Exemplo resolvido</h3>
<p>No hidrogênio, um elétron passa do nível 3 para o nível 2. Qual é a energia do fóton emitido e qual a sua cor?</p>
<p><b>Resolução:</b></p>
<ul><li>E₃ = −13,6 ÷ 9 ≈ −1,51 eV; E₂ = −13,6 ÷ 4 = −3,40 eV.</li><li>Fóton: E ≈ −1,51 − (−3,40) = <b>1,89 eV</b>.</li><li>λ ≈ 1 240 ÷ 1,89 ≈ <b>656 nm</b>: luz vermelha.</li></ul>
<p>[[exp:ni=3,nf=2|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>A chama do fogão fica amarela quando cai sal (sódio) nela. As lâmpadas amarelas de vapor de sódio dos postes e os letreiros de néon também emitem as linhas características de cada gás. Os astrônomos descobrem do que são feitas as estrelas analisando as linhas da sua luz.</p>
<div class="lvq"><b>💭 Para refletir.</b> Se cada elemento tem um espectro próprio, como você usaria a luz de uma chama para descobrir se uma amostra de água tem sódio?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Os elétrons ocupam níveis de energia definidos: E<sub>n</sub> = −13,6/n² eV no hidrogênio.</li><li>Ao descer de nível, o elétron emite um fóton com a diferença de energia.</li><li>Cada elemento tem um espectro de linhas próprio.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o teste de chama, fogos de artifício, lâmpadas e o modelo de Bohr. Os vestibulares pedem o cálculo de energias e comprimentos de onda nas transições.</p>`);

LV('gemeos-viajantes',`<h3>Quem volta mais velho?</h3>
<p>João fica no sítio, e sua irmã gêmea Maria viaja numa nave muito rápida até uma estrela e volta. Quando ela retorna, João está com cabelos brancos e Maria ainda parece jovem. Isso não é ficção: é uma previsão da <b>teoria da relatividade restrita</b> de Einstein, confirmada por muitos experimentos. O tempo não passa igual para todos.</p>
[[fig:|Nave a 0,8c, viagem de 20 anos para quem ficou: para Maria passam só 12 anos.]]
<h3>Os postulados de Einstein</h3>
<p>Em 1905, Einstein partiu de duas ideias: as leis da Física são as mesmas para todos os observadores em movimento uniforme; e a velocidade da luz no vácuo, c ≈ 300 000 km/s, é a mesma para todos, qualquer que seja o movimento da fonte ou do observador. Daí decorrem consequências surpreendentes.</p>
<h3>A dilatação do tempo</h3>
<p>Um relógio em movimento anda mais devagar, visto por quem está parado. O tempo medido por quem viaja, Δt₀ (tempo próprio), relaciona-se com o tempo medido por quem fica, Δt, pelo <b>fator de Lorentz</b> γ:</p>
<div class="lveq">Δt = γ · Δt₀ &nbsp;&nbsp;·&nbsp;&nbsp; γ = 1 / √(1 − v²/c²)</div>
<p>Para velocidades do dia a dia, γ é praticamente 1, e o efeito é imperceptível. Perto da velocidade da luz, ele é enorme:</p>
[[fig:v=.99|A 0,99c, γ ≈ 7,1: em 20 anos no sítio, passam menos de 3 anos para Maria.]]
<p>[[exp:v=.1,T=20|A 10% da luz]] [[exp:v=.5,T=20|A 50% da luz]] [[exp:v=.95,T=40|A 95% da luz, 40 anos]]</p>
<div class="lva"><b>⚠ Atenção.</b> O tempo próprio Δt₀, o mais curto, é o de quem está junto com o relógio que viaja. E nada com massa pode atingir a velocidade da luz: γ cresceria sem limite.</div>
<h3>Exemplo resolvido</h3>
<p>Um gêmeo viaja numa nave a 0,8c e volta. Para o irmão que ficou no sítio, a viagem durou 10 anos. Quanto tempo passou para o viajante?</p>
<p><b>Resolução:</b></p>
<ul><li>γ = 1 ÷ √(1 − 0,64) = 1 ÷ 0,6 ≈ 1,67.</li><li>Tempo do viajante: Δt₀ = 10 ÷ 1,67 = <b>6 anos</b>.</li><li>Ao reencontrar o irmão, o viajante está <b>4 anos mais jovem</b>.</li></ul>
<p>[[exp:v=.8,T=10|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>Não percebemos a relatividade no dia a dia: num avião a 900 km/h, γ difere de 1 só na 13ª casa decimal. Mas o GPS do celular, que mostra a localização da propriedade no mapa, só funciona porque os relógios dos satélites são corrigidos pela relatividade; sem isso, o erro seria de quilômetros por dia.</p>
<div class="lvq"><b>💭 Para refletir.</b> Para Maria, dentro da nave, é o relógio de João que parece andar devagar. Por que, então, é ela quem volta mais jovem?</div>
<div class="lvr"><b>Em resumo</b><ul><li>A velocidade da luz é a mesma para todos os observadores.</li><li>Dilatação do tempo: Δt = γ·Δt₀, com γ = 1/√(1 − v²/c²).</li><li>O efeito só é grande perto da velocidade da luz.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a relatividade em contextos como o GPS, os múons que chegam à superfície da Terra e o paradoxo dos gêmeos. Os vestibulares pedem o fator de Lorentz e a dilatação do tempo.</p>`);

LV('usina-nuclear',`<h3>Como o urânio vira eletricidade?</h3>
<p>As usinas de Angra 1 e Angra 2, no Rio de Janeiro, geram eletricidade a partir de alguns quilos de urânio por dia. Dentro do reator, núcleos de urânio se partem e liberam uma quantidade enorme de energia, que esquenta água, gera vapor e move turbinas. O segredo é controlar uma <b>reação em cadeia</b>.</p>
[[fig:|Barras de controle a 50%: fator k = 1,00, reação estável; 3 kg de U-235 por dia geram cerca de 2 800 MW térmicos.]]
<h3>A fissão nuclear</h3>
<p>Quando um nêutron atinge um núcleo de urânio-235, o núcleo se torna instável e se parte em dois núcleos menores: é a <b>fissão nuclear</b>. Nesse processo, são liberados de 2 a 3 nêutrons e muita energia. Parte da massa desaparece e se transforma em energia, segundo a famosa equação de Einstein:</p>
<div class="lveq">E = Δm · c²<small>c = 3·10⁸ m/s · uma pequena perda de massa libera uma energia enorme</small></div>
<h3>A reação em cadeia</h3>
<p>Os nêutrons liberados podem provocar novas fissões. O <b>fator de multiplicação</b> k é o número médio de nêutrons de cada fissão que causam outra fissão. Com k = 1, a reação é estável (crítica); com k &gt; 1, ela acelera (supercrítica); com k &lt; 1, ela se apaga. As <b>barras de controle</b>, de materiais que absorvem nêutrons, são inseridas ou retiradas para manter k = 1:</p>
[[fig:c=20|Barras quase retiradas (20%): k = 1,06, supercrítico; a potência dispara e as barras precisam descer.]]
<p>[[exp:c=80,g=3000|Barras bem inseridas]] [[exp:c=50,g=500|Pouco urânio por dia]]</p>
<div class="lva"><b>⚠ Atenção.</b> A usina nuclear não "explode como uma bomba": o urânio do reator é pouco enriquecido, e o sistema de controle mantém k = 1. E a usina nuclear também é uma <b>máquina térmica</b>: transforma calor em trabalho e precisa rejeitar parte desse calor.</div>
<h3>Exemplo resolvido</h3>
<p>Num reator, são fissionados 2 kg de U-235 por dia. Sabendo que cada grama libera cerca de 8,2·10¹⁰ J, estime a potência térmica média.</p>
<p><b>Resolução:</b></p>
<ul><li>Energia por dia: 2 000 · 8,2·10¹⁰ = 1,64·10¹⁴ J.</li><li>Potência: 1,64·10¹⁴ ÷ 86 400 s ≈ 1,9·10⁹ W ≈ <b>1 900 MW térmicos</b>.</li><li>Com rendimento de cerca de 33%, a usina gera uns <b>630 MW elétricos</b>.</li></ul>
<p><b>Interpretação:</b> pela equação de Einstein, essa energia corresponde a menos de 2 g de massa transformada por dia.</p>
<p>[[exp:c=50,g=2000|Conferir no experimento]]</p>
<h3>No dia a dia</h3>
<p>A eletricidade do Nordeste vem principalmente de hidrelétricas (como as do rio São Francisco), parques eólicos e solares. A energia nuclear não emite gases do efeito estufa, mas produz rejeitos radioativos que precisam ser guardados com segurança por milhares de anos, e acidentes como os de Chernobyl e Fukushima mostram os riscos.</p>
<div class="lvq"><b>💭 Para refletir.</b> Quais são as vantagens e as desvantagens da energia nuclear em comparação com a energia solar e eólica, tão abundantes no Ceará?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Fissão: núcleo de U-235 atingido por nêutron se divide e libera energia.</li><li>E = Δm·c²: pequena perda de massa, energia enorme.</li><li>Reação em cadeia controlada pelo fator k e pelas barras de controle.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra fissão, fusão, radioatividade, rejeitos e a comparação entre fontes de energia, com debate sobre impactos ambientais. Os vestibulares pedem E = mc² e reações nucleares.</p>`);


LV('mesa-de-forcas',`<h3>Seis mais oito pode dar dez?</h3>
<p>No centro de uma mesa redonda há uma argola presa a fios. Um fio a puxa com 6 N, outro com 8 N. Se perguntarmos a força total, a resposta apressada é 14 N. A mesa mostra outra coisa: com os fios formando um ângulo reto, basta um terceiro fio com <b>10 N</b> para segurar a argola. A soma de forças depende da <b>direção</b> de cada uma.</p>
[[fig:|Forças de 6 N e 8 N perpendiculares: a resultante, em vermelho, tem 10 N.]]
<h3>Grandezas escalares e vetoriais</h3>
<p>Algumas grandezas ficam completas com um número e uma unidade: 5 kg, 20 s, 37 °C. São as grandezas <b>escalares</b>. Outras exigem mais informação. Dizer que um carro anda a 60 km/h não diz para onde ele vai. Força, velocidade, aceleração e deslocamento são grandezas <b>vetoriais</b> e precisam de três informações:</p>
<ul><li><b>módulo</b>: o valor com a unidade (8 N);</li><li><b>direção</b>: a reta em que atua (horizontal, vertical, inclinada);</li><li><b>sentido</b>: para que lado da reta aponta (direita ou esquerda).</li></ul>
<p>Um vetor é representado por uma seta, com comprimento proporcional ao módulo.</p>
<h3>Como somar dois vetores</h3>
<p>Desenhe as duas setas saindo do mesmo ponto e complete um paralelogramo. A diagonal que parte desse ponto é o <b>vetor resultante</b>, que sozinho produz o mesmo efeito dos dois juntos. Três casos resolvem a maioria dos problemas:</p>
<ul><li><b>mesmo sentido (0°)</b>: os módulos se somam;</li><li><b>sentidos opostos (180°)</b>: os módulos se subtraem, e vence o maior;</li><li><b>perpendiculares (90°)</b>: a resultante é a hipotenusa de um triângulo retângulo.</li></ul>
<div class="lveq">R = √(a² + b²)<small>vetores perpendiculares (teorema de Pitágoras)</small></div>
<p>[[exp:a=6,b=8,th=0|Mesmo sentido]] [[exp:a=6,b=8,th=90|Perpendiculares]] [[exp:a=6,b=8,th=180|Sentidos opostos]]</p>
<p>Para um ângulo θ qualquer, usa-se a expressão geral:</p>
<div class="lveq">R = √(a² + b² + 2 · a · b · cos θ)<small>θ é o ângulo entre os dois vetores</small></div>
[[fig:a=5,b=5,th=120|Dois vetores de 5 N a 120° têm resultante também de 5 N.]]
<div class="lva"><b>⚠ Atenção.</b> A resultante nunca passa de a + b nem fica abaixo de |a − b|. Se a sua conta saiu desse intervalo, há um erro.</div>
<h3>A força equilibrante</h3>
<p>Para a argola ficar parada, o terceiro fio deve puxar com força de mesmo módulo da resultante e sentido oposto. É a <b>equilibrante</b>, em cinza na mesa.</p>
<h3>Exemplo resolvido</h3>
<p>Sobre uma caixa atuam duas forças perpendiculares, de 3 N e 4 N. Qual é a resultante? E se as forças tivessem sentidos opostos?</p>
<p><b>Resolução:</b></p>
<ul><li>Perpendiculares: R = √(3² + 4²) = √25 = <b>5 N</b>.</li><li>Sentidos opostos: R = 4 − 3 = <b>1 N</b>, no sentido da força de 4 N.</li></ul>
<p>[[exp:a=3,b=4,th=90|Conferir: 90°]] [[exp:a=3,b=4,th=180|Conferir: 180°]]</p>
<h3>No dia a dia</h3>
<p>Ao dividir o peso de uma sacola com outra pessoa, mantenham os braços próximos da vertical. Com os braços abertos, parte da força de cada um só puxa a sacola para os lados, e os dois se cansam mais. É a soma de vetores decidindo o esforço.</p>
<div class="lvq"><b>💭 Para refletir.</b> Um varal cheio de roupa pode ficar perfeitamente reto na horizontal? Pense na soma das forças que os dois lados da corda fazem para sustentar o peso.</div>
<div class="lvr"><b>Em resumo</b><ul><li>Vetor tem módulo, direção e sentido.</li><li>A resultante é a diagonal do paralelogramo.</li><li>0°: soma. 180°: diferença. 90°: Pitágoras.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>No Enem, os vetores aparecem dentro de problemas de força, velocidade e deslocamento. Os vestibulares pedem a resultante para ângulos conhecidos e o equilíbrio de três forças.</p>`);

LV('trilho-de-ar',`<h3>É preciso força para continuar andando?</h3>
<p>Dê um empurrão num carrinho sobre a mesa. Ele anda um pouco e para. A experiência diária sugere que, sem força, o movimento acaba. No laboratório, porém, há um equipamento que desfaz essa impressão: o <b>trilho de ar</b>. O ar sai por furinhos e forma uma camada fina sob o carrinho, que flutua quase sem atrito. Um único empurrão, e ele segue.</p>
[[fig:|No trilho de ar, as marcas feitas a cada 0,5 s ficam igualmente espaçadas: a velocidade não muda.]]
<h3>De Aristóteles a Newton</h3>
<p>Durante muitos séculos, seguindo Aristóteles, pensou-se que todo movimento horizontal precisava de uma força para se manter. No século XVII, <b>Galileu</b> estudou bolas em planos inclinados e concluiu que, sem atrito, elas não parariam. <b>Newton</b> transformou essa ideia na primeira das suas três leis:</p>
<div class="lveq">F<sub>R</sub> = 0 ⟹ velocidade constante<small>repouso ou movimento retilíneo uniforme</small></div>
<p>A tendência de um corpo a manter a sua velocidade chama-se <b>inércia</b>. A <b>massa</b> mede essa tendência: é mais difícil pôr em movimento, ou fazer parar, um caminhão do que uma bicicleta.</p>
<h3>O papel do atrito</h3>
<p>Na madeira, o carrinho para porque existe uma força contrária ao movimento: o atrito. Ele não mostra que a lei falha; mostra que a resultante não é nula.</p>
[[fig:sup=.3,v0=3,F=0,m=1|Na madeira, o atrito de 3 N freia o carrinho: as marcas vão se aproximando até ele parar.]]
<p>Agora aplique uma força igual ao atrito. As duas se equilibram, a resultante é zero e a velocidade fica constante, mesmo com forças atuando.</p>
<p>[[exp:sup=.3,v0=1.5,F=3,m=1|Empurrão igual ao atrito]] [[exp:sup=.3,v0=0,F=2,m=1|Parado, com empurrão fraco]] [[exp:sup=.3,v0=1,F=5,m=1|Empurrão maior que o atrito]]</p>
<div class="lva"><b>⚠ Atenção.</b> Resultante nula não significa corpo parado nem ausência de forças. Significa que a velocidade não muda. E a inércia não é uma força: é uma propriedade da matéria.</div>
<h3>Exemplo resolvido</h3>
<p>Um bloco de 2 kg desliza sobre fórmica (μ = 0,1) a 2 m/s. Que força mantém a velocidade constante? Sem essa força, que distância ele percorre até parar? (g = 10 m/s²)</p>
<p><b>Resolução:</b></p>
<ul><li>Atrito: f = μ·m·g = 0,1 · 2 · 10 = 2 N. A força que mantém a velocidade é de <b>2 N</b>.</li><li>Sem ela, a desaceleração é a = 2/2 = 1 m/s². De v² = 2·a·d: d = 2²/(2 · 1) = <b>2 m</b>.</li></ul>
<p>[[exp:sup=.1,v0=2,F=2,m=2|Conferir: com 2 N]] [[exp:sup=.1,v0=2,F=0,m=2|Conferir: sem força]]</p>
<h3>No dia a dia</h3>
<p>Quando o ônibus freia, o passageiro em pé continua com a velocidade que tinha e se desloca em relação ao ônibus. Numa batida acontece o mesmo, com muito mais perigo: o carro para, mas o corpo segue até que algo o detenha. O <b>cinto de segurança</b> aplica essa força de forma controlada, e por isso é obrigatório também no banco de trás.</p>
<div class="lvq"><b>💭 Para refletir.</b> Um carro faz uma curva com o velocímetro parado em 40 km/h. A resultante sobre ele é nula?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Resultante nula: repouso ou movimento retilíneo uniforme.</li><li>Força muda a velocidade; não é preciso força para mantê-la.</li><li>A massa mede a inércia.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra freadas, cinto de segurança e a história das ideias sobre o movimento. Os vestibulares pedem o valor do atrito em movimentos com velocidade constante.</p>`);

LV('empurrao-nos-patins',`<h3>Quem empurra também é empurrado</h3>
<p>Ana e Beto estão parados sobre patins, frente a frente. Ana apoia as mãos nas de Beto e empurra. Beto sai para um lado, e Ana, que ninguém parece ter empurrado, sai para o outro. Ela recebeu de Beto uma força, no mesmo instante em que o empurrou.</p>
[[fig:|Ana (40 kg) e Beto (80 kg) recebem 120 N cada um; ela sai com o dobro da velocidade.]]
<h3>A 3ª Lei de Newton</h3>
<p>Força é sempre uma <b>interação</b> entre dois corpos. Não existe força isolada: elas aparecem aos pares, chamados de <b>ação e reação</b>.</p>
<div class="lveq">F<sub>A em B</sub> = − F<sub>B em A</sub><small>mesmo módulo, mesma direção, sentidos opostos, corpos diferentes</small></div>
<p>As duas forças surgem ao mesmo tempo. Tanto faz qual delas é chamada de ação, e tanto faz quem tomou a iniciativa.</p>
<p>[[exp:q=0|Ana empurra]] [[exp:q=1|Beto empurra]] [[exp:q=2|Os dois empurram]]</p>
<h3>Forças iguais, efeitos diferentes</h3>
<p>Se as forças são iguais, por que as velocidades não são? Porque cada corpo responde segundo a 2ª Lei de Newton, a = F/m. Com a mesma força, quem tem metade da massa ganha o dobro da aceleração.</p>
[[fig:ma=60,mb=60|Com massas iguais, os dois se afastam com a mesma velocidade.]]
<div class="lva"><b>⚠ Atenção.</b> Ação e reação <b>não se anulam</b>, pois agem em corpos diferentes. Só faz sentido somar forças aplicadas no mesmo corpo. Por isso o peso e a normal de um livro sobre a mesa, que agem os dois no livro, não formam um par de ação e reação.</div>
<h3>Exemplo resolvido</h3>
<p>Dois patinadores, de 60 kg e 40 kg, empurram-se com 120 N durante 0,5 s. Com que velocidade cada um sai? Despreze o atrito.</p>
<p><b>Resolução:</b></p>
<ul><li>Patinador de 60 kg: a = 120/60 = 2 m/s²; v = 2 · 0,5 = <b>1 m/s</b>.</li><li>Patinador de 40 kg: a = 120/40 = 3 m/s²; v = 3 · 0,5 = <b>1,5 m/s</b>, no sentido oposto.</li></ul>
<p>[[exp:F=120,dt=.5,ma=60,mb=40|Conferir na simulação]]</p>
<h3>No dia a dia</h3>
<p>Para andar, o pé empurra o chão para trás, e o atrito do chão empurra o pé para a frente. Num piso molhado, o pé não consegue empurrar o chão, e a reação também falta: a gente escorrega. O remo empurra a água para trás e é empurrado para a frente. O foguete expele gases e é impulsionado por eles, sem precisar de ar do lado de fora.</p>
<div class="lvq"><b>💭 Para refletir.</b> A Terra puxa uma maçã, e a maçã puxa a Terra com a mesma força. Por que só vemos a maçã se mover?</div>
<div class="lvr"><b>Em resumo</b><ul><li>As forças aparecem aos pares, com mesmo módulo e sentidos opostos.</li><li>Agem em corpos diferentes, por isso não se anulam.</li><li>Com forças iguais, a menor massa tem a maior aceleração.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra o atrito no caminhar e nas rodas e a propulsão de barcos e foguetes. Os vestibulares pedem a identificação dos pares e o cálculo de acelerações.</p>`);

LV('bancada-de-ohm',`<h3>O que faz a corrente passar?</h3>
<p>Na bancada há uma fonte de tensão ajustável, um resistor e dois medidores. Com a fonte em zero, nada acontece. Ao girar o botão, o amperímetro começa a marcar: surgiu uma <b>corrente elétrica</b>. Quanto maior a tensão, maior a corrente. Foi estudando essa relação que o alemão <b>Georg Simon Ohm</b> publicou, em 1827, a lei que leva o seu nome.</p>
[[fig:|Com 6 V num resistor de 6 Ω, o amperímetro marca 1 A.]]
<h3>Corrente elétrica</h3>
<p>Nos metais há elétrons livres, que se movem em todas as direções. Quando a fonte é ligada, aparece um movimento organizado sobreposto a essa agitação. A <b>corrente</b> mede a carga que atravessa o fio a cada segundo:</p>
<div class="lveq">i = Q / Δt<small>i em ampères (A) · Q em coulombs (C) · Δt em segundos (s)</small></div>
<p>Por convenção, o sentido da corrente vai do polo positivo para o negativo, pelo lado de fora da fonte. Os elétrons andam no sentido contrário.</p>
<h3>Tensão, resistência e a 1ª Lei de Ohm</h3>
<p>A <b>tensão</b> U é a energia que a fonte fornece a cada coulomb de carga (1 V = 1 J/C). A <b>resistência</b> R mede a dificuldade à passagem das cargas. Nos resistores <b>ôhmicos</b>, mantida a temperatura, a tensão e a corrente são proporcionais:</p>
<div class="lveq">U = R · i<small>U em volts (V) · R em ohms (Ω) · i em ampères (A)</small></div>
<p>[[exp:c=0,U=3,R=6|3 V]] [[exp:c=0,U=6,R=6|6 V]] [[exp:c=0,U=12,R=6|12 V]]</p>
<p>Dobrou a tensão, dobrou a corrente: o gráfico é uma reta que passa pela origem.</p>
<h3>Quando a lei não vale</h3>
<p>No filamento de uma lâmpada, a corrente aquece o metal, e o aquecimento aumenta a resistência. A corrente cresce cada vez menos, e o gráfico se curva: o filamento é <b>não ôhmico</b>. A simulação usa um modelo simplificado, em que a resistência aumenta de modo uniforme com a tensão.</p>
[[fig:c=1,U=12,R=6|Na lâmpada, a 12 V, a resistência subiu de 6 Ω para 24 Ω, e a corrente é de apenas 0,5 A.]]
<div class="lva"><b>⚠ Atenção.</b> O <b>voltímetro</b> é ligado em paralelo, e o <b>amperímetro</b>, em série. E a corrente não se gasta: ela é a mesma antes e depois da lâmpada. O que se transforma é a energia.</div>
<h3>Exemplo resolvido</h3>
<p>Um resistor de 4 Ω é ligado a uma bateria de 12 V. Qual é a corrente? Quanta carga o atravessa em 1 minuto?</p>
<p><b>Resolução:</b></p>
<ul><li>i = U/R = 12/4 = <b>3 A</b>.</li><li>Q = i · Δt = 3 · 60 = <b>180 C</b>.</li></ul>
<p>[[exp:c=0,U=12,R=4|Conferir na simulação]]</p>
<h3>No dia a dia</h3>
<p>O celular, o chuveiro e a geladeira trazem na etiqueta a tensão e a potência ou a corrente. Um aparelho feito para 127 V, ligado em 220 V, recebe corrente maior que a prevista e pode queimar. E o corpo humano também tem resistência, menor quando a pele está molhada: por isso, nunca mexa em aparelhos ligados com as mãos ou os pés molhados.</p>
<div class="lvq"><b>💭 Para refletir.</b> Lâmpadas de filamento costumam queimar no instante em que são acesas. O que a resistência do filamento frio tem a ver com isso?</div>
<div class="lvr"><b>Em resumo</b><ul><li>Corrente é carga por tempo: i = Q/Δt.</li><li>Resistor ôhmico: U = R·i, com gráfico em linha reta.</li><li>Filamento de lâmpada: a resistência cresce com a temperatura.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra gráficos de tensão por corrente, a ligação de medidores e o modelo de corrente nos metais. Os vestibulares pedem contas com U = R·i e i = Q/Δt.</p>`);

LV('mapa-do-campo-eletrico',`<h3>Uma força que atravessa o vazio</h3>
<p>Duas esferas eletrizadas estão presas à bancada. Uma pequena carga, solta perto delas, é empurrada ou puxada sem que nada a toque. No século XIX, o inglês <b>Michael Faraday</b> propôs uma maneira de entender isso: cada carga modifica o espaço ao seu redor. Essa modificação é o <b>campo elétrico</b>.</p>
[[fig:|Esferas de +4 nC e −4 nC: as linhas saem da positiva e chegam à negativa.]]
<h3>Definição de campo elétrico</h3>
<p>Para descobrir o campo num ponto, coloca-se ali uma pequena <b>carga de prova</b> q e mede-se a força F sobre ela:</p>
<div class="lveq">E = F / q<small>E em N/C · F em newtons · q em coulombs</small></div>
<p>O campo já estava lá antes: a carga de prova apenas o revela. Se q é positiva, a força tem o sentido do campo; se é negativa, tem o sentido contrário.</p>
<p>[[exp:p=1|Carga de prova positiva]] [[exp:p=-1|Carga de prova negativa]]</p>
<h3>O campo de uma carga puntiforme</h3>
<p>Juntando a definição com a lei de Coulomb, obtém-se o campo criado por uma carga Q:</p>
<div class="lveq">E = k · |Q| / d²<small>k = 9·10⁹ N·m²/C² · d em metros</small></div>
<p>O campo <b>se afasta</b> das cargas positivas e <b>aponta para</b> as negativas. Como na força, dobrar a distância divide o campo por quatro.</p>
[[fig:q1=4,q2=0,x=2,y=0|Uma só carga de +4 nC: linhas em todas as direções e, a 10 cm, campo de 3 600 N/C.]]
<h3>Somando campos</h3>
<p>Com mais de uma carga, calcula-se o campo de cada uma e faz-se a <b>soma vetorial</b>. Entre duas cargas iguais há um ponto em que os campos se anulam; entre cargas opostas, eles se reforçam.</p>
<p>[[exp:q1=4,q2=4,x=0,y=0|Cargas iguais: ponto médio]] [[exp:q1=4,q2=-4,x=0,y=0|Cargas opostas: ponto médio]]</p>
<h3>Linhas de campo</h3>
<p>As <b>linhas de campo</b> são um desenho do campo. Elas saem das cargas positivas e chegam às negativas; em cada ponto, o campo é tangente à linha; onde estão mais juntas, o campo é mais intenso. Duas linhas nunca se cruzam, pois em cada ponto só existe um campo resultante.</p>
<div class="lva"><b>⚠ Atenção.</b> A linha de campo não é a trajetória da carga. Ela mostra a direção da <b>força</b> em cada ponto.</div>
<h3>Exemplo resolvido</h3>
<p>Cargas de +4 nC e −4 nC estão a 16 cm uma da outra. Qual é o campo no ponto que fica 6 cm acima do ponto médio?</p>
<p><b>Resolução:</b></p>
<ul><li>Distância do ponto a cada carga: d = √(8² + 6²) = 10 cm = 0,1 m.</li><li>Campo de cada carga: E = 9·10⁹ · 4·10⁻⁹ ÷ 0,1² = 3 600 N/C.</li><li>As componentes verticais se cancelam; as horizontais se somam: E = 2 · 3600 · 0,8 = <b>5 760 N/C</b>, no sentido da carga negativa.</li></ul>
<p>[[exp:q1=4,q2=-4,x=0,y=6|Conferir na simulação]]</p>
<h3>No dia a dia</h3>
<p>Dentro de uma caixa de metal fechada, as cargas da superfície se arrumam de modo que o campo externo não chega ao interior. É a <b>gaiola de Faraday</b>, que protege os ocupantes de um carro durante uma tempestade e atrapalha o sinal do celular no elevador. Filtros eletrostáticos usam campos intensos para retirar o pó da fumaça de chaminés.</p>
<div class="lvq"><b>💭 Para refletir.</b> Embrulhe um celular em papel-alumínio e ligue para ele. Por que a chamada costuma falhar?</div>
<div class="lvr"><b>Em resumo</b><ul><li>E = F/q; para uma carga puntiforme, em módulo, E = k · Q / d².</li><li>O campo sai das cargas positivas e chega às negativas.</li><li>Campos de várias cargas se somam como vetores.</li></ul></div>
<h3>Como cai no Enem e nos vestibulares</h3>
<p>O Enem cobra a blindagem eletrostática. Os vestibulares pedem o campo resultante de duas cargas, o ponto de campo nulo e a interpretação das linhas.</p>`);
