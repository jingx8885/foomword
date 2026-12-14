import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 1,
  order: 2,
  en: {
    name: "Game Loop",
    meaning: "Every frame, read input, update the world and draw the result.",
    task: "Start at 0, apply one movement per frame from [1,1,-1] and return each displayed position",
  },
  zh: {
    name: "游戏循环",
    meaning: "每帧读取操作、更新世界，再绘制结果。",
    task: "从 0 开始，每帧依次按 [1,1,-1] 移动，返回逐帧显示的位置",
  },
  ja: {
    name: "ゲームループ",
    meaning: "毎フレーム、入力を読み、世界を更新して結果を描画します。",
    task: "位置 0 から各フレームで [1,1,-1] の順に移動し、毎回表示する位置を返して",
  },
  es: {
    name: "Bucle de juego",
    meaning: "En cada fotograma lee la entrada, actualiza el mundo y dibuja el resultado.",
    task: "Desde la posición 0, aplica un movimiento por fotograma según [1,1,-1] y devuelve cada posición mostrada",
  },
  ko: {
    name: "게임 루프",
    meaning: "매 프레임 입력을 읽고 게임 세계를 갱신한 뒤 결과를 화면에 그립니다.",
    task: "위치 0에서 시작해 프레임마다 [1,1,-1] 순서로 이동하고 매 프레임 표시한 위치를 반환해 줘",
  },
  fr: {
    name: "Boucle de jeu",
    meaning: "À chaque image, on lit les commandes, on met le monde à jour et on affiche le résultat.",
    task: "Depuis la position 0, applique un déplacement par image selon [1,1,-1] et renvoie chaque position affichée",
  },
  tags: "JavaScript C++ Unity C# Godot GDScript update render",
  related: ['delta-time', 'fixed-timestep'],
  demo: () => {
    let position = 0
    const frames = []
    for (const movement of [1, 1, -1]) {
      position += movement
      frames.push(position)
    }
    return frames
  },
  expected: [1, 2, 1],
} satisfies WordDefinition
