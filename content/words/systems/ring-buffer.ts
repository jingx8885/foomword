import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 1,
  order: 11,
  en: {
    name: "Ring Buffer",
    meaning: "Wrap a write position back to the start of a fixed buffer to reuse its slots.",
    prompt: "Keep only the last three {target} telemetry samples in a ring buffer. Verify wraparound and return them oldest first.",
    task: "Write [1,2,3,4,5] into three circular slots starting at slot 0, overwriting old values, and return slots in physical order",
  },
  zh: {
    name: "环形缓冲区",
    meaning: "写入位置到达固定缓冲区末尾后绕回开头，循环使用槽位。",
    prompt: "{target} 监测数据只留最近三条，用环形缓冲区覆盖最旧记录。绕回后按时间从早到晚读出来。",
    task: "从槽位 0 开始，把 [1,2,3,4,5] 循环写入 3 个槽位并覆盖旧值，按物理顺序返回槽位内容",
  },
  ja: {
    name: "リングバッファ",
    meaning: "固定長の末尾に達した書き込み位置を先頭に戻し、領域を再利用します。",
    prompt: "{target} で直近 3 件をリングに残し一周後も古い順に読んでください。",
    task: "3 枠の位置 0 から [1,2,3,4,5] を循環して上書きし、物理順に値を返して",
  },
  es: {
    name: "Búfer circular",
    meaning: "Al llegar al final de un búfer fijo, la escritura vuelve al inicio y reutiliza sus posiciones.",
    prompt: "En {target} conserva tres muestras en un búfer circular y léelas en orden temporal.",
    task: "Escribe [1,2,3,4,5] en tres posiciones circulares desde 0, sobrescribe los valores antiguos y devuelve el orden físico",
  },
  ko: {
    name: "링 버퍼",
    meaning: "고정 버퍼의 끝에서 쓰기 위치를 처음으로 돌려 칸을 재사용합니다.",
    prompt: "{target} 링 버퍼에 최근 세 값만 남기고 오래된 순서대로 읽어 주세요.",
    task: "3칸에 위치 0부터 [1,2,3,4,5]를 순환하며 덮어쓰고 물리적인 칸 순서로 반환해 줘",
  },
  fr: {
    name: "Tampon circulaire",
    meaning: "À la fin du tampon, la position d’écriture revient au début pour réutiliser les cases.",
    prompt: "En {target} garde trois mesures en tampon circulaire et restitue-les par ancienneté.",
    task: "Écris [1,2,3,4,5] dans trois cases circulaires depuis la case 0 en écrasant les anciennes valeurs et renvoie les cases dans l’ordre physique",
  },
  tags: "C C++ Rust Go circular queue audio streaming",
  related: ['queue', 'pipe'],
  demo: () => {
    const slots = [0, 0, 0]
    let cursor = 0
    for (const value of [1, 2, 3, 4, 5]) {
      slots[cursor] = value
      cursor = (cursor + 1) % slots.length
    }
    return slots
  },
  expected: [4, 5, 3],
} satisfies WordDefinition
