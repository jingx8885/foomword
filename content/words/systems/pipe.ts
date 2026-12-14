import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 4,
  order: 34,
  en: {
    name: "Pipe",
    meaning: "A one-way byte stream lets one process send data for another process to read.",
    prompt: "Our {target} pipe consumer drops unread bytes. Read in small chunks and verify the remaining bytes arrive in FIFO order without duplication.",
    task: "Simulate writing bytes [65,66,67] into a pipe. Read the first two and return both the read bytes and the remaining bytes",
  },
  zh: {
    name: "管道",
    meaning: "单向字节流让一个进程写入数据，另一个进程按顺序读取。",
    prompt: "{target} 管道消费者小块读取时丢了剩余字节。分多次读，确认没读完的内容仍按先入先出返回且不重复。",
    task: "模拟将 [65,66,67] 写入管道，读取前两个字节，依次返回读出的字节和剩余字节",
  },
  ja: {
    name: "パイプ",
    meaning: "一方向のバイト列を一方のプロセスが書き、別のプロセスが読みます。",
    prompt: "{target} のパイプを小分けに読み残りが順番通り届くか確認してください。",
    task: "パイプに [65,66,67] を書き、先頭 2 バイトを読んで、読み出したバイトと残りを返して",
  },
  es: {
    name: "Tubería",
    meaning: "Un flujo de bytes unidireccional permite enviar datos entre procesos.",
    prompt: "Lee la tubería en {target} por partes y comprueba orden FIFO sin pérdidas ni duplicados.",
    task: "Escribe [65,66,67] en una tubería, lee los dos primeros bytes y devuelve los leídos y los restantes",
  },
  ko: {
    name: "파이프",
    meaning: "단방향 바이트 스트림을 통해 한 프로세스가 쓰고 다른 프로세스가 읽습니다.",
    prompt: "{target} 파이프를 작게 나눠 읽고 손실과 중복 없이 FIFO인지 확인해 주세요.",
    task: "파이프에 [65,66,67]을 쓰고 처음 두 바이트를 읽은 후 읽은 바이트와 남은 바이트를 반환해 줘",
  },
  fr: {
    name: "Tube",
    meaning: "Un flux d’octets unidirectionnel transmet des données d’un processus à un autre.",
    prompt: "En {target} lis le tube par morceaux et vérifie l’ordre sans pertes ni doublons.",
    task: "Écris [65,66,67] dans un tube, lis les deux premiers octets et renvoie les octets lus et les octets restants",
  },
  tags: "Linux Unix POSIX C Rust Bash shell IPC stream",
  related: ['ring-buffer', 'queue', 'system-call', 'file-descriptor', 'non-blocking-i-o'],
  demo: () => {
    const pipe = []
    pipe.push(65, 66, 67)
    const read = pipe.splice(0, 2)
    return [read, pipe]
  },
  expected: [[65, 66], [67]],
} satisfies WordDefinition
