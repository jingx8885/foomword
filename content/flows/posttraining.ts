import type { Phase } from '../types'

export default [
  {
    core: ['instruction-tuning', 'instruction-dataset', 'response-format', 'data-quality', 'loss-mask'],
    title: ["Define good answers", "定义好回答", "良い回答を定義", "Define buenas respuestas", "좋은 답변 정의", "Définir la réponse cible"],
    task: [
      "Write realistic requests with reviewed answers. Validate the output format and mark which answer tokens contribute to training.",
      "从用户会问的真实问题出发，配上审核过的回答。校验输出格式，再标出哪些回答词元参与训练。",
      "実際の依頼に審査済みの回答を付け、形式を検証し、学習対象の回答トークンを指定します。",
      "Reúne peticiones reales con respuestas revisadas. Valida el formato y marca los tokens de respuesta que entran en la pérdida.",
      "실제 요청에 검토한 답변을 붙이고 출력 형식을 확인한 뒤 학습에 쓸 답변 토큰을 표시하세요.",
      "Associe des réponses vérifiées à des demandes réalistes. Valide le format et marque les tokens de réponse qui comptent pour la perte.",
    ],
  },
  {
    core: ['sft', 'fine-tuning', 'lora', 'peft', 'chat-evaluation'],
    title: ["Fine-tune a baseline", "训练监督微调基线", "教師あり微調整", "Ajusta el modelo base", "지도 미세조정", "Ajuster le modèle"],
    task: [
      "Train on demonstrations, choose which parameters to update and compare the tuned model with the original on held-out chats.",
      "用示范回答做监督微调，选定需要更新的参数，再用留出的对话比较微调前后的表现。",
      "模範回答で学習し、更新するパラメータを選んで、未使用の対話で元のモデルと比較します。",
      "Entrena con demostraciones, elige qué parámetros actualizar y compara con el original en diálogos reservados.",
      "모범 답변으로 훈련하고 갱신할 파라미터를 선택한 뒤 따로 둔 대화에서 원본과 비교하세요.",
      "Entraîne sur des exemples, choisis les paramètres à mettre à jour et compare au modèle initial sur des conversations réservées.",
    ],
  },
  {
    core: ['preference-pair', 'chosen-response', 'rejected-response', 'reward-model', 'win-rate'],
    title: ["Collect preferences", "收集偏好数据", "選好データを収集", "Recoge preferencias", "선호 데이터 수집", "Recueillir les préférences"],
    task: [
      "Compare two answers to the same prompt without showing model names. Record the preference, the reason and any ties.",
      "对同一问题的两个回答做匿名比较，记录偏好和理由。平局单列，别硬塞进胜负样本。",
      "同じ依頼への二つの回答を匿名で比べ、選択と理由を記録し、同点は別に扱います。",
      "Compara dos respuestas a la misma pregunta sin mostrar los modelos. Registra preferencia y motivo, y separa los empates.",
      "같은 질문의 답변 두 개를 익명으로 비교하고 선택과 근거를 기록하세요. 동점은 따로 보관하세요.",
      "Compare à l’aveugle deux réponses à la même demande. Note le choix et le motif, et conserve les égalités à part.",
    ],
  },
  {
    core: ['alignment', 'rlhf', 'dpo', 'reference-model', 'kl-divergence'],
    title: ["Optimize preferences", "优化偏好目标", "選好を最適化", "Optimiza preferencias", "선호 최적화", "Optimiser les préférences"],
    task: [
      "Choose a preference objective. For DPO, freeze the reference model and check that the loss falls as relative preference improves.",
      "选定偏好优化方法。用 DPO 时冻结参考模型，检查偏好差值增大后损失是否下降。",
      "選好の目的関数を決めます。DPO なら参照モデルを固定し、相対的な選好差が広がると損失が下がるか確かめます。",
      "Elige un objetivo. Con DPO, congela la referencia y verifica que la pérdida baje al aumentar el margen relativo.",
      "목적함수를 선택하세요. DPO에서는 참조 모델을 고정한 뒤 상대 선호 차이가 커질수록 손실이 낮아지는지 확인하세요.",
      "Choisis un objectif. Pour DPO, fige la référence et vérifie que la perte baisse quand la marge relative augmente.",
    ],
  },
  {
    core: ['grpo', 'rollout', 'advantage', 'evaluation-benchmark', 'catastrophic-forgetting'],
    title: ["Evaluate and iterate", "评测与迭代", "評価と改善", "Evalúa y mejora", "평가와 개선", "Évaluer et itérer"],
    task: [
      "For tasks with a reliable checker, try group rollouts. Before releasing, retest both the new skill and capabilities the model had before.",
      "有可靠判分器时可尝试分组采样优化。发布前既要评测新能力，也要回测原来的能力有没有退化。",
      "自動採点が信頼できる課題ではグループで生成を試します。公開前に新しい能力と従来の能力を両方確認します。",
      "Si hay un verificador fiable, prueba generaciones por grupo. Antes de publicar, repite las pruebas de habilidades nuevas y previas.",
      "신뢰할 채점기가 있으면 그룹별 생성도 시도하세요. 배포 전에는 새 능력과 기존 능력을 모두 다시 평가하세요.",
      "Si la vérification est fiable, essaie des générations par groupe. Avant publication, teste à nouveau les compétences acquises et les anciennes.",
    ],
  },
] satisfies Phase[]
