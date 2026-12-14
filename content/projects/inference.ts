import type { Project } from '../types'

export default {
  field: 'inference',
  title: ["Schedule two chat requests", "调度两条对话请求", "二つの対話をスケジュール", "Programa dos peticiones", "대화 요청 두 개 스케줄링", "Planifier deux requêtes"],
  goal: [
    "Keep one reply streaming while a second prompt arrives. See how prompt length affects the first token on a simulated clock.",
    "一条回复正在流式输出，另一条请求刚到。改变新输入的长度，用模拟时钟观察首词元等待时间。",
    "応答中に別の入力を受け付け、長さを変えて最初のトークンまでの時間を仮想時計で調べます。",
    "Mantén una respuesta en curso mientras llega otra petición. Cambia su longitud y mide el primer token con un reloj simulado.",
    "한 답변을 스트리밍하면서 새 요청을 받고 입력 길이가 첫 토큰 시간에 미치는 영향을 가상 시계로 확인하세요.",
    "Une réponse est en cours quand une autre demande arrive. Observe l’effet de sa longueur sur le premier token avec une horloge simulée.",
  ],
  control: ["New prompt", "新请求内容", "新しい入力", "Nueva entrada", "새 입력", "Nouvelle entrée"],
  cases: [
    { label: 'one two three four', expected: ['4 tokens', 'A 1 · B 3', '3 + 1 → KV 4', '7 8 0', 'TTFT 12 ms · TPOT 4 ms'] },
    { label: 'one two', expected: ['2 tokens', 'A 1 · B 3', '2 → KV 2', '7 8 0', 'TTFT 6 ms · TPOT 4 ms'] },
    { label: 'one two three four five six seven', expected: ['7 tokens', 'A 1 · B 3', '3 + 3 + 1 → KV 7', '7 8 0', 'TTFT 18 ms · TPOT 4 ms'] },
  ],
  steps: [
    {
      title: ["Count the prompt", "计算输入长度", "入力長を測る", "Cuenta los tokens", "입력 길이 계산", "Compter les tokens"],
      task: [
        "Request A is decoding. At 0 ms enqueue B with “{input}”. For this toy tokenizer each space-separated word costs one token.",
        "A 正在生成回复。第 0 毫秒，把 B 的输入“{input}”放入队列。这个简化分词器按空格切词，每个单词算一个词元。",
        "A の生成中、0 ms に「{input}」を B として追加します。今回は空白区切りの単語を 1 トークンとします。",
        "A ya está generando. En 0 ms encola B con «{input}». Aquí cada palabra separada por espacios es un token.",
        "A가 생성 중일 때 0ms에 B의 “{input}”을 대기열에 넣으세요. 여기서는 공백으로 나눈 단어가 토큰 하나예요.",
        "A génère déjà. À 0 ms, mets B en file avec « {input} ». Ici, chaque mot séparé par une espace compte pour un token.",
      ],
      terms: [
        ['tokenizer', [
          "Split B at spaces to estimate its work.",
          "按空格切开 B，估算工作量。",
          "空白で区切り処理量を見積もります。",
          "Divide B por espacios para estimar su coste.",
          "공백으로 나눠 작업량을 구해요.",
          "Sépare les mots pour estimer la charge.",
        ]],
        ['request-scheduler', [
          "Keep A running and admit B in the next round.",
          "让 A 保持运行，下一轮接入 B。",
          "A を継続し次の反復で B を入れます。",
          "Mantén A y admite B en la siguiente ronda.",
          "A를 유지하고 다음 회차에 B를 넣어요.",
          "Garde A et admets B au tour suivant.",
        ]],
      ],
    },
    {
      title: ["Divide the budget", "分配每轮预算", "予算を分ける", "Reparte el presupuesto", "예산 배분", "Partager le budget"],
      task: [
        "Allow four token positions per round. Reserve one for A while B is waiting, and give B the remaining capacity.",
        "每轮最多处理 4 个位置。B 等待期间每轮给 A 留 1 个，其余容量留给 B。",
        "各反復は 4 枠です。B が待つ間、A に 1 枠を残して残りを B に渡します。",
        "Procesa cuatro posiciones por ronda. Mientras B espere, reserva una para A y deja el resto a B.",
        "회차당 4칸 중 B가 기다리는 동안 A에 한 칸을 예약하고 B에 나머지를 주세요.",
        "Traite quatre positions par tour. Tant que B attend, réserve une place à A et donne le reste à B.",
      ],
      terms: [
        ['continuous-batching', [
          "B joins without waiting for A to finish.",
          "B 可以在 A 完成之前加入。",
          "A が終わる前に B を入れます。",
          "B entra sin esperar a que A termine.",
          "A가 끝나기 전에 B가 합류해요.",
          "B entre avant la fin de A.",
        ]],
        ['token-budget', [
          "B may process at most 4 − 1 positions per round.",
          "每轮 B 最多可用 4 − 1 个位置。",
          "B は毎回最大 4 − 1 枠です。",
          "B recibe como máximo 4 − 1 posiciones.",
          "B는 한 번에 최대 4 − 1칸을 써요.",
          "B utilise au plus 4 − 1 places.",
        ]],
      ],
    },
    {
      title: ["Fill the cache", "分块填充缓存", "キャッシュを埋める", "Llena la caché", "캐시 채우기", "Remplir le cache"],
      task: [
        "Split B’s input into chunks that fit. Each prefill round takes 6 simulated ms and adds one cached position per input token.",
        "按剩余预算切分 B 的输入。每轮预填充在模拟时钟上耗时 6 毫秒，每处理一个词元就缓存一个位置。",
        "予算に合わせて B を分割します。プリフィル 1 回を仮想 6 ms とし、各入力トークンを 1 枠ずつキャッシュします。",
        "Divide B según el espacio libre. Cada ronda de prellenado tarda 6 ms simulados y guarda una posición por token.",
        "여유 예산에 맞게 B를 나누세요. 프리필 회차당 가상 6ms가 걸리고 입력 토큰당 한 위치가 캐시에 쌓여요.",
        "Découpe B selon le budget libre. Chaque tour de préremplissage prend 6 ms simulées et mémorise une position par token.",
      ],
      terms: [
        ['chunked-prefill', [
          "Process no more than three input tokens at once.",
          "一次最多处理 3 个输入词元。",
          "入力を最大 3 個ずつ処理します。",
          "Procesa hasta tres tokens a la vez.",
          "입력을 최대 세 개씩 처리해요.",
          "Traite au plus trois tokens à la fois.",
        ]],
        ['kv-cache', [
          "Keep earlier keys and values for later rounds.",
          "保留之前的键和值，后续轮次继续使用。",
          "過去のキーと値を次の反復に残します。",
          "Guarda claves y valores para después.",
          "이전 키와 값을 다음 회차에 써요.",
          "Conserve les clés et valeurs pour la suite.",
        ]],
      ],
    },
    {
      title: ["Stream a reply", "流式生成回复", "応答を生成", "Emite la respuesta", "답변 스트리밍", "Diffuser la réponse"],
      task: [
        "Replay IDs [7, 8, 0, 9]. Emit 7 at the end of prefill, then one token every 4 simulated ms. Include stop ID 0 in the trace and discard the rest.",
        "回放预设 ID [7, 8, 0, 9]。预填充结束时产生 7，之后每隔 4 个模拟毫秒生成一个。记录停止标记 0，丢弃后续内容。",
        "ID [7, 8, 0, 9] を再生します。プリフィル終了時に 7、以降仮想 4 ms ごとに一つ出し、停止 ID 0 を記録して終了します。",
        "Reproduce [7, 8, 0, 9]. Emite 7 al terminar el prellenado y después un token cada 4 ms simulados. Registra el 0 final y descarta el resto.",
        "[7, 8, 0, 9]를 재생하세요. 프리필 끝에 7을 내고 이후 가상 4ms마다 하나씩 내다가 종료 ID 0까지 기록하고 멈추세요.",
        "Rejoue [7, 8, 0, 9]. Émets 7 à la fin du préremplissage puis un token toutes les 4 ms simulées. Note le 0 final et ignore la suite.",
      ],
      terms: [
        ['decode', [
          "Reuse the prompt cache to advance one token at a time.",
          "复用输入缓存，一次推进一个词元。",
          "入力キャッシュで一つずつ進めます。",
          "Reutiliza la caché y avanza token a token.",
          "입력 캐시를 써서 한 토큰씩 진행해요.",
          "Avance token par token avec le cache.",
        ]],
        ['stop-sequence', [
          "The stop marker ends this trace before 9.",
          "遇到 0 就停，9 不会出现在记录里。",
          "0 で終了し 9 は記録しません。",
          "El 0 corta la traza antes del 9.",
          "0에서 멈추므로 9는 기록에 없어요.",
          "Le 0 arrête la trace avant le 9.",
        ]],
      ],
    },
    {
      title: ["Read the clock", "读懂延迟指标", "時間を確認", "Lee el reloj", "지연 시간 확인", "Lire les délais"],
      task: [
        "Measure B from arrival to its first token. Divide the remaining time by the number of later tokens, including the final marker in this trace.",
        "从 B 到达到首个词元出现计时。再把剩余耗时除以后续词元数，此处计入停止标记。",
        "B の到着から初回出力までを計り、残りの時間を終了記号を含む後続トークン数で割ります。",
        "Mide desde la llegada de B hasta el primer token. Divide el tiempo restante por los tokens posteriores, incluido el marcador final.",
        "B 도착부터 첫 토큰까지 재세요. 남은 시간은 종료 표시까지 포함한 후속 토큰 수로 나누세요.",
        "Mesure de l’arrivée de B au premier token. Divise le temps restant par le nombre de tokens suivants, marqueur final inclus.",
      ],
      terms: [
        ['ttft', [
          "Each extra prefill round delays the first output by 6 ms here.",
          "这里每多一轮预填充，首词元就晚 6 毫秒。",
          "1 回増えると初回出力が 6 ms 遅れます。",
          "Cada ronda adicional añade 6 ms iniciales.",
          "여기서는 회차가 늘면 첫 출력이 6ms 늦어요.",
          "Chaque tour ajoute ici 6 ms au délai initial.",
        ]],
        ['tpot', [
          "Three outputs give two time intervals.",
          "三个输出之间只有两个时间间隔。",
          "出力 3 個の間隔は 2 個です。",
          "Tres salidas dan dos intervalos.",
          "출력 세 개 사이 간격은 두 개예요.",
          "Trois sorties donnent deux intervalles.",
        ]],
      ],
    },
  ],
  run(input) {
    const count = input.split(' ').length
    const slots = 4 - 1
    const chunks = []
    for (let left = count; left > 0; left -= slots) chunks.push(Math.min(left, slots))
    const cached = chunks.reduce((sum, size) => sum + size, 0)
    const trace = [7, 8, 0, 9]
    const tokens = trace.slice(0, trace.indexOf(0) + 1)
    const times = tokens.map((_, index) => chunks.length * 6 + index * 4)
    const interval = (times[times.length - 1] - times[0]) / (times.length - 1)
    return [
      `${count} tokens`,
      `A 1 · B ${slots}`,
      `${chunks.join(' + ')} → KV ${cached}`,
      tokens.join(' '),
      `TTFT ${times[0]} ms · TPOT ${interval} ms`,
    ]
  },
} satisfies Project
