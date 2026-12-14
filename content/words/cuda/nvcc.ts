import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "NVCC",
    meaning: "The CUDA compiler driver coordinates host and device compilation.",
    prompt: "The {target} build sends .cu files to the host compiler. Route those files through nvcc, keep existing C++ flags intact and print the exact compile commands.",
    task: "*.cu → nvcc -O3 -c · [add.cu, main.cpp, reduce.cu]",
  },
  zh: {
    name: "NVCC 编译驱动",
    meaning: "nvcc 协调 CUDA 源文件中主机代码和设备代码的编译。",
    prompt: "{target} 项目把 .cu 文件交给普通 C++ 编译器了。改一下构建规则，让这些文件走 nvcc，保留原来的 C++ 编译选项，打印最终命令方便核对。",
    task: "*.cu → nvcc -O3 -c · [add.cu, main.cpp, reduce.cu]",
  },
  ja: {
    name: "NVCC コンパイラドライバ",
    meaning: "ホスト側とデバイス側のコンパイルを調整します。",
    prompt: "{target} の .cu が通常のコンパイラに渡ります。nvcc に切り替え、既存の C++ フラグを残してコマンドを表示してください。",
    task: "*.cu → nvcc -O3 -c · [add.cu, main.cpp, reduce.cu]",
  },
  es: {
    name: "Compilador NVCC",
    meaning: "Coordina la compilación del código de CPU y GPU.",
    prompt: "La compilación de {target} envía los .cu al compilador de CPU. Usa nvcc para ellos, conserva las opciones de C++ y muestra los comandos finales.",
    task: "*.cu → nvcc -O3 -c · [add.cu, main.cpp, reduce.cu]",
  },
  ko: {
    name: "NVCC 컴파일러 드라이버",
    meaning: "호스트와 디바이스 코드의 컴파일을 조율해요.",
    prompt: "{target} 빌드가 .cu를 일반 컴파일러에 보내요. nvcc로 처리하고 C++ 옵션은 유지한 채 최종 명령을 출력해 주세요.",
    task: "*.cu → nvcc -O3 -c · [add.cu, main.cpp, reduce.cu]",
  },
  fr: {
    name: "Pilote de compilation NVCC",
    meaning: "Il coordonne la compilation du code CPU et GPU.",
    prompt: "La compilation en {target} envoie les .cu au compilateur hôte. Utilise nvcc pour ces fichiers, conserve les options C++ et affiche les commandes.",
    task: "*.cu → nvcc -O3 -c · [add.cu, main.cpp, reduce.cu]",
  },
  tags: "cuda c++ nvidia gpu compiler cu build sm gencode 编译器",
  related: ['host-device', 'cuda-toolkit', 'compute-capability'],
  demo: () => {
    return ['add.cu', 'main.cpp', 'reduce.cu'].filter(file => file.endsWith('.cu')).map(file => `nvcc -O3 -c ${file}`)
  },
  expected: ['nvcc -O3 -c add.cu', 'nvcc -O3 -c reduce.cu'],
} satisfies WordDefinition
