import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Thread Block",
    meaning: "Threads in a block can synchronize and share on-chip memory.",
    prompt: "Tune the {target} image kernel for 16×8 and 16×16 blocks. Keep the same image, check the device limit and compare the edges against the original.",
    task: "blockDim = (16, 8, 1) · threads / block = ?",
  },
  zh: {
    name: "线程块",
    meaning: "同一块的线程可以在块内同步并共享片上内存。",
    prompt: "把 {target} 图像核函数改成能切换 16×8 和 16×16 线程块。先查设备上限，用同一张图跑，核对边缘像素有没有变化。",
    task: "blockDim = (16, 8, 1) · threads / block = ?",
  },
  ja: {
    name: "スレッドブロック",
    meaning: "同期と共有メモリを利用できるスレッドの集まりです。",
    prompt: "{target} の画像処理で 16×8 と 16×16 を切り替え、デバイス制限と同一画像の端の画素を確認してください。",
    task: "blockDim = (16, 8, 1) · threads / block = ?",
  },
  es: {
    name: "Bloque de hilos",
    meaning: "Grupo de hilos que comparten memoria local al bloque y pueden sincronizarse.",
    prompt: "Prueba bloques 16×8 y 16×16 en el filtro en {target}. Comprueba el límite y compara los bordes de la misma imagen.",
    task: "blockDim = (16, 8, 1) · threads / block = ?",
  },
  ko: {
    name: "스레드 블록",
    meaning: "블록 안에서 동기화하고 공유 메모리를 쓸 수 있는 스레드 묶음이에요.",
    prompt: "{target} 이미지 커널에 16×8과 16×16 블록을 적용해 장치 한도를 확인하고 같은 이미지의 경계 픽셀을 비교해 주세요.",
    task: "blockDim = (16, 8, 1) · threads / block = ?",
  },
  fr: {
    name: "Bloc de threads",
    meaning: "Groupe de threads pouvant se synchroniser et partager de la mémoire sur puce.",
    prompt: "Teste des blocs 16×8 et 16×16 dans le filtre en {target}. Vérifie les limites et compare les bords de la même image.",
    task: "blockDim = (16, 8, 1) · threads / block = ?",
  },
  tags: "cuda c++ nvidia gpu blockdim dim3 tile threads per block 线程块",
  related: ['kernel', 'cuda-thread', 'grid'],
  demo: () => {
    const shape = [16, 8]
    return shape.reduce((count, dimension) => count * dimension, 1)
  },
  expected: 128,
} satisfies WordDefinition
