import type { Phase } from '../types'

export default [
  {
    core: ['host-device', 'cuda-toolkit', 'nvcc', 'compute-capability', 'cuda-runtime'],
    title: ["Check the toolchain", "检查开发环境", "開発環境を確認", "Verifica el entorno", "개발 환경 점검", "Vérifier les outils"],
    task: [
      "Identify the host and device, check the GPU architecture and compile a small program for that target.",
      "先区分 CPU 和 GPU 各自负责什么，核对显卡算力版本，再编译一个能在目标设备上运行的小程序。",
      "CPU と GPU の役割を分け、計算能力を確認し、対象 GPU 向けに小さなプログラムをコンパイルします。",
      "Distingue las tareas de CPU y GPU, comprueba la capacidad de cómputo y compila un programa para esa GPU.",
      "CPU와 GPU의 역할을 나누고 연산 능력 버전을 확인한 뒤 해당 GPU용 프로그램을 컴파일하세요.",
      "Répartis les tâches entre CPU et GPU, vérifie la capacité de calcul puis compile un programme pour ce GPU.",
    ],
  },
  {
    core: ['kernel', 'cuda-thread', 'thread-block', 'grid', 'warp'],
    title: ["Launch a kernel", "启动核函数", "カーネルを起動", "Lanza un kernel", "커널 실행", "Lancer un noyau"],
    task: [
      "Map one thread to each element. Pick a block size, round up the grid and guard the last block.",
      "每个线程处理一个元素。选定线程块大小，向上取整算出块数，检查末块有没有越界。",
      "各要素にスレッドを割り当て、ブロック数を切り上げて末尾の範囲外アクセスを防ぎます。",
      "Asigna un hilo por elemento, redondea hacia arriba el número de bloques y protege el último bloque.",
      "원소마다 스레드를 할당하고 블록 수를 올림한 다음 마지막 블록의 범위를 검사하세요.",
      "Associe un thread à chaque élément, arrondis le nombre de blocs au supérieur et protège le dernier bloc.",
    ],
  },
  {
    core: ['global-memory', 'shared-memory', 'memory-coalescing', 'memory-copy', 'pinned-memory'],
    title: ["Move the data", "安排数据读写", "データを転送", "Mueve los datos", "데이터 전송", "Transférer les données"],
    task: [
      "Count the bytes copied to and from the GPU. Check whether neighboring threads read neighboring addresses and where a block can reuse data.",
      "列清上传和回传的字节数，检查相邻线程能否连续读写，找出块内可以共享的数据。",
      "往復のバイト数を数え、隣接スレッドのアクセスとブロック内でのデータ再利用を確認します。",
      "Cuenta los bytes transferidos en ambos sentidos. Revisa los accesos contiguos y los datos reutilizables por bloque.",
      "양방향 전송량을 계산하고 인접 스레드의 연속 접근과 블록 내 데이터 재사용을 확인하세요.",
      "Compte les octets transférés dans chaque sens. Vérifie les accès contigus et les données réutilisables dans chaque bloc.",
    ],
  },
  {
    core: ['cuda-stream', 'cuda-event', 'synchronization', 'race-check', 'grid-stride-loop'],
    title: ["Verify execution", "验证执行顺序", "実行順を検証", "Verifica el orden", "실행 순서 검증", "Vérifier l’ordre"],
    task: [
      "Order copies and kernels with streams and events. Compare odd-sized inputs against a CPU result before tuning.",
      "用流和事件约束拷贝和计算顺序。先拿长度不整齐的输入对照 CPU 结果，再优化。",
      "ストリームとイベントで転送と計算を順序づけ、端数が出る入力を CPU の結果と照合します。",
      "Ordena las copias y los kernels con flujos y eventos. Compara longitudes irregulares con la CPU antes de optimizar.",
      "스트림과 이벤트로 전송과 계산 순서를 정하고 블록에 딱 맞지 않는 입력을 CPU 결과와 비교하세요.",
      "Ordonne copies et noyaux avec des flux et des événements. Compare les tailles irrégulières au résultat du CPU.",
    ],
  },
  {
    core: ['occupancy', 'memory-bandwidth', 'warp-divergence', 'kernel-fusion', 'nsight-compute'],
    title: ["Profile the kernel", "定位性能瓶颈", "性能を分析", "Analiza el rendimiento", "성능 병목 분석", "Profiler le noyau"],
    task: [
      "Inspect memory traffic, active warps and divergent branches. Change one thing and repeat the same workload.",
      "用同一份输入看显存流量、活跃线程束和分支分歧。每次只改一个因素，再测同一批数据。",
      "メモリ転送量、アクティブなワープ、分岐を調べ、条件を一つだけ変えて再測定します。",
      "Revisa tráfico de memoria, warps activos y divergencia. Cambia un factor y repite la misma carga.",
      "메모리 트래픽, 활성 워프, 분기 발산을 확인하고 조건 하나만 바꿔 같은 부하를 다시 측정하세요.",
      "Observe le trafic mémoire, les warps actifs et les divergences. Change un seul facteur puis rejoue la même charge.",
    ],
  },
] satisfies Phase[]
