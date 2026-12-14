import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 10,
  order: 49,
  en: {
    name: "Branch Prediction",
    meaning: "The processor guesses which path execution will take so it can start work before a condition is resolved.",
    task: "Simulate a one-bit predictor starting at 0. Predict the previous outcome for actual outcomes [1,1,0,1] and count wrong guesses",
  },
  zh: {
    name: "分支预测",
    meaning: "处理器预测分支将走哪条路径，在条件尚未确定时就可以提前开始工作。",
    task: "模拟初始预测为 0 的一位预测器，每次用上次结果预测下一次。实际结果为 [1,1,0,1]，统计预测错误次数",
  },
  ja: {
    name: "分岐予測",
    meaning: "条件が確定する前にプロセッサーが実行経路を予測し、処理を先に始めます。",
    task: "初期予測 0 で直前の結果を次の予測に使う 1 ビット予測器を模擬し、実際の結果 [1,1,0,1] での誤り回数を返して",
  },
  es: {
    name: "Predicción de saltos",
    meaning: "El procesador anticipa el camino de ejecución para avanzar antes de conocer el resultado de una condición.",
    task: "Simula un predictor de un bit que empieza en 0 y predice el resultado anterior. Cuenta los errores para los resultados reales [1,1,0,1]",
  },
  ko: {
    name: "분기 예측",
    meaning: "프로세서가 실행 경로를 예측해 조건이 결정되기 전에 작업을 시작합니다.",
    task: "초기 예측이 0이고 이전 결과를 다음 예측으로 쓰는 1비트 예측기로 실제 결과 [1,1,0,1]에 대한 오답 수를 구해 줘",
  },
  fr: {
    name: "Prédiction de branchement",
    meaning: "Le processeur anticipe le chemin d’exécution pour commencer le travail avant de connaître le résultat d’une condition.",
    task: "Simule un prédicteur à un bit initialisé à 0 qui prédit le résultat précédent. Compte les erreurs pour les résultats réels [1,1,0,1]",
  },
  tags: "CPU pipeline Assembly C C++ Rust performance branch predictor",
  related: ['conditional-branch', 'jump-table'],
  demo: () => {
    let prediction = 0
    let misses = 0
    for (const outcome of [1, 1, 0, 1]) {
      if (prediction !== outcome) misses++
      prediction = outcome
    }
    return misses
  },
  expected: 3,
} satisfies WordDefinition
