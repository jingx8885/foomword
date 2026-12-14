import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 8,
  order: 17,
  en: {
    name: "LRU Cache",
    meaning: "When the cache is full, evict the entry whose last use was furthest in the past.",
    prompt: "The {target} thumbnail cache evicts a recently viewed image. Refresh recency on hits and evict the least recently used item only when capacity is full.",
    task: "Simulate an empty two-slot LRU cache with accesses [1,2,1,3] and return its keys from least to most recently used",
  },
  zh: {
    name: "最近最少使用缓存",
    meaning: "缓存满时，淘汰距离上次使用时间最久的条目。",
    prompt: "{target} 缩略图缓存把刚看过的图淘汰了。命中时更新最近使用顺序，满了才淘汰最久没用的。",
    task: "模拟空的两槽 LRU 缓存，依次访问 [1,2,1,3]，按上次访问从早到晚返回剩余的键",
  },
  ja: {
    name: "LRUキャッシュ",
    meaning: "満杯なら最後に使った時刻が最も古い項目を追い出します。",
    prompt: "{target} でヒット時に順番を更新し満杯時だけ最古の項目を追い出してください。",
    task: "空の 2 枠の LRU に [1,2,1,3] の順でアクセスし、最終使用が古い順にキーを返して",
  },
  es: {
    name: "Caché LRU",
    meaning: "Si se llena, elimina la entrada que lleva más tiempo sin usarse.",
    prompt: "Actualiza en {target} la antigüedad en cada acierto y expulsa el menos reciente solo al llenarse.",
    task: "Simula una LRU vacía de dos plazas con accesos [1,2,1,3] y devuelve las claves de uso más antiguo a más reciente",
  },
  ko: {
    name: "LRU 캐시",
    meaning: "가득 차면 마지막으로 사용한 지 가장 오래된 항목을 내보냅니다.",
    prompt: "{target} 캐시 적중 시 순서를 갱신하고 가득 찰 때만 가장 오래된 항목을 제거해 주세요.",
    task: "빈 2칸 LRU에 [1,2,1,3] 순서로 접근한 뒤 마지막 사용이 오래된 키부터 반환해 줘",
  },
  fr: {
    name: "Cache LRU",
    meaning: "Si le cache est plein, on retire l’entrée dont la dernière utilisation est la plus ancienne.",
    prompt: "En {target} actualise l’ordre à chaque accès et évince le moins récent seulement à pleine capacité.",
    task: "Simule un cache LRU vide de deux places avec [1,2,1,3] et renvoie les clés de l’usage le plus ancien au plus récent",
  },
  tags: "C++ Rust Python Go cache eviction replacement memory",
  related: ['hash-map', 'memoization'],
  demo: () => {
    const cache = new Set()
    for (const key of [1, 2, 1, 3]) {
      cache.delete(key)
      cache.add(key)
      if (cache.size > 2) cache.delete(cache.values().next().value)
    }
    return [...cache]
  },
  expected: [1, 3],
} satisfies WordDefinition
