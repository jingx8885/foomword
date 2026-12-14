import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 12,
  order: 23,
  en: {
    name: "RTL",
    meaning: "Describe how values move between registers and how logic computes their next values each clock.",
    prompt: "The {target} RTL simulator updates registers in sequence. Compute all next values from the previous cycle before committing them together.",
    task: "Start registers [A,B] at [1,4]. On one clock, update A←B and B←A+1 simultaneously. Return [A,B]",
  },
  zh: {
    name: "寄存器传输级",
    meaning: "描述寄存器间的数据传递，以及组合逻辑如何计算下一拍的值。",
    prompt: "{target} RTL 模拟器把寄存器按顺序更新了。先用上周期的值算完所有下一状态，再统一提交。",
    task: "寄存器 [A,B] 初值为 [1,4]，同一拍同时更新 A←B 和 B←A+1，返回 [A,B]",
  },
  ja: {
    name: "レジスタ転送レベル",
    meaning: "レジスタ間のデータ転送と各クロックで次の値を求める論理を記述します。",
    prompt: "{target} の RTL で前周期から次の全値を計算し同時に反映してください。",
    task: "レジスタ [A,B] の初期値を [1,4] とし、同じクロックで A←B と B←A+1 を同時に更新して [A,B] を返して",
  },
  es: {
    name: "Nivel de transferencia de registros",
    meaning: "Describe las transferencias entre registros y la lógica que calcula sus próximos valores en cada ciclo.",
    prompt: "En {target} calcula registros desde el ciclo anterior y actualiza todos a la vez.",
    task: "Con [A,B] iniciales en [1,4], actualiza a la vez A←B y B←A+1 en un ciclo. Devuelve [A,B]",
  },
  ko: {
    name: "레지스터 전송 수준",
    meaning: "레지스터 사이의 데이터 전송과 각 클록에서 다음 값을 구하는 논리를 기술합니다.",
    prompt: "{target} RTL에서 이전 주기 값으로 다음 상태를 구한 뒤 동시에 반영해 주세요.",
    task: "초깃값 [A,B]=[1,4]에서 한 클록에 A←B와 B←A+1을 동시에 갱신한 뒤 [A,B]를 반환해 줘",
  },
  fr: {
    name: "Niveau transfert de registres",
    meaning: "On décrit les transferts entre registres et la logique qui calcule leurs prochaines valeurs à chaque cycle.",
    prompt: "En {target} calcule tous les registres depuis le cycle précédent puis applique-les ensemble.",
    task: "Depuis [A,B]=[1,4], applique simultanément A←B et B←A+1 en un cycle. Renvoie [A,B]",
  },
  tags: "register transfer level nonblocking SystemVerilog VHDL FPGA ASIC",
  related: ['finite-state-machine', 'fpga', 'hdl'],
  demo: () => {
    const [oldA, oldB] = [1, 4]
    return [oldB, oldA + 1]
  },
  expected: [4, 2],
} satisfies WordDefinition
