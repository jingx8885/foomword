import type { Phase } from '../types'

export default [
  {
    core: ['core-loop', 'game-loop', 'win-condition', 'state-machine', 'tilemap', 'delta-time'],
    title: ['Prototype the loop', '搭建玩法原型', '遊びの原型を作る', 'Crea el prototipo', '게임 원형 만들기', 'Créer un prototype'],
    task: [
      'Define the win condition and build a small level you can start, finish and restart.',
      '定下获胜条件，搭一个能开始、能通关、能重玩的小关卡。',
      '勝利条件を決め、開始、クリア、再挑戦ができる小さなステージを作ります。',
      'Define cómo ganar y crea un nivel pequeño que puedas iniciar, completar y reiniciar.',
      '승리 조건을 정하고 시작부터 클리어, 재시작까지 가능한 작은 스테이지를 만드세요.',
      'Fixe la condition de victoire et crée un petit niveau que tu peux lancer, terminer et recommencer.',
    ],
  },
  {
    core: ['input-mapping', 'character-controller', 'collision-detection', 'camera-follow', 'rigid-body', 'hitbox'],
    title: ['Build player controls', '实现角色操控', '操作を組み込む', 'Implementa los controles', '캐릭터 조작 구현하기', 'Créer les commandes'],
    task: [
      'Connect input to movement and check that walls stop the player while the camera follows.',
      '用按键控制角色移动，检查墙壁能否挡住角色、镜头能否跟上。',
      'キー入力でキャラクターを動かし、壁で止まるか、カメラが追従するかを確認します。',
      'Mueve al personaje con las teclas y comprueba que las paredes lo detengan y la cámara lo siga.',
      '키로 캐릭터를 움직여 벽에서 멈추는지, 카메라가 잘 따라오는지 확인하세요.',
      'Déplace le personnage avec les touches et vérifie que les murs l’arrêtent et que la caméra le suit.',
    ],
  },
  {
    core: ['pathfinding', 'animation-state-machine', 'sprite-animation', 'keyframe', 'navmesh', 'behavior-tree'],
    title: ['Animate character behavior', '编排行为动画', '行動と動きをつなぐ', 'Anima a los personajes', '행동과 애니메이션 연결하기', 'Animer les personnages'],
    task: [
      'Guide a character around obstacles and switch from walking to idle animation at the destination.',
      '让角色绕开障碍走到目标点，到达后从行走动画切换到待机动画。',
      'キャラクターが障害物を避けて目的地に着いたら、歩行から待機のアニメーションに切り替えます。',
      'Haz que el personaje rodee los obstáculos y pase de la animación de caminar a la de reposo al llegar.',
      '캐릭터가 장애물을 피해 목적지에 도착하면 걷기 애니메이션을 대기 애니메이션으로 바꾸세요.',
      'Fais contourner les obstacles au personnage et passe de l’animation de marche à celle de repos à l’arrivée.',
    ],
  },
  {
    core: ['visual-feedback', 'particle-system', 'sound-effect', 'screen-shake', 'hitstop', 'shader'],
    title: ['Polish visual feedback', '打磨画面反馈', '視覚効果を磨く', 'Ajusta los efectos', '시각 효과 다듬기', 'Affiner les effets'],
    task: [
      'Add a brief pause and particles on collision so players can see exactly when contact occurs.',
      '在碰撞瞬间加入短暂停顿和粒子效果，让玩家看清接触的时机。',
      '衝突した瞬間に短い停止と粒子の演出を入れ、接触のタイミングが分かるようにします。',
      'Añade una pausa breve y partículas al chocar para que se aprecie el instante del contacto.',
      '충돌 순간에 짧은 정지와 입자 효과를 넣어 플레이어가 접촉 시점을 알아볼 수 있게 하세요.',
      'Ajoute une courte pause et des particules à la collision pour rendre le moment du contact bien visible.',
    ],
  },
  {
    core: ['frame-rate', 'frame-budget', 'game-build', 'playtesting', 'draw-call', 'object-pooling'],
    title: ['Test the build', '验证发布版本', 'リリース版を検証する', 'Prueba la versión', '출시 버전 검증하기', 'Tester la version'],
    task: [
      'Play through the busiest scene on the target device and check frame rate and controls before release.',
      '在目标设备上跑完最繁忙的场景，确认帧率和操作响应达标后发布。',
      '対象端末で負荷の高い場面を最後まで遊び、フレームレートと操作の応答を確認してから公開します。',
      'Juega la escena más exigente en el dispositivo de destino y comprueba los fotogramas por segundo y los controles antes de publicar.',
      '목표 기기에서 가장 복잡한 장면을 끝까지 플레이하고 프레임 속도와 조작 반응을 확인한 뒤 출시하세요.',
      'Joue la scène la plus chargée sur l’appareil cible et vérifie la fluidité et la réactivité des commandes avant publication.',
    ],
  },
] satisfies Phase[]
