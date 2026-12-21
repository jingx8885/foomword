import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: 'Agent Trust Level',
    meaning: 'How much freedom you give an agent for a particular task. This Foomword example uses three levels. It keeps production releases under human control at every level.',
    prompt: 'Use {target} to enforce level {input} for a documentation agent. Separate inspection, edits and publishing. Show what needs approval and stop if the active permission mode is unknown.',
    task: 'Reading is allowed. For a local edit, level 0 blocks it, 1 asks first and 2 allows it. Publishing always needs approval. Return the decisions at level {input}.',
  },
  zh: {
    name: '智能体信任等级',
    meaning: '针对一项具体任务，你愿意让智能体自主操作到哪一步？本站用三档演示如何划分权限，每一档都把正式发布留给人确认。',
    prompt: '用 {target} 为文档智能体落实第 {input} 档权限。分开控制查看、编辑和发布，标出哪些动作要审批。无法确认实际生效的权限时暂停操作。',
    task: '允许读取。对本地编辑，0 档禁止，1 档先询问，2 档允许。发布始终要确认。返回第 {input} 档下读、改、发三个动作的决定。',
  },
  ja: {
    name: 'エージェントの信頼レベル',
    meaning: '個々の作業でエージェントにどこまで任せるかを表します。Foomword の例では 3 段階に分け、どの段階でも本番公開には人の承認を求めます。',
    prompt: '{target} で文書エージェントにレベル {input} を適用してください。閲覧、編集、公開を分け、承認が必要な操作を示し、有効な権限が不明なら停止してください。',
    task: '閲覧は許可します。ローカル編集は 0 で禁止、1 で要確認、2 で許可します。公開は常に要確認です。レベル {input} での各判定を返してください。',
  },
  es: {
    name: 'Nivel de confianza del agente',
    meaning: 'Cuánta autonomía le das a un agente para una tarea concreta. Este ejemplo de Foomword usa tres niveles y siempre reserva la publicación para aprobación humana.',
    prompt: 'Aplica el nivel {input} a un agente de documentación en {target}. Separa lectura, edición y publicación. Muestra qué requiere aprobación y detente si desconoces los permisos efectivos.',
    task: 'Se permite leer. El nivel 0 bloquea la edición local, el 1 pide permiso y el 2 la permite. Publicar siempre requiere aprobación. Devuelve las decisiones para el nivel {input}.',
  },
  ko: {
    name: '에이전트 신뢰 수준',
    meaning: '특정 작업에서 에이전트에 맡길 자율성의 범위예요. Foomword 예시는 세 단계로 나누며 모든 단계에서 실제 배포에는 사람의 승인이 필요해요.',
    prompt: '{target}로 문서 에이전트에 {input}단계를 적용하세요. 읽기, 수정, 게시를 나누고 승인이 필요한 작업을 표시하세요. 실제 권한을 모르면 중단하세요.',
    task: '읽기는 허용해요. 로컬 수정은 0단계에서 금지, 1단계에서 승인 요청, 2단계에서 허용해요. 게시는 항상 승인이 필요해요. {input}단계의 판정을 반환하세요.',
  },
  fr: {
    name: 'Niveau de confiance de l’agent',
    meaning: 'Autonomie accordée à un agent pour une tâche précise. Dans cet exemple de Foomword, chacun des trois niveaux réserve la publication à une validation humaine.',
    prompt: 'Applique le niveau {input} à un agent de documentation en {target}. Sépare lecture, modification et publication. Indique les validations nécessaires et arrête le travail si les droits effectifs sont inconnus.',
    task: 'Lecture autorisée. Pour une modification locale, le niveau 0 interdit, le 1 demande confirmation et le 2 autorise. Publier exige toujours une validation. Renvoie les décisions au niveau {input}.',
  },
  tags: 'agent trust levels autonomy approval permission delegation agentic 智能体信任级别 代理信任等级 授权 审批 javascript typescript python',
  related: ['tool-calling', 'shift-left', 'acceptance-criteria'],
  trial: {
    variable: 'Level',
    initial: 1,
    alternatives: {
      0: { read: 'allow', edit: 'deny', publish: 'ask' },
      2: { read: 'allow', edit: 'allow', publish: 'ask' },
    },
  },
  demo: (level = 1) => {
    const edit = level === 2 ? 'allow' : level === 1 ? 'ask' : 'deny'
    return { read: 'allow', edit, publish: 'ask' }
  },
  expected: { read: 'allow', edit: 'ask', publish: 'ask' },
  effect: [
    'Local edit → {edit}. Raising the level changes only this decision. The agent must still ask before publishing.',
    '本地编辑的决定为 {edit}。deny 表示禁止，ask 表示先询问，allow 表示允许。调高档位只改变编辑权限，发布仍要确认。',
    '編集の判定は {edit} です。変わるのは編集権限だけで、公開には常に承認が必要です。',
    'Edición local → {edit}. Solo cambia ese permiso. Publicar sigue requiriendo confirmación.',
    '로컬 수정 판정은 {edit}예요. 수정 권한만 바뀌고 게시는 여전히 승인이 필요해요.',
    'Modification locale → {edit}. Seul ce droit change. La publication exige toujours une validation.',
  ],
} satisfies WordDefinition
