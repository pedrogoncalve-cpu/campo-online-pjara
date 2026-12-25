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
