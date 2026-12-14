import type { Phase } from '../types'

export default [
  {
    title: ['Define the character', '定人物造型', '人物を固める', 'Define al personaje', '인물 설정', 'Définir le personnage'],
    task: ['Give the same traveler a recognizable face, hairstyle and wardrobe. Repeat those details across shots.', '先写清旅客的脸型、发型和服装，后续镜头重复这些辨识点，减少换脸和换装。', '旅人の顔立ち、髪型、衣装を決め、各ショットで繰り返します。', 'Fija rostro, pelo y vestuario de la viajera. Repite esos rasgos en cada plano.', '여행자의 얼굴, 머리, 옷차림을 정해 컷마다 유지하세요.', 'Définis le visage, la coiffure et la tenue de la voyageuse. Répète ces repères à chaque plan.'],
    core: ['character-consistency', 'facial-features', 'wardrobe', 'hairstyle', 'silhouette', 'character-reference'],
  },
  {
    title: ['Direct the performance', '排动作与表情', '演技をつける', 'Dirige la actuación', '연기 연출', 'Diriger le jeu'],
    task: ['Show recognition without dialogue. Decide where she looks, what moves first and when her expression softens.', '不用台词表现认出熟人。写清看向哪里、哪个部位先动、何时放松表情。', '台詞なしで気づきを伝えます。視線、動く順番、表情が緩む瞬間を指定します。', 'Expresa el reconocimiento sin diálogo. Decide adónde mira, qué mueve primero y cuándo se relaja.', '대사 없이 알아보는 순간을 눈길과 동작 순서, 표정 변화로 보여 주세요.', 'Sans dialogue, indique où elle regarde, ce qui bouge en premier et quand elle se détend.'],
    core: ['eyeline', 'microexpression', 'body-language', 'head-turn', 'blocking', 'facial-expression', 'gesture', 'action-beat'],
  },
  {
    title: ['Frame the shot', '选景别与构图', '構図を決める', 'Encuadra el plano', '구도와 크기', 'Cadrer le plan'],
    task: ['Use a wide shot to locate her, then get close enough to read her eyes. Choose the angle and leave space for her gaze.', '远景交代车站，特写看清眼神。确定机位高低，并在视线方向留出空间。', '引きで駅を示し、寄りで目を見せます。カメラの高さと視線の余白を決めます。', 'Sitúa la estación en plano general y acerca el encuadre a sus ojos. Ajusta altura y aire de mirada.', '넓게 역을 보여 준 뒤 눈빛을 가까이 담으세요. 카메라 높이와 시선 여백을 정하세요.', 'Situe la gare en plan large puis rapproche-toi de son regard. Choisis la hauteur et laisse de l’espace devant elle.'],
    core: ['wide-shot', 'medium-shot', 'close-up', 'extreme-close-up', 'full-shot', 'rule-of-thirds', 'low-angle', 'high-angle', 'over-the-shoulder'],
  },
  {
    title: ['Move the camera', '设计运镜', 'カメラを動かす', 'Mueve la cámara', '카메라 움직임', 'Déplacer la caméra'],
    task: ['Pick one move. Specify its starting frame, path, speed and stopping point. Compare a push-in with a zoom.', '一次只选一种主要运镜，写清起幅、路径、速度和落幅。对比向前推轨与原地变焦。', '動きを一つ選び、始点、軌道、速度、終点を指定。前進とズームを比較します。', 'Elige un movimiento. Marca inicio, recorrido, velocidad y final. Compara avance y zoom.', '한 가지 움직임의 시작, 경로, 속도, 끝을 정하고 전진과 줌을 비교하세요.', 'Choisis un mouvement, son départ, sa trajectoire, sa vitesse et son arrêt. Compare travelling avant et zoom.'],
    core: ['push-in', 'tracking-shot', 'pan', 'tilt', 'pull-back', 'zoom-in', 'orbit-shot', 'locked-off', 'handheld'],
  },
  {
    title: ['Light and finish', '定光影与衔接', '光と仕上げ', 'Luz y montaje', '조명과 마무리', 'Éclairer et monter'],
    task: ['Set light direction, depth of field and the final hold. Check the face and screen direction across the cut.', '确定光从哪来、哪里清晰、结尾停多久。剪接时检查是否换脸、视线是否跳向另一边。', '光の向き、被写界深度、最後の静止を決め、顔と視線のつながりを確認します。', 'Define la luz, la profundidad de campo y la pausa final. Revisa rostro y dirección al cortar.', '빛 방향, 심도, 마지막 정지 시간을 정한 뒤 컷 사이 얼굴과 시선을 확인하세요.', 'Règle la lumière, la profondeur de champ et la pause finale. Vérifie le visage et le regard au raccord.'],
    core: ['shallow-depth-of-field', 'rack-focus', 'rim-light', 'soft-light', 'color-grading', 'long-take', 'end-frame', 'aspect-ratio'],
  },
] satisfies Phase[]
