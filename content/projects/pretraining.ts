import type { Project } from '../types'

export default {
  field: 'pretraining',
  title: ["Predict the next token", "预测下一个词元", "次のトークンを予測", "Predice el siguiente token", "다음 토큰 예측", "Prédire le token suivant"],
  goal: [
    "Turn three words into two prediction tasks. Use a tiny probability table to check the loss and perplexity calculation before training.",
    "把三个单词变成两次预测。用一张小概率表，在训练前验算交叉熵和困惑度。",
    "3 語から二つの予測を作り、小さな確率表で学習前に損失とパープレキシティを検算します。",
    "Convierte tres palabras en dos predicciones. Usa una tabla de probabilidades para verificar pérdida y perplejidad antes de entrenar.",
    "세 단어로 두 번의 예측을 만들고 작은 확률표로 훈련 전 손실과 퍼플렉서티를 검산하세요.",
    "Transforme trois mots en deux prédictions. Utilise une table de probabilités pour vérifier perte et perplexité avant l’entraînement.",
  ],
  control: ["Validation text", "验证文本", "検証テキスト", "Texto de validación", "검증 텍스트", "Texte de validation"],
  cases: [
    { label: 'I like tea', expected: ['[1,2,3]', '[1,2] → [2,3]', '[1] · [1,2]', '[0.5,0.25] → 1.0397', 'PPL 2.828'] },
    { label: 'I like art', expected: ['[1,2,4]', '[1,2] → [2,4]', '[1] · [1,2]', '[0.5,0.5] → 0.6931', 'PPL 2.000'] },
    { label: 'we see rain', expected: ['[5,6,7]', '[5,6] → [6,7]', '[5] · [5,6]', '[0.25,0.125] → 1.7329', 'PPL 5.657'] },
  ],
  steps: [
    {
      title: ["Encode a sentence", "编码一句话", "文を符号化", "Codifica una frase", "문장 인코딩", "Encoder une phrase"],
      task: [
        "Encode “{input}” using the toy vocabulary [I, like, tea, art, we, see, rain] numbered from 1. Assume each word has already merged into one token.",
        "用从 1 开始编号的小词表 [I, like, tea, art, we, see, rain] 编码“{input}”。假设每个词已经合并成一个词元。",
        "1 始まりの語彙 [I, like, tea, art, we, see, rain] で「{input}」を符号化します。各語は結合済みとします。",
        "Codifica «{input}» con [I, like, tea, art, we, see, rain] desde 1. Supón que cada palabra ya forma un token.",
        "1부터 번호를 붙인 [I, like, tea, art, we, see, rain]으로 “{input}”을 인코딩하세요. 한 단어가 한 토큰으로 병합됐다고 가정해요.",
        "Encode « {input} » avec [I, like, tea, art, we, see, rain] à partir de 1. Chaque mot est déjà fusionné en un token.",
      ],
      terms: [
        ['corpus', [
          "Keep this sentence out of the training split.",
          "这句话放在验证集，训练时留出。",
          "この文は訓練に使いません。",
          "Reserva esta frase para validar.",
          "이 문장은 검증용으로 남겨요.",
          "Réserve cette phrase à la validation.",
        ]],
        ['bpe', [
          "Use the vocabulary after merges, without fitting it on validation data.",
          "直接用合并后的词表，验证时不重新学习规则。",
          "検証時は結合済みの語彙を使います。",
          "Usa el vocabulario ya aprendido.",
          "이미 병합한 어휘를 사용해요.",
          "Utilise le vocabulaire déjà appris.",
        ]],
      ],
    },
    {
      title: ["Shift the targets", "错开输入和标签", "ラベルをずらす", "Desplaza las etiquetas", "라벨 이동", "Décaler les cibles"],
      task: [
        "Pack the three tokens together. Feed the first two IDs and use the last two as labels one position ahead.",
        "把三个词元放在同一段里。前两个 ID 作为输入，后两个 ID 作为标签，刚好错开一位。",
        "3 トークンを一つに詰め、先頭 2 個を入力、末尾 2 個をラベルにします。",
        "Agrupa los tres tokens. Usa los dos primeros como entrada y los dos últimos como etiquetas.",
        "세 토큰을 한 묶음에 넣고 앞 두 개는 입력, 뒤 두 개는 라벨로 쓰세요.",
        "Regroupe les trois tokens. Les deux premiers sont les entrées et les deux derniers les cibles.",
      ],
      terms: [
        ['sequence-packing', [
          "Keep the example in one three-token window.",
          "这次用一个长度为 3 的窗口。",
          "長さ 3 の窓に収めます。",
          "Usa una ventana de tres tokens.",
          "길이 3인 창에 담아요.",
          "Prends une fenêtre de trois tokens.",
        ]],
        ['next-token-prediction', [
          "At each position the answer is the following ID.",
          "每个位置要预测紧跟着的 ID。",
          "各位置で次の ID を予測します。",
          "Cada posición predice el ID siguiente.",
          "각 위치에서 다음 ID를 맞혀요.",
          "Chaque position prédit l’ID suivant.",
        ]],
      ],
    },
    {
      title: ["Hide future tokens", "遮住未来词元", "未来の語を隠す", "Oculta el futuro", "미래 토큰 가리기", "Masquer la suite"],
      task: [
        "List the visible IDs for each prediction. The first position sees only itself and the second sees both input IDs.",
        "列出两次预测各自能看到的 ID。第一个位置只能看自己，第二个位置可以看前两个输入。",
        "最初の位置は自分だけ、次の位置は両方の入力を見ます。見える ID を列挙します。",
        "Enumera los ID visibles. La primera posición solo se ve a sí misma y la segunda ve ambas entradas.",
        "첫 위치는 자기 자신만, 두 번째는 두 입력 모두 볼 수 있어요. 보이는 ID를 나열하세요.",
        "Liste les ID visibles. La première position ne voit qu’elle-même et la seconde voit les deux entrées.",
      ],
      terms: [
        ['causal-mask', [
          "Block access to later positions before computing attention.",
          "计算注意力前遮住右侧位置。",
          "右側を先に隠します。",
          "Bloquea las posiciones futuras.",
          "뒤쪽 위치를 먼저 가려요.",
          "Bloque les positions suivantes.",
        ]],
        ['self-attention', [
          "The context grows from one visible token to two.",
          "注意力能参考的上下文从一个词元增加到两个。",
          "参照範囲が 1 個から 2 個に増えます。",
          "El contexto pasa de uno a dos tokens.",
          "참조 범위가 하나에서 둘로 늘어요.",
          "Le contexte passe d’un à deux tokens.",
        ]],
      ],
    },
    {
      title: ["Score both predictions", "计算两次预测的损失", "損失を求める", "Calcula la pérdida", "손실 계산", "Calculer la perte"],
      task: [
        "Stand in for the model with P(like|I)=½, P(tea|I like)=¼, P(art|I like)=½, P(see|we)=¼ and P(rain|we see)=⅛. Average −ln(p) for both targets.",
        "用概率表代替模型，I 后接 like 的概率是 ½，I like 后接 tea 是 ¼、接 art 是 ½，we 后接 see 是 ¼，we see 后接 rain 是 ⅛。取两个正确标签的 −ln(p) 均值。",
        "モデルの代わりに I→like は ½、I like→tea は ¼、I like→art は ½、we→see は ¼、we see→rain は ⅛ とし、正解の −ln(p) を平均します。",
        "Usa I→like ½, I like→tea ¼, I like→art ½, we→see ¼ y we see→rain ⅛ en vez del modelo. Promedia −ln(p) de ambos aciertos.",
        "모델 대신 I→like ½, I like→tea ¼, I like→art ½, we→see ¼, we see→rain ⅛을 쓰고 정답의 −ln(p)를 평균 내세요.",
        "Remplace le modèle par I→like ½, I like→tea ¼, I like→art ½, we→see ¼ et we see→rain ⅛. Fais la moyenne des −ln(p) des cibles.",
      ],
      terms: [
        ['transformer', [
          "These fixed probabilities replace a full forward pass.",
          "这里用给定概率代替一次完整的前向计算。",
          "確率表で順伝播を代用します。",
          "La tabla sustituye al pase hacia delante.",
          "확률표로 순전파를 대신해요.",
          "La table remplace la passe avant.",
        ]],
        ['cross-entropy', [
          "A less likely correct answer costs more.",
          "正确答案被分到的概率越小，损失越大。",
          "正解確率が低いほど損失が増えます。",
          "Menor probabilidad correcta implica más pérdida.",
          "정답 확률이 낮을수록 손실이 커요.",
          "Une cible moins probable coûte plus cher.",
        ]],
      ],
    },
    {
      title: ["Check perplexity", "验算困惑度", "パープレキシティを確認", "Verifica la perplejidad", "퍼플렉서티 확인", "Vérifier la perplexité"],
      task: [
        "Exponentiate the unrounded mean loss. Switch sentences to compare the model’s uncertainty with the same vocabulary.",
        "对未舍入的平均损失取自然指数。切换不同句子，在同一套分词规则下比较模型有多不确定。",
        "丸め前の平均損失の指数を取り、同じ語彙で文ごとの不確実性を比べます。",
        "Aplica la exponencial a la media sin redondear. Cambia de frase y compara con el mismo vocabulario.",
        "반올림 전 평균 손실의 지수함수를 구하고 같은 어휘로 문장을 바꿔 불확실성을 비교하세요.",
        "Prends l’exponentielle de la perte moyenne non arrondie. Compare les phrases à vocabulaire constant.",
      ],
      terms: [
        ['validation-loss', [
          "Evaluate both targets without updating any weights.",
          "只评估这两个标签，权重保持不变。",
          "重みを変えずに評価します。",
          "Evalúa sin cambiar pesos.",
          "가중치를 갱신하지 않고 평가해요.",
          "Évalue sans modifier les poids.",
        ]],
        ['perplexity', [
          "For two probabilities of ½ the result should be 2.",
          "两个正确概率都是 ½ 时，结果应为 2。",
          "両方が ½ なら結果は 2 です。",
          "Con dos probabilidades de ½ debe dar 2.",
          "둘 다 ½이면 결과는 2예요.",
          "Deux probabilités de ½ donnent 2.",
        ]],
      ],
    },
  ],
  run(input) {
    const vocabulary = ['I', 'like', 'tea', 'art', 'we', 'see', 'rain']
    const ids = input.split(' ').map(word => vocabulary.indexOf(word) + 1)
    const context = ids.slice(0, -1)
    const labels = ids.slice(1)
    const visible = context.map((_, index) => context.slice(0, index + 1))
    const table: Record<string, number> = { '1,2': 0.5, '1,2,3': 0.25, '1,2,4': 0.5, '5,6': 0.25, '5,6,7': 0.125 }
    const scores = labels.map((target, index) => table[[...visible[index], target].join(',')])
    const loss = scores.reduce((sum, score) => sum - Math.log(score), 0) / scores.length
    return [
      JSON.stringify(ids),
      `${JSON.stringify(context)} → ${JSON.stringify(labels)}`,
      visible.map(prefix => JSON.stringify(prefix)).join(' · '),
      `${JSON.stringify(scores)} → ${loss.toFixed(4)}`,
      `PPL ${Math.exp(loss).toFixed(3)}`,
    ]
  },
} satisfies Project
