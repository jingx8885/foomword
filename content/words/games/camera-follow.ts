import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 17,
  en: {
    name: "Camera Follow",
    meaning: "Track a moving target while keeping the view inside the level.",
    prompt: "The {target} camera reveals empty space at map edges. Center on the player where possible and clamp the viewport to the world bounds.",
    task: "Center a 200 px view on players at x=[30,400,960] in a 1000 px world starting at 0 and return clamped left edges",
  },
  zh: {
    name: "相机跟随",
    meaning: "让镜头跟随移动目标，同时把视野限制在关卡范围内。",
    prompt: "{target} 镜头跟到地图边缘就露出空白。平时保持角色居中，靠边时按视口宽度限制相机位置。",
    task: "世界从 0 开始宽 1000 像素，宽 200 像素的镜头依次对准 x=[30,400,960]，返回限制在世界内的左边界",
  },
  ja: {
    name: "追従カメラ",
    meaning: "移動する対象を追いながら画面をステージの範囲に収めます。",
    prompt: "{target} で普段は中央に追従し端では表示範囲を地図内に収めてください。",
    task: "0 から幅 1000 px の世界で幅 200 px のカメラを x=[30,400,960] のプレイヤーに合わせ、範囲内に収めた左端を返して",
  },
  es: {
    name: "Cámara de seguimiento",
    meaning: "Sigue un objetivo móvil sin que la vista salga del nivel.",
    prompt: "En {target} centra al personaje sin mostrar espacio fuera del mapa.",
    task: "En un mundo de 1000 px desde 0, centra una vista de 200 px en x=[30,400,960] y devuelve los bordes izquierdos ajustados al mundo",
  },
  ko: {
    name: "카메라 추적",
    meaning: "움직이는 대상을 따라가되 화면을 레벨 안에 유지합니다.",
    prompt: "{target}에서 캐릭터를 따라가되 카메라가 지도 밖을 보이지 않게 해 주세요.",
    task: "0부터 폭 1000 px인 세계에서 폭 200 px의 카메라를 x=[30,400,960]의 플레이어에 맞추고 범위 내로 보정한 왼쪽 경계를 반환해 줘",
  },
  fr: {
    name: "Caméra de suivi",
    meaning: "La caméra suit une cible mobile tout en gardant la vue à l’intérieur du niveau.",
    prompt: "En {target} centre le personnage sans laisser la caméra dépasser la carte.",
    task: "Dans un monde de 1000 px à partir de 0, centre une vue de 200 px sur x=[30,400,960] et renvoie les bords gauches limités au monde",
  },
  tags: "Godot Unity Cinemachine C# clamp viewport",
  related: ['parallax-scrolling', 'screen-shake'],
  demo: () => [30, 400, 960].map(player => Math.max(0, Math.min(1000 - 200, player - 200 / 2))),
  expected: [0, 300, 800],
} satisfies WordDefinition
