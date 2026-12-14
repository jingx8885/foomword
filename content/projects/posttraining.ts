import type { Project } from '../types'

export default {
  field: 'posttraining',
  title: ["Check a DPO loss", "验算一次 DPO 损失", "DPO 損失を検算", "Verifica la pérdida DPO", "DPO 손실 검산", "Vérifier la perte DPO"],
  goal: [
    "Compare two replies against a frozen reference. Change the preferred reply’s log probability to see how the training signal moves.",
    "拿一对回答和冻结的参考模型对照。改变优选回答的对数概率，观察偏好优化的训练信号。",
    "二つの回答を固定した参照モデルと比較し、好ましい回答の対数確率を変えて損失を調べます。",
    "Compara dos respuestas con una referencia fija. Cambia la probabilidad logarítmica de la preferida y observa la pérdida.",
    "두 답변을 고정 참조 모델과 비교하세요. 선호 답변의 로그 확률을 바꿔 손실 변화를 확인하세요.",
    "Compare deux réponses à une référence figée. Modifie la log-probabilité de la réponse préférée et observe la perte.",
  ],
  control: ["Chosen log probability", "优选回答对数概率", "選ばれた回答の対数確率", "Log-probabilidad preferida", "선호 답변 로그 확률", "Log-probabilité préférée"],
  cases: [
    { label: '-2', expected: ['JSON → 2', 'A > B', 'Δπ 2', 'Δref 1 · Δ 1', 'DPO 0.4741'] },
    { label: '-4', expected: ['JSON → 2', 'A > B', 'Δπ 0', 'Δref 1 · Δ -1', 'DPO 0.9741'] },
    { label: '-1', expected: ['JSON → 2', 'A > B', 'Δπ 3', 'Δref 1 · Δ 2', 'DPO 0.3133'] },
  ],
  steps: [
    {
      title: ["Set the task", "明确任务", "課題を決める", "Fija la tarea", "작업 정의", "Fixer la tâche"],
      task: [
        "Ask for 1 + 1 as a JSON object with a numeric answer field. Validate the demonstration {\"answer\":2} and read its value.",
        "要求用 JSON 对象返回 1 + 1 的结果，answer 字段要是数字。校验示范回答 {\"answer\":2} 并读出数值。",
        "1 + 1 を数値の answer フィールドを持つ JSON で求め、模範回答 {\"answer\":2} を検査して値を読みます。",
        "Pide 1 + 1 en un objeto JSON con un campo numérico answer. Valida {\"answer\":2} y lee su valor.",
        "1 + 1을 숫자 필드 answer가 있는 JSON으로 요청하세요. 모범 답변 {\"answer\":2}를 검증하고 값을 읽으세요.",
        "Demande 1 + 1 en JSON avec un champ numérique answer. Valide l’exemple {\"answer\":2} et lis sa valeur.",
      ],
      terms: [
        ['instruction-dataset', [
          "Keep the request and the reviewed answer together.",
          "把指令和审核过的示范回答配对。",
          "指示と確認済み回答を組にします。",
          "Vincula la instrucción con la respuesta revisada.",
          "지시와 검수한 답변을 짝지어요.",
          "Associe instruction et réponse validée.",
        ]],
        ['response-format', [
          "A bare number does not meet this JSON object contract.",
          "只返回数字不满足对象格式。",
          "数値だけでは形式が違います。",
          "Un número suelto no cumple el formato.",
          "숫자만 쓰면 객체 형식에 맞지 않아요.",
          "Un nombre seul ne respecte pas le format.",
        ]],
      ],
    },
    {
      title: ["Rank two replies", "标注回答偏好", "回答を比較", "Ordena las respuestas", "답변 순위 지정", "Classer les réponses"],
      task: [
        "Compare A = {\"answer\":2} and B = 2 for the same request. Prefer the reply that satisfies both arithmetic and format.",
        "同一个问题有 A = {\"answer\":2} 和 B = 2 两个回答，优先选择算对且格式也正确的那个。",
        "同じ指示への A = {\"answer\":2} と B = 2 を比べ、計算と形式の両方が正しい方を選びます。",
        "Compara A = {\"answer\":2} y B = 2. Elige la que acierta en cálculo y formato.",
        "같은 요청에 대한 A = {\"answer\":2}와 B = 2 중 계산과 형식이 모두 맞는 답을 고르세요.",
        "Compare A = {\"answer\":2} et B = 2. Préfère la réponse qui respecte le calcul et le format.",
      ],
      terms: [
        ['chosen-response', [
          "A meets both requirements.",
          "A 同时满足两项要求。",
          "A は両方を満たします。",
          "A cumple ambos requisitos.",
          "A는 두 조건을 모두 만족해요.",
          "A satisfait les deux critères.",
        ]],
        ['rejected-response', [
          "B has the right value but lacks the required field.",
          "B 算对了，缺少要求的字段。",
          "B は正解ですがフィールドがありません。",
          "B acierta pero le falta el campo.",
          "B는 값은 맞지만 필드가 없어요.",
          "B est juste mais le champ manque.",
        ]],
      ],
    },
    {
      title: ["Compare log scores", "对比对数概率", "対数確率を比較", "Compara puntuaciones", "로그 점수 비교", "Comparer les scores"],
      task: [
        "Use fixed response-only log probabilities. Subtract B’s −4 from A’s {input} to find the policy gap.",
        "只统计回答部分的对数概率。用给定的 A 分数 {input} 减去 B 的 −4，得到当前策略的偏好差值。",
        "回答部分だけの対数確率を使い、A の {input} から B の −4 を引いて方策の差を求めます。",
        "Usa solo las log-probabilidades de las respuestas. Resta −4 de B al valor {input} de A para calcular la diferencia de la política.",
        "답변 부분의 로그 확률만 사용하세요. A의 {input}에서 B의 −4를 빼 현재 정책의 차이를 구하세요.",
        "Utilise les log-probabilités des réponses seules. Soustrais −4 pour B de la valeur {input} pour A afin d’obtenir l’écart de la politique.",
      ],
      terms: [
        ['preference-pair', [
          "Both scores must condition on exactly the same request.",
          "两个分数的前提是完全相同的指令。",
          "両スコアで同じ指示を使います。",
          "Usa exactamente la misma petición.",
          "두 점수의 입력 지시는 같아야 해요.",
          "Les deux scores partagent la même demande.",
        ]],
        ['loss-mask', [
          "Skip the prompt tokens when adding log probabilities.",
          "累加对数概率时跳过指令词元。",
          "指示のトークンを合計から除きます。",
          "Excluye los tokens de la petición.",
          "지시 토큰은 합산에서 빼요.",
          "Exclus les tokens de la demande du total.",
        ]],
      ],
    },
    {
      title: ["Subtract the baseline", "减去参考差值", "基準との差を取る", "Resta la referencia", "참조 차이 빼기", "Soustraire la référence"],
      task: [
        "Freeze the SFT reference at log scores −3 for A and −4 for B. Subtract its gap from the policy gap to obtain Δ.",
        "把监督微调后的模型冻结为参考，A 和 B 的对数概率分别为 −3 和 −4。用当前策略的差值减去参考差值，得到 Δ。",
        "SFT 後の参照モデルを固定し、A を −3、B を −4 とします。方策の差から参照の差を引いて Δ を求めます。",
        "Fija el modelo SFT con A en −3 y B en −4. Resta su diferencia de la de la política para obtener Δ.",
        "SFT 참조 모델을 A는 −3, B는 −4로 고정하고 현재 정책 차이에서 참조 차이를 빼 Δ를 구하세요.",
        "Fige le modèle SFT avec A à −3 et B à −4. Retranche son écart de celui de la politique pour obtenir Δ.",
      ],
      terms: [
        ['sft', [
          "Use the supervised checkpoint as the starting point.",
          "从监督微调的检查点起步。",
          "教師あり微調整の保存地点から始めます。",
          "Parte del modelo supervisado.",
          "지도 미세조정 체크포인트에서 시작해요.",
          "Pars du modèle supervisé.",
        ]],
        ['reference-model', [
          "Its gap stays at 1 when you change the input.",
          "切换输入时，参考差值始终是 1。",
          "入力を変えても参照の差は 1 です。",
          "Su diferencia se mantiene en 1.",
          "입력을 바꿔도 참조 차이는 1이에요.",
          "Son écart reste égal à 1.",
        ]],
      ],
    },
    {
      title: ["Compute the loss", "计算偏好损失", "損失を計算", "Calcula la pérdida", "손실 계산", "Calculer la perte"],
      task: [
        "Set β = 0.5 and compute ln(1 + exp(−βΔ)). Compare the three cases before deciding whether the objective behaves as expected.",
        "取 β = 0.5，计算 ln(1 + exp(−βΔ))。切换三组输入，检查越偏向优选回答时损失是否越低。",
        "β = 0.5 で ln(1 + exp(−βΔ)) を求め、三つの入力で期待どおり損失が下がるか確かめます。",
        "Con β = 0.5 calcula ln(1 + exp(−βΔ)). Compara los tres casos y comprueba si la pérdida cae al aumentar Δ.",
        "β = 0.5로 ln(1 + exp(−βΔ))를 구하고 세 입력에서 Δ가 커질수록 손실이 낮아지는지 확인하세요.",
        "Fixe β = 0.5 et calcule ln(1 + exp(−βΔ)). Vérifie sur les trois cas que la perte baisse lorsque Δ augmente.",
      ],
      terms: [
        ['dpo', [
          "The loss depends on both gaps and the scale β.",
          "损失由两组差值和系数 β 共同决定。",
          "両方の差と β が損失を決めます。",
          "Ambas diferencias y β fijan la pérdida.",
          "두 차이와 β가 손실을 정해요.",
          "Les deux écarts et β déterminent la perte.",
        ]],
        ['alignment', [
          "This pair rewards following the requested format. Test other tasks separately.",
          "这对样本鼓励遵守格式，其他能力需要单独评测。",
          "ここでは形式遵守を促します。他の能力は別に評価します。",
          "Este par premia el formato. Evalúa otras tareas aparte.",
          "이 쌍은 형식 준수를 유도해요. 다른 능력은 별도로 평가해요.",
          "Cette paire favorise le format demandé. Évalue les autres tâches à part.",
        ]],
      ],
    },
  ],
  run(input) {
    const replies = ['{"answer":2}', '2']
    const scores = replies.map(reply => JSON.parse(reply).answer)
    const winner = scores.findIndex(answer => answer === 1 + 1)
    const policyGap = Number(input) - (-4)
    const referenceGap = -3 - (-4)
    const margin = policyGap - referenceGap
    const loss = Math.log1p(Math.exp(-0.5 * margin))
    return [
      `JSON → ${scores[winner]}`,
      winner === 0 ? 'A > B' : 'B > A',
      `Δπ ${policyGap}`,
      `Δref ${referenceGap} · Δ ${margin}`,
      `DPO ${loss.toFixed(4)}`,
    ]
  },
} satisfies Project
