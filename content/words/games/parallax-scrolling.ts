import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 7,
  order: 7,
  en: {
    name: "Parallax Scrolling",
    meaning: "Scroll distant layers more slowly than nearby ones to give a flat scene depth.",
    prompt: "Add depth to the {target} skyline. Move the distant clouds more slowly than the foreground and verify all layers reverse smoothly with the camera.",
    task: "Move the camera 80 px right and return screen offsets for layers with scroll factors [0.25,0.5,1]",
  },
  zh: {
    name: "视差滚动",
    meaning: "让远景比近景滚动得慢，给平面场景增加纵深。",
    prompt: "{target} 背景看着太平。让远处云层比近景滚得慢，相机反向时所有图层都要平滑跟着反向。",
    task: "相机右移 80 像素，按 [0.25,0.5,1] 的滚动系数返回各层屏幕偏移量",
  },
  ja: {
    name: "視差スクロール",
    meaning: "遠景を近景よりゆっくり動かして平面に奥行きを出します。",
    prompt: "{target} で遠い雲を手前より遅く動かし、反転も滑らかにしてください。",
    task: "カメラを右に 80 px 動かし、スクロール係数 [0.25,0.5,1] の各層の画面上の移動量を返して",
  },
  es: {
    name: "Desplazamiento por paralaje",
    meaning: "Mueve los fondos lejanos más despacio que los cercanos para crear profundidad.",
    prompt: "En {target} mueve las nubes más despacio que el primer plano e invierte suavemente con la cámara.",
    task: "Mueve la cámara 80 px a la derecha y devuelve los desplazamientos en pantalla de las capas con factores [0.25,0.5,1]",
  },
  ko: {
    name: "시차 스크롤",
    meaning: "멀리 있는 레이어를 가까운 것보다 느리게 움직여 평면에 깊이를 더합니다.",
    prompt: "{target}에서 먼 구름을 전경보다 느리게 움직이고 카메라 반전도 부드럽게 해 주세요.",
    task: "카메라를 오른쪽으로 80 px 옮기고 스크롤 계수가 [0.25,0.5,1]인 각 레이어의 화면상 변위를 반환해 줘",
  },
  fr: {
    name: "Défilement parallaxe",
    meaning: "Les plans éloignés défilent moins vite que les plans proches pour donner de la profondeur.",
    prompt: "En {target} ralentis les nuages lointains et inverse les couches sans saut avec la caméra.",
    task: "Déplace la caméra de 80 px vers la droite et renvoie les décalages à l’écran des plans de facteurs [0.25,0.5,1]",
  },
  tags: "Godot GDScript JavaScript Canvas CSS background camera 2D",
  related: ['camera-follow', 'screen-shake'],
  demo: () => [0.25, 0.5, 1].map(factor => -80 * factor),
  expected: [-20, -40, -80],
} satisfies WordDefinition
