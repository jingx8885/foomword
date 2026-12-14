import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 10,
  order: 50,
  en: {
    name: "Peephole Optimization",
    meaning: "Look at a short sequence of instructions and replace a pattern with a simpler equivalent.",
    prompt: "Simplify our {target} classroom integer calculator’s operation list. Drop additions of zero and multiplications by one, then replay the list to verify the same final value.",
    task: "Simplify the toy integer sequence [ADD 0,MUL 3,MUL 1,ADD 2] by removing operations that leave the value unchanged",
  },
  zh: {
    name: "窥孔优化",
    meaning: "观察短小的连续指令，把特定模式替换成更简单的等价形式。",
    prompt: "{target} 课堂整数计算器里，把加 0、乘 1 这种无效步骤去掉。简化后重新执行，核对最终结果不变。",
    task: "在教学整数指令 [ADD 0,MUL 3,MUL 1,ADD 2] 中去掉不改变数值的操作，返回剩余指令",
  },
  ja: {
    name: "覗き穴最適化",
    meaning: "短い命令列のパターンを探して、より簡単な等価な命令列に置き換えます。",
    prompt: "{target} の整数教材で 0 加算と 1 乗算を除き結果を照合してください。",
    task: "教材用の整数命令 [ADD 0,MUL 3,MUL 1,ADD 2] から値を変えない演算を除き残りを返して",
  },
  es: {
    name: "Optimización de mirilla",
    meaning: "Examina unas pocas instrucciones y sustituye un patrón por otro equivalente más sencillo.",
    prompt: "En la calculadora entera en {target} quita sumas de cero y productos por uno y compara resultados.",
    task: "Simplifica la secuencia entera de ejemplo [ADD 0,MUL 3,MUL 1,ADD 2] eliminando las operaciones que no cambian el valor",
  },
  ko: {
    name: "핍홀 최적화",
    meaning: "짧은 명령어 묶음에서 패턴을 찾아 동등하고 더 간단한 형태로 바꿉니다.",
    prompt: "{target} 정수 교재에서 0 더하기와 1 곱하기를 빼고 결과를 확인해 주세요.",
    task: "예제 정수 명령 [ADD 0,MUL 3,MUL 1,ADD 2]에서 값을 바꾸지 않는 연산을 제거하고 나머지를 반환해 줘",
  },
  fr: {
    name: "Optimisation locale par fenêtre",
    meaning: "On examine une courte suite d’instructions pour remplacer un motif par un équivalent plus simple.",
    prompt: "Dans le calculateur entier en {target} retire les additions de zéro et produits par un et vérifie le résultat.",
    task: "Simplifie la suite d’exemple sur entiers [ADD 0,MUL 3,MUL 1,ADD 2] en supprimant les opérations qui ne changent pas la valeur",
  },
  tags: "optimizer compiler local rewrite instruction simplification IR",
  related: ['three-address-code', 'intermediate-representation'],
  demo: () => ['ADD 0', 'MUL 3', 'MUL 1', 'ADD 2'].filter(line => line !== 'ADD 0' && line !== 'MUL 1'),
  expected: ['MUL 3', 'ADD 2'],
} satisfies WordDefinition
