import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 8,
  order: 13,
  en: {
    name: "Virtual Memory",
    meaning: "Each process uses addresses in its own space. The system maps these addresses to physical memory.",
    task: "Split virtual address 9000 into a zero-based page number and byte offset using 4096-byte pages",
  },
  zh: {
    name: "虚拟内存",
    meaning: "每个进程使用自己的地址空间，由系统将虚拟地址映射到物理内存。",
    task: "页大小为 4096 字节，将虚拟地址 9000 拆为从 0 开始的页号和页内字节偏移",
  },
  ja: {
    name: "仮想メモリ",
    meaning: "各プロセスのアドレス空間をシステムが物理メモリに対応付けます。",
    task: "4096 バイトのページで仮想アドレス 9000 を 0 始まりのページ番号とバイト位置に分けて",
  },
  es: {
    name: "Memoria virtual",
    meaning: "El sistema traduce las direcciones propias de cada proceso a memoria física.",
    task: "Divide la dirección virtual 9000 en página desde 0 y desplazamiento en bytes con páginas de 4096 bytes",
  },
  ko: {
    name: "가상 메모리",
    meaning: "시스템이 프로세스마다 고유한 주소 공간을 물리 메모리에 연결합니다.",
    task: "페이지 크기 4096바이트로 가상 주소 9000을 0부터 센 페이지 번호와 바이트 오프셋으로 나눠 줘",
  },
  fr: {
    name: "Mémoire virtuelle",
    meaning: "Le système associe les adresses propres à chaque processus à la mémoire physique.",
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
