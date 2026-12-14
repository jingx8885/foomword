import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 5,
  order: 28,
  en: {
    name: "Semaphore",
    meaning: "A permit counter limits how many workers can use a shared resource at once.",
    prompt: "Limit {target} image conversions to two at once. A third task should wait and a failed conversion must release its permit.",
    task: "Simulate three workers each trying to take one of two available permits without releases. Return their success flags",
  },
  zh: {
    name: "信号量",
    meaning: "用许可计数器限制同时使用共享资源的工作线程数量。",
    prompt: "{target} 图片转换最多同时跑两个。第三个排队，已有任务失败也要归还信号量许可。",
    task: "模拟 3 个工作线程依次申请 2 个可用许可，每人申请 1 个且暂不释放，返回成功标志",
  },
  ja: {
    name: "セマフォ",
    meaning: "許可数のカウンターで資源を同時に利用できる数を制限します。",
    prompt: "{target} の画像変換は同時 2 件までとし失敗時も許可を返してください。",
    task: "許可 2 個を 3 人のワーカーが順に 1 個ずつ取得しようとし、返却なしで各成否を返して",
  },
  es: {
    name: "Semáforo",
    meaning: "Un contador de permisos limita cuántos trabajadores comparten un recurso al mismo tiempo.",
    prompt: "Limita en {target} a dos conversiones y devuelve el permiso incluso si falla.",
    task: "Tres trabajadores intentan tomar un permiso cada uno de los dos disponibles sin devolverlos. Devuelve los indicadores de éxito",
  },
  ko: {
    name: "세마포어",
    meaning: "허가 수를 세어 자원을 동시에 사용할 작업자 수를 제한합니다.",
    prompt: "{target} 변환은 두 건만 동시에 실행하고 실패해도 허가를 반환해 주세요.",
    task: "허가 2개를 작업자 세 명이 각자 한 개씩 요청하고 반납하지 않을 때 각 요청의 성공 여부를 반환해 줘",
  },
  fr: {
    name: "Sémaphore",
    meaning: "Un compteur de permis limite le nombre d’utilisateurs simultanés d’une ressource.",
    prompt: "En {target} limite à deux conversions et rends le permis même en cas d’échec.",
    task: "Trois travailleurs demandent chacun un des deux permis disponibles sans restitution. Renvoie les indicateurs de réussite",
  },
  tags: "C C++ Java Go Python concurrency POSIX synchronization",
  related: ['mutex', 'spinlock', 'atomic-operation'],
  demo: () => {
    let permits = 2
    return ['A', 'B', 'C'].map(() => {
      if (!permits) return false
      permits--
      return true
    })
  },
  expected: [true, true, false],
} satisfies WordDefinition
