import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 9,
  order: 36,
  en: {
    name: "Cooldown",
    meaning: "After an action succeeds, wait a set time before allowing it again.",
    task: "A dash is ready at 0 ms with a 500 ms cooldown. Return successful attempts from [0,200,500,700,1050] ms",
  },
  zh: {
    name: "冷却时间",
    meaning: "动作成功后，需要等待一段时间才能再次执行。",
    task: "冲刺在 0 毫秒可用，冷却 500 毫秒，返回 [0,200,500,700,1050] 毫秒中成功的时刻",
  },
  ja: {
    name: "クールダウン",
    meaning: "アクションが成功すると、次に使えるまで一定時間待ちます。",
    task: "0 ms で使用可能、クールダウン 500 ms のダッシュを [0,200,500,700,1050] ms に試して成功した時刻を返して",
  },
  es: {
    name: "Tiempo de reutilización",
    meaning: "Tras una acción exitosa debe pasar un tiempo antes de volver a usarla.",
    task: "Un impulso está listo a los 0 ms con una espera de 500 ms. Devuelve los intentos exitosos de [0,200,500,700,1050] ms",
  },
  ko: {
    name: "재사용 대기시간",
    meaning: "동작이 성공하면 일정 시간을 기다려야 다시 사용할 수 있습니다.",
    task: "0 ms부터 사용 가능하고 재사용 대기시간이 500 ms인 대시를 [0,200,500,700,1050] ms에 시도해 성공한 시각을 반환해 줘",
  },
  fr: {
    name: "Délai de réutilisation",
    meaning: "Après une action réussie, on attend un délai fixe avant de pouvoir la répéter.",
    task: "Une accélération est disponible à 0 ms avec un délai de 500 ms. Renvoie les instants des essais réussis parmi [0,200,500,700,1050] ms",
  },
  tags: "Godot GDScript Unity C# Lua timer gameplay input",
  related: ['dead-zone', 'jump-buffer'],
  demo: () => {
    let readyAt = 0
    return [0, 200, 500, 700, 1050].filter(time => {
      if (time < readyAt) return false
      readyAt = time + 500
      return true
    })
  },
  expected: [0, 500, 1050],
} satisfies WordDefinition
