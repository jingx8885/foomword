import type { Project } from '../types'

export default {
  field: 'systems',
  title: [
    'Build an audio buffer', '做一个音频播放缓冲器', '再生バッファを作る',
    'Crea un búfer de audio', '오디오 재생 버퍼 만들기', 'Créer un tampon audio',
  ],
  goal: [
    'Simulate a player that inserts silence when audio arrives late, then resumes at the chosen gain.',
    '模拟播放器在音频迟到时补一拍静音，数据到齐后按选定的增益继续播放。',
    '音声データが遅れたら無音を挟み、指定したゲインで再生を続けるプレーヤーを再現します。',
    'Simula un reproductor que inserta silencio si el audio se retrasa y continúa con la ganancia elegida.',
    '오디오가 늦으면 무음을 넣고 데이터가 도착하면 선택한 배율로 재생을 이어 가는 플레이어를 모의 실험합니다.',
    'Simule un lecteur qui insère un silence si le son arrive en retard, puis reprend avec le gain choisi.',
  ],
  control: ['Gain', '播放增益', 'ゲイン', 'Ganancia', '증폭 배율', 'Gain'],
  cases: [
    { label: '1×', expected: ['E8 03 18 FC | 20 4E E0 B1', '1000, -1000 | 20000, -20000', '1000, -1000, ∅', '1000, -1000, 0', '1000, -1000, 0, 20000, -20000'] },
    { label: '2×', expected: ['E8 03 18 FC | 20 4E E0 B1', '1000, -1000 | 20000, -20000', '1000, -1000, ∅', '1000, -1000, 0', '2000, -2000, 0, 32767, -32768'] },
    { label: '3×', expected: ['E8 03 18 FC | 20 4E E0 B1', '1000, -1000 | 20000, -20000', '1000, -1000, ∅', '1000, -1000, 0', '3000, -3000, 0, 32767, -32768'] },
  ],
  steps: [
    {
      title: ['Receive two blocks', '接收两块音频', '音声を 2 ブロック受け取る', 'Recibe dos bloques', '두 블록 받기', 'Recevoir deux blocs'],
      task: [
        'Split the hex stream E8 03 18 FC 20 4E E0 B1 into two four-byte views. Show both blocks in order.',
        '将十六进制字节流 E8 03 18 FC 20 4E E0 B1 分成两个 4 字节的视图，按顺序显示两块数据。',
        '16 進のバイト列 E8 03 18 FC 20 4E E0 B1 を 4 バイトずつのビューに分け、順に表示して。',
        'Divide el flujo hexadecimal E8 03 18 FC 20 4E E0 B1 en dos vistas de cuatro bytes y muéstralas en orden.',
        '16진수 바이트열 E8 03 18 FC 20 4E E0 B1을 4바이트씩 두 개의 뷰로 나눠 순서대로 표시해 줘.',
        'Découpe le flux hexadécimal E8 03 18 FC 20 4E E0 B1 en deux vues de quatre octets et affiche-les dans l’ordre.',
      ],
      terms: [
        ['pipe', [
          'Model a one-way stream so the player receives bytes in the order the source sent them.',
          '模拟一条单向管道，让播放器按音源发送的顺序接收字节。',
          '一方向のパイプを使い、音源が送った順にバイトを受け取ります。',
          'Simula un canal de un solo sentido para leer los bytes en el orden de envío.',
          '단방향 파이프를 모사해 음원에서 보낸 순서대로 바이트를 받습니다.',
          'Simule un tube à sens unique pour recevoir les octets dans l’ordre d’envoi.',
        ]],
        ['zero-copy', [
          'Let both views point into the original array to avoid copying the audio into new buffers.',
          '两个视图都指向原数组，省去把音频重新复制到两块内存的开销。',
          '元の配列を 2 つのビューから参照し、音声のコピーを省きます。',
          'Las dos vistas comparten el arreglo original para ahorrar dos copias de audio.',
          '두 뷰가 원본 배열을 공유하면 오디오 데이터를 따로 복사할 필요가 없습니다.',
          'Les deux vues partagent le tableau d’origine pour éviter de recopier les données audio.',
        ]],
      ],
    },
    {
      title: ['Decode the waveform', '解码波形', '波形を読み取る', 'Decodifica la onda', '파형 해석하기', 'Décoder le signal'],
      task: [
        'Read each byte pair as a signed 16-bit little-endian PCM sample. Keep the two blocks separate.',
        '每两个字节按小端序解码为一个带符号的 16 位 PCM 采样值。分别列出两块的采样值。',
        '2 バイトごとにリトルエンディアンの符号付き 16 ビット PCM として読み、ブロック別に値を返して。',
        'Lee cada par de bytes como una muestra PCM de 16 bits con signo en orden little-endian. Separa los bloques.',
        '두 바이트씩 리틀 엔디언 부호 있는 16비트 PCM 샘플로 읽고 두 블록을 구분해 표시해 줘.',
        'Lis chaque paire comme un échantillon PCM signé de 16 bits en petit-boutiste. Garde les blocs séparés.',
      ],
      terms: [
        ['endianness', [
          'Read the low byte first so E8 03 becomes 0x03E8, or 1000.',
          '把先到的字节放在低位，E8 03 就能正确读成 0x03E8，即 1000。',
          '先頭を下位バイトとして扱うと、E8 03 は 0x03E8、つまり 1000 になります。',
          'Lee primero el byte menos significativo para obtener 0x03E8, es decir, 1000, a partir de E8 03.',
          '먼저 온 바이트를 하위 바이트로 읽으면 E8 03은 0x03E8, 즉 1000이 됩니다.',
          'Lis l’octet de poids faible en premier pour que E8 03 donne 0x03E8, soit 1000.',
        ]],
        ['twos-complement', [
          'Interpret 0xFC18 as −1000 to preserve the part of the wave below zero.',
          '用补码把 0xFC18 读成 −1000，保留波形在零线以下的部分。',
          '0xFC18 を −1000 と解釈すると、ゼロより下の波形も残せます。',
          'Interpreta 0xFC18 como −1000 para conservar la parte negativa de la onda.',
          '0xFC18을 −1000으로 해석해 파형에서 0보다 낮은 부분을 보존합니다.',
          'Interprète 0xFC18 comme −1000 pour conserver la partie négative du signal.',
        ]],
      ],
    },
    {
      title: ['Fill the first slots', '先填入第一块', '最初のブロックを書き込む', 'Llena las primeras celdas', '첫 블록 채우기', 'Remplir les premières cases'],
      task: [
        'Write only the first block into three circular slots starting at slot 0. Mark empty slots with ∅.',
        '先让第一块到达。从槽位 0 开始写入三格环形缓冲区，空位用 ∅ 表示。',
        '最初のブロックだけを 3 枠のリングバッファに 0 番から書き込み、空きは ∅ で示して。',
        'Escribe solo el primer bloque en un búfer circular de tres celdas desde la posición 0. Marca los huecos con ∅.',
        '세 칸짜리 링 버퍼의 0번 칸부터 첫 블록만 쓰고 빈칸은 ∅로 표시해 줘.',
        'Écris le premier bloc dans un tampon circulaire de trois cases à partir de la case 0. Note les cases vides ∅.',
      ],
      terms: [
        ['ring-buffer', [
          'Reuse the same three slots as data arrives, wrapping from the last slot back to the first.',
          '写到最后一格就绕回第一格，让后续数据循环使用这三格空间。',
          '最後の枠から先頭に戻ることで、同じ 3 枠を繰り返し使えます。',
          'Al llegar al final, vuelve al principio para reutilizar las tres celdas.',
          '마지막 칸 다음에 첫 칸으로 돌아가 같은 세 칸을 재사용합니다.',
          'Après la dernière case, reviens à la première pour réutiliser les trois cases.',
        ]],
        ['pointer', [
          'Use indices as read and write pointers so each side remembers its next slot.',
          '用下标模拟读写指针，让读取方和写入方分别记住下一格的位置。',
          '添字を読み書きのポインタに見立て、それぞれの次の位置を記録します。',
          'Usa índices como punteros de lectura y escritura para recordar la siguiente posición de cada uno.',
          '인덱스로 읽기와 쓰기 포인터를 모사해 각각의 다음 위치를 기억합니다.',
          'Utilise des indices comme pointeurs de lecture et d’écriture pour mémoriser les prochaines positions.',
        ]],
      ],
    },
    {
      title: ['Bridge a dropout', '断流时补静音', '音切れを無音で補う', 'Cubre una interrupción', '끊긴 구간에 무음 넣기', 'Combler une coupure'],
      task: [
        'Read three samples before the next block arrives. Free used slots and output 0 when empty.',
        '第二块到达前，连续读取三次。每次读完释放槽位，读不到采样值就输出 0。',
        '次のブロックが届く前に 3 回読み出して。読んだ枠は解放し、空なら 0 を返して。',
        'Lee tres veces antes de recibir el segundo bloque. Libera las celdas leídas y devuelve 0 si faltan datos.',
        '두 번째 블록이 오기 전에 세 번 읽어 줘. 읽은 칸은 비우고 데이터가 없으면 0을 출력해 줘.',
        'Effectue trois lectures avant l’arrivée du deuxième bloc. Libère les cases lues et renvoie 0 à vide.',
      ],
      terms: [
        ['non-blocking-i-o', [
          'On the third read, return immediately so the player can insert silence on time.',
          '第三次读到空缓冲区就立刻返回，让播放器能按时补上一个静音样本。',
          '3 回目は空なので即座に戻り、再生側が時間どおり無音を挟めるようにします。',
          'En la tercera lectura, vuelve de inmediato para que el reproductor inserte silencio a tiempo.',
          '세 번째 읽기에서 즉시 반환하면 재생기가 제때 무음 샘플을 넣을 수 있습니다.',
          'Au troisième appel, rends la main aussitôt pour que le lecteur insère un silence à temps.',
        ]],
        ['ownership', [
          'Give the writer a slot back only after the player has consumed its sample.',
          '播放器取走采样值后，才把槽位交还给写入方，避免覆盖尚未播放的数据。',
          '未再生の音を上書きしないよう、読み終えた枠だけを書き手に返します。',
          'Devuelve la celda al emisor solo cuando el reproductor haya leído su muestra.',
          '재생기가 샘플을 읽은 뒤에만 쓰기 쪽에 해당 칸을 돌려줘 덮어쓰기를 막습니다.',
          'Rends une case au producteur une fois son échantillon lu pour éviter de l’écraser trop tôt.',
        ]],
      ],
    },
    {
      title: ['Resume and set gain', '恢复播放并调增益', '再生を再開して増幅する', 'Reanuda y amplifica', '재생 재개와 증폭', 'Reprendre et amplifier'],
      task: [
        'Append the second block through the ring. Apply {input} gain at scale 256 to all five samples and clamp to signed 16-bit.',
        '把第二块写入环形缓冲区并读出，接到先前三个样本后。增益按 256 倍定点编码，对五个样本做 {input} 放大，并限制在有符号 16 位范围。',
        '次のブロックをリング経由で追加し、倍率を 256 倍して整数化して。全 5 点に {input} のゲインをかけ、符号付き 16 ビット範囲に制限して。',
        'Añade el segundo bloque por el búfer. Aplica una ganancia {input} a escala 256 a las cinco muestras y limita a 16 bits con signo.',
        '링 버퍼를 통해 두 번째 블록을 이어 붙여 줘. 배율을 256배로 정수화하고 다섯 샘플을 {input}로 증폭한 뒤 부호 있는 16비트 범위로 제한해 줘.',
        'Ajoute le second bloc via le tampon. Applique un gain de {input} à l’échelle 256 aux cinq valeurs et borne-les sur 16 bits signés.',
      ],
      terms: [
        ['fixed-point-arithmetic', [
          'Encode the gain as an integer times 256, then divide the product by 256 to restore the sample scale.',
          '先把增益放大 256 倍存成整数，乘以采样值后再除以 256，还原波形的数值尺度。',
          'ゲインを 256 倍の整数で保存し、サンプルとの積を 256 で割って元の尺度に戻します。',
          'Guarda la ganancia multiplicada por 256 como entero y divide el producto por 256 para recuperar la escala.',
          '배율을 256배 한 정수로 저장하고 샘플과 곱한 뒤 256으로 나눠 원래 단위를 복원합니다.',
          'Stocke le gain multiplié par 256 sous forme entière, puis divise le produit par 256 pour rétablir l’échelle.',
        ]],
        ['integer-overflow', [
          'Clip loud peaks to [−32768, 32767] so a large positive sample cannot wrap to a negative one.',
          '把峰值截在 [−32768, 32767] 内，避免过大的正数写回时回绕成负数。',
          '大きな正の値が負に折り返さないよう、ピークを [−32768, 32767] に収めます。',
          'Recorta los picos a [−32768, 32767] para evitar que un valor positivo grande se vuelva negativo.',
          '큰 양수가 음수로 바뀌지 않게 최댓값과 최솟값을 [−32768, 32767] 범위로 제한합니다.',
          'Écrête les pics dans [−32768, 32767] pour éviter qu’une grande valeur positive devienne négative.',
        ]],
      ],
    },
  ],
  run(input: string) {
    const stream = new Uint8Array([0xe8, 0x03, 0x18, 0xfc, 0x20, 0x4e, 0xe0, 0xb1])
    const blocks = [stream.subarray(0, 4), stream.subarray(4)]
    const hex = blocks.map(block => Array.from(block, byte => byte.toString(16).padStart(2, '0').toUpperCase()).join(' '))
    const samples = blocks.map(block => {
      const view = new DataView(block.buffer, block.byteOffset, block.byteLength)
      return [view.getInt16(0, true), view.getInt16(2, true)]
    })
    const slots: (number | null)[] = [null, null, null]
    let writer = 0
    let reader = 0
    function write(sample: number) {
      if (slots[writer] !== null) throw new Error('Buffer full')
      slots[writer] = sample
      writer = (writer + 1) % slots.length
    }
    function read() {
      const sample = slots[reader]
      if (sample === null) return 0
      slots[reader] = null
      reader = (reader + 1) % slots.length
      return sample
    }
    samples[0].forEach(write)
    const firstSlots = slots.map(sample => sample ?? '∅').join(', ')
    const firstReads = [read(), read(), read()]
    samples[1].forEach(write)
    const playback = [...firstReads, read(), read()]
    const gain = Math.round(Number.parseFloat(input) * 256)
    const output = playback.map(sample => Math.min(32767, Math.max(-32768, Math.trunc(sample * gain / 256))))
    return [
      hex.join(' | '),
      samples.map(block => block.join(', ')).join(' | '),
      firstSlots,
      firstReads.join(', '),
      output.join(', '),
    ]
  },
} satisfies Project
