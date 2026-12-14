import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 7,
  order: 39,
  en: {
    name: "Graceful Degradation",
    meaning: "Keep core features usable when an optional service or browser capability is unavailable.",
    prompt: "The {target} store page goes blank when maps fail. Keep the address and copy button available and isolate retries to the map panel.",
    task: "Use an interactive map when available and otherwise display \"12 Oak St\". Simulate a map service failure and return what the user sees",
  },
  zh: {
    name: "优雅降级",
    meaning: "可选服务或浏览器能力不可用时，保留核心功能。",
    prompt: "{target} 门店页地图加载失败就整页空白。地址和复制按钮要照常可用，重试只刷新地图区域。",
    task: "地图可用时显示交互地图，不可用时显示 \"12 Oak St\"。模拟地图服务失败并返回用户看到的内容",
  },
  ja: {
    name: "グレースフルデグラデーション",
    meaning: "任意のサービスやブラウザー機能が使えなくても基本機能を維持します。",
    prompt: "{target} で地図が失敗しても住所とコピーを残し、地図だけ再試行してください。",
    task: "通常は操作できる地図を表示し、使えなければ \"12 Oak St\" を表示する。地図サービスの停止を模擬し、表示内容を返す",
  },
  es: {
    name: "Degradación gradual",
    meaning: "Mantiene las funciones esenciales aunque falle un servicio o una función opcional.",
    prompt: "En {target} conserva dirección y copia si falla el mapa y reintenta solo ese panel.",
    task: "Muestra un mapa interactivo si está disponible o \"12 Oak St\" si falla. Simula el fallo y devuelve lo que ve el usuario",
  },
  ko: {
    name: "점진적 기능 저하",
    meaning: "선택적 서비스나 브라우저 기능을 쓸 수 없어도 핵심 기능을 유지합니다.",
    prompt: "{target} 지도 오류에도 주소와 복사를 유지하고 지도만 재시도해 주세요.",
    task: "평소에는 대화형 지도를 표시하고 불가능하면 \"12 Oak St\"를 보여 줘. 지도 서비스가 실패하면 보이는 내용을 반환해 줘",
  },
  fr: {
    name: "Dégradation élégante",
    meaning: "Préserve les fonctions essentielles si un service ou une fonction facultative manque.",
    prompt: "En {target} garde l’adresse et la copie si la carte échoue et relance seulement ce panneau.",
    task: "Affiche une carte interactive si possible et \"12 Oak St\" sinon. Simule une panne de la carte et renvoie ce que voit l’utilisateur",
  },
  tags: "UX JavaScript CSS browser fallback resilience frontend",
  related: ['idempotency', 'exponential-backoff', 'error-handling'],
  demo: () => {
    const mapAvailable = false
    const address = '12 Oak St'
    return mapAvailable ? 'Interactive map' : address
  },
  expected: '12 Oak St',
} satisfies WordDefinition
