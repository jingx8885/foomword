import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Race Check",
    meaning: "A check for conflicting accesses to shared data without sufficient ordering.",
    prompt: "A {target} histogram occasionally loses counts. Audit shared-bin writes with Compute Sanitizer racecheck and verify the corrected totals on repeated keys.",
    task: "non-atomic writes → [0, 1, 2, 1, 3, 2] · duplicate slots",
  },
  zh: {
    name: "竞争检查",
    meaning: "检查并发访问同一数据时，有没有缺少同步的冲突读写。",
    prompt: "{target} 直方图有时会少计几次。用 Compute Sanitizer 的 racecheck 查共享内存里的桶写入，用大量重复键核对修复后的总数。",
    task: "non-atomic writes → [0, 1, 2, 1, 3, 2] · duplicate slots",
  },
  ja: {
    name: "競合チェック",
    meaning: "順序が保証されない共有データへのアクセス競合を調べます。",
    prompt: "{target} のヒストグラムで件数が減ります。racecheck で共有バケットの書き込みを調べ、重複キーで再検証してください。",
    task: "non-atomic writes → [0, 1, 2, 1, 3, 2] · duplicate slots",
  },
  es: {
    name: "Detección de carreras",
    meaning: "Busca accesos incompatibles sin orden suficiente en datos compartidos.",
    prompt: "El histograma en {target} pierde cuentas. Revisa escrituras compartidas con racecheck y verifica los totales con claves repetidas.",
    task: "non-atomic writes → [0, 1, 2, 1, 3, 2] · duplicate slots",
  },
  ko: {
    name: "경쟁 검사",
    meaning: "순서 보장 없이 충돌하는 공유 데이터 접근을 찾아요.",
    prompt: "{target} 히스토그램에서 개수가 줄어요. racecheck로 공유 버킷 쓰기를 검사하고 중복 키로 합계를 검증해 주세요.",
    task: "non-atomic writes → [0, 1, 2, 1, 3, 2] · duplicate slots",
  },
  fr: {
    name: "Détection de courses",
    meaning: "Recherche les accès concurrents incompatibles insuffisamment ordonnés.",
    prompt: "L’histogramme en {target} perd des valeurs. Vérifie les écritures partagées avec racecheck puis teste les clés répétées.",
    task: "non-atomic writes → [0, 1, 2, 1, 3, 2] · duplicate slots",
  },
  tags: "cuda c++ nvidia gpu compute sanitizer racecheck data race 竞争检测",
  related: ['cuda-stream', 'cuda-event', 'synchronization'],
  demo: () => {
    const writes = [0, 1, 2, 1, 3, 2]
    return [...new Set(writes.filter((slot, index) => writes.indexOf(slot) !== index))]
  },
  expected: [1,2],
} satisfies WordDefinition
