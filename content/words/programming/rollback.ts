import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Rollback",
    meaning: "Restoring a previously working version when a release fails.",
    prompt: "Error rates spiked after our {target} release. Draft a rollback to the last healthy build, check database compatibility and list the metrics that confirm recovery.",
    task: "v1 ✓ → v2 ✓ → v3 ✗ · Find the latest healthy version when v3 fails.",
  },
  zh: {
    name: "回滚",
    meaning: "新版本出问题时，把服务切回能正常工作的版本。",
    prompt: "{target} 服务刚发布，错误率就飙升了。帮我拟一个回滚方案，确认上一稳定版还能读现在的表结构，列出恢复后要核对的指标。",
    task: "v1 ✓ → v2 ✓ → v3 ✗ · v3 失败时，从发布历史中找到最近的健康版本。",
  },
  ja: {
    name: "ロールバック",
    meaning: "障害時に正常だった版へ戻す操作です。",
    prompt: "{target} の公開後にエラーが急増しました。旧版の DB 互換性を確認し、ロールバック手順と復旧判定の指標をまとめてください。",
    task: "v1 ✓ → v2 ✓ → v3 ✗ · v3 の失敗時に直近の正常版を探します。",
  },
  es: {
    name: "Reversión",
    meaning: "Volver a una versión estable si falla una publicación.",
    prompt: "Tras publicar en {target} subieron los errores. Diseña la reversión, comprueba la compatibilidad con la base de datos y define métricas de recuperación.",
    task: "v1 ✓ → v2 ✓ → v3 ✗ · Busca la última versión sana si falla v3.",
  },
  ko: {
    name: "롤백",
    meaning: "문제가 발생했을 때 정상 버전으로 복원해요.",
    prompt: "{target} 배포 직후 오류율이 급증했어요. DB 호환성을 확인하고 직전 정상 버전으로 롤백할 절차와 복구 지표를 적어 주세요.",
    task: "v1 ✓ → v2 ✓ → v3 ✗ · v3 실패 시 가장 최근 정상 버전을 찾습니다.",
  },
  fr: {
    name: "Retour arrière",
    meaning: "Rétablir une version fonctionnelle en cas d’échec.",
    prompt: "Les erreurs ont bondi après la livraison en {target}. Prépare un retour arrière, vérifie la compatibilité avec la base et liste les indicateurs de reprise.",
    task: "v1 ✓ → v2 ✓ → v3 ✗ · Retrouve la dernière version stable si v3 échoue.",
  },
  tags: "release recovery revert 回滚 deployment",
  related: ['unit-test', 'deployment', 'git'],
  effect: [
    "The latest healthy release before v3 is {value}.",
    "v3 出错后，最近一个正常版本是 {value}。",
    "v3 の直前の正常版は {value}。",
    "La última versión estable es {value}.",
    "직전 정상 버전은 {value}입니다.",
    "Dernière version stable : {value}.",
  ],
  demo: () => {
    const history = ['v1', 'v2', 'v3']
    const healthy = new Set(['v1', 'v2'])
    return history.reverse().find(version => healthy.has(version))
  },
  expected: 'v2',
} satisfies WordDefinition
