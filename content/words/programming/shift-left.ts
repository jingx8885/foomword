import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: 'Shift Left',
    meaning: 'Move a check earlier in the workflow. When you keep correcting an agent for the same mistake, turn the correction into a rule the agent can run before submitting work.',
    prompt: 'In {target}, move the check for empty page titles to stage {input}. Add a failing fixture, verify a valid title still passes and show where the agent sees the error.',
    task: 'A blank title enters a four-stage pipeline. Check at stage {input} (1 local, 2 CI, 3 review). Stop on failure. How many later stages, including release, are skipped?',
  },
  zh: {
    name: '左移',
    meaning: '把检查提前到工作流程的更早阶段。如果总在纠正智能体的同一个错误，就把这条反馈写成它提交前能运行的检查。',
    prompt: '用 {target} 把网页标题不能为空的检查移到第 {input} 阶段。加一个应失败的样例，确认有效标题仍通过，并展示智能体在哪一步看到报错。',
    task: '空白标题依次经过本地、持续集成、人工评审和发布。在第 {input} 阶段检查，失败就停止。后面有几个阶段可以跳过？',
  },
  ja: {
    name: 'シフトレフト',
    meaning: 'チェックを工程の前半に移すことです。エージェントに同じ指摘を繰り返すなら、提出前に実行できる検査にします。',
    prompt: '{target} で空のページタイトルの検査を第 {input} 段階に移してください。失敗例と正常例を試し、どこでエラーが出るかを示してください。',
    task: '空のタイトルがローカル、CI、レビュー、公開の順に進みます。第 {input} 段階の検査で停止すると、後の何段階を省けますか？',
  },
  es: {
    name: 'Adelantar las comprobaciones',
    meaning: 'Trasladar un control a una etapa anterior. Si corriges el mismo error del agente una y otra vez, conviértelo en una regla que pueda ejecutar antes de entregar el trabajo.',
    prompt: 'En {target}, mueve la detección de títulos vacíos a la etapa {input}. Añade un caso fallido, verifica un título válido e indica dónde ve el agente el error.',
    task: 'Un título vacío pasa por desarrollo local, CI, revisión y publicación. Si se detiene en la etapa {input}, ¿cuántas etapas posteriores se omiten?',
  },
  ko: {
    name: '시프트 레프트',
    meaning: '검사를 더 이른 단계로 옮겨요. 에이전트에 같은 실수를 반복해 지적한다면 제출 전에 실행할 수 있는 규칙으로 바꿔 보세요.',
    prompt: '{target}로 빈 페이지 제목 검사를 {input}단계로 옮기세요. 실패 예시를 추가하고 정상 제목이 통과하는지 확인한 다음 오류가 표시되는 단계를 보여 주세요.',
    task: '빈 제목이 로컬, CI, 검토, 배포 순으로 진행돼요. {input}단계에서 검사에 실패해 멈추면 몇 단계가 생략될까요?',
  },
  fr: {
    name: 'Anticipation des contrôles',
    meaning: 'Avancer un contrôle dans le processus. Si tu corriges souvent la même erreur de l’agent, transforme ta remarque en règle exécutable avant la remise du travail.',
    prompt: 'En {target}, déplace le contrôle des titres vides à l’étape {input}. Ajoute un cas d’échec, teste un titre valide et indique où l’agent voit l’erreur.',
    task: 'Un titre vide passe par les étapes locale, CI, revue et publication. Si le contrôle l’arrête à l’étape {input}, combien d’étapes suivantes évite-t-on ?',
  },
  tags: 'shift left testing agent feedback validation CI 检查前移 测试左移 智能体 javascript typescript python',
  related: ['regression-test', 'ci-cd', 'agent-trust-level'],
  trial: { variable: 'Stage', initial: 2, alternatives: { 1: 3, 3: 1 } },
  demo: (checkAt = 2) => {
    const title = '  '
    const stages = ['local', 'CI', 'review', 'release']
    for (let stage = 1; stage <= stages.length; stage++) {
      if (stage === checkAt && !title.trim()) return stages.length - stage
    }
    return 0
  },
  expected: 2,
  effect: [
    'The check stops the error before {value} more stages. Move it to stage 1 so the agent can fix the title locally.',
    '这次拦截省去了后续 {value} 个阶段。在第 1 阶段检查，智能体就可以在本地修好标题。',
    '後の {value} 段階を省けます。第 1 段階ならローカルでタイトルを直せます。',
    'Se evitan {value} etapas. En la primera, el agente puede corregir el título localmente.',
    '이후 {value}개 단계를 건너뛰어요. 첫 단계에서 검사하면 로컬에서 바로 수정할 수 있어요.',
    'On évite {value} étapes. À la première étape, l’agent peut corriger le titre en local.',
  ],
} satisfies WordDefinition
