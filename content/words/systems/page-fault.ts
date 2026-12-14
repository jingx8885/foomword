import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 10,
  order: 15,
  en: {
    name: "Page Fault",
    meaning: "When an address cannot be accessed with its current mapping, the processor asks the OS to handle it.",
    prompt: "The {target} paging simulator counts repeated hits as faults. Count only accesses to nonresident pages and update residency immediately after loading.",
    task: "Start with page 1 resident and count faults for [1,2,2,3,1] if each missing page is loaded and never evicted",
  },
  zh: {
    name: "缺页异常",
    meaning: "当前映射无法满足访问请求时，处理器触发异常，交由操作系统处理。",
    prompt: "{target} 分页模拟器把连续命中也算缺页了。只有访问未驻留页才计数，加载完立即更新驻留集合。",
    task: "初始只有页 1 驻留，依次访问 [1,2,2,3,1]，缺页时加载且不淘汰，返回缺页次数",
  },
  ja: {
    name: "ページフォールト",
    meaning: "現在のマッピングでアクセスできないとき、CPU が OS に処理を求めます。",
    prompt: "{target} で未常駐ページだけ数え、読込後は常駐集合を更新してください。",
    task: "ページ 1 のみ常駐し、不在なら読み込んで保持するとき、[1,2,2,3,1] のページフォールト数を求めて",
  },
  es: {
    name: "Fallo de página",
    meaning: "Si el mapeo actual no permite un acceso, el procesador pide al sistema que lo gestione.",
    prompt: "En {target} cuenta solo páginas ausentes y actualiza el conjunto residente al cargar.",
    task: "Con solo la página 1 residente, cuenta los fallos en [1,2,2,3,1] cargando las ausentes sin expulsar ninguna",
  },
  ko: {
    name: "페이지 폴트",
    meaning: "현재 매핑으로 접근할 수 없으면 CPU가 운영체제에 처리를 요청합니다.",
    prompt: "{target}에서 비상주 접근만 세고 로드 직후 상주 집합을 갱신해 주세요.",
    task: "페이지 1만 있는 상태로 [1,2,2,3,1]에 접근하고 없는 페이지를 불러와 계속 유지할 때 폴트 수를 구해 줘",
  },
  fr: {
    name: "Défaut de page",
    meaning: "Si l’association actuelle ne permet pas un accès, le processeur demande au système de le traiter.",
    prompt: "En {target} compte seulement les pages absentes et actualise les pages résidentes dès le chargement.",
    task: "Avec la seule page 1 présente, compte les défauts pour [1,2,2,3,1] en chargeant les pages absentes sans éviction",
  },
  tags: "OS Linux C virtual memory demand paging exception",
  related: ['virtual-memory', 'page-table', 'copy-on-write'],
  demo: () => {
    const resident = new Set([1])
    let faults = 0
    for (const page of [1, 2, 2, 3, 1]) {
      if (!resident.has(page)) {
        faults++
        resident.add(page)
      }
    }
    return faults
  },
  expected: 2,
} satisfies WordDefinition
