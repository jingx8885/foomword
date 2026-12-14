import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Game Build",
    meaning: "A runnable game package exported for a specific platform.",
    prompt: "Our {target} game works in the editor but ships without fonts. Check the release manifest for missing assets before packaging.",
    task: "required [level1, theme.ogg, font.woff] · packed [level1, theme.ogg]",
  },
  zh: {
    name: "游戏构建",
    meaning: "把游戏和所需资源打成目标平台能运行的版本。",
    prompt: "{target} 游戏在编辑器里正常，导出后字体丢了。打包前对照发布清单检查缺失资源，有遗漏就停止构建。",
    task: "required [level1, theme.ogg, font.woff] · packed [level1, theme.ogg]",
  },
  ja: {
    name: "ゲームビルド",
    meaning: "対象環境で動くゲーム一式です。",
    prompt: "{target} の出力でフォントが消えます。梱包前に必要素材の不足を検出してください。",
    task: "required [level1, theme.ogg, font.woff] · packed [level1, theme.ogg]",
  },
  es: {
    name: "Compilación del juego",
    meaning: "Paquete ejecutable para una plataforma.",
    prompt: "El juego en {target} pierde fuentes al exportar. Valida el manifiesto antes de empaquetar.",
    task: "required [level1, theme.ogg, font.woff] · packed [level1, theme.ogg]",
  },
  ko: {
    name: "게임 빌드",
    meaning: "대상 플랫폼에서 실행되는 게임 패키지예요.",
    prompt: "{target} 내보내기에서 글꼴이 빠져요. 패키징 전에 누락 리소스를 검사해 주세요.",
    task: "required [level1, theme.ogg, font.woff] · packed [level1, theme.ogg]",
  },
  fr: {
    name: "Version du jeu",
    meaning: "Paquet exécutable pour une plateforme.",
    prompt: "Le jeu en {target} perd ses polices à l’export. Contrôle les ressources avant assemblage.",
    task: "required [level1, theme.ogg, font.woff] · packed [level1, theme.ogg]",
  },
  tags: "export package assets distribution 游戏构建",
  related: ['frame-rate', 'frame-budget', 'playtesting'],
  demo: () => {
    const packed = ['level1','theme.ogg']
    return ['level1','theme.ogg','font.woff'].filter(asset => !packed.includes(asset))
  },
  expected: ['font.woff'],
} satisfies WordDefinition
