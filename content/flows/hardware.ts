import type { Phase } from '../types'

export default [
  {
    core: ['schematic', 'voltage', 'current', 'ohms-law', 'pcb', 'power-budget'],
    title: ['Plan the circuit', '规划电路', '回路を設計する', 'Planificar el circuito', '회로 설계', 'Concevoir le circuit'],
    task: [
      'Sketch the circuit blocks and list the supply voltage and estimated power draw of each one.',
      '画出电路框图，列出各模块需要的供电电压和预计功耗。',
      '回路のブロック図を描き、各部に必要な電源電圧と消費電力の見積もりをまとめます。',
      'Dibuja los bloques del circuito y anota la tensión de alimentación y el consumo estimado de cada uno.',
      '회로 블록도를 그리고 각 모듈에 필요한 공급 전압과 예상 소비 전력을 적으세요.',
      'Dessine les blocs du circuit et note la tension d’alimentation et la puissance estimée de chacun.',
    ],
  },
  {
    core: ['sampling-rate', 'adc', 'signal-noise', 'bit-depth', 'low-pass-filter', 'button-debouncing'],
    title: ['Capture input signals', '采集输入信号', '入力信号を取り込む', 'Captar señales', '입력 신호 수집', 'Acquérir les signaux'],
    task: [
      'Sample a known test signal and plot the readings before and after filtering to check for noise.',
      '采集一段已知的测试信号，画出滤波前后的波形，检查噪声变化。',
      '既知のテスト信号を取り込み、フィルター処理前後の波形を描いてノイズの変化を調べます。',
      'Toma muestras de una señal conocida y compara las gráficas antes y después del filtrado para evaluar el ruido.',
      '알고 있는 시험 신호를 샘플링하고 필터링 전후의 파형을 그려 잡음의 변화를 확인하세요.',
      'Échantillonne un signal connu et trace les courbes avant et après filtrage pour comparer le bruit.',
    ],
  },
  {
    core: ['gpio', 'i2c', 'spi', 'uart', 'interrupt', 'baud-rate'],
    title: ['Connect peripherals', '连接外设', '周辺機器をつなぐ', 'Conectar periféricos', '주변 장치 연결', 'Connecter les périphériques'],
    task: [
      'Choose an interface, send test data and log the bytes sent and received side by side.',
      '选择通信接口并发送测试数据，把收发两端的字节并排列出核对。',
      '通信方式を選んでテストデータを送り、送信と受信のバイト列を並べて記録します。',
      'Elige una interfaz, envía datos de prueba y registra en paralelo los bytes enviados y recibidos.',
      '통신 인터페이스를 선택해 시험 데이터를 보내고 송신 바이트와 수신 바이트를 나란히 기록하세요.',
      'Choisis une interface, envoie des données de test et note côte à côte les octets émis et reçus.',
    ],
  },
  {
    core: ['finite-state-machine', 'pwm', 'duty-cycle', 'logic-gate', 'pid-controller', 'dac'],
    title: ['Build control logic', '实现控制逻辑', '制御ロジックを組む', 'Crear la lógica', '제어 로직 구현', 'Programmer la commande'],
    task: [
      'Draw the state transitions and simulate each input to check the corresponding output waveform.',
      '画出状态转换图，逐一模拟不同输入，核对相应的输出波形。',
      '状態遷移図を描き、入力を一つずつシミュレートして対応する出力波形を確認します。',
      'Dibuja las transiciones de estado y simula cada entrada para comprobar la forma de onda de salida.',
      '상태 전이도를 그리고 각 입력을 시뮬레이션해 해당 출력 파형을 확인하세요.',
      'Dessine les transitions entre les états et simule chaque entrée pour vérifier le signal de sortie correspondant.',
    ],
  },
  {
    core: ['timing-diagram', 'clock-frequency', 'response-time', 'critical-path', 'setup-time', 'hold-time'],
    title: ['Verify timing', '验收响应时序', 'タイミングを検証する', 'Verificar los tiempos', '타이밍 검증', 'Vérifier les délais'],
    task: [
      'Measure the slowest response under load and submit a test report comparing it with the deadline.',
      '测出高负载下的最长响应时间，对照规定时限提交测试报告。',
      '高負荷時の最長応答時間を測り、規定の時間内に収まるかを試験報告書にまとめます。',
      'Mide el mayor tiempo de respuesta bajo carga y entrega un informe que lo compare con el plazo previsto.',
      '부하가 클 때의 최장 응답 시간을 측정하고 허용 시간과 비교한 시험 보고서를 제출하세요.',
      'Mesure le temps de réponse maximal en charge et remets un rapport qui le compare au délai prévu.',
    ],
  },
] satisfies Phase[]
