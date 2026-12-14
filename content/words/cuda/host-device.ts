import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Host & Device",
    meaning: "The host runs CPU code and dispatches work to a device such as a GPU.",
    prompt: "Our {target} image pipeline copies every intermediate frame back to the host. Which stages can stay on the device until export? Show where transfers remain.",
    task: "parse → upload → add → verify",
  },
  zh: {
    name: "主机与设备",
    meaning: "主机端由 CPU 运行，设备端由 GPU 等加速器执行并行任务。",
    prompt: "我们的 {target} 图像处理每做一步就把整帧传回主机。哪些步骤能一直留在 GPU 上做到导出？标出还必须传输的地方。",
    task: "parse → upload → add → verify",
  },
  ja: {
    name: "ホストとデバイス",
    meaning: "CPU 側がホストで、並列計算を受け持つ GPU などがデバイスです。",
    prompt: "{target} の画像処理で毎回フレームがホストに戻ります。出力まで GPU に残せる処理と必要な転送を示してください。",
    task: "parse → upload → add → verify",
  },
  es: {
    name: "Host y dispositivo",
    meaning: "La CPU dirige el trabajo y la GPU ejecuta la parte paralela.",
    prompt: "El flujo de imágenes en {target} devuelve cada fotograma al host tras cada paso. ¿Qué puede quedarse en la GPU hasta exportar? Marca las transferencias necesarias.",
    task: "parse → upload → add → verify",
  },
  ko: {
    name: "호스트와 디바이스",
    meaning: "CPU 쪽 호스트가 GPU 같은 디바이스에 계산을 맡겨요.",
    prompt: "{target} 영상 처리에서 단계마다 프레임을 호스트로 되돌려요. 내보낼 때까지 GPU에 둘 작업과 꼭 필요한 전송을 짚어 주세요.",
    task: "parse → upload → add → verify",
  },
  fr: {
    name: "Hôte et périphérique",
    meaning: "Le CPU pilote le calcul et confie le travail parallèle au GPU.",
    prompt: "Notre chaîne d’images en {target} rapatrie chaque image à chaque étape. Que peut-on laisser sur GPU jusqu’à l’export ? Repère les transferts indispensables.",
    task: "parse → upload → add → verify",
  },
  tags: "cuda c++ nvidia gpu cpu gpu 主机 设备 h2d d2h offload",
  related: ['cuda-toolkit', 'nvcc', 'compute-capability'],
  demo: () => {
    const jobs = ['parse', 'upload', 'add', 'verify']
    return jobs.map(job => job === 'add' ? 'GPU' : job === 'upload' ? 'CPU→GPU' : 'CPU')
  },
  expected: ['CPU', 'CPU→GPU', 'GPU', 'CPU'],
} satisfies WordDefinition
