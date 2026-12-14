import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 9,
  order: 14,
  en: {
    name: "Page Table",
    meaning: "A table records how virtual pages map to physical frames and what access is allowed.",
    prompt: "The {target} OS simulator translates pages incorrectly. Look up the frame in the page table, preserve the offset and mark unmapped pages.",
    task: "Translate virtual address 37 with 16-byte pages mapped to frames [4,7,1] in page order starting at page 0",
  },
  zh: {
    name: "页表",
    meaning: "记录虚拟页与物理页框的映射关系及访问权限。",
    prompt: "{target} 操作系统模拟器地址换算有误。页表查出页框后保留原偏移，未映射页单独标记。",
    task: "页大小为 16 字节，从页 0 开始依次映射到页框 [4,7,1]，求虚拟地址 37 对应的物理地址",
  },
  ja: {
    name: "ページテーブル",
    meaning: "仮想ページに対応する物理フレームとアクセス権を記録します。",
    prompt: "{target} の教材でページ表からフレームを引き、ずれを保ち未対応を示してください。",
    task: "16 バイトのページ 0 から順にフレーム [4,7,1] を割り当て、仮想アドレス 37 を物理アドレスに変換して",
  },
  es: {
    name: "Tabla de páginas",
    meaning: "Registra los marcos físicos y permisos de cada página virtual.",
    prompt: "En el simulador en {target} busca el marco en la tabla, conserva el desplazamiento y marca páginas sin asignar.",
    task: "Traduce la dirección virtual 37 con páginas de 16 bytes asignadas a los marcos [4,7,1] desde la página 0",
  },
  ko: {
    name: "페이지 테이블",
    meaning: "가상 페이지에 대응하는 물리 프레임과 접근 권한을 기록합니다.",
    prompt: "{target} 시뮬레이터에서 페이지 테이블로 프레임을 찾고 오프셋을 유지해 주세요.",
    task: "16바이트 페이지 0부터 프레임 [4,7,1]에 연결했을 때 가상 주소 37을 물리 주소로 바꿔 줘",
  },
  fr: {
    name: "Table des pages",
    meaning: "Elle associe les pages virtuelles aux cadres physiques et indique les droits d’accès.",
    prompt: "Dans le simulateur en {target}, consulte la table des pages et conserve le décalage en signalant les absences.",
    task: "Traduis l’adresse virtuelle 37 avec des pages de 16 octets associées aux cadres [4,7,1] depuis la page 0",
  },
  tags: "OS Linux kernel C MMU virtual memory page frame",
  related: ['virtual-memory', 'page-fault', 'copy-on-write'],
  demo: () => {
    const frames = [4, 7, 1]
    const page = Math.floor(37 / 16)
    const offset = 37 % 16
    return frames[page] * 16 + offset
  },
  expected: 21,
} satisfies WordDefinition
