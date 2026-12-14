import type { Project } from '../types'

export default {
  field: 'cuda',
  title: ["Add vectors on a GPU", "用 GPU 做向量加法", "GPU でベクトル加算", "Suma vectores en GPU", "GPU 벡터 덧셈", "Addition de vecteurs sur GPU"],
  goal: [
    "Simulate a CUDA launch in the browser. Change the array length to see which threads write results and which must stop.",
    "在浏览器里模拟一次 CUDA 调用。改变数组长度，观察哪些线程写入结果，哪些线程必须停下。",
    "ブラウザで CUDA の起動を模擬し、配列長を変えて書き込むスレッドと停止するスレッドを確認します。",
    "Simula una ejecución CUDA en el navegador. Cambia la longitud y observa qué hilos escriben y cuáles se detienen.",
    "브라우저에서 CUDA 실행을 모의 실험하세요. 배열 길이를 바꿔 어떤 스레드가 쓰고 어떤 스레드가 멈추는지 확인하세요.",
    "Simule un lancement CUDA dans le navigateur. Change la longueur pour voir quels threads écrivent ou s’arrêtent.",
  ],
  control: ["Vector length", "向量长度", "ベクトル長", "Longitud del vector", "벡터 길이", "Taille des vecteurs"],
  cases: [
    { label: '6', expected: ['72 B', 'H2D 48 B', '2 × 4 · 2 idle', '[3,6,9,12,15,18]', 'D2H 24 B · 6/6'] },
    { label: '4', expected: ['48 B', 'H2D 32 B', '1 × 4 · 0 idle', '[3,6,9,12]', 'D2H 16 B · 4/4'] },
    { label: '9', expected: ['108 B', 'H2D 72 B', '3 × 4 · 3 idle', '[3,6,9,12,15,18,21,24,27]', 'D2H 36 B · 9/9'] },
  ],
  steps: [
    {
      title: ["Reserve buffers", "分配显存", "領域を確保", "Reserva memoria", "버퍼 할당", "Réserver les tampons"],
      task: [
        "Prepare A = [1, 2, …] and B = [2, 4, …] with {input} elements each. Budget three float32 arrays on the device.",
        "在 CPU 生成 A = [1, 2, …] 和 B = [2, 4, …]，各有 {input} 项。算出 GPU 存放两个输入和一个输出需要多少字节，每项 float32。",
        "CPU で A = [1, 2, …] と B = [2, 4, …] を各 {input} 個作り、GPU 上の float32 配列三つの容量を求めます。",
        "Genera A = [1, 2, …] y B = [2, 4, …] de {input} elementos en CPU. Calcula el espacio de tres vectores float32 en GPU.",
        "CPU에서 A = [1, 2, …], B = [2, 4, …]를 각각 {input}개 만들고 GPU의 float32 배열 세 개에 필요한 용량을 구하세요.",
        "Sur CPU, crée A = [1, 2, …] et B = [2, 4, …] de {input} éléments. Calcule la place de trois tableaux float32 sur GPU.",
      ],
      terms: [
        ['host-device', [
          "The CPU builds the inputs and the GPU adds them.",
          "CPU 准备输入，GPU 并行做加法。",
          "CPU が入力を作り GPU が加算します。",
          "La CPU prepara y la GPU suma.",
          "CPU가 준비하고 GPU가 더해요.",
          "Le CPU prépare, le GPU additionne.",
        ]],
        ['global-memory', [
          "Each of the three arrays needs four bytes per element.",
          "三个数组都放在显存里，每项占 4 字节。",
          "三つの配列は各要素 4 バイトです。",
          "Cada elemento ocupa cuatro bytes.",
          "세 배열 모두 원소당 4바이트예요.",
          "Chaque élément occupe quatre octets.",
        ]],
      ],
    },
    {
      title: ["Upload two inputs", "上传两组输入", "入力を転送", "Copia las entradas", "입력 전송", "Envoyer les entrées"],
      task: [
        "Copy only A and B in one stream. Count host-to-device bytes before the kernel starts.",
        "把 A 和 B 放到同一个流里依次上传，统计启动计算前从主机到设备的传输量。",
        "同じストリームで A と B だけを順に転送し、ホストからの転送量を数えます。",
        "Copia solo A y B en el mismo flujo y suma los bytes enviados antes del kernel.",
        "같은 스트림에 A와 B만 복사하고 커널 전에 전송한 바이트를 세세요.",
        "Copie seulement A et B dans le même flux. Compte les octets envoyés avant le calcul.",
      ],
      terms: [
        ['memory-copy', [
          "The output is still empty, so skip its upload.",
          "输出还没生成，无须上传。",
          "出力は空なので転送しません。",
          "No envíes el resultado vacío.",
          "아직 비어 있는 출력은 보내지 않아요.",
          "Le résultat vide reste sur le GPU.",
        ]],
        ['cuda-stream', [
          "Queue both copies before the add operation.",
          "把两次复制都排在加法之前。",
          "二つの転送を加算より先に並べます。",
          "Encola ambas copias antes de sumar.",
          "두 복사를 덧셈 앞에 넣어요.",
          "Place les deux copies avant la somme.",
        ]],
      ],
    },
    {
      title: ["Size the launch", "计算线程数量", "起動数を決める", "Calcula los bloques", "블록 수 계산", "Dimensionner la grille"],
      task: [
        "Use four threads per block for this small simulation. Round up the block count and count unused lanes in the last block.",
        "为了看清边界，模拟时每块只放 4 个线程。块数向上取整，算出末块有几个线程用不上。",
        "説明用に各ブロックを 4 スレッドとし、ブロック数を切り上げて余りを数えます。",
        "Usa cuatro hilos por bloque en la simulación. Redondea hacia arriba y cuenta los hilos sobrantes.",
        "이 실험에서는 블록당 스레드를 4개로 두고 블록 수를 올림해 남는 스레드를 세세요.",
        "Pour la simulation, prends quatre threads par bloc. Arrondis le nombre de blocs au supérieur et compte les threads inutilisés.",
      ],
      terms: [
        ['thread-block', [
          "A group of four covers four adjacent elements.",
          "一组四个线程对应相邻四项。",
          "4 スレッドで連続 4 要素を担当します。",
          "Cuatro hilos cubren cuatro elementos contiguos.",
          "한 블록이 이웃한 원소 네 개를 맡아요.",
          "Quatre threads couvrent quatre éléments voisins.",
        ]],
        ['grid', [
          "The grid needs ceil(N / 4) blocks.",
          "网格需要 ceil(N / 4) 个块。",
          "グリッドは ceil(N / 4) ブロックです。",
          "La malla requiere ceil(N / 4) bloques.",
          "그리드는 ceil(N / 4)개 블록이에요.",
          "La grille exige ceil(N / 4) blocs.",
        ]],
      ],
    },
    {
      title: ["Run the addition", "执行并行加法", "加算を実行", "Ejecuta la suma", "덧셈 실행", "Exécuter l’addition"],
      task: [
        "Compute index = block × 4 + lane. Skip indices ≥ {input}, then add the two values at each valid index.",
        "算出下标 = 块编号 × 4 + 块内编号。下标达到 {input} 就退出，其余线程把相同下标的两个数相加。",
        "添字 = ブロック番号 × 4 + ブロック内番号とし、{input} 以上を除いて同じ添字の値を加算します。",
        "Calcula índice = bloque × 4 + posición. Omite índices ≥ {input} y suma los valores de cada índice válido.",
        "인덱스 = 블록 번호 × 4 + 블록 내 번호로 두고 {input} 이상은 건너뛰어 같은 인덱스의 값을 더하세요.",
        "Calcule indice = bloc × 4 + position. Ignore les indices ≥ {input} et additionne les valeurs de chaque indice valide.",
      ],
      terms: [
        ['kernel', [
          "All threads run the same guarded addition.",
          "所有线程执行同一段带边界判断的加法。",
          "全員が同じ境界付き加算を実行します。",
          "Todos ejecutan la misma suma protegida.",
          "모두 같은 범위 검사와 덧셈을 해요.",
          "Tous exécutent la même addition protégée.",
        ]],
        ['cuda-thread', [
          "Each active thread writes one output element.",
          "每个有效线程只写一项结果。",
          "有効な各スレッドが一つ書きます。",
          "Cada hilo activo escribe un elemento.",
          "활성 스레드 하나가 값 하나를 써요.",
          "Chaque thread actif écrit un élément.",
        ]],
      ],
    },
    {
      title: ["Check the result", "回传并核对", "結果を照合", "Verifica la salida", "결과 확인", "Vérifier le résultat"],
      task: [
        "Record an event after copying the result back. Wait for it, then count the elements equal to the CPU reference 3 × (index + 1).",
        "把结果回传 CPU，在回传后记录事件。等事件完成，再逐项和 CPU 公式 3 × (下标 + 1) 对照，统计通过数。",
        "結果の転送後にイベントを記録し、完了を待って CPU の式 3 × (添字 + 1) と一致する数を求めます。",
        "Registra un evento tras devolver la salida. Espera a que termine y cuenta las coincidencias con 3 × (índice + 1) en CPU.",
        "복사 뒤 이벤트를 기록하고 완료를 기다리세요. CPU의 3 × (인덱스 + 1)과 일치하는 원소를 세세요.",
        "Enregistre un événement après le retour. Attends sa fin et compte les valeurs égales à 3 × (indice + 1) sur CPU.",
      ],
      terms: [
        ['cuda-event', [
          "Mark the end of the device-to-host copy.",
          "标记设备到主机复制完成的位置。",
          "転送終了点に印を付けます。",
          "Marca el final de la copia a la CPU.",
          "호스트 복사 끝을 표시해요.",
          "Marque la fin de la copie vers le CPU.",
        ]],
        ['synchronization', [
          "Wait here so the CPU never reads a partial result.",
          "CPU 要等到整组结果就绪再读。",
          "CPU は全結果が揃うまで待ちます。",
          "La CPU espera el resultado completo.",
          "CPU는 결과 전체가 준비될 때까지 기다려요.",
          "Le CPU attend le résultat complet.",
        ]],
      ],
    },
  ],
  run(input) {
    const length = Number(input)
    const first = Float32Array.from({ length }, (_, index) => index + 1)
    const second = first.map(value => value * 2)
    const result = new Float32Array(length)
    const blocks = Math.ceil(length / 4)
    for (let block = 0; block < blocks; block++) {
      for (let lane = 0; lane < 4; lane++) {
        const index = block * 4 + lane
        if (index < length) result[index] = first[index] + second[index]
      }
    }
    const matches = result.filter((value, index) => value === 3 * (index + 1)).length
    return [
      `${first.byteLength + second.byteLength + result.byteLength} B`,
      `H2D ${first.byteLength + second.byteLength} B`,
      `${blocks} × 4 · ${blocks * 4 - length} idle`,
      JSON.stringify([...result]),
      `D2H ${result.byteLength} B · ${matches}/${length}`,
    ]
  },
} satisfies Project
