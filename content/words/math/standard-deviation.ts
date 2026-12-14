import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 22,
  en: {
    name: "Standard Deviation",
    meaning: "The square root of variance expresses spread in the same units as the data.",
    prompt: "Audio cuts out even when average packet delay looks fine. Add a per-minute standard deviation in milliseconds to our {target} network report and mark windows with no packets as missing.",
    task: "Find the population standard deviation of packet delays [6,10,6,10] ms",
  },
  zh: {
    name: "标准差",
    meaning: "方差开平方后得到标准差，用原数据的单位描述波动大小。",
    prompt: "平均延迟看着正常，语音还是会断。给 {target} 网络报表加上每分钟包延迟的标准差，单位用毫秒，没收到包的时间段标成缺数据。",
    task: "计算数据包延迟 [6,10,6,10] 毫秒的总体标准差",
  },
  ja: {
    name: "標準偏差",
    meaning: "分散の平方根を取り、元のデータと同じ単位でばらつきを表します。",
    prompt: "平均遅延は正常でも音声が途切れます。{target} の通信レポートに 1 分ごとのパケット遅延の標準偏差をミリ秒で追加し、受信なしの区間は欠測にしてください。",
    task: "パケット遅延 [6,10,6,10] ms の母標準偏差を求めて",
  },
  es: {
    name: "Desviación estándar",
    meaning: "La raíz cuadrada de la varianza mide la dispersión en las mismas unidades que los datos.",
    prompt: "El audio se corta pese a una latencia media normal. Añade al informe en {target} la desviación estándar por minuto en milisegundos y marca los intervalos sin paquetes como ausentes.",
    task: "Calcula la desviación estándar poblacional de los retardos de paquetes [6,10,6,10] ms",
  },
  ko: {
    name: "표준편차",
    meaning: "분산의 제곱근으로, 데이터와 같은 단위로 흩어진 정도를 표현합니다.",
    prompt: "평균 지연은 정상인데 음성이 끊겨요. {target} 보고서에 분당 패킷 지연의 표준편차를 밀리초로 표시하고 수신이 없는 구간은 결측 처리해 주세요.",
    task: "패킷 지연 [6,10,6,10] ms의 모표준편차를 구해 줘",
  },
  fr: {
    name: "Écart type",
    meaning: "La racine carrée de la variance donne une dispersion dans l’unité des données.",
    prompt: "Le son coupe malgré un délai moyen normal. Ajoute au rapport en {target} l’écart type des délais par minute en millisecondes et marque les périodes sans paquet comme manquantes.",
    task: "Calcule l’écart type de la population des délais de paquets [6,10,6,10] ms",
  },
  tags: "Python NumPy SQL R statistics stddev sigma",
  related: ['arithmetic-mean', 'median', 'variance', 'z-score', 'normal-distribution'],
  demo: () => {
    const data = [6, 10, 6, 10]
    const mean = data.reduce((sum, value) => sum + value, 0) / data.length
    const variance = data.reduce((sum, value) => sum + (value - mean) ** 2, 0) / data.length
    return Math.sqrt(variance)
  },
  expected: 2,
} satisfies WordDefinition
