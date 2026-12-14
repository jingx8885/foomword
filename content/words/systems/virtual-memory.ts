import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 8,
  order: 13,
  en: {
    name: "Virtual Memory",
    meaning: "Each process uses addresses in its own space. The system maps these addresses to physical memory.",
    prompt: "Add page-number and in-page offset columns to the {target} memory trace. Use the configured page size and test an exact boundary.",
    task: "Split virtual address 9000 into a zero-based page number and byte offset using 4096-byte pages",
  },
  zh: {
    name: "虚拟内存",
    meaning: "每个进程使用自己的地址空间，由系统将虚拟地址映射到物理内存。",
    prompt: "给 {target} 内存记录加虚拟页号和页内偏移。页大小从配置读取，检查恰好跨页时偏移是否归零。",
    task: "页大小为 4096 字节，将虚拟地址 9000 拆为从 0 开始的页号和页内字节偏移",
  },
  ja: {
    name: "仮想メモリ",
    meaning: "各プロセスのアドレス空間をシステムが物理メモリに対応付けます。",
    prompt: "{target} の記録に仮想ページ番号とオフセットを追加し境界で 0 に戻るか試してください。",
    task: "4096 バイトのページで仮想アドレス 9000 を 0 始まりのページ番号とバイト位置に分けて",
  },
  es: {
    name: "Memoria virtual",
    meaning: "El sistema traduce las direcciones propias de cada proceso a memoria física.",
    prompt: "En {target} separa página virtual y desplazamiento según el tamaño configurado y prueba el límite.",
    task: "Divide la dirección virtual 9000 en página desde 0 y desplazamiento en bytes con páginas de 4096 bytes",
  },
  ko: {
    name: "가상 메모리",
    meaning: "시스템이 프로세스마다 고유한 주소 공간을 물리 메모리에 연결합니다.",
    prompt: "{target} 추적에 가상 페이지와 오프셋을 추가하고 경계에서 0인지 확인해 주세요.",
    task: "페이지 크기 4096바이트로 가상 주소 9000을 0부터 센 페이지 번호와 바이트 오프셋으로 나눠 줘",
  },
  fr: {
    name: "Mémoire virtuelle",
    meaning: "Le système associe les adresses propres à chaque processus à la mémoire physique.",
    prompt: "Ajoute page virtuelle et décalage en {target} et teste la limite avec la taille configurée.",
    task: "Décompose l’adresse virtuelle 9000 en numéro de page depuis 0 et décalage en octets pour des pages de 4096 octets",
  },
  tags: "OS Linux kernel MMU C Rust paging address space",
  related: ['page-table', 'page-fault', 'copy-on-write'],
  demo: () => {
    const address = 9000
    const size = 4096
    return [Math.floor(address / size), address % size]
  },
  expected: [2, 808],
} satisfies WordDefinition
