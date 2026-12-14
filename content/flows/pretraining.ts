import type { Phase } from '../types'

export default [
  {
    core: ['corpus', 'deduplication', 'data-mixture', 'bpe', 'sequence-packing'],
    title: ["Prepare the corpus", "准备训练语料", "コーパスを準備", "Prepara el corpus", "말뭉치 준비", "Préparer le corpus"],
    task: [
      "Check data provenance, remove duplicates and reserve validation documents. Choose the mixture, train a tokenizer on training data and pack sequences.",
      "核对语料来源，去重后留出验证文档。确定各类数据的比例，只用训练集学分词规则，再把词元打包成序列。",
      "出所を確認し重複を除き、検証文書を分離します。混合比を決め、訓練データで分割器を学習して系列を詰めます。",
      "Verifica el origen, elimina duplicados y separa la validación. Fija proporciones, entrena el tokenizador con el conjunto de entrenamiento y empaqueta secuencias.",
      "출처를 확인하고 중복을 제거한 뒤 검증 문서를 분리하세요. 혼합 비율을 정하고 훈련 데이터로 토크나이저를 학습해 시퀀스를 묶으세요.",
      "Vérifie la provenance, déduplique et réserve la validation. Fixe les proportions, entraîne le tokenizer sur les données d’entraînement et regroupe les séquences.",
    ],
  },
  {
    core: ['transformer', 'self-attention', 'causal-mask', 'position-encoding', 'context-length'],
    title: ["Build the model", "搭建模型结构", "モデルを構築", "Construye el modelo", "모델 구성", "Construire le modèle"],
    task: [
      "Choose a context length, encode positions and test that changing a future token cannot affect earlier predictions.",
      "确定上下文长度和位置编码。改动后面的词元，检查因果掩码能否保证前面的预测保持不变。",
      "文脈長と位置表現を決め、未来のトークンを変えても過去の予測が変わらないことを検証します。",
      "Elige el contexto y la codificación de posiciones. Verifica que cambiar un token futuro no altere predicciones anteriores.",
      "문맥 길이와 위치 인코딩을 정하고 미래 토큰을 바꿔도 앞선 예측이 달라지지 않는지 검사하세요.",
      "Choisis la fenêtre de contexte et l’encodage de position. Vérifie que changer un token futur ne modifie pas les prédictions précédentes.",
    ],
  },
  {
    core: ['next-token-prediction', 'cross-entropy', 'backpropagation', 'adamw', 'learning-rate'],
    title: ["Run a training step", "跑通单步训练", "学習を一歩進める", "Entrena un paso", "한 스텝 훈련", "Tester une étape"],
    task: [
      "Shift labels by one token, compute cross-entropy and backpropagate. Confirm that a tiny batch can be learned before scaling up.",
      "把标签错开一个词元，计算交叉熵，反向传播并更新参数。先用一小批数据确认损失能降下来。",
      "ラベルを一つずらして交差エントロピーを求め、逆伝播で重みを更新します。小さなバッチで損失の低下を確認します。",
      "Desplaza las etiquetas un token, calcula la entropía cruzada y retropropaga. Verifica que baje la pérdida en un lote pequeño.",
      "라벨을 한 토큰 옮기고 교차 엔트로피를 계산해 역전파하세요. 작은 배치에서 손실이 내려가는지 확인하세요.",
      "Décale les cibles d’un token, calcule l’entropie croisée et rétropropage. Vérifie que la perte diminue sur un petit lot.",
    ],
  },
  {
    core: ['data-parallelism', 'gradient-accumulation', 'mixed-precision', 'gradient-clipping', 'pipeline-parallelism'],
    title: ["Scale training", "扩展到多卡", "分散学習へ拡張", "Escala el entrenamiento", "분산 훈련 확장", "Distribuer le calcul"],
    task: [
      "Balance memory and throughput across devices. Check effective batch size, numerical precision and gradient norms at each update.",
      "按显存和吞吐划分多卡工作量。每次更新都要核对有效批量、计算精度和梯度范数。",
      "メモリと処理量を見て複数 GPU に仕事を分け、実効バッチサイズ、精度、勾配ノルムを確認します。",
      "Reparte memoria y trabajo entre dispositivos. Comprueba lote efectivo, precisión y norma del gradiente en cada actualización.",
      "메모리와 처리량에 맞게 여러 GPU에 일을 나누고 업데이트마다 유효 배치 크기, 정밀도, 기울기 노름을 확인하세요.",
      "Répartis le travail selon la mémoire et le débit. Contrôle taille de lot effective, précision et norme du gradient à chaque mise à jour.",
    ],
  },
  {
    core: ['checkpoint', 'validation-loss', 'perplexity', 'scaling-law', 'training-resume'],
    title: ["Validate and resume", "验证并续训", "検証と学習再開", "Valida y reanuda", "검증과 훈련 재개", "Valider et reprendre"],
    task: [
      "Track loss and perplexity on a fixed validation set. Resume from a checkpoint and compare the next step to an uninterrupted run.",
      "固定验证集，跟踪损失和困惑度。再从检查点恢复，把下一步结果和连续训练的记录对齐。",
      "固定の検証セットで損失とパープレキシティを追跡し、再開後の次の一歩を連続実行と比較します。",
      "Mide pérdida y perplejidad con datos fijos. Reanuda desde un punto de control y compara el paso siguiente con una ejecución continua.",
      "고정된 검증 세트로 손실과 퍼플렉서티를 추적하세요. 체크포인트에서 재개한 다음 스텝을 연속 훈련과 비교하세요.",
      "Suis la perte et la perplexité sur un jeu fixe. Reprends à un point de contrôle et compare l’étape suivante à une exécution continue.",
    ],
  },
] satisfies Phase[]
