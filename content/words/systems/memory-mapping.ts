import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 7,
  order: 36,
  en: {
    name: "Memory Mapping",
    meaning: "Map a file region into a process’s address space to access its bytes through memory operations.",
    prompt: "The {target} file editor copies large documents on every edit. Use a shared mapping for the changed region and verify the backing bytes after flushing.",
    task: "Model a shared file mapping with bytes [4,5,6,7]. Map the final two bytes, write 9 at view offset 0 and return all file bytes",
  },
  zh: {
    name: "内存映射",
    meaning: "将一段文件映射到进程地址空间，通过内存读写访问其中的字节。",
    prompt: "{target} 大文件编辑器每次都复制整份文件。只映射需要修改的区域，刷新后核对底层字节是否同步更新。",
    task: "用字节 [4,5,6,7] 模拟共享文件映射，映射末尾两个字节，在视图偏移 0 处写 9，返回全部文件字节",
  },
  ja: {
    name: "メモリマッピング",
    meaning: "ファイルの一部をプロセスのアドレス空間に割り当て、メモリ操作で読み書きします。",
    prompt: "{target} で編集範囲を共有マップしフラッシュ後のファイルを確認してください。",
    task: "ファイル [4,5,6,7] の末尾 2 バイトを共有マップし、ビューの位置 0 に 9 を書いてファイル全体のバイトを返して",
  },
  es: {
    name: "Mapeo de memoria",
    meaning: "Asocia parte de un archivo al espacio de direcciones de un proceso para acceder mediante operaciones de memoria.",
    prompt: "Mapea en {target} la región editada en modo compartido y verifica los bytes tras sincronizar.",
    task: "Mapea de forma compartida los últimos dos bytes de [4,5,6,7], escribe 9 en la posición 0 de la vista y devuelve todos los bytes del archivo",
  },
  ko: {
    name: "메모리 매핑",
    meaning: "파일 영역을 프로세스의 주소 공간에 연결해 메모리 연산으로 접근합니다.",
    prompt: "{target}에서 편집 영역을 공유 매핑하고 플러시 후 실제 바이트를 확인해 주세요.",
    task: "파일 [4,5,6,7]의 마지막 두 바이트를 공유 매핑하고 뷰 오프셋 0에 9를 쓴 뒤 전체 파일 바이트를 반환해 줘",
  },
  fr: {
    name: "Projection en mémoire",
    meaning: "Une région de fichier est associée à l’espace d’adressage du processus pour y accéder en mémoire.",
    prompt: "En {target} mappe la région modifiée en partage et vérifie les octets après synchronisation.",
    task: "Mappe en partage les deux derniers octets du fichier [4,5,6,7], écris 9 au décalage 0 de la vue et renvoie tous les octets du fichier",
  },
  tags: "Linux POSIX mmap C C++ Rust virtual memory file I/O",
  related: ['pointer', 'stack', 'heap', 'zero-copy', 'memory-mapped-i-o', 'dma'],
  demo: () => {
    const file = new Uint8Array([4, 5, 6, 7])
    const view = file.subarray(2)
    view[0] = 9
    return [...file]
  },
  expected: [4, 5, 9, 7],
} satisfies WordDefinition
