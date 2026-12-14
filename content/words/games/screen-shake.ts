import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 4,
  order: 39,
  en: {
    name: "Screen Shake",
    meaning: "Offset the camera briefly to make an event like a landing feel more powerful.",
    prompt: "Add a short {target} landing shake. Alternate horizontal direction, halve amplitude each frame and restore the camera origin without drift.",
    task: "After landing, alternate horizontal camera offsets starting at +8 px and halve the amplitude each frame. Return the first four offsets",
  },
  zh: {
    name: "屏幕震动",
    meaning: "让镜头短暂偏移，增强落地等动作的力度感。",
    prompt: "{target} 角色落地加一小段镜头震动。左右交替，振幅每帧减半，结束要回到相机原位。",
    task: "落地后镜头水平交替震动，首帧偏移 +8 像素，每帧振幅减半，返回前四帧偏移",
  },
  ja: {
    name: "画面の揺れ",
    meaning: "カメラを短く揺らして着地などの力強さを伝えます。",
    prompt: "{target} で着地時に左右交互に振幅を半減し最後は元の位置に戻してください。",
    task: "着地後の水平のずれを +8 px から開始し、毎フレーム向きを変え振幅を半減して最初の 4 個を返して",
  },
  es: {
    name: "Sacudida de pantalla",
    meaning: "Desplaza la cámara brevemente para dar fuerza a eventos como un aterrizaje.",
    prompt: "En {target} alterna la sacudida al aterrizar, reduce a la mitad y restaura la cámara.",
    task: "Tras aterrizar alterna los desplazamientos horizontales desde +8 px y reduce la amplitud a la mitad cada fotograma. Devuelve los cuatro primeros",
  },
  ko: {
    name: "화면 흔들림",
    meaning: "카메라를 잠깐 흔들어 착지 같은 동작에 힘을 더합니다.",
    prompt: "{target} 착지 시 좌우 진폭을 매번 반으로 줄이고 카메라를 복원해 주세요.",
    task: "착지 후 수평 오프셋을 +8 px에서 시작하고 매 프레임 방향을 바꾸며 진폭을 절반으로 줄여 첫 네 값을 반환해 줘",
  },
  fr: {
    name: "Secousse de l’écran",
    meaning: "Un bref décalage de la caméra renforce un événement comme un atterrissage.",
    prompt: "En {target} alterne la secousse, divise son amplitude par deux et rétablis la caméra.",
    task: "À l’atterrissage alterne les décalages horizontaux à partir de +8 px et divise l’amplitude par deux à chaque image. Renvoie les quatre premiers",
  },
  tags: "Godot Unity C# Cinemachine camera shake game feel",
  related: ['parallax-scrolling', 'camera-follow', 'hitstop', 'impact-frame', 'squash-and-stretch'],
  demo: () => [0, 1, 2, 3].map(frame => 8 * (-0.5) ** frame),
  expected: [8, -4, 2, -1],
} satisfies WordDefinition
