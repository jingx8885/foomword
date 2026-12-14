import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 1,
  order: 33,
  en: {
    name: "Draw Call",
    meaning: "A command asks the GPU to draw geometry. Batching compatible objects can reduce the count.",
    prompt: "Count {target} draw calls after batching consecutive sprites with the same material. Preserve transparent draw order and report the reduction.",
    task: "Count draw calls for material order AABBA if only adjacent identical materials can batch",
  },
  zh: {
    name: "绘制调用",
    meaning: "向 GPU 提交绘制几何体的指令。把兼容的物体合批能减少调用次数。",
    prompt: "{target} 相同材质的相邻精灵尽量合批，透明物体的绘制顺序不能换。统计前后少了多少次绘制调用。",
    task: "材质绘制顺序为 AABBA，仅相邻且材质相同的物体可合批，求绘制调用次数",
  },
  ja: {
    name: "ドローコール",
    meaning: "GPU に形状の描画を指示する命令です。まとめて描くことで命令数を減らせます。",
    prompt: "{target} の同一素材を隣接分だけまとめ、透明順を保って呼出数を比較してください。",
    task: "マテリアル順が AABBA で、同じマテリアルが連続するときだけまとめられる場合のドローコール数を求めて",
  },
  es: {
    name: "Llamada de dibujo",
    meaning: "Es una orden para que la GPU dibuje geometría. Agrupar objetos compatibles reduce el número de órdenes.",
    prompt: "Agrupa materiales contiguos en {target} y compara llamadas sin alterar transparencias.",
    task: "Cuenta las llamadas de dibujo para los materiales AABBA si solo se agrupan materiales idénticos consecutivos",
  },
  ko: {
    name: "드로 콜",
    meaning: "GPU에 도형을 그리도록 지시하는 명령입니다. 호환되는 객체를 묶어 호출 수를 줄일 수 있습니다.",
    prompt: "{target}에서 인접 동일 재질을 묶어 투명 순서를 유지하고 호출 수를 비교해 주세요.",
    task: "재질 순서가 AABBA이고 연속한 같은 재질만 묶을 수 있을 때 드로 콜 수를 구해 줘",
  },
  fr: {
    name: "Appel de dessin",
    meaning: "Cette commande demande au GPU de dessiner de la géométrie. Regrouper les objets compatibles réduit les appels.",
    prompt: "En {target} regroupe les matériaux voisins et compare les appels sans changer l’ordre transparent.",
    task: "Compte les appels de dessin pour les matériaux AABBA en regroupant seulement les matériaux identiques consécutifs",
  },
  tags: "GPU WebGL Unity C++ rendering batching performance",
  related: ['shader', 'depth-buffer', 'deferred-rendering'],
  demo: () => {
    const materials = [...'AABBA']
    return materials.filter((material, index) => material !== materials[index - 1]).length
  },
  expected: 3,
} satisfies WordDefinition
