import type { Phase } from '../types'

export default [
  {
    core: ['model-weights', 'tokenizer', 'chat-template', 'quantization', 'tensor-parallelism'],
    title: ["Load a model", "加载模型", "モデルを読み込む", "Carga el modelo", "모델 로드", "Charger le modèle"],
    task: [
      "Check weight size and device placement. Render a chat turn and match its token IDs to a reference before serving traffic.",
      "核算权重占用和分卡方式。拿一轮真实对话套用模板，把分词结果和参考实现逐个对齐。",
      "重みの容量と配置を確認し、会話テンプレートから得たトークン ID を参照実装と照合します。",
      "Comprueba tamaño y reparto de pesos. Aplica la plantilla de chat y compara los ID de tokens con la referencia.",
      "가중치 크기와 장치 배치를 확인하고 대화 템플릿으로 만든 토큰 ID를 기준 구현과 비교하세요.",
      "Vérifie la taille et la répartition des poids. Applique le modèle de conversation et compare les identifiants des tokens à la référence.",
    ],
  },
  {
    core: ['prefill', 'kv-cache', 'paged-attention', 'prefix-caching', 'chunked-prefill'],
    title: ["Process the prompt", "预填充与缓存", "入力とキャッシュ", "Procesa la entrada", "입력 처리와 캐시", "Traiter l’entrée"],
    task: [
      "Run prefill on the prompt. Allocate KV blocks, reuse exact prefixes and split long inputs so shorter requests can make progress.",
      "对输入做预填充，给 KV 缓存分块。复用相同前缀，把长输入拆开，给短请求留出执行机会。",
      "入力をプリフィルし KV ブロックを割り当てます。共通の先頭部分を再利用し、長い入力は分割します。",
      "Procesa la entrada, asigna bloques KV, reutiliza prefijos idénticos y divide entradas largas para dejar pasar peticiones cortas.",
      "입력을 프리필하고 KV 블록을 할당하세요. 같은 접두어를 재사용하고 긴 입력을 나눠 짧은 요청도 처리하세요.",
      "Traite l’entrée, alloue les blocs KV, réutilise les préfixes identiques et découpe les longues entrées pour laisser passer les courtes.",
    ],
  },
  {
    core: ['decode', 'logits', 'temperature', 'top-k', 'top-p', 'stop-sequence'],
    title: ["Generate tokens", "逐个生成词元", "トークンを生成", "Genera tokens", "토큰 생성", "Générer les tokens"],
    task: [
      "Turn scores into a next-token choice, update the cache and stop on the agreed sequence or length limit.",
      "从分数中选出下一个词元，更新缓存，遇到停止序列或达到长度上限就结束输出。",
      "スコアから次のトークンを選び、キャッシュを更新し、停止列または長さの上限で終了します。",
      "Elige el siguiente token según las puntuaciones, actualiza la caché y detente al encontrar la secuencia final o el límite.",
      "점수로 다음 토큰을 선택하고 캐시를 갱신한 뒤 종료 문자열이나 길이 제한에서 멈추세요.",
      "Choisis le prochain token selon les scores, actualise le cache et arrête la génération à la séquence de fin ou à la limite fixée.",
    ],
  },
  {
    core: ['continuous-batching', 'request-scheduler', 'token-budget', 'preemption', 'speculative-decoding'],
    title: ["Schedule requests", "调度并发请求", "リクエストを割り当てる", "Planifica peticiones", "요청 스케줄링", "Planifier les requêtes"],
    task: [
      "Set a per-iteration token budget. Refill completed slots and decide what to defer when available cache runs low.",
      "确定每轮的词元预算，及时补上已完成请求的空位。缓存不足时，明确哪些请求要等待或暂停。",
      "反復ごとのトークン予算を決め、空き枠を埋め、キャッシュ不足時に待たせる要求を選びます。",
      "Fija un presupuesto por iteración, rellena los huecos libres y decide qué peticiones aplazar si falta caché.",
      "반복당 토큰 예산을 정하고 빈자리를 채우세요. 캐시가 부족할 때 미룰 요청을 정하세요.",
      "Fixe un budget par itération, remplis les places libres et décide quelles requêtes différer si le cache manque.",
    ],
  },
  {
    core: ['ttft', 'tpot', 'tokens-per-second', 'p99-latency', 'load-testing'],
    title: ["Measure serving", "压测推理服务", "配信性能を測る", "Mide el servicio", "서빙 성능 측정", "Mesurer le service"],
    task: [
      "Replay mixed input lengths. Report time to first token, time per subsequent token, throughput and tail latency separately.",
      "混合长短请求回放，分开看首词元延迟、后续每个词元的生成耗时、整体吞吐和尾延迟。",
      "長短の入力を混ぜ、初回と後続のトークンの時間、スループット、テールレイテンシを分けて測ります。",
      "Combina entradas cortas y largas. Separa tiempo inicial, tiempo por token posterior, rendimiento y latencia de cola.",
      "긴 입력과 짧은 입력을 섞어 첫 토큰 시간, 이후 토큰당 시간, 처리량, 꼬리 지연을 따로 측정하세요.",
      "Mélange entrées longues et courtes. Distingue délai initial, temps par token suivant, débit et latence de fin de distribution.",
    ],
  },
] satisfies Phase[]
