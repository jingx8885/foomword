import type { Field } from '../src/data/word'
import type { Copy } from './types'

type Tool = {
  field: Field
  title: Copy
  intro: Copy
  method: Copy
  experiment: Copy
  terms: string[]
  reference?: [string, string]
}

export const tools = {
  'llm-api-cost-calculator': {
    field: 'inference',
    title: ['LLM API cost calculator', '大模型 API 费用计算器', 'LLM API 料金計算', 'Calculadora de costes de API LLM', 'LLM API 비용 계산기', 'Calcul du coût d’une API LLM'],
    intro: [
      'Estimate a month of chat requests. Separate cached input, new input and output to see where the money goes.',
      '一个月的对话请求要花多少钱？分开计算缓存命中、新输入和输出，看看费用主要来自哪里。',
      'チャットの月間費用を、キャッシュ済み入力、新規入力、出力に分けて見積もります。',
      'Estima un mes de consultas de chat. Separa la entrada en caché, la nueva y la salida para ver qué cuesta más.',
      '한 달간의 채팅 비용을 캐시된 입력, 새 입력, 출력으로 나누어 계산해 보세요.',
      'Estime le coût mensuel du chat en distinguant les entrées en cache, les nouvelles entrées et les sorties.',
    ],
    method: [
      'Enter your own USD rates per million tokens. Multiply each token count by its rate, divide the sum by one million, then multiply by requests per day and 30. Sample rates are fictional. Extra fees and volume tiers are excluded.',
      '请按服务商报价填入每百万词元的美元单价。三类词元分别乘以单价，求和后除以一百万，再乘以每日请求量和 30 天。默认价格为虚构示例，未计入阶梯定价和其他费用。',
      '100万トークン当たりの米ドル単価を入力します。各種の数と単価の積を合計し、100万で割り、1日の件数と30を掛けます。初期単価は架空の例で、段階料金と追加費用は含みません。',
      'Introduce tus tarifas en USD por millón de tokens. Suma los productos de cantidades y tarifas, divide por un millón y multiplica por las consultas diarias y por 30. Las tarifas de ejemplo son ficticias. Se excluyen recargos y tramos.',
      '100만 토큰당 달러 요금을 입력하세요. 종류별 토큰 수와 단가를 곱해 합산한 뒤 100만으로 나누고 일일 요청 수와 30을 곱합니다. 기본 요금은 가상 예시이며 구간 요금과 추가 비용은 제외합니다.',
      'Indique tes tarifs en dollars par million de tokens. Multiplie les volumes par leur tarif, divise la somme par un million, puis multiplie par les requêtes par jour et par 30. Tarifs fictifs, hors suppléments et paliers.',
    ],
    experiment: [
      'Try cutting output length in half. With the example rates, a single output token costs as much as four fresh input tokens. Compare the saving with a higher cache hit rate.',
      '试着把输出长度减半。按示例单价，一个输出词元的费用相当于四个新输入词元。再提高缓存命中比例，比较两种改法能省多少钱。',
      '出力長を半分にしてみましょう。例では出力1個の料金が新規入力4個分です。キャッシュ率を上げた場合と比べます。',
      'Reduce la salida a la mitad. Con estas tarifas, un token de salida cuesta como cuatro nuevos de entrada. Compara el ahorro con aumentar la caché.',
      '출력 길이를 반으로 줄여 보세요. 예시 요금에서 출력 토큰 하나는 새 입력 네 개와 비용이 같습니다. 캐시 비율을 높인 경우와 비교하세요.',
      'Divise la sortie par deux. Ici, un token de sortie coûte autant que quatre nouveaux tokens en entrée. Compare le gain à celui d’un meilleur taux de cache.',
    ],
    terms: ['tokenizer', 'prefix-caching', 'token-budget', 'api'],
  },
  'debounce-vs-throttle': {
    field: 'programming',
    title: ['Debounce vs throttle', '防抖和节流的区别', 'デバウンスとスロットリング', 'Debounce y throttle', '디바운스와 스로틀링 비교', 'Debounce ou throttle'],
    intro: [
      'Send two bursts of events through the same timer. Compare search after a pause with scroll updates that run immediately.',
      '让两串事件经过同一个计时器，对比停下才搜索的防抖和立即更新滚动位置的节流。',
      '同じ間隔で2回の連続入力を処理し、入力後の検索と即時スクロール更新を比べます。',
      'Compara dos ráfagas de eventos con el mismo intervalo. Observa cuándo buscar tras una pausa y cuándo actualizar al desplazarse.',
      '같은 시간 간격으로 두 묶음의 이벤트를 처리해 입력 후 검색과 즉시 스크롤 갱신을 비교하세요.',
      'Applique le même délai à deux rafales. Compare la recherche après une pause à la mise à jour immédiate d’un défilement.',
    ],
    method: [
      'Trailing debounce restarts the timer on every event. Leading throttle runs immediately, then drops events until the interval ends. At an exact tie the timer fires first. Neither strategy cancels an in-flight network request.',
      '尾沿防抖每次收到事件都重置计时器。首沿节流立即执行一次，间隔内丢弃后来的事件。这里约定计时到期和新事件同时发生时，先执行计时器。两者都不会撤销已发出的网络请求。',
      '末尾実行は入力ごとにタイマーを再設定します。先頭実行はすぐに処理し、期間中の入力を捨てます。同時ならタイマーが先です。送信済みの通信は取り消しません。',
      'Debounce reinicia el reloj y ejecuta al final. Throttle ejecuta al inicio y descarta eventos hasta el límite. En caso de empate vence primero el reloj. Ninguno cancela solicitudes en curso.',
      '후행 디바운스는 매번 타이머를 초기화합니다. 선행 스로틀링은 즉시 실행한 뒤 간격 안의 이벤트를 무시합니다. 동시에 발생하면 타이머가 먼저입니다. 이미 전송한 요청은 취소하지 않습니다.',
      'Debounce relance le minuteur et agit à la fin. Throttle agit au début et ignore les événements pendant le délai. À égalité, le minuteur passe en premier. Aucune requête déjà envoyée n’est annulée.',
    ],
    experiment: [
      'Set the delay longer than the gap between bursts. Debounce merges both bursts into one call. For a live drag preview, check how long throttle leaves the last position unseen.',
      '把等待时间拉到比两串事件之间的停顿更长，防抖就会合并为一次。若要实时预览拖拽，看看首沿节流有没有漏掉最后的位置。',
      '待ち時間を連続入力の間の休止より長くすると、末尾実行は1回になります。ドラッグの最終位置が先頭実行で抜けるか確認しましょう。',
      'Usa un intervalo mayor que la pausa entre ráfagas. Debounce las une en una llamada. Al arrastrar, comprueba si throttle omite la última posición.',
      '지연을 묶음 간 휴식보다 길게 설정하면 디바운스가 한 번으로 합칩니다. 드래그할 때 스로틀링이 마지막 위치를 놓치는지 확인하세요.',
      'Allonge le délai au-delà de la pause entre les rafales. Debounce les fusionne en un appel. Pour un glisser, vérifie si throttle oublie la dernière position.',
    ],
    terms: ['debounce', 'throttle', 'event-loop', 'regression-test'],
  },
  'push-in-vs-zoom': {
    field: 'video',
    title: ['Push-in vs zoom-in', '推轨和变焦的区别', 'ドリーインとズームイン', 'Travelling de avance y zoom', '푸시인과 줌인 비교', 'Travelling avant ou zoom avant'],
    intro: [
      'Scrub two shots together. Keep the subject the same size in each frame and watch how the station moves behind her.',
      '同步拖动两个镜头，保持人物在两幅画面中一样大，观察她身后站台的变化。',
      '同じ時点で人物の大きさをそろえ、2つの映像で背景の駅がどう動くか見比べます。',
      'Recorre dos planos a la vez. Con la figura del mismo tamaño, observa cómo cambia el andén del fondo.',
      '두 장면을 동시에 움직여 인물의 크기가 같을 때 뒤쪽 승강장이 어떻게 달라지는지 보세요.',
      'Parcours les deux plans ensemble. À taille égale du personnage, observe le quai derrière elle.',
    ],
    method: [
      'A push-in moves the camera closer, so near objects grow faster than the background. A zoom-in changes focal length from a fixed point. The illustration scales all planes together for the zoom.',
      '推轨让相机向人物靠近，近景比远景放大得更快。变焦则在原地改变焦距。示意图用各层等比例放大来模拟变焦。',
      'ドリーインはカメラを前進させ、手前ほど大きくなります。ズームは位置を固定して焦点距離を変えます。図では全ての層を同じ倍率にします。',
      'En un travelling se acerca la cámara y el primer plano crece más rápido. El zoom cambia la distancia focal sin mover la cámara. El dibujo amplía todas las capas por igual en el zoom.',
      '푸시인은 카메라가 다가가 가까운 물체가 더 빨리 커집니다. 줌인은 고정된 위치에서 초점 거리를 바꿉니다. 그림은 모든 층을 같은 비율로 확대해 줌을 표현합니다.',
      'En travelling, la caméra avance et les objets proches grossissent plus vite. Le zoom change la focale à position fixe. Ici, le zoom agrandit tous les plans de la même façon.',
    ],
    experiment: [
      'Compare the pillar at 0 and 5 seconds. For a video prompt, specify whether the camera moves, what stays in focus and how the background should change.',
      '对比第 0 秒和第 5 秒的立柱。写视频提示词时，说明机位是否移动、对焦主体是谁，以及背景要怎样变化。',
      '0秒と5秒の柱を比べましょう。プロンプトにはカメラの移動、ピントの対象、背景の変化を書きます。',
      'Compara la columna a los 0 y 5 segundos. En tu prompt indica si se mueve la cámara, qué queda enfocado y cómo cambia el fondo.',
      '0초와 5초의 기둥을 비교하세요. 프롬프트에 카메라 이동, 초점 대상, 배경의 변화를 명시하세요.',
      'Compare le pilier à 0 et à 5 secondes. Précise dans la consigne le mouvement de caméra, la cible de la mise au point et le changement de fond.',
    ],
    terms: ['push-in', 'zoom-in', 'dolly-zoom', 'tracking-shot'],
  },
  'kv-cache-calculator': {
    field: 'inference',
    title: ['KV cache memory calculator', 'KV 缓存显存计算器', 'KV キャッシュのメモリ計算', 'Calculadora de memoria KV', 'KV 캐시 메모리 계산기', 'Calcul de mémoire du cache KV'],
    intro: [
      'Size an attention cache per token, per sequence and across a batch. Change the number of KV heads to see the effect of grouped-query attention.',
      '估算单词元、单序列和整批请求的注意力缓存。调整 KV 头数，看看分组查询注意力如何改变占用。',
      'トークン、系列、バッチごとの容量を推定します。KV ヘッド数を変え、GQA の効果を確認します。',
      'Estima la caché por token, por secuencia y por lote. Cambia las cabezas KV para ver el efecto de la atención agrupada.',
      '토큰, 시퀀스, 배치당 캐시 용량을 추정합니다. KV 헤드 수를 바꿔 그룹 쿼리 어텐션의 효과를 확인하세요.',
      'Estime le cache par token, par séquence et par lot. Modifie les têtes KV pour voir l’effet des requêtes groupées.',
    ],
    method: [
      'Count keys and values at every layer, using KV heads rather than query heads. This assumes full attention, equal lengths and no shared prefixes. Weights, temporary tensors, padding and quantization metadata are extra.',
      '每一层都要存键和值，使用 KV 头数计算。假设所有层均为全注意力、序列等长且不共享前缀。模型权重、临时张量、对齐填充和量化元数据需另计。',
      '各層でキーと値の両方を KV ヘッド数で数えます。全層フル注意、等長、接頭辞共有なしを想定。重み、一時領域、パディング、量子化情報は別です。',
      'Cuenta claves y valores por capa con las cabezas KV. Se asume atención completa, longitudes iguales y sin compartir prefijos. Se excluyen pesos, tensores temporales, relleno y metadatos de cuantización.',
      '레이어마다 키와 값을 KV 헤드 수로 계산합니다. 전체 어텐션, 동일 길이, 접두사 공유 없음으로 가정합니다. 가중치, 임시 텐서, 패딩, 양자화 메타데이터는 별도입니다.',
      'Compte les clés et les valeurs par couche avec les têtes KV. On suppose une attention complète, des longueurs égales et aucun préfixe partagé. Poids, tenseurs temporaires, remplissage et métadonnées de quantification sont en plus.',
    ],
    experiment: [
      'With 32 layers, 8 KV heads, dimension 128 and 2 bytes per element, a token needs 128 KiB. Double the sequence length, then halve the batch size. Which total stays unchanged?',
      '32 层、8 个 KV 头、头维度 128、每元素 2 字节时，一个词元需要 128 KiB。把序列长度翻倍，再将批量减半，哪个总量保持不变？',
      '32層、8 KV ヘッド、次元128、要素2バイトなら1トークン128 KiBです。系列長を倍にしてバッチを半分にすると何が変わりませんか？',
      'Con 32 capas, 8 cabezas KV, dimensión 128 y 2 bytes por elemento, cada token ocupa 128 KiB. Duplica la longitud y divide el lote por dos. ¿Qué total no cambia?',
      '32층, KV 헤드 8개, 차원 128, 요소당 2바이트라면 토큰당 128 KiB입니다. 길이를 두 배로, 배치를 절반으로 줄이면 어떤 값이 같을까요?',
      'Avec 32 couches, 8 têtes KV, une dimension de 128 et 2 octets par élément, un token prend 128 Kio. Double la longueur puis divise le lot par deux. Quel total reste inchangé ?',
    ],
    terms: ['kv-cache', 'paged-attention', 'prefix-caching', 'quantization'],
    reference: ['Hugging Face · KV cache', 'https://huggingface.co/docs/transformers/main/cache_explanation'],
  },
  'fps-frame-time': {
    field: 'games',
    title: ['FPS & frame time calculator', '帧率与帧耗时计算器', 'FPS とフレーム時間の計算', 'Calculadora de FPS y tiempo por fotograma', 'FPS와 프레임 시간 계산기', 'Calcul de FPS et durée d’image'],
    intro: [
      'Convert a target frame rate to milliseconds and check how much time remains after simulation, drawing and other work.',
      '把目标帧率换算成毫秒，看看模拟、绘制和其他工作做完后，这一帧还剩多少时间。',
      '目標 FPS をミリ秒に換算し、シミュレーションや描画後の残り時間を確認します。',
      'Convierte los FPS en milisegundos y mira cuánto tiempo queda tras la simulación, el dibujo y otras tareas.',
      '목표 FPS를 밀리초로 환산해 시뮬레이션과 그리기, 기타 작업 후 남은 시간을 확인하세요.',
      'Convertis les FPS en millisecondes et vérifie le temps disponible après simulation, dessin et autres tâches.',
    ],
    method: [
      'A second has 1,000 ms. Divide by the target FPS to get the time budget per frame. Add only non-overlapping work on one timeline. CPU and GPU measurements may overlap, so use a profiler before adding them.',
      '一秒有 1000 毫秒，除以目标帧率就得到每帧预算。这里只累加同一时间线上不重叠的耗时。CPU 和 GPU 可能并行工作，相加前请用性能分析器确认。',
      '1000ミリ秒を目標 FPS で割ると1フレームの予算です。同じ時間軸で重ならない処理だけを加算します。CPU と GPU の重複はプロファイラーで確認しましょう。',
      'Divide 1000 ms por los FPS para obtener el presupuesto. Suma solo tareas sin solapamiento en una misma línea temporal. Comprueba con un perfilador si CPU y GPU trabajan en paralelo.',
      '1000ms를 목표 FPS로 나누면 한 프레임 예산입니다. 같은 타임라인에서 겹치지 않는 작업만 더하세요. CPU와 GPU가 겹치는지 프로파일러로 확인해야 합니다.',
      'Divise 1 000 ms par les FPS visés. Additionne seulement les tâches sans chevauchement sur une même ligne de temps. Vérifie avec un profileur si le CPU et le GPU travaillent en parallèle.',
    ],
    experiment: [
      'Switch from 60 to 120 FPS. The budget falls from 16.67 to 8.33 ms. Try reducing the longest task before touching the shorter ones.',
      '从 60 FPS 切到 120 FPS，预算从 16.67 毫秒降到 8.33 毫秒。先试着压缩最耗时的一项，看能否达标。',
      '60 から 120 FPS に変えると予算は16.67から8.33ミリ秒に減ります。まず最長の処理を短くしましょう。',
      'Pasa de 60 a 120 FPS. El presupuesto baja de 16,67 a 8,33 ms. Prueba a recortar primero la tarea más larga.',
      '60에서 120 FPS로 바꾸면 예산이 16.67ms에서 8.33ms로 줄어듭니다. 가장 긴 작업부터 줄여 보세요.',
      'Passe de 60 à 120 FPS. Le budget passe de 16,67 à 8,33 ms. Commence par réduire la tâche la plus longue.',
    ],
    terms: ['frame-budget', 'frame-rate', 'delta-time', 'fixed-timestep'],
  },
  'top-k-vs-top-p': {
    field: 'inference',
    title: ['Top-k vs top-p sampling', 'Top-k 和 Top-p 采样对比', 'Top-k と Top-p の比較', 'Muestreo top-k y top-p', 'Top-k와 Top-p 샘플링 비교', 'Échantillonnage top-k et top-p'],
    intro: [
      'Filter the same six candidate tokens two ways. Change temperature to see when a probability threshold admits more choices than a fixed count.',
      '用两种方式筛选相同的六个候选词元。调整温度，看按概率累加和按数量截断何时会留下不同的选择。',
      '同じ6候補を2通りで絞ります。温度を変え、確率のしきい値と固定数の違いを見ます。',
      'Filtra los mismos seis tokens de dos maneras. Cambia la temperatura y compara un umbral de probabilidad con un número fijo.',
      '같은 여섯 후보를 두 방법으로 걸러 보세요. 온도를 바꿔 누적 확률 기준과 고정 개수의 차이를 확인합니다.',
      'Filtre six tokens de deux façons. Change la température pour comparer le seuil de probabilité au nombre fixe.',
    ],
    method: [
      'Divide logits by temperature before softmax. Top-k keeps the first k scores. Top-p keeps the shortest descending prefix reaching p. The two filters run independently here. Bars show probabilities before filtering.',
      '先将分数除以温度，再做 Softmax。Top-k 保留前 k 个，Top-p 从高到低保留累积概率达到 p 的最短前缀。这里两种筛选独立进行，柱形表示筛选前的概率。',
      'スコアを温度で割りソフトマックスを計算。Top-k は上位 k 個、Top-p は累積確率が p 以上となる最小個数を残します。ここでは別々に適用し、棒は絞る前の確率です。',
      'Divide los logits por la temperatura antes de softmax. Top-k conserva los primeros k y top-p el mínimo conjunto ordenado que alcanza p. Aquí se aplican por separado. Las barras indican probabilidades previas.',
      '점수를 온도로 나누고 소프트맥스를 적용합니다. Top-k는 상위 k개를, Top-p는 누적 확률이 p에 도달할 때까지 내림차순으로 남깁니다. 필터는 각각 적용하며 막대는 필터 전 확률입니다.',
      'Divise les logits par la température avant softmax. Top-k garde les k premiers, top-p le plus petit préfixe décroissant atteignant p. Les filtres sont indépendants. Les barres montrent les probabilités initiales.',
    ],
    experiment: [
      'Keep k at 3 and p at 0.9. Switch temperature between 0.3 and 2. A flatter distribution needs more tokens to cover the same probability mass.',
      '保持 k 为 3、p 为 0.9，在 0.3 和 2 之间切换温度。分布越平坦，凑够同样的概率就要保留越多词元。',
      'k は3、p は0.9に固定し、温度を0.3と2で比べましょう。分布が均一に近いほど多くの候補が必要です。',
      'Fija k en 3 y p en 0,9. Alterna la temperatura entre 0,3 y 2. Una distribución más plana necesita más tokens para cubrir la misma masa.',
      'k는 3, p는 0.9로 두고 온도를 0.3과 2로 바꾸세요. 분포가 평평할수록 같은 확률을 채우려면 더 많은 토큰이 필요합니다.',
      'Fixe k à 3 et p à 0,9. Passe de 0,3 à 2 pour la température. Une distribution plus plate demande plus de tokens pour atteindre la même masse.',
    ],
    terms: ['top-k', 'top-p', 'temperature', 'logits', 'softmax'],
  },
  'css-cubic-bezier': {
    field: 'games',
    title: ['CSS cubic Bézier generator', 'CSS 贝塞尔缓动曲线生成器', 'CSS ベジェ曲線ジェネレーター', 'Generador de curvas Bézier CSS', 'CSS 베지에 곡선 생성기', 'Générateur de courbes de Bézier CSS'],
    intro: [
      'Tune two control points, preview a transition against linear motion and copy the CSS timing function.',
      '调节两个控制点，与匀速运动并排预览，再复制 CSS 缓动函数。',
      '2つの制御点を調整し、等速運動と比べて CSS 関数をコピーできます。',
      'Ajusta dos puntos de control, compara la transición con el movimiento lineal y copia la función CSS.',
      '제어점 두 개를 조절해 등속 운동과 비교한 뒤 CSS 함수를 복사하세요.',
      'Ajuste deux points de contrôle, compare avec un mouvement linéaire et copie la fonction CSS.',
    ],
    method: [
      'The horizontal axis is elapsed time and the vertical axis is progress. Both x values must stay between 0 and 1. Move a y value beyond that range for anticipation or overshoot on a transform.',
      '横轴表示消逝时间，纵轴表示完成进度。两个横坐标必须在 0 到 1 之间。让纵坐标低于 0 或高于 1，可以使位移出现反向预备动作或越过终点的回弹。',
      '横軸は時間、縦軸は進捗です。x は0〜1、y は範囲外にも設定でき、移動の予備動作や行き過ぎを表現できます。',
      'El eje horizontal es el tiempo y el vertical el progreso. Las coordenadas x deben estar entre 0 y 1. Las y pueden salir para anticipar o sobrepasar el final de una transformación.',
      '가로는 시간, 세로는 진행률입니다. x는 0에서 1 사이여야 합니다. y를 범위 밖으로 옮기면 이동 전 반동이나 목표를 넘어가는 동작을 만들 수 있습니다.',
      'L’axe horizontal indique le temps et le vertical la progression. Les x restent entre 0 et 1. Place un y hors de cette plage pour anticiper ou dépasser la cible d’une translation.',
    ],
    experiment: [
      'Set x₁ and y₁ to 0, then x₂ and y₂ to 1. Both markers travel together. Raise y₂ to 1.5 to see the eased marker pass its destination.',
      '将第一个点设为 (0, 0)，第二个点设为 (1, 1)，两个标记会同步移动。再把第二个点的纵坐标改为 1.5，观察标记如何越过终点。',
      '制御点を (0, 0) と (1, 1) にすると両者は同期します。y₂ を1.5に上げるとゴールを通り過ぎます。',
      'Con los puntos (0, 0) y (1, 1), ambos marcadores se mueven juntos. Sube y₂ a 1,5 para rebasar la meta.',
      '제어점을 (0, 0)과 (1, 1)로 설정하면 같은 속도로 움직입니다. y₂를 1.5로 올려 목표를 지나치는지 보세요.',
      'Avec (0, 0) et (1, 1), les deux repères avancent ensemble. Monte y₂ à 1,5 pour dépasser la cible.',
    ],
    terms: ['bezier-curve', 'easing', 'tween', 'lerp'],
    reference: ['W3C · CSS Easing Functions', 'https://www.w3.org/TR/css-easing-1/'],
  },
  'cosine-similarity': {
    field: 'math',
    title: ['Cosine similarity vs dot product', '余弦相似度与点积计算器', 'コサイン類似度と内積', 'Similitud del coseno y producto escalar', '코사인 유사도와 내적', 'Similarité cosinus et produit scalaire'],
    intro: [
      'Plot two vectors and compare their angle, cosine similarity and dot product. See why length can change a recommendation.',
      '画出两个向量，比较夹角、余弦相似度和点积，看看为什么向量长度会影响推荐结果。',
      '2つのベクトルの角度、コサイン類似度、内積を比べ、長さが推薦に与える影響を見ます。',
      'Dibuja dos vectores y compara su ángulo, similitud y producto escalar. Mira cómo influye la longitud en una recomendación.',
      '두 벡터를 그려 각도, 코사인 유사도, 내적을 비교하고 길이가 추천에 미치는 영향을 확인하세요.',
      'Trace deux vecteurs et compare angle, similarité et produit scalaire. Observe l’effet de la longueur sur une recommandation.',
    ],
    method: [
      'Multiply corresponding components and add them to get the dot product. Divide by both lengths to remove scale. Cosine similarity is undefined when either vector has zero length.',
      '对应分量相乘再求和，得到点积。再除以两个向量长度的乘积，就消除了尺度影响。任意一个向量长度为零时，余弦相似度没有定义。',
      '対応する成分の積を合計すると内積です。両方の長さで割ると大きさの影響が消えます。長さ0のベクトルでは類似度を定義できません。',
      'Suma los productos de las componentes correspondientes y divide por ambas longitudes para eliminar la escala. El coseno no está definido con un vector de longitud cero.',
      '대응 성분의 곱을 더하면 내적입니다. 두 길이로 나누면 크기의 영향이 사라집니다. 영벡터가 있으면 코사인 유사도는 정의되지 않습니다.',
      'Additionne les produits des composantes correspondantes, puis divise par les deux longueurs pour supprimer l’effet de taille. Le cosinus est indéfini si un vecteur est nul.',
    ],
    experiment: [
      'Set A to (3, 4) and B to (6, 8). Their cosine is 1 and their dot product is 50. Reverse B to (−6, −8). What changed besides the sign?',
      '把 A 设成 (3, 4)，B 设成 (6, 8)。余弦为 1，点积为 50。再把 B 反向设为 (−6, −8)。除了正负号，什么还变了？',
      'A を (3, 4)、B を (6, 8) にすると類似度1、内積50です。B を (−6, −8) に反転すると符号以外に何が変わりますか？',
      'Con A = (3, 4) y B = (6, 8), el coseno es 1 y el producto 50. Invierte B a (−6, −8). ¿Qué cambia además del signo?',
      'A를 (3, 4), B를 (6, 8)로 두면 코사인은 1이고 내적은 50입니다. B를 (−6, −8)로 바꾸면 부호 외에 무엇이 바뀔까요?',
      'Avec A = (3, 4) et B = (6, 8), le cosinus vaut 1 et le produit 50. Inverse B en (−6, −8). Qu’est-ce qui change en plus du signe ?',
    ],
    terms: ['cosine-similarity', 'dot-product', 'vector-normalization', 'embedding'],
  },
} satisfies Record<string, Tool>

export type ToolId = keyof typeof tools
export const toolIds = Object.keys(tools) as ToolId[]
export const toolsFor = (word: string) => toolIds.filter(id => tools[id].terms.includes(word))
