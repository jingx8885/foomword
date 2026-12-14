import type { Project } from '../types'

export default {
  field: 'hardware',
  title: ['Dim an LED', '做一盏调光灯', 'LED を調光する', 'Regula un LED', 'LED 밝기 조절하기', 'Fais varier un éclairage LED'],
  goal: [
    'Turn a virtual knob and see how the LED’s pulse pattern, brightness and power use change together.',
    '转动模拟旋钮，观察 LED 的脉冲波形、亮度和功耗如何一起变化。',
    '仮想つまみを回して、LED のパルス波形、明るさ、消費電力の変化を確かめます。',
    'Gira el mando virtual y observa cómo cambian los pulsos, el brillo y el consumo del LED.',
    '가상 다이얼을 돌려 LED의 펄스 파형과 밝기, 소비 전력이 어떻게 달라지는지 확인합니다.',
    'Tourne le bouton virtuel pour observer les impulsions, la luminosité et la consommation de la LED.',
  ],
  control: ['Knob position', '旋钮位置', 'つまみの位置', 'Posición del mando', '다이얼 위치', 'Position du bouton'],
  cases: [
    { label: '50%', expected: ['2.00 V → 128', '126 130 128 → 128', '4/8 → 50%', '1 kHz · 11110000', 'LED 50% · 20 mW'] },
    { label: '25%', expected: ['1.00 V → 64', '62 66 64 → 64', '2/8 → 25%', '1 kHz · 11000000', 'LED 25% · 10 mW'] },
    { label: '75%', expected: ['3.00 V → 192', '190 194 192 → 192', '6/8 → 75%', '1 kHz · 11111100', 'LED 75% · 30 mW'] },
  ],
  steps: [
    {
      title: ['Read the knob', '读取旋钮', 'つまみを読む', 'Lee el mando', '다이얼 읽기', 'Lis le bouton'],
      task: [
        'Set a linear 4 V knob to {input}. Show its voltage and 8-bit ADC code using 256 equal bins.',
        '将 4 V 线性旋钮调至 {input}，显示电压和按 256 等份得到的 8 位 ADC 编码。',
        '4 V のリニアつまみを {input} にして、電圧と 256 等分した 8 ビット ADC の値を表示して。',
        'Pon el mando lineal de 4 V al {input}. Muestra el voltaje y el código ADC de 8 bits con 256 intervalos iguales.',
        '4 V 선형 다이얼을 {input}로 돌려 전압과 256등분한 8비트 ADC 코드를 표시해 줘.',
        'Règle le bouton linéaire de 4 V à {input}. Affiche la tension et le code du CAN 8 bits en 256 intervalles égaux.',
      ],
      terms: [
        ['voltage-divider', [
          'The knob divides 4 V so its position becomes a voltage the circuit can read.',
          '旋钮按位置分配 4 V 电压，让电路能读出旋转幅度。',
          'つまみで 4 V を分圧し、位置を回路が読み取れる電圧に変えます。',
          'El mando divide los 4 V para que el circuito lea su posición como una tensión.',
          '다이얼이 4 V를 나눠 회로가 읽을 수 있는 전압으로 위치를 나타냅니다.',
          'Le bouton divise les 4 V pour traduire sa position en tension mesurable.',
        ]],
        ['adc', [
          'The ADC turns that voltage into a whole number from 0 to 255 for the program.',
          'ADC 把电压变成程序能处理的整数，范围是 0 到 255。',
          'ADC が電圧をプログラムで扱える 0～255 の整数に変換します。',
          'El ADC convierte esa tensión en un entero entre 0 y 255 que el programa puede usar.',
          'ADC가 전압을 프로그램에서 쓸 수 있는 0~255 사이 정수로 바꿉니다.',
          'Le convertisseur donne au programme un entier de 0 à 255 à partir de cette tension.',
        ]],
      ],
    },
    {
      title: ['Smooth the readings', '平滑读数', '読み値をならす', 'Suaviza las lecturas', '측정값 다듬기', 'Lisse les mesures'],
      task: [
        'Simulate three readings 1 ms apart with offsets [−2, +2, 0] from the ADC code. Show them and their mean.',
        '每隔 1 ms 取样一次，给 ADC 编码依次加上 [−2, +2, 0] 的扰动，显示三次读数及均值。',
        '1 ms ごとに ADC の値に [−2, +2, 0] を順に加え、3 回の読み値と平均を表示して。',
        'Simula tres lecturas cada 1 ms sumando [−2, +2, 0] al código ADC. Muéstralas con su media.',
        '1 ms 간격으로 ADC 코드에 [−2, +2, 0]을 차례로 더해 세 측정값과 평균을 표시해 줘.',
        'Simule trois lectures à 1 ms d’intervalle en ajoutant [−2, +2, 0] au code. Affiche les lectures et leur moyenne.',
      ],
      terms: [
        ['sampling-rate', [
          'One reading per millisecond makes three samples cover the same time span at every knob position.',
          '每毫秒读一次，旋钮调到哪一档，三次采样覆盖的时间都相同。',
          '1 ミリ秒ごとに読むと、つまみの位置によらず 3 回の測定間隔がそろいます。',
          'Una lectura por milisegundo mantiene la misma separación entre muestras en todas las posiciones.',
          '1밀리초마다 읽으면 다이얼 위치가 달라도 세 측정값의 시간 간격이 일정합니다.',
          'Une lecture par milliseconde garde le même intervalle entre les mesures pour chaque position.',
        ]],
        ['fir-filter', [
          'Averaging three readings gives each one a weight of ⅓, so a brief spike has less effect.',
          '三个读数各占三分之一，偶尔一个读数偏高，对亮度的影响就小了。',
          '3 個の読み値をそれぞれ 3 分の 1 の重みで平均し、一時的な跳ね上がりを抑えます。',
          'Al promediar tres lecturas, cada una pesa un tercio y se reduce el efecto de un pico.',
          '세 값에 각각 3분의 1의 가중치를 주면 일시적으로 튄 값의 영향이 줄어듭니다.',
          'La moyenne attribue un tiers du poids à chaque mesure et atténue un pic passager.',
        ]],
      ],
    },
    {
      title: ['Set the on-time', '设定亮灯时长', '点灯時間を決める', 'Fija el tiempo encendido', '점등 시간 정하기', 'Règle la durée d’allumage'],
      task: [
        'Map the mean from 0–255 to 0–8 ticks. Round to the nearest tick and show the percentage on.',
        '把均值从 0–255 映射到 0–8 拍，四舍五入到整拍，显示亮灯拍数和所占百分比。',
        '平均値の範囲 0～255 を 0～8 拍に換算し、四捨五入した点灯拍数と割合を表示して。',
        'Convierte la media de 0–255 en 0–8 pulsos. Redondea al entero más cercano y muestra el porcentaje de encendido.',
        '0~255의 평균값을 0~8틱으로 변환한 뒤 정수로 반올림해 점등 틱 수와 비율을 표시해 줘.',
        'Ramène la moyenne de 0–255 à 0–8 tops. Arrondis au top le plus proche et affiche le pourcentage d’allumage.',
      ],
      terms: [
        ['bit-depth', [
          'An 8-bit reading tops out at 255. Dividing by 255 lets a full turn reach all eight ticks.',
          '8 位读数最大是 255，用它作分母，旋钮转到底才正好对应 8 拍全亮。',
          '8 ビットの最大値 255 で割ると、つまみを最大にしたとき 8 拍すべてが点灯します。',
          'El máximo de 8 bits es 255. Dividir por 255 permite llegar a los ocho pulsos al girar hasta el tope.',
          '8비트의 최댓값인 255로 나누면 다이얼을 끝까지 돌렸을 때 8틱 모두 켜집니다.',
          'Le maximum sur 8 bits est 255. Diviser par 255 permet d’allumer les huit tops en butée.',
        ]],
        ['duty-cycle', [
          'Dividing the lit ticks by eight gives the fraction of each cycle that the LED is on.',
          '亮灯拍数除以八，就知道一个周期里 LED 有多少时间是亮的。',
          '点灯する拍数を 8 で割ると、1 周期のうち LED が光る割合が分かります。',
          'Divide los pulsos encendidos entre ocho para saber qué parte del ciclo se ilumina el LED.',
          '켜진 틱 수를 8로 나누면 한 주기 중 LED가 켜진 시간의 비율을 알 수 있습니다.',
          'Diviser le nombre de tops allumés par huit donne la fraction du cycle où la LED brille.',
        ]],
      ],
    },
    {
      title: ['Make the pulses', '生成脉冲', 'パルスを作る', 'Genera los pulsos', '펄스 만들기', 'Génère les impulsions'],
      task: [
        'Divide 1 MHz by 125. Show the frequency of an eight-tick cycle and its bits, starting with the lit ticks.',
        '将 1 MHz 时钟 125 分频，每 8 拍为一周期，显示周期频率和亮灯在前的位串。',
        '1 MHz を 125 分周し、8 拍で 1 周期とした周波数と、点灯を先に並べたビット列を表示して。',
        'Divide 1 MHz entre 125. Muestra la frecuencia del ciclo de ocho pulsos y sus bits con los encendidos primero.',
        '1 MHz를 125분주해 8틱 주기의 주파수와 점등 비트가 앞에 오는 비트열을 표시해 줘.',
        'Divise 1 MHz par 125. Affiche la fréquence du cycle de huit tops et les bits, en commençant par les tops allumés.',
      ],
      terms: [
        ['timer-prescaler', [
          'The divider slows the timer to 8,000 ticks per second, enough for 1,000 eight-tick cycles.',
          '分频后定时器每秒走 8,000 拍，刚好能排出 1,000 个八拍周期。',
          '分周で 1 秒 8,000 拍に下げると、8 拍の周期を毎秒 1,000 回作れます。',
          'El divisor deja 8.000 pulsos por segundo, suficientes para 1.000 ciclos de ocho pulsos.',
          '타이머를 초당 8,000틱으로 낮추면 8틱 주기를 1초에 1,000번 만들 수 있습니다.',
          'Le prédiviseur donne 8 000 tops par seconde, soit 1 000 cycles de huit tops.',
        ]],
        ['pwm', [
          'Changing the number of leading ones adjusts the brightness while the cycle length stays fixed.',
          '改变开头连续的 1 的个数，就能在周期不变的情况下调节亮度。',
          '先頭に並べる 1 の数を変えると、周期を保ったまま明るさを調整できます。',
          'Variar el número de unos al inicio ajusta el brillo sin cambiar la duración del ciclo.',
          '앞부분의 연속된 1 개수를 바꾸면 주기 길이를 유지하면서 밝기를 조절할 수 있습니다.',
          'Le nombre de 1 au début règle la luminosité tout en gardant la même durée de cycle.',
        ]],
      ],
    },
    {
      title: ['Light the LED', '点亮调光灯', 'LED を点灯する', 'Enciende el LED', 'LED 켜기', 'Allume la LED'],
      task: [
        'Drive a virtual LED with the bits. Show its on-time percentage and average power at 40 mW on and 0 mW off.',
        '用位串驱动模拟 LED，亮时 40 mW，灭时 0 mW，显示亮灯时间占比和平均功耗。',
        'ビット列で仮想 LED を駆動して。点灯 40 mW、消灯 0 mW とし、点灯率と平均消費電力を表示して。',
        'Controla un LED virtual con los bits. Muestra el porcentaje encendido y la potencia media con 40 mW encendido y 0 mW apagado.',
        '비트열로 가상 LED를 구동해 켤 때 40 mW, 끌 때 0 mW로 두고 점등 비율과 평균 전력을 표시해 줘.',
        'Pilote une LED virtuelle avec les bits. Affiche son taux d’allumage et sa puissance moyenne pour 40 mW allumée et 0 mW éteinte.',
      ],
      terms: [
        ['gpio', [
          'The simulated output pin switches the LED on for each 1 and off for each 0.',
          '把位串送到模拟输出引脚，遇到 1 就开灯，遇到 0 就关灯。',
          '仮想出力ピンが各ビットに合わせて 1 で点灯、0 で消灯します。',
          'El pin de salida simulado enciende el LED con cada 1 y lo apaga con cada 0.',
          '가상 출력 핀이 1마다 LED를 켜고 0마다 끕니다.',
          'La broche de sortie simulée allume la LED pour chaque 1 et l’éteint pour chaque 0.',
        ]],
        ['power-budget', [
          'Average the power over eight ticks to see how much dimming reduces the LED’s power draw.',
          '把八拍的功耗取平均，就能看出调暗后 LED 省了多少功率。',
          '8 拍の消費電力を平均すると、暗くしたときの節電効果が分かります。',
          'La media de los ocho pulsos muestra cuánto baja el consumo del LED al reducir el brillo.',
          '8틱 동안의 평균 전력을 구하면 LED를 어둡게 했을 때 줄어든 소비 전력을 알 수 있습니다.',
          'La moyenne sur huit tops révèle la baisse de consommation de la LED quand on réduit la luminosité.',
        ]],
      ],
    },
  ],
  run(input: string) {
    const volts = 4 * Number.parseFloat(input) / 100
    const levels = 2 ** 8
    const reading = Math.min(levels - 1, Math.floor(volts / 4 * levels))
    const samples = [-2, 2, 0].map(noise => Math.max(0, Math.min(levels - 1, reading + noise)))
    const filtered = samples.reduce((sum, sample) => sum + sample, 0) / samples.length
    const ticks = 8
    const onTicks = Math.round(filtered / (levels - 1) * ticks)
    const duty = 100 * onTicks / ticks
    const frequency = 1_000_000 / 125 / ticks
    const waveform = '1'.repeat(onTicks) + '0'.repeat(ticks - onTicks)
    const power = [...waveform].reduce((sum, pin) => sum + Number(pin) * 40, 0) / ticks
    return [
      `${volts.toFixed(2)} V → ${reading}`,
      `${samples.join(' ')} → ${filtered}`,
      `${onTicks}/${ticks} → ${duty}%`,
      `${frequency / 1000} kHz · ${waveform}`,
      `LED ${duty}% · ${power} mW`,
    ]
  },
} satisfies Project
