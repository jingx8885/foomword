import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Deployment",
    meaning: "Putting a particular build into an environment where it can run.",
    prompt: "Plan the {target} service deployment to staging. Promote the same artifact only after smoke tests pass, and record which build is running.",
    task: "v41 ✓ · v42 ✗ · Filter two builds by test status and list the staging candidates.",
  },
  zh: {
    name: "部署",
    meaning: "把指定版本的程序放到目标环境，让它能在那里运行。",
    prompt: "给 {target} 服务设计一条部署流程。先发预发布环境，冒烟测试通过后再把同一份构建产物推到生产，保留版本号方便追溯。",
    task: "v41 ✓ · v42 ✗ · 两个版本中只有 41 通过测试，列出可部署到预发布环境的版本。",
  },
  ja: {
    name: "デプロイ",
    meaning: "指定のビルドを実行環境に配置することです。",
    prompt: "{target} サービスをステージングで確認後、スモークテストに通った同じ成果物を本番へ配布し、バージョンを記録する手順を書いてください。",
    task: "v41 ✓ · v42 ✗ · 2 件からテスト済みの配布候補を選びます。",
  },
  es: {
    name: "Despliegue",
    meaning: "Instalar una versión en el entorno donde se ejecutará.",
    prompt: "Planifica el despliegue del servicio en {target}. Promueve el mismo artefacto tras las pruebas básicas en preproducción y registra su versión.",
    task: "v41 ✓ · v42 ✗ · Filtra dos versiones según sus pruebas.",
  },
  ko: {
    name: "배포",
    meaning: "지정한 빌드를 실행 환경에 올리는 과정이에요.",
    prompt: "{target} 서비스를 스테이징에서 검증하고 스모크 테스트를 통과한 동일한 빌드를 운영에 올리는 절차와 버전 기록 방법을 작성해 주세요.",
    task: "v41 ✓ · v42 ✗ · 두 빌드에서 테스트를 통과한 후보를 찾습니다.",
  },
  fr: {
    name: "Déploiement",
    meaning: "Installation d’une version dans son environnement d’exécution.",
    prompt: "Prépare le déploiement du service en {target}. Après les tests de fumée en préproduction, promeus le même artefact et consigne la version.",
    task: "v41 ✓ · v42 ✗ · Sélectionne les versions validées parmi deux builds.",
  },
  tags: "deploy staging production release 发布 部署",
  related: ['unit-test', 'rollback', 'git'],
  effect: [
    "Only build 41 qualifies for staging. This does not deploy it.",
    "只有 41 号构建可以进入预发布环境。这里只做筛选，没有实际部署。",
    "検証環境の候補は 41 のみ。デプロイは行いません。",
    "Solo 41 es apta. No se despliega nada.",
    "41만 배포 후보입니다. 실제 배포는 하지 않습니다.",
    "Seule la version 41 est admissible. Aucun déploiement réel.",
  ],
  demo: () => {
    const builds = [{ id: 41, tests: true }, { id: 42, tests: false }]
    return builds.filter(build => build.tests).map(build => `staging-v${build.id}`)
  },
  expected: ['staging-v41'],
} satisfies WordDefinition
