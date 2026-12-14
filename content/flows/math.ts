import type { Phase } from '../types'

export default [
  {
    core: ['variable', 'equation', 'constraint', 'objective-function', 'probability', 'expected-value'],
    title: ['Define the problem', '界定问题', '問題を定める', 'Define el problema', '문제 정의하기', 'Définir le problème'],
    task: [
      'Name the quantity to predict and list the possible outcomes for a small set of inputs.',
      '写下要预测的量，用一小组输入列出所有可能的结果。',
      '予測したい量を決め、少数の入力について起こり得る結果をすべて書き出します。',
      'Define la cantidad que quieres predecir y enumera los resultados posibles para unas pocas entradas.',
      '예측할 값을 정하고 몇 가지 입력에 대해 가능한 결과를 모두 적어 보세요.',
      'Précise la grandeur à prédire et énumère les résultats possibles pour quelques entrées.',
    ],
  },
  {
    core: ['arithmetic-mean', 'median', 'standard-deviation', 'variance', 'z-score', 'normal-distribution'],
    title: ['Explore the data', '观察数据', 'データを調べる', 'Explora los datos', '데이터 살펴보기', 'Explorer les données'],
    task: [
      'Compare the mean and median, then flag observations several standard deviations from the mean.',
      '比较均值和中位数，标出偏离均值多个标准差的观测值。',
      '平均値と中央値を比べ、平均から標準偏差の数倍離れた観測値に印を付けます。',
      'Compara la media y la mediana y marca los datos que se alejan varias desviaciones estándar de la media.',
      '평균과 중앙값을 비교하고 평균에서 표준편차의 몇 배만큼 떨어진 관측값을 표시하세요.',
      'Compare la moyenne et la médiane et repère les valeurs à plusieurs écarts types de la moyenne.',
    ],
  },
  {
    core: ['vector', 'matrix', 'dot-product', 'vector-normalization', 'cosine-similarity', 'matrix-multiplication'],
    title: ['Represent the inputs', '表示输入', '入力を数値化する', 'Representa las entradas', '입력 표현하기', 'Représenter les entrées'],
    task: [
      'Turn each observation into a vector and use a dot product to compare two normalized vectors.',
      '把每条观测记录写成向量，归一化后用点积比较两条记录。',
      '各観測値をベクトルで表し、正規化した二つのベクトルを内積で比較します。',
      'Representa cada observación con un vector y compara dos vectores normalizados mediante el producto escalar.',
      '각 관측값을 벡터로 나타내고 정규화한 두 벡터를 내적으로 비교하세요.',
      'Représente chaque observation par un vecteur et compare deux vecteurs normalisés avec le produit scalaire.',
    ],
  },
  {
    core: ['training-set', 'loss-function', 'gradient-descent', 'linear-regression', 'nearest-neighbor', 'support-vector'],
    title: ['Fit a model', '拟合模型', 'モデルを当てはめる', 'Ajusta un modelo', '모델 학습하기', 'Ajuster le modèle'],
    task: [
      'Fit a line to the training data and record how the prediction error changes with each update.',
      '用训练数据拟合一条直线，记录每次更新参数后预测误差的变化。',
      '訓練データに直線を当てはめ、パラメータを更新するたびに予測誤差の変化を記録します。',
      'Ajusta una recta a los datos de entrenamiento y anota cómo cambia el error en cada actualización.',
      '학습 데이터에 직선을 맞추고 매개변수를 갱신할 때마다 예측 오차가 어떻게 달라지는지 기록하세요.',
      'Ajuste une droite aux données d’entraînement et note comment évolue l’erreur de prédiction à chaque mise à jour.',
    ],
  },
  {
    core: ['test-set', 'mean-squared-error', 'overfitting', 'cross-validation', 'residual', 'floating-point-tolerance'],
    title: ['Check the predictions', '检验预测', '予測を検証する', 'Comprueba las predicciones', '예측 검증하기', 'Vérifier les prédictions'],
    task: [
      'Calculate the mean squared error on held-out data and list predictions outside the acceptable range.',
      '用留出的测试数据计算均方误差，列出超出允许范围的预测值。',
      '取っておいたテストデータで平均二乗誤差を求め、許容範囲を超えた予測値を列挙します。',
      'Calcula el error cuadrático medio con datos reservados y enumera las predicciones fuera del margen aceptable.',
      '따로 둔 테스트 데이터로 평균 제곱 오차를 구하고 허용 범위를 벗어난 예측값을 나열하세요.',
      'Calcule l’erreur quadratique moyenne sur les données de test et relève les prédictions hors des limites acceptables.',
    ],
  },
] satisfies Phase[]
