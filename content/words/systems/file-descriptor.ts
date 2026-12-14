import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 2,
  order: 33,
  en: {
    name: "File Descriptor",
    meaning: "A small integer lets a process refer to an open file, socket or pipe.",
    prompt: "Opening many documents exhausts descriptors in {target}. Log descriptor allocation and close paths and verify the count returns to baseline after each batch.",
    task: "Simulate opening a file with descriptors [0,1,2,4] in use. Return the lowest free nonnegative descriptor",
  },
  zh: {
    name: "文件描述符",
    meaning: "进程用一个小整数指代已打开的文件、套接字或管道。",
    prompt: "{target} 连续打开文档后文件描述符耗尽。记录每次分配和关闭，检查每批结束时数量有没有回落。",
    task: "已有描述符 [0,1,2,4] 正在使用，模拟打开文件并返回未占用的最小非负描述符",
  },
  ja: {
    name: "ファイル記述子",
    meaning: "小さな整数で開いたファイル、ソケット、パイプを参照します。",
    prompt: "{target} の記述子の取得と解放を記録し各バッチ後の数を確認してください。",
    task: "記述子 [0,1,2,4] を使用中にファイルを開き、未使用で最小の非負の記述子を返して",
  },
  es: {
    name: "Descriptor de archivo",
    meaning: "Un entero pequeño identifica un archivo, socket o tubería abiertos en un proceso.",
    prompt: "Registra en {target} aperturas y cierres de descriptores y controla el total tras cada lote.",
    task: "Simula abrir un archivo con [0,1,2,4] ocupados y devuelve el descriptor libre no negativo más pequeño",
  },
  ko: {
    name: "파일 디스크립터",
    meaning: "작은 정수로 프로세스에서 열어 둔 파일이나 소켓, 파이프를 가리킵니다.",
    prompt: "{target} 파일 디스크립터 할당과 닫기를 기록하고 배치 뒤 개수를 확인해 주세요.",
    task: "기술자 [0,1,2,4]를 사용 중일 때 파일 열기를 모사해 비어 있는 최소 음이 아닌 기술자를 반환해 줘",
  },
  fr: {
    name: "Descripteur de fichier",
    meaning: "Un petit entier désigne un fichier, une socket ou un tube ouvert par un processus.",
    prompt: "En {target} trace ouvertures et fermetures des descripteurs puis vérifie le total après chaque lot.",
    task: "Simule l’ouverture d’un fichier avec [0,1,2,4] occupés et renvoie le plus petit descripteur libre non négatif",
  },
  tags: "Linux Unix POSIX C Rust fd open socket I/O",
  related: ['system-call', 'pipe', 'non-blocking-i-o'],
  demo: () => {
    const used = new Set([0, 1, 2, 4])
    let descriptor = 0
    while (used.has(descriptor)) descriptor++
    return descriptor
  },
  expected: 3,
} satisfies WordDefinition
