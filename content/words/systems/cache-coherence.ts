import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 6,
  order: 44,
  en: {
    name: "Cache Coherence",
    meaning: "Coordinate cached copies of a memory location so that cores agree on the order of writes to that location.",
    prompt: "In the {target} cache simulator invalidate stale copies after a shared write. Trace the next read on another core and verify it sees the updated value.",
    task: "Simulate caches A and B holding 1. A writes 7 and invalidates B. Return B’s next read after it fetches the updated value from A",
  },
  zh: {
    name: "缓存一致性",
    meaning: "协调同一内存位置的多个缓存副本，让各核心对该位置的写入顺序达成一致。",
    prompt: "{target} 缓存模拟器里一核写入后，让其他核旧副本失效。跟踪另一核下次读取，核对拿到的是新值。",
    task: "模拟缓存 A 和 B 都持有 1，A 写入 7 并使 B 的副本失效，返回 B 重新向 A 获取更新值后的读数",
  },
  ja: {
    name: "キャッシュコヒーレンス",
    meaning: "同じメモリ位置への書き込み順序が各コアで一致するようにキャッシュを調整します。",
    prompt: "{target} で共有書込後に旧コピーを無効化し別コアの再読取を確認してください。",
    task: "キャッシュ A と B はともに 1 を保持する。A が 7 を書き B のコピーを無効化する。B が A から更新値を取得して読み取る値を返して",
  },
  es: {
    name: "Coherencia de caché",
    meaning: "Coordina las copias en caché para que los núcleos vean el mismo orden de escrituras en cada dirección.",
    prompt: "En {target} invalida copias antiguas al escribir y verifica la siguiente lectura de otro núcleo.",
    task: "Las cachés A y B contienen 1. A escribe 7 e invalida B. Simula la siguiente lectura de B tras recuperar el dato de A",
  },
  ko: {
    name: "캐시 일관성",
    meaning: "같은 메모리 위치에 대한 기록 순서가 모든 코어에서 일치하도록 캐시를 조정합니다.",
    prompt: "{target} 쓰기 후 오래된 캐시를 무효화하고 다른 코어가 새 값을 읽는지 확인해 주세요.",
    task: "캐시 A와 B에 1이 있어. A가 7을 쓰고 B의 사본을 무효화한 뒤 B가 A에서 갱신된 값을 받아 읽은 결과를 반환해 줘",
  },
  fr: {
    name: "Cohérence des caches",
    meaning: "Coordonne les caches pour que les cœurs voient le même ordre d’écriture à une adresse donnée.",
    prompt: "En {target} invalide les copies périmées après écriture puis vérifie la lecture par un autre cœur.",
    task: "Les caches A et B contiennent 1. A écrit 7 et invalide B. Simule la prochaine lecture de B après récupération de la valeur auprès de A",
  },
  tags: "MESI CPU multicore C++ Rust memory cache invalidation",
  related: ['cache-line', 'false-sharing'],
  demo: () => {
    const caches = [1, 1]
    caches[0] = 7
    delete caches[1]
    caches[1] ??= caches[0]
    return caches[1]
  },
  expected: 7,
} satisfies WordDefinition
