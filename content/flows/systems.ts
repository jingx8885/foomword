import type { Phase } from '../types'

export default [
  {
    core: ['byte', 'data-type', 'struct', 'pointer', 'memory-alignment', 'endianness'],
    title: ['Define data layout', '设计数据布局', 'データ配置を決める', 'Diseñar los datos', '데이터 배치 설계', 'Organiser les données'],
    task: [
      'Draw a record and mark each field’s byte offset, byte order and range of values.',
      '画出一条记录，标明每个字段的起始位置、字节顺序和取值范围。',
      'レコードを図にして、各フィールドの開始位置、バイト順、値の範囲を書き込みます。',
      'Dibuja un registro y marca la posición inicial, el orden de bytes y el rango de valores de cada campo.',
      '레코드 하나를 그림으로 그리고 각 필드의 시작 위치, 바이트 순서와 값의 범위를 표시하세요.',
      'Dessine un enregistrement et indique la position initiale, l’ordre des octets et les valeurs possibles de chaque champ.',
    ],
  },
  {
    core: ['memory-allocation', 'stack', 'heap', 'ownership', 'borrowing', 'reference-counting'],
    title: ['Plan memory ownership', '明确内存归属', 'メモリの所有者を決める', 'Asignar la memoria', '메모리 소유권 지정', 'Gérer la mémoire'],
    task: [
      'Sketch a timeline showing who allocates, borrows and releases each block of memory.',
      '画一条时间线，标出谁在何时分配、借用和释放每块内存。',
      '各メモリ領域を誰がいつ確保し、借用し、解放するかを時系列で図にします。',
      'Traza una línea de tiempo que indique quién reserva, toma prestado y libera cada bloque de memoria.',
      '각 메모리 블록을 누가 언제 할당하고 빌리고 해제하는지 시간순으로 그려 보세요.',
      'Trace une chronologie indiquant qui alloue, emprunte et libère chaque bloc de mémoire.',
    ],
  },
  {
    core: ['buffer', 'file-descriptor', 'system-call', 'ring-buffer', 'non-blocking-i-o', 'pipe'],
    title: ['Connect inputs and outputs', '打通数据读写', '入出力をつなぐ', 'Conectar entradas y salidas', '입출력 연결', 'Relier entrées et sorties'],
    task: [
      'Send sample records through a buffer and compare the byte counts and record order at both ends.',
      '让几条样本记录通过缓冲区，核对两端的字节数和记录顺序。',
      'サンプルをバッファに通し、入出力のバイト数とレコードの順序を照合します。',
      'Pasa varios registros por un búfer y compara la cantidad de bytes y el orden de los registros en ambos extremos.',
      '예시 레코드를 버퍼로 보내고 양쪽의 바이트 수와 레코드 순서가 일치하는지 확인하세요.',
      'Fais passer quelques enregistrements par un tampon et compare le nombre d’octets et l’ordre des enregistrements aux deux extrémités.',
    ],
  },
  {
    core: ['process', 'thread', 'mutex', 'race-condition', 'deadlock', 'semaphore', 'atomic-operation'],
    title: ['Coordinate concurrent work', '协调并发任务', '並行処理を調整する', 'Coordinar tareas simultáneas', '동시 작업 조율', 'Coordonner les tâches'],
    task: [
      'Split the work across threads and list which shared data needs exclusive access.',
      '把处理任务分给多个线程，列出同一时刻只能由一个线程访问的数据。',
      '処理を複数のスレッドに分け、同時に一つのスレッドだけが扱えるデータを一覧にします。',
      'Reparte el trabajo entre varios hilos y enumera los datos compartidos que requieren acceso exclusivo.',
      '작업을 여러 스레드에 나누고 한 번에 한 스레드만 접근해야 하는 공유 데이터를 나열하세요.',
      'Répartis le travail entre plusieurs threads et liste les données partagées qui exigent un accès exclusif.',
    ],
  },
  {
    core: ['benchmark', 'throughput', 'latency', 'profiling', 'cache-line', 'lru-cache'],
    title: ['Test under load', '压测与交付', '負荷試験と報告', 'Probar bajo carga', '부하 시험과 보고', 'Tester en charge'],
    task: [
      'Run concurrent workloads and report result accuracy, records processed per second and the longest wait.',
      '并发处理大量记录，提交结果正确率、每秒处理量和最长等待时间的报告。',
      '大量のレコードを並行処理し、結果の正答率、毎秒の処理件数、最長待ち時間を報告します。',
      'Procesa muchos registros en paralelo e informa del porcentaje de aciertos, los registros por segundo y la espera máxima.',
      '많은 레코드를 동시에 처리하고 결과의 정확도, 초당 처리 건수와 최장 대기 시간을 보고하세요.',
      'Traite de nombreux enregistrements en parallèle et indique le taux de résultats corrects, le débit et le temps d’attente maximal.',
    ],
  },
] satisfies Phase[]
