import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Input Mapping",
    meaning: "Connect physical controls to named game actions.",
    prompt: "Move key checks out of the {target} player script. Bind Space and gamepad A to jump and let players remap either without changing movement code.",
    task: "Space / ButtonA → jump · KeyD → right",
  },
  zh: {
    name: "输入映射",
    meaning: "把键盘、手柄等具体按键绑定到游戏动作。",
    prompt: "{target} 角色脚本里别写死按键。空格和手柄 A 都绑定跳跃，玩家改键时不用改移动逻辑。",
    task: "Space / ButtonA → jump · KeyD → right",
  },
  ja: {
    name: "入力マッピング",
    meaning: "物理ボタンをゲームの操作に対応させます。",
    prompt: "{target} でスペースと A をジャンプに割り当て、移動処理と設定を分離してください。",
    task: "Space / ButtonA → jump · KeyD → right",
  },
  es: {
    name: "Asignación de controles",
    meaning: "Vincula controles físicos a acciones.",
    prompt: "Separa controles en {target} y asigna espacio y A a saltar sin acoplar el movimiento.",
    task: "Space / ButtonA → jump · KeyD → right",
  },
  ko: {
    name: "입력 매핑",
    meaning: "물리 버튼과 게임 동작을 연결해요.",
    prompt: "{target}에서 스페이스와 A를 점프에 연결하고 이동 코드와 키 설정을 분리해 주세요.",
    task: "Space / ButtonA → jump · KeyD → right",
  },
  fr: {
    name: "Attribution des commandes",
    meaning: "Associe boutons et actions.",
    prompt: "En {target} associe espace et A au saut, sans coder les touches dans le déplacement.",
    task: "Space / ButtonA → jump · KeyD → right",
  },
  tags: "keyboard gamepad controls 输入映射",
  related: ['character-controller', 'collision-detection', 'camera-follow'],
  demo: () => {
    const bindings: Record<string,string> = { Space:'jump', ButtonA:'jump', KeyD:'right' }
    return ['Space','ButtonA','KeyD'].map(key => bindings[key])
  },
  expected: ['jump','jump','right'],
} satisfies WordDefinition
