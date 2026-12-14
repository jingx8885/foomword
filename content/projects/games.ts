import type { Project } from '../types'

export default {
  field: 'games',
  title: ['Jump for the star', '跳过缺口摘星', '跳んで星を取る', 'Salta por la estrella', '점프로 별 모으기', 'Saute pour attraper l’étoile'],
  goal: [
    'Build a platform level where a slightly late jump can still land on the star.',
    '做一关平台跳跃，让玩家晚一点按跳也能落在星星上。',
    'ジャンプが少し遅れても星の上に着地できるステージを作ります。',
    'Crea un nivel de plataformas donde un salto algo tardío aún permita caer sobre la estrella.',
    '점프를 조금 늦게 눌러도 별 위에 착지할 수 있는 발판 스테이지를 만드세요.',
    'Crée un niveau de plateformes où un saut un peu tardif permet encore d’atterrir sur l’étoile.',
  ],
  control: ['Jump delay after edge', '离开边缘多久后按跳', '足場を離れてからの時間', 'Retraso tras el borde', '발판을 떠난 뒤 점프 지연', 'Délai après le bord'],
  cases: [
    { label: '50 ms', expected: ['[60,120)', 'x=70 · 50 ms', 'jump', 'x=130 · y=0', '★ × 1'] },
    { label: '100 ms', expected: ['[60,120)', 'x=80 · 100 ms', 'jump', 'x=140 · y=0', '★ × 0'] },
    { label: '150 ms', expected: ['[60,120)', 'x=90 · 150 ms', 'fall', 'x=120 · y=-36', '★ × 0'] },
  ],
  steps: [
    {
      title: ['Lay out the gap', '铺设平台和缺口', '足場に穴を作る', 'Diseña el hueco', '발판에 틈 만들기', 'Trace les plateformes'],
      task: [
        'Read ###...★## from x=0 in 20 px tiles. Only dots are empty. Return the gap as [start,end).',
        '从 x=0 起每格 20 像素，读取 ###...★##，只有点号是空地，返回缺口的左闭右开区间。',
        'x=0 から 20 px 刻みで ###...★## を読み、点だけを穴として区間 [開始,終了) を返して。',
        'Lee ###...★## desde x=0 en celdas de 20 px. Solo los puntos son huecos. Devuelve [inicio,fin).',
        'x=0에서 20 px 간격으로 ###...★##을 읽고 점만 빈칸으로 보고 틈을 [시작,끝)으로 반환해 줘.',
        'Lis ###...★## depuis x=0 par cases de 20 px. Seuls les points sont vides. Renvoie le trou [début,fin).',
      ],
      terms: [
        ['tilemap', [
          'Give each symbol a tile so the star and the ledges share one grid.',
          '每个符号对应一格，星星和平台边缘就能对齐。',
          '1 記号を 1 マスにして、星と足場を同じ格子に揃えます。',
          'Da una celda a cada símbolo para alinear la estrella y los bordes.',
          '기호마다 한 칸을 할당해 별과 발판을 같은 격자에 맞춰요.',
          'Une case par symbole place l’étoile et les bords sur la même grille.',
        ]],
        ['hitbox', [
          'Test the center of the feet against solid tile bounds so a sprite’s outline cannot hold it up.',
          '用脚底中心检测实心格的边界，避免角色贴图边缘悬在空中也算站稳。',
          '絵の端が残るだけで立てないように、足の中央を床の当たり判定に使います。',
          'Comprueba el centro de los pies contra la plataforma para que el borde del dibujo no sostenga al personaje.',
          '발바닥 중앙으로 발판 경계를 판정해 그림 끝이 걸려도 공중에 서 있지 않게 해요.',
          'Teste le centre des pieds contre les cases solides pour que le bord du dessin ne soutienne pas le personnage.',
        ]],
      ],
    },
    {
      title: ['Run off the ledge', '跑出平台边缘', '足場を走り抜ける', 'Corre más allá del borde', '발판 끝에서 달리기', 'Dépasse le bord'],
      task: [
        'From x=50 move right 10 px every 50 ms. Press jump {input} after reaching the gap. Report x and time off ground.',
        '从 x=50 开始，每 50 毫秒向右走 10 像素，进入缺口 {input} 后按跳，返回此时的 x 和离地时间。',
        'x=50 から 50 ms ごとに右へ 10 px 進み、穴に出て {input} 後にジャンプを押す時の x と経過時間を返して。',
        'Desde x=50 avanza 10 px a la derecha cada 50 ms. Pulsa salto {input} tras salir del borde y devuelve x y tiempo en el aire.',
        'x=50에서 50 ms마다 오른쪽으로 10 px 이동해 발판을 벗어난 지 {input} 뒤 점프를 누를 때의 x와 경과 시간을 반환해 줘.',
        'Depuis x=50, avance de 10 px à droite toutes les 50 ms. Saute {input} après le bord et donne x et le temps en l’air.',
      ],
      terms: [
        ['game-loop', [
          'Check the floor after each move to catch the first moment the feet leave it.',
          '每次移动后都检查脚下，找准角色离开平台的那一刻。',
          '移動のたびに床を確認し、足が離れた瞬間を捉えます。',
          'Revisa el suelo tras cada avance para detectar el instante en que los pies lo dejan.',
          '이동할 때마다 바닥을 확인해 발이 처음 떨어지는 순간을 찾아요.',
          'Après chaque déplacement, vérifie le sol pour repérer l’instant où les pieds le quittent.',
        ]],
        ['fixed-timestep', [
          'Count 50 ms ticks so the same button timing works on a slower screen.',
          '每步固定 50 毫秒，屏幕刷新慢也不会改变按键时机。',
          '50 ms 刻みなら画面の更新が遅くても同じタイミングで跳べます。',
          'Cuenta pasos de 50 ms para mantener el mismo ritmo en pantallas lentas.',
          '50 ms씩 계산해 화면 갱신이 느려도 점프 타이밍이 같아요.',
          'Des pas de 50 ms préservent le même timing sur un écran plus lent.',
        ]],
      ],
    },
    {
      title: ['Forgive a late tap', '给起跳留点余地', '遅れた入力を許す', 'Admite saltos tardíos', '늦은 점프 허용하기', 'Accorde un délai'],
      task: [
        'Use the time off ground. Return “jump” up to and including 100 ms, otherwise “fall”.',
        '根据上一步的离地时间，在 100 毫秒以内（含）返回 “jump”，否则返回 “fall”。',
        '足が離れてから 100 ms 以内なら “jump”、それを超えたら “fall” を返して。',
        'Usa el tiempo en el aire. Devuelve “jump” hasta 100 ms inclusive y “fall” después.',
        '발판을 떠난 시간이 100 ms 이하면 “jump”, 그보다 길면 “fall”을 반환해 줘.',
        'Avec le temps en l’air, renvoie “jump” jusqu’à 100 ms inclus, puis “fall” au-delà.',
      ],
      terms: [
        ['coyote-time', [
          'Keep the jump available briefly so a tap just past the edge still counts.',
          '刚跑出边缘时短暂保留起跳机会，晚按一点也能跳起来。',
          '足場を出た直後の入力も拾えるように、短い猶予を設けます。',
          'Conserva el salto un instante para aceptar la pulsación justo después del borde.',
          '가장자리를 벗어난 직후에도 잠시 점프를 허용해 늦은 입력을 살려요.',
          'Garde le saut disponible un instant pour accepter un appui juste après le bord.',
        ]],
        ['state-machine', [
          'Choose one state so only a valid jump can reset the downward speed.',
          '明确当前是跳跃还是下落，只有起跳成功才能重置下落速度。',
          '状態を一つに絞り、有効なジャンプだけが落下速度をリセットします。',
          'Elige un solo estado para que solo un salto válido cambie la velocidad de caída.',
          '점프와 낙하 중 하나만 골라 유효한 점프만 낙하 속도를 초기화해요.',
          'Choisis un seul état pour que seul un saut valide puisse interrompre la chute.',
        ]],
      ],
    },
    {
      title: ['Find the landing', '算出落点', '着地点を求める', 'Calcula el aterrizaje', '착지점 구하기', 'Calcule la réception'],
      task: [
        'Fall from rest at the edge with gravity 800 px/s². Jump sets +120 px/s. Stop on landing or below y=−30. Return x,y.',
        '从边缘 y=0 静止下落，重力 800 像素/秒²。起跳时竖直速度改为 +120 像素/秒。落地或低于 y=−30 时返回坐标。',
        '端の y=0 から重力 800 px/s² で自由落下し、ジャンプ時に上向き 120 px/s に変え、着地か y=−30 を下回った時の座標を返して。',
        'Cae desde reposo en el borde con gravedad 800 px/s². El salto fija +120 px/s. Devuelve x,y al aterrizar o bajar de y=−30.',
        '가장자리 y=0에서 중력 800 px/s²로 자유 낙하하다 점프하면 속도를 +120 px/s로 바꿔 착지하거나 y=−30 아래로 갈 때 좌표를 반환해 줘.',
        'Chute libre depuis le bord avec une gravité de 800 px/s². Le saut fixe +120 px/s. Renvoie x,y au sol ou sous y=−30.',
      ],
      terms: [
        ['delta-time', [
          'Convert each 50 ms step to 0.05 seconds before using speeds in pixels per second.',
          '先把每步 50 毫秒换成 0.05 秒，才和每秒的速度单位一致。',
          '毎秒の速さを使う前に 50 ms を 0.05 秒に直します。',
          'Convierte cada paso de 50 ms en 0.05 segundos para usar velocidades en píxeles por segundo.',
          '초당 속도를 쓰기 전에 한 단계 50 ms를 0.05초로 바꿔요.',
          'Convertis chaque pas de 50 ms en 0.05 seconde pour utiliser les vitesses en pixels par seconde.',
        ]],
        ['rigid-body', [
          'Track vertical speed under gravity and land only when the feet cross the floor from above.',
          '跟踪重力引起的速度变化，只有脚底从上方穿过地面才算落地。',
          '重力で変わる速度を追い、足が上から床を横切るときだけ着地させます。',
          'Actualiza la velocidad con la gravedad y acepta el aterrizaje solo al cruzar el suelo desde arriba.',
          '중력에 따라 속도를 바꾸고 발이 위에서 바닥을 통과할 때만 착지로 봐요.',
          'Suis la vitesse sous la gravité et ne valide le contact que si les pieds arrivent par le haut.',
        ]],
      ],
    },
    {
      title: ['Collect the star', '落地摘星', '星を回収する', 'Recoge la estrella', '별 획득하기', 'Ramasse l’étoile'],
      task: [
        'Start with an empty bag. Award one star only for landing on the ★ tile. Return the star count.',
        '背包初始为空，只有落在 ★ 这一格才获得一颗星，返回星星数量。',
        '空のバッグから始め、★ のマスに着地したときだけ星を 1 個入れて、星の数を返して。',
        'Empieza con la mochila vacía. Suma una estrella solo al caer en la casilla ★ y devuelve el total.',
        '빈 가방에서 시작해 ★ 칸에 착지한 경우에만 별 하나를 넣고 별 개수를 반환해 줘.',
        'Pars avec un sac vide. Ajoute une étoile uniquement à l’atterrissage sur la case ★ et renvoie le total.',
      ],
      terms: [
        ['trigger-volume', [
          'Check the star tile on landing so flying over it earns nothing.',
          '落地时才检测星星区域，从星星上方飞过不会得分。',
          '着地時に星の範囲を調べるので、上を通るだけでは取れません。',
          'Comprueba la casilla al aterrizar para que pasar por encima no dé premio.',
          '착지할 때 별 영역을 검사해 위로 지나가면 보상을 주지 않아요.',
          'Teste la zone à l’atterrissage pour ne rien accorder lors d’un simple survol.',
        ]],
        ['inventory-system', [
          'Store each collected tile once so standing still cannot add more stars.',
          '记录已经拾取的格子，站着不动也不会反复加星。',
          '回収したマスを一度だけ登録し、立ち続けても星が増えないようにします。',
          'Registra cada casilla una sola vez para no sumar estrellas al quedarse quieto.',
          '획득한 칸을 한 번만 기록해 가만히 서 있어도 별이 늘지 않게 해요.',
          'Enregistre chaque case une seule fois pour ne pas cumuler des étoiles sur place.',
        ]],
      ],
    },
  ],
  run(input: string) {
    const tiles = [...'###...★##']
    const size = 20
    const gapStart = tiles.indexOf('.') * size
    const gapEnd = (tiles.lastIndexOf('.') + 1) * size
    const tick = 50
    const delay = Number.parseInt(input, 10)
    let position = 50
    let elapsed = 0
    while (position < gapStart || elapsed < delay) {
      if (position >= gapStart) elapsed += tick
      position += 10
    }
    const press = `x=${position} · ${elapsed} ms`
    const state = elapsed <= 100 ? 'jump' : 'fall'
    const gravity = 800
    const fallingTime = elapsed / 1000
    const seconds = tick / 1000
    let height = -0.5 * gravity * fallingTime ** 2
    let speed = state === 'jump' ? 120 : -gravity * fallingTime
    let landed = false
    while (!landed && height >= -30) {
      const previous = height
      position += 10
      height += speed * seconds - 0.5 * gravity * seconds ** 2
      speed -= gravity * seconds
      landed = position >= gapEnd && position < tiles.length * size && previous > 0 && height <= 0
      if (landed) height = 0
    }
    const inventory = new Set()
    const tile = Math.floor(position / size)
    if (landed && tiles[tile] === '★') inventory.add(tile)
    return [`[${gapStart},${gapEnd})`, press, state, `x=${position} · y=${Math.round(height)}`, `★ × ${inventory.size}`]
  },
} satisfies Project
