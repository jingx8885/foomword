import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 6,
  order: 20,
  en: {
    name: "Trigger Volume",
    meaning: "A region can signal entry or exit without physically blocking the player.",
    prompt: "Our {target} checkpoint activates every frame. Fire only on entry, remain quiet inside and rearm after the player leaves.",
    task: "Count entries into inclusive zone [2,4] as a player visits positions [0,2,3,5,4]",
  },
  zh: {
    name: "触发区域",
    meaning: "玩家进出区域时触发事件，区域本身不阻碍移动。",
    prompt: "{target} 存档点站着不动也每帧触发。只在从外到内时触发，离开后再进才重新生效。",
    task: "玩家按顺序经过位置 [0,2,3,5,4]，统计进入闭区间 [2,4] 的次数",
  },
  ja: {
    name: "トリガー領域",
    meaning: "プレイヤーを遮らずに出入りを検出できる領域です。",
    prompt: "{target} でチェックポイントは入った時だけ発火し退出後に再有効化してください。",
    task: "位置 [0,2,3,5,4] を順に通るとき、両端を含む領域 [2,4] に入る回数を数えて",
  },
  es: {
    name: "Volumen de activación",
    meaning: "Una zona detecta entradas y salidas sin bloquear al jugador.",
    prompt: "En {target} activa el punto solo al entrar y rearma tras salir.",
    task: "Cuenta las entradas en la zona inclusiva [2,4] al recorrer las posiciones [0,2,3,5,4]",
  },
  ko: {
    name: "트리거 영역",
    meaning: "플레이어를 막지 않고 진입과 이탈을 감지하는 영역입니다.",
    prompt: "{target} 체크포인트는 진입 때만 발동하고 나갔다 다시 들어오면 재활성화해 주세요.",
    task: "위치 [0,2,3,5,4]를 차례로 지날 때 양 끝을 포함한 구역 [2,4]에 진입한 횟수를 세어 줘",
  },
  fr: {
    name: "Zone de déclenchement",
    meaning: "Une zone signale les entrées et sorties sans bloquer le joueur.",
    prompt: "En {target} déclenche le point à l’entrée uniquement et réarme après la sortie.",
    task: "Compte les entrées dans la zone [2,4] bornes incluses en passant par les positions [0,2,3,5,4]",
  },
  tags: "Unity Godot Area2D C# C++ physics overlap event",
  related: ['raycasting', 'hitbox', 'collision-layer', 'rigid-body'],
  demo: () => {
    let inside = false
    let entries = 0
    for (const position of [0, 2, 3, 5, 4]) {
      const next = position >= 2 && position <= 4
      if (!inside && next) entries++
      inside = next
    }
    return entries
  },
  expected: 2,
} satisfies WordDefinition
