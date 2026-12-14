import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "CI/CD",
    meaning: "Automated checks integrate changes and prepare or deliver a release.",
    prompt: "Set up CI/CD for our {target} project. Test every pull request and allow a release only when the build, tests and review all pass.",
    task: "build ✓ · test ✗ · review ✓ · Report which of build, test and review failed.",
  },
  zh: {
    name: "持续集成与交付",
    meaning: "自动检查每次改动，并把合格的版本准备好或发布出去。",
    prompt: "帮 {target} 项目配好 CI/CD。每个 PR 自动跑测试，构建、测试、评审有一项没过就阻止发布，并显示卡在哪一步。",
    task: "build ✓ · test ✗ · review ✓ · 找出构建、测试、评审中未通过的环节。",
  },
  ja: {
    name: "継続的統合とデリバリー",
    meaning: "変更を自動検証し、リリース可能な状態にします。",
    prompt: "{target} の CI/CD を構築し、各 PR を検査して、ビルド、テスト、レビューが揃うまで公開を止めてください。",
    task: "build ✓ · test ✗ · review ✓ · 失敗した検査を抽出します。",
  },
  es: {
    name: "Integración y entrega continuas",
    meaning: "Automatizan la validación y la preparación de versiones.",
    prompt: "Configura CI/CD en {target} para probar cada PR y exigir compilación, pruebas y revisión antes de publicar.",
    task: "build ✓ · test ✗ · review ✓ · Identifica los controles fallidos.",
  },
  ko: {
    name: "지속적 통합 및 배포",
    meaning: "변경을 자동 검증하고 출시를 준비해요.",
    prompt: "{target} 프로젝트 CI/CD에서 PR마다 테스트하고 빌드, 테스트, 검토가 통과할 때만 출시하게 해 주세요.",
    task: "build ✓ · test ✗ · review ✓ · 실패한 검사를 찾습니다.",
  },
  fr: {
    name: "Intégration et livraison continues",
    meaning: "Elles automatisent les vérifications et la préparation des versions.",
    prompt: "Configure la CI/CD en {target} pour tester chaque PR et exiger compilation, tests et revue avant publication.",
    task: "build ✓ · test ✗ · review ✓ · Relève les contrôles en échec.",
  },
  tags: "continuous integration continuous delivery pipeline GitHub Actions 持续集成 持续交付",
  related: ['unit-test', 'deployment', 'rollback'],
  effect: [
    "Build and review passed. The failing test blocks release.",
    "构建和评审已通过，测试失败阻止了发布。",
    "ビルドとレビューは成功、テスト失敗で公開停止。",
    "Compilación y revisión pasan. El fallo de prueba bloquea la entrega.",
    "빌드와 검토는 통과했지만 테스트 실패로 배포가 중단됩니다.",
    "Compilation et revue réussies. Le test en échec bloque la livraison.",
  ],
  demo: () => {
    const checks = { build: true, test: false, review: true }
    return Object.entries(checks).filter(([, passed]) => !passed).map(([name]) => name)
  },
  expected: ['test'],
} satisfies WordDefinition
