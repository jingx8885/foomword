import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 32,
  en: {
    name: "System Call",
    meaning: "A program requests a service from the kernel, such as writing bytes to a file.",
    task: "Model a successful write system call for ASCII \"hello\" to standard output and return the number of bytes accepted",
  },
  zh: {
    name: "系统调用",
    meaning: "程序通过系统调用向内核请求服务，例如将字节写入文件。",
    task: "模拟通过 write 系统调用将 ASCII 文本 \"hello\" 全部写入标准输出，返回接收的字节数",
  },
  ja: {
    name: "システムコール",
    meaning: "ファイルへの書き込みなどをプログラムからカーネルに依頼します。",
    task: "ASCII の \"hello\" を標準出力に書くシステムコールの成功を模擬し、受理されたバイト数を返して",
  },
  es: {
    name: "Llamada al sistema",
    meaning: "Un programa pide al núcleo un servicio como escribir bytes en un archivo.",
    task: "Simula una llamada de escritura exitosa de \"hello\" en ASCII a la salida estándar y devuelve el número de bytes aceptados",
  },
  ko: {
    name: "시스템 호출",
    meaning: "프로그램이 파일 쓰기 같은 서비스를 커널에 요청합니다.",
    task: "ASCII \"hello\"를 표준 출력에 쓰는 시스템 호출이 성공한 경우를 모사해 수락된 바이트 수를 반환해 줘",
  },
  fr: {
    name: "Appel système",
    meaning: "Un programme demande un service au noyau, comme l’écriture dans un fichier.",
    task: "Simule un appel d’écriture réussi de \"hello\" en ASCII vers la sortie standard et renvoie le nombre d’octets acceptés",
  },
  tags: "Linux OS syscall kernel POSIX C Rust Unix I/O",
  related: ['file-descriptor', 'pipe', 'non-blocking-i-o'],
  demo: () => {
    function write(descriptor = 1, text = '') {
      if (descriptor !== 1) throw new Error('Expected stdout')
      return text.length
    }
    return write(1, 'hello')
  },
  expected: 5,
} satisfies WordDefinition
