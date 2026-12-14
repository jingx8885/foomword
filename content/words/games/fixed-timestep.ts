import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 5,
  order: 9,
  en: {
    name: "Fixed Timestep",
    meaning: "Advance physics in equal time slices and save leftover time for the next frame.",
    prompt: "Make the {target} physics simulation repeatable across variable render rates. Consume time in fixed 16 ms steps and carry leftover time forward.",
    task: "Accumulate 53 ms with a 16 ms physics step and return [step count, remaining ms]",
  },
  zh: {
    name: "固定时间步长",
    meaning: "按相等的时间片更新物理模拟，余下时间留到下一帧。",
    prompt: "{target} 物理回放在不同设备上对不上。按固定 16 毫秒推进物理，渲染帧剩下的时间留到下一帧。",
    task: "累积 53 毫秒，按 16 毫秒一步进行物理更新，返回 [步数,剩余毫秒]",
  },
  ja: {
    name: "固定タイムステップ",
    meaning: "等間隔で物理演算を進め、余った時間は次のフレームに繰り越します。",
    prompt: "{target} の物理を 16 ms 固定にし余りを次のフレームに渡してください。",
    task: "累積時間 53 ms を 16 ms 刻みで物理更新し、[更新回数,残りの ms] を返して",
  },
  es: {
    name: "Paso de tiempo fijo",
    meaning: "Avanza la física en intervalos iguales y guarda el tiempo sobrante para el próximo fotograma.",
    prompt: "Simula física en {target} en pasos fijos de 16 ms y conserva el tiempo restante.",
    task: "Con 53 ms acumulados y pasos de física de 16 ms, devuelve [pasos,ms restantes]",
  },
  ko: {
    name: "고정 시간 간격",
    meaning: "일정한 간격으로 물리를 계산하고 남는 시간을 다음 프레임으로 넘깁니다.",
    prompt: "{target} 물리를 16ms 고정 단위로 진행하고 남는 시간을 이월해 주세요.",
    task: "누적 시간 53 ms를 16 ms씩 물리 갱신에 쓰고 [갱신 횟수,남은 ms]를 반환해 줘",
  },
  fr: {
    name: "Pas de temps fixe",
    meaning: "On simule la physique par intervalles égaux et on conserve le reste pour l’image suivante.",
    prompt: "En {target} avance la physique par pas de 16 ms et reporte le temps restant.",
    task: "Avec 53 ms accumulées et un pas de physique de 16 ms, renvoie [nombre de pas,ms restantes]",
  },
  tags: "C++ C# Unity FixedUpdate Godot physics simulation",
  related: ['game-loop', 'delta-time'],
  demo: () => {
    let remaining = 53
    let steps = 0
    while (remaining >= 16) {
      remaining -= 16
      steps++
    }
    return [steps, remaining]
  },
  expected: [3, 5],
} satisfies WordDefinition
