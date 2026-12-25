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
