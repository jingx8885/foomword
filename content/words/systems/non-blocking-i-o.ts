import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 5,
  order: 35,
  en: {
    name: "Non-blocking I/O",
    meaning: "An operation returns promptly when no data is available so other work can continue.",
    prompt: "The {target} event loop treats EAGAIN as EOF. Keep the open pipe registered for readiness and distinguish a closed writer from temporary lack of data.",
    task: "Simulate a non-blocking read on an empty open pipe, returning \"EAGAIN\" if empty. Add byte 7, retry and return both results",
  },
  zh: {
    name: "非阻塞输入输出",
    meaning: "操作在没有可用数据时立即返回，让程序继续处理其他任务。",
    prompt: "{target} 事件循环把 EAGAIN 当成了文件结束。暂时没数据就继续等可读通知，和写端关闭分开处理。",
    task: "模拟从空的开放管道非阻塞读取，无数据时返回 \"EAGAIN\"。写入字节 7 后重试，返回两次读取结果",
  },
  ja: {
    name: "ノンブロッキングI/O",
    meaning: "データがないときもすぐ制御を返して他の処理を進めます。",
    prompt: "{target} で EAGAIN と EOF を分け、データ待ちなら読取通知を維持してください。",
    task: "開いた空のパイプでノンブロッキング読み込みを行い、空なら \"EAGAIN\" とする。バイト 7 を追加して再試行し、両方の結果を返して",
  },
  es: {
    name: "E/S no bloqueante",
    meaning: "Si no hay datos, devuelve el control de inmediato para poder continuar otras tareas.",
    prompt: "Distingue EAGAIN de EOF en {target} y espera disponibilidad sin cerrar la tubería.",
    task: "Simula una lectura no bloqueante en una tubería abierta vacía con \"EAGAIN\" si está vacía. Añade el byte 7, reintenta y devuelve ambos resultados",
  },
  ko: {
    name: "논블로킹 입출력",
    meaning: "데이터가 없어도 즉시 반환해 다른 작업을 진행할 수 있습니다.",
    prompt: "{target}에서 EAGAIN과 EOF를 구분해 일시적으로 비면 읽기 알림을 기다려 주세요.",
    task: "열린 빈 파이프를 논블로킹으로 읽고 비었으면 \"EAGAIN\"을 돌려줘. 바이트 7을 넣고 다시 읽어 두 결과를 반환해 줘",
  },
  fr: {
    name: "E/S non bloquantes",
    meaning: "L’opération rend rapidement la main en l’absence de données pour laisser avancer les autres tâches.",
    prompt: "En {target} distingue EAGAIN de EOF et garde l’attente de lecture si le tube est vide.",
    task: "Simule une lecture non bloquante sur un tube ouvert vide avec \"EAGAIN\" si vide. Ajoute l’octet 7, réessaie et renvoie les deux résultats",
  },
  tags: "Linux POSIX Unix C Go Rust socket async I/O epoll",
  related: ['async-await', 'event-loop', 'streaming', 'system-call', 'file-descriptor', 'pipe'],
  demo: () => {
    const pipe = new Array()
    const read = () => pipe.length ? pipe.shift() : 'EAGAIN'
    const first = read()
    pipe.push(7)
    return [first, read()]
  },
  expected: ['EAGAIN', 7],
} satisfies WordDefinition
