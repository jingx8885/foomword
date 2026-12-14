import type { Project } from '../types'

export default {
  field: 'math',
  title: ['Recommend the next song', '推荐下一首歌', '次の曲をおすすめする', 'Recomienda otra canción', '다음 곡 추천하기', 'Recommande le prochain titre'],
  goal: [
    'Use two favorite songs to pick the closest match from three tracks. Change one favorite to see why the winner changes.',
    '根据两首喜欢的歌，从三首候选曲中找出最合口味的一首。换掉一首喜欢的歌，看看推荐为什么会变。',
    'お気に入りの 2 曲から好みに近い 1 曲を候補 3 曲の中から選びます。お気に入りを 1 曲替えて違いを確かめましょう。',
    'Elige entre tres canciones la que más se parece a tus dos favoritas. Cambia una favorita para ver qué altera la recomendación.',
    '좋아하는 두 곡을 바탕으로 후보 세 곡 중 취향에 가장 가까운 곡을 골라요. 좋아하는 곡 하나를 바꿔 추천이 달라지는 이유를 알아보세요.',
    'À partir de deux favoris, choisis le titre qui te correspond le mieux parmi trois. Change un favori pour voir pourquoi le choix évolue.',
  ],
  control: ['Second favorite', '第二首喜欢的歌', 'お気に入りの 2 曲目', 'Segunda favorita', '두 번째로 고른 곡', 'Deuxième favori'],
  cases: [
    { label: '[4,4]', expected: ['[3,4]', '[40,25,12]', '[0.8,1,0.6]', '[0,1.22,-1.22]', 'Orbit · 72.5%'] },
    { label: '[0,10]', expected: ['[1,7]', '[70,31,4]', '[0.99,0.88,0.14]', '[0.85,0.55,-1.4]', 'Echo · 54.2%'] },
    { label: '[10,0]', expected: ['[6,2]', '[20,26,24]', '[0.32,0.82,0.95]', '[-1.39,0.46,0.93]', 'Drift · 57.9%'] },
  ],
  steps: [
    {
      title: ['Describe your taste', '画出听歌偏好', '好みを数値にする', 'Describe tus gustos', '취향을 숫자로 표현하기', 'Décris tes goûts'],
      task: [
        'Rate each song by [beat, vocals] from 0 to 10. Average favorites [2,4] and {input} feature by feature.',
        '用 0 至 10 分表示一首歌的 [节奏感,人声强度]。对喜欢的两首歌 [2,4] 和 {input} 分别按维度取平均。',
        '各曲の [リズムの強さ,歌声の強さ] を 0〜10 で表し、お気に入りの [2,4] と {input} の項目ごとの平均を求めて。',
        'Puntúa [ritmo, voz] de 0 a 10 por canción. Calcula la media de cada rasgo de tus favoritas [2,4] y {input}.',
        '곡마다 [리듬 강도, 보컬 강도]를 0~10점으로 나타내고 좋아하는 두 곡 [2,4]와 {input}의 항목별 평균을 구해 줘.',
        'Note chaque titre de 0 à 10 sur [rythme, voix]. Calcule la moyenne par critère pour tes favoris [2,4] et {input}.',
      ],
      terms: [
        ['embedding', [
          'Give every song the same two coordinates so a change in beat always affects the first number.',
          '把每首歌放在同一套坐标里，第一个数始终代表节奏感，比较时就不会把节奏和人声弄混。',
          '全曲で座標の順序を揃え、リズムの強さを必ず 1 番目の値で表します。',
          'Usa las mismas dos coordenadas para todas las canciones. El ritmo siempre ocupa el primer lugar.',
          '모든 곡에 같은 두 좌표를 써서 첫 번째 값이 항상 리듬 강도를 나타내도록 해요.',
          'Garde les mêmes deux coordonnées pour tous les titres afin que le premier nombre décrive toujours le rythme.',
        ]],
        ['arithmetic-mean', [
          'Average each pair of ratings so both favorites contribute equally to the listener profile.',
          '节奏分和人声分各自相加再除以二，让两首歌对听歌偏好的影响一样大。',
          '項目別に 2 曲の値を足して 2 で割り、どちらの曲も同じ重みで好みに反映します。',
          'Calcula la media de cada par de valores para que las dos favoritas pesen igual en el perfil.',
          '항목마다 두 점수를 더해 2로 나누면 두 곡이 취향에 똑같이 반영돼요.',
          'Fais la moyenne de chaque paire de notes pour donner autant de poids aux deux favoris.',
        ]],
      ],
    },
    {
      title: ['Score three tracks', '给三首候选曲打分', '候補 3 曲に点をつける', 'Puntúa tres temas', '후보 세 곡에 점수 매기기', 'Note trois titres'],
      task: [
        'Multiply rows Echo [0,10], Orbit [3,4], Drift [4,0] by the taste column. Keep this order for all scores.',
        '把 Echo [0,10]、Orbit [3,4]、Drift [4,0] 逐行排成矩阵，乘以偏好列向量。后续分数都按这个顺序输出。',
        'Echo [0,10]、Orbit [3,4]、Drift [4,0] を各行とする行列に好みの列ベクトルを掛けて。以後の得点もこの順に並べて。',
        'Multiplica las filas Echo [0,10], Orbit [3,4] y Drift [4,0] por el perfil en columna. Mantén el orden al mostrar las puntuaciones.',
        'Echo [0,10], Orbit [3,4], Drift [4,0]을 행으로 쌓아 취향 열벡터와 곱해 줘. 이후 점수도 이 순서로 표시해 줘.',
        'Multiplie les lignes Echo [0,10], Orbit [3,4], Drift [4,0] par le profil en colonne. Garde cet ordre pour les scores.',
      ],
      terms: [
        ['matrix-multiplication', [
          'Stack the songs in rows to score the entire shortlist against one profile in a single operation.',
          '每行放一首歌，一次矩阵乘法就能算出整份候选列表的分数。',
          '1 曲ずつ行に並べると、1 回の行列積で全候補と好みを照合できます。',
          'Agrupa las canciones por filas para puntuar toda la lista frente a un mismo perfil en una operación.',
          '각 행에 한 곡씩 쌓으면 한 번의 행렬 곱셈으로 모든 후보와 취향을 비교할 수 있어요.',
          'Place un titre par ligne pour comparer toute la sélection à un seul profil en une opération.',
        ]],
        ['dot-product', [
          'For each song, multiply matching features and add. Echo gets all its points from vocals.',
          '把对应的节奏分相乘，人声分相乘，再把两项相加。Echo 的节奏分为零，得分全靠人声。',
          '同じ項目同士を掛けて足します。Echo はリズムが 0 なので、得点はすべて歌声から来ます。',
          'Multiplica los rasgos correspondientes y suma los productos. Echo recibe todos sus puntos de la voz.',
          '같은 항목끼리 곱해 더해요. Echo는 리듬 점수가 0이어서 보컬로만 점수를 얻어요.',
          'Multiplie les notes correspondantes et additionne les produits. Echo doit tous ses points à la voix.',
        ]],
      ],
    },
    {
      title: ['Compare musical styles', '比较曲风配比', '曲調の近さを比べる', 'Compara estilos', '음악 스타일 비교하기', 'Compare les styles'],
      task: [
        'Divide each score by both vector lengths. Show up to two decimals and keep full precision for later steps.',
        '把每个原始分数依次除以歌曲向量和偏好向量的长度。显示最多两位小数，后续计算保留完整精度。',
        '各得点を曲と好みのベクトルの長さで順に割って。表示は小数第 2 位までとし、後の計算には丸める前の値を使って。',
        'Divide cada puntuación por las longitudes de ambos vectores. Muestra hasta dos decimales y conserva la precisión al calcular.',
        '각 점수를 곡 벡터와 취향 벡터의 길이로 차례로 나눠 줘. 소수점 아래 두 자리까지 표시하고 계산에는 원래 정밀도를 유지해 줘.',
        'Divise chaque score par les longueurs des deux vecteurs. Affiche au plus deux décimales et calcule sans arrondir.',
      ],
      terms: [
        ['vector-normalization', [
          'Scale each vector to unit length so a track cannot win just by having larger numbers.',
          '把每个向量缩放到单位长度，避免一首歌仅仅因为分值大就排在前面。',
          '各ベクトルの長さを 1 に揃えて、値の大きさだけで曲が有利になるのを防ぎます。',
          'Ajusta cada vector a longitud uno para que un tema no gane solo por tener cifras más altas.',
          '벡터의 길이를 1로 맞추면 단순히 수치가 크다는 이유로 높은 점수를 받는 일을 막을 수 있어요.',
          'Ramène chaque vecteur à une longueur de 1 pour éviter de favoriser les titres aux notes élevées.',
        ]],
        ['cosine-similarity', [
          'Compare directions. A score of 1 means the balance of beat and vocals matches your profile exactly.',
          '比较两个向量的方向。得分为 1，说明这首歌的节奏和人声配比与偏好完全吻合。',
          '向きを比べます。1 なら、リズムと歌声の比率が好みとぴったり一致します。',
          'Compara direcciones. Un 1 indica que la proporción de ritmo y voz coincide exactamente con tu perfil.',
          '방향을 비교해요. 1이면 리듬과 보컬의 비율이 취향과 정확히 일치해요.',
          'Compare les directions. Un score de 1 indique que le rapport entre rythme et voix correspond exactement à ton profil.',
        ]],
      ],
    },
    {
      title: ['Measure the lead', '看领先多少', '差を測る', 'Mide la ventaja', '점수 차이 알아보기', 'Mesure l’écart'],
      task: [
        'Subtract the mean of all three similarities from each one, then divide by their population standard deviation.',
        '每个相似度减去三首歌的平均相似度，再除以这三个相似度的总体标准差。',
        '各類似度から 3 曲の類似度の平均を引いて、3 曲の類似度の母標準偏差で割って。',
        'Resta a cada similitud la media de las tres y divide por su desviación estándar poblacional.',
        '각 유사도에서 세 곡의 평균 유사도를 뺀 다음 세 유사도의 모표준편차로 나눠 줘.',
        'Retire de chaque similarité la moyenne des trois, puis divise par leur écart type de population.',
      ],
      terms: [
        ['standard-deviation', [
          'Measure the spread of these three similarities to give a gap of 0.1 some context.',
          '先看三首歌的分数有多分散，才能判断相差 0.1 在这组候选曲中算不算大。',
          '3 曲の類似度のばらつきを測ると、この中で 0.1 の差がどの程度か分かります。',
          'Mide la dispersión de estas tres similitudes para saber cuánto representa una diferencia de 0,1.',
          '세 유사도가 얼마나 퍼져 있는지 알아야 이 후보들에서 0.1점 차이가 얼마나 큰지 알 수 있어요.',
          'Mesure la dispersion des trois similarités pour apprécier ce que représente un écart de 0,1.',
        ]],
        ['z-score', [
          'Read each track’s position relative to the group. A score of +1 puts it one standard deviation above average.',
          '读出每首歌在这组候选曲中的相对位置。+1 表示比平均分高一个标准差。',
          '各曲の相対的な位置を読み取ります。+1 は平均を標準偏差 1 つ分だけ上回ることを示します。',
          'Sitúa cada tema en el grupo. Un +1 lo coloca una desviación estándar por encima de la media.',
          '후보 안에서 각 곡의 상대적 위치를 살펴봐요. +1이면 평균보다 표준편차 하나만큼 높아요.',
          'Situe chaque titre dans le groupe. Un score de +1 le place un écart type au-dessus de la moyenne.',
        ]],
      ],
    },
    {
      title: ['Pick the next song', '选出下一首歌', '次の曲を選ぶ', 'Elige la próxima canción', '다음 곡 고르기', 'Choisis le prochain titre'],
      task: [
        'Apply softmax to the z-scores. Return the closest song by cosine similarity and its weight as a percentage to one decimal.',
        '对标准分数做 softmax。返回余弦相似度最高的歌名和它的权重，百分比保留一位小数。',
        '標準得点にソフトマックスを適用して。コサイン類似度が最も高い曲名と、その重みを小数第 1 位までの百分率で返して。',
        'Aplica softmax a las puntuaciones Z. Devuelve el tema de mayor similitud coseno y su peso porcentual con un decimal.',
        '표준 점수에 소프트맥스를 적용해 줘. 코사인 유사도가 가장 높은 곡의 제목과 가중치를 소수점 아래 한 자리의 백분율로 반환해 줘.',
        'Applique softmax aux scores Z. Renvoie le titre de similarité cosinus maximale et son poids en pourcentage à une décimale.',
      ],
      terms: [
        ['softmax', [
          'Turn the scores into weights totaling 100%. Each share describes the model’s ranking within these three songs.',
          '把分数换成总和为 100% 的权重。百分比只表示模型给这三首歌分配的相对份额。',
          '得点を合計 100% の重みに変えます。割合はこの 3 曲の中でモデルが各曲に与えた重みです。',
          'Convierte las puntuaciones en pesos que suman el 100 %. Cada porcentaje expresa el peso del tema entre estos tres.',
          '점수를 합계가 100%인 가중치로 바꿔요. 백분율은 모델이 세 곡에 부여한 상대적인 비중을 나타내요.',
          'Transforme les scores en poids dont la somme vaut 100 %. Chaque part représente le poids du titre parmi ces trois choix.',
        ]],
        ['nearest-neighbor', [
          'Pick the smallest angle to the profile. This song also has the highest weight because both transformations preserve the order.',
          '选择和偏好向量夹角最小的歌。标准化与 softmax 都保留了排序，所以它的权重也最高。',
          '好みとの角度が最も小さい曲を選びます。標準化とソフトマックスでは順位が変わらず、重みも最大です。',
          'Elige el ángulo más pequeño con el perfil. Como las dos transformaciones mantienen el orden, ese tema también tiene el mayor peso.',
          '취향과 각도가 가장 작은 곡을 골라요. 표준화와 소프트맥스 모두 순위를 유지하므로 이 곡의 가중치도 가장 커요.',
          'Choisis le plus petit angle avec le profil. Les deux transformations conservent le classement, donc ce titre a aussi le poids maximal.',
        ]],
      ],
    },
  ],
  run(input: string) {
    const first = [2, 4]
    const second: number[] = JSON.parse(input)
    const profile = first.map((rating, index) => (rating + second[index]) / 2)
    const titles = ['Echo', 'Orbit', 'Drift']
    const tracks = [[0, 10], [3, 4], [4, 0]]
    const scores = tracks.map(track => track.reduce((sum, rating, index) => sum + rating * profile[index], 0))
    const similarity = scores.map((score, index) => score / (Math.hypot(...tracks[index]) * Math.hypot(...profile)))
    const mean = similarity.reduce((sum, score) => sum + score, 0) / similarity.length
    const spread = Math.sqrt(similarity.reduce((sum, score) => sum + (score - mean) ** 2, 0) / similarity.length)
    const standardized = similarity.map(score => spread ? (score - mean) / spread : 0)
    const weights = standardized.map(Math.exp)
    const winner = similarity.indexOf(Math.max(...similarity))
    const percent = 100 * weights[winner] / weights.reduce((sum, weight) => sum + weight, 0)
    const display = (values: number[]) => JSON.stringify(values.map(value => Number(value.toFixed(2))))
    return [
      display(profile),
      display(scores),
      display(similarity),
      display(standardized),
      `${titles[winner]} · ${percent.toFixed(1)}%`,
    ]
  },
} satisfies Project
