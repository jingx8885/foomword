import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Signal Noise",
    meaning: "Unwanted variation superimposed on a measured signal.",
    prompt: "The {target} sensor graph jumps at rest. Measure peak-to-peak noise over fixed windows before and after smoothing and report the added delay.",
    task: "ADC [99,101,100,102,98] · peak-to-peak = max − min",
  },
  zh: {
    name: "信号噪声",
    meaning: "叠加在测量信号上的非期望波动。",
    prompt: "传感器静止时 {target} 曲线仍在跳。固定时间窗，对比平滑处理前后的峰峰值噪声，顺便测新增的延迟。",
    task: "ADC [99,101,100,102,98] · peak-to-peak = max − min",
  },
  ja: {
    name: "信号ノイズ",
    meaning: "測定信号に加わる不要な揺らぎです。",
    prompt: "{target} で平滑化前後の静止時の最大最小差と遅延を測ってください。",
    task: "ADC [99,101,100,102,98] · peak-to-peak = max − min",
  },
  es: {
    name: "Ruido de señal",
    meaning: "Variación no deseada de una señal medida.",
    prompt: "Mide en {target} ruido pico a pico en reposo antes y después del filtro y anota el retardo.",
    task: "ADC [99,101,100,102,98] · peak-to-peak = max − min",
  },
  ko: {
    name: "신호 잡음",
    meaning: "측정 신호에 섞인 불필요한 변동이에요.",
    prompt: "{target}에서 정지 시 필터 전후 피크 간 잡음과 추가 지연을 측정해 주세요.",
    task: "ADC [99,101,100,102,98] · peak-to-peak = max − min",
  },
  fr: {
    name: "Bruit du signal",
    meaning: "Variation indésirable sur une mesure.",
    prompt: "Mesure en {target} le bruit crête à crête au repos avant et après filtrage et note le retard.",
    task: "ADC [99,101,100,102,98] · peak-to-peak = max − min",
  },
  tags: "sensor noise measurement 噪声",
  related: ['sampling-rate', 'adc', 'bit-depth'],
  demo: () => {
    const readings = [99,101,100,102,98]
    return Math.max(...readings)-Math.min(...readings)
  },
  expected: 4,
} satisfies WordDefinition
