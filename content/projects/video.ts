import type { Project } from '../types'

export default {
  field: 'video',
  title: ['Someone on the platform', '雨夜站台，等的人来了', '雨のホームで再会', 'Reencuentro en el andén', '비 오는 승강장의 재회', 'Retrouvailles sur le quai'],
  goal: ['Direct a six-second reunion without dialogue. Build a video prompt and preview the framing.', '用 6 秒无对白镜头表现认出熟人的一刻。逐步写出视频提示词，预览取景。', '台詞なしの 6 秒で再会を描き、プロンプトと構図を確認します。', 'Dirige un reencuentro de seis segundos sin diálogo. Escribe el prompt y revisa el encuadre.', '대사 없이 6초로 재회를 연출하고 프롬프트와 구도를 확인하세요.', 'Raconte les retrouvailles en six secondes sans dialogue. Compose la consigne et vérifie le cadre.'],
  control: ['Frame', '画幅', '画面比率', 'Formato', '화면비', 'Format'],
  cases: [
    { label: '16:9', expected: ['1920 × 1080', '0–2 s · 2–4 s', 'x = 640 px', '1× → 2×', '5–6 s · 24 frames'] },
    { label: '1:1', expected: ['1080 × 1080', '0–2 s · 2–4 s', 'x = 360 px', '1× → 2×', '5–6 s · 24 frames'] },
    { label: '9:16', expected: ['1080 × 1920', '0–2 s · 2–4 s', 'x = 360 px', '1× → 2×', '5–6 s · 24 frames'] },
  ],
  steps: [
    {
      title: ['Cast the traveler', '固定人物造型', '人物を決める', 'Define la viajera', '인물 설정', 'Définir la voyageuse'],
      task: ['Six seconds, {input}, 24 fps, no dialogue. Rain at a night station. A woman in her thirties with a black bob and bronze hairpin wears a navy coat and red scarf throughout.', '6 秒，{input}，24 fps，无对白。夜雨中的车站，一位三十多岁的女子留黑色短发，别黄铜发夹，穿藏蓝雨衣、围红围巾，全程造型不变。', '6 秒、{input}、24 fps、台詞なし。雨の夜の駅。30 代の女性。黒いボブ、真鍮の髪留め、紺のコート、赤いマフラーを保つ。', 'Seis segundos, {input}, 24 fps, sin diálogo. Estación de noche bajo la lluvia. Mujer de treinta y tantos con pelo negro corto, pasador de latón, abrigo azul marino y bufanda roja sin cambios.', '6초, {input}, 24 fps, 대사 없음. 비 내리는 밤의 역. 30대 여성의 검은 단발, 황동 핀, 남색 우비와 빨간 목도리를 유지한다.', 'Six secondes, {input}, 24 fps, sans dialogue. Gare sous la pluie de nuit. Une trentenaire garde son carré noir, sa barrette en laiton, son manteau marine et son écharpe rouge.'],
      terms: [
        ['character-consistency', ['Repeat the same face and hairpin.', '发型和发夹是辨认人物的锚点。', '髪とピンを固定。', 'Conserva el pelo y el pasador.', '머리와 핀 유지.', 'Garde coiffure et barrette.']],
        ['wardrobe', ['Red stands out against navy.', '用红围巾衬出藏蓝雨衣。', '紺に赤を効かせる。', 'Rojo sobre azul marino.', '남색과 빨강을 대비한다.', 'Rouge sur bleu marine.']],
      ],
    },
    {
      title: ['Cue the reaction', '让眼神先动', '視線を動かす', 'Dirige la mirada', '시선 연출', 'Diriger le regard'],
      task: ['0–2 s: she waits. 2–4 s: her eyes find someone off screen right, then she smiles without showing teeth.', '0–2 秒，她安静等待。2–4 秒，眼睛先看向画面右侧的来人，随后露出不露齿的微笑。', '0〜2 秒は待つ。2〜4 秒で画面右の人に気づき、視線を移してから静かに微笑む。', '0–2 s espera. De 2 a 4 s mira a alguien fuera de cuadro a la derecha y luego sonríe sin mostrar los dientes.', '0~2초 기다린다. 2~4초에 화면 오른쪽을 먼저 보고 입을 다문 채 미소 짓는다.', '0–2 s : elle attend. De 2 à 4 s, ses yeux repèrent quelqu’un à droite hors champ, puis elle sourit, bouche fermée.'],
      terms: [
        ['eyeline', ['Look toward the arrival.', '用视线指向画外的人。', '画面外を見る。', 'Mira fuera de cuadro.', '화면 밖을 본다.', 'Regard hors champ.']],
        ['facial-expression', ['Delay the smile until recognition.', '看清以后才微笑。', '気づいた後に微笑む。', 'Sonríe después de reconocer.', '알아본 뒤 미소 짓는다.', 'Sourire après reconnaissance.']],
      ],
    },
    {
      title: ['Leave room to look', '给目光留白', '余白を作る', 'Deja aire', '시선 여백', 'Laisser de l’espace'],
      task: ['Start waist-up. Place her eyes on the left third and leave open space to the right.', '起幅取腰部以上中景，双眼中点落在左侧三分线上，右侧留白。', '腰上から開始。目の中心を左三分の一に置き、右に余白。', 'Empieza de cintura para arriba, ojos en el tercio izquierdo y aire a la derecha.', '허리 위로 시작하고 두 눈 중심을 왼쪽 삼분선에 두며 오른쪽을 비운다.', 'Commence à la taille, yeux au tiers gauche, espace libre à droite.'],
      terms: [
        ['medium-shot', ['Keep the scarf in view.', '中景保留围巾和肩线。', 'マフラーを残す。', 'Incluye la bufanda.', '목도리까지 담는다.', 'Garde l’écharpe visible.']],
        ['rule-of-thirds', ['Divide frame width by three.', '画幅宽度除以三，得到眼睛的横坐标。', '幅を 3 で割る。', 'Divide el ancho por tres.', '폭을 3으로 나눈다.', 'Divise la largeur par trois.']],
      ],
    },
    {
      title: ['Move closer', '靠近她的反应', '近づく', 'Acércate', '다가가기', 'Se rapprocher'],
      task: ['From 2 to 5 s, dolly in until her face doubles in size. Keep the eyes sharp and background lights blurred.', '第 2–5 秒缓慢向前推轨，直到脸在画面里的高度变成原来的两倍。保持眼睛清晰，背景灯光虚化。', '2〜5 秒で顔の大きさが倍になるまで前進。目は鮮明、背景の灯りはぼかす。', 'De 2 a 5 s avanza hasta duplicar el tamaño del rostro. Ojos nítidos, luces desenfocadas.', '2~5초에 얼굴 크기가 두 배가 될 때까지 전진한다. 눈은 선명하게, 배경 조명은 흐리게.', 'De 2 à 5 s, avance pour doubler la taille du visage. Yeux nets, lumières floues au fond.'],
      terms: [
        ['push-in', ['Move forward instead of zooming.', '移动机位而不是原地变焦。', 'ズームせず前進。', 'Avanza sin zoom.', '줌 대신 전진한다.', 'Avance sans zoom.']],
        ['shallow-depth-of-field', ['Separate eyes from lights.', '让站台灯退到虚焦处。', '照明をぼかす。', 'Desenfoca las luces.', '조명을 흐리게 한다.', 'Floute les lampes.']],
      ],
    },
    {
      title: ['Hold the ending', '留住最后一秒', '最後の間', 'Sostén el final', '마지막 여운', 'Tenir la fin'],
      task: ['Warm rim light on her hair throughout. From 5 to 6 s hold her smile and the final framing, with rain still falling. One continuous take.', '全程用暖色轮廓光勾亮发梢。第 5–6 秒保持笑容与构图，雨还在下。一镜到底。', '髪に暖色の縁取り。5〜6 秒は笑顔と構図を保ち、雨は降り続く。ワンカット。', 'Contraluz cálido en el pelo. De 5 a 6 s mantén sonrisa y cuadro mientras llueve. Una toma continua.', '따뜻한 빛으로 머리 윤곽을 살린다. 5~6초 미소와 구도를 유지하고 비는 계속 내린다. 한 컷으로.', 'Liseré chaud sur les cheveux. De 5 à 6 s, garde le sourire et le cadre sous la pluie. Une seule prise.'],
      terms: [
        ['rim-light', ['Trace a golden edge.', '让发梢与夜色分离。', '金色の輪郭。', 'Borde dorado.', '금빛 윤곽.', 'Contour doré.']],
        ['end-frame', ['One second at 24 fps is 24 frames.', '24 fps 下留一秒，就是 24 帧。', '1 秒は 24 コマ。', 'Un segundo son 24 fotogramas.', '1초는 24프레임.', 'Une seconde égale 24 images.']],
      ],
    },
  ],
  run: input => {
    const [horizontal, vertical] = input.split(':').map(Number)
    const unit = 1080 / Math.min(horizontal, vertical)
    const width = horizontal * unit
    const height = vertical * unit
    const duration = 6
    const hold = duration - 5
    return [`${width} × ${height}`, '0–2 s · 2–4 s', `x = ${width / 3} px`, '1× → 2×', `5–6 s · ${hold * 24} frames`]
  },
} satisfies Project
