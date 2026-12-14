import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Primary Key",
    meaning: "A non-null key that uniquely identifies a row.",
    prompt: "Titles can repeat in the {target} import. Use a stable primary key and report duplicate IDs before saving anything.",
    task: "Find duplicate keys in 12,14,12,18.",
  },
  zh: {
    name: "主键",
    meaning: "唯一标识一条记录且不能为空的键。",
    prompt: "{target} 导入脚本用标题区分草稿，重名就会覆盖。改用稳定的主键，写入前先报出重复 ID。",
    task: "找出 12、14、12、18 中重复的主键。",
  },
  ja: {
    name: "主キー",
    meaning: "各行を一意に示す空でないキーです。",
    prompt: "{target} の取込で同名の下書きが上書きされます。固定の主キーを使い、保存前に重複を報告してください。",
    task: "12、14、12、18 の重複を探します。",
  },
  es: {
    name: "Clave primaria",
    meaning: "Clave única y no nula de una fila.",
    prompt: "El importador en {target} sobrescribe títulos repetidos. Usa una clave primaria estable y detecta ID duplicados antes de guardar.",
    task: "Busca duplicados en 12,14,12,18.",
  },
  ko: {
    name: "기본 키",
    meaning: "행을 유일하게 식별하는 비어 있지 않은 키예요.",
    prompt: "{target} 가져오기에서 제목이 같으면 덮어써요. 기본 키를 사용하고 저장 전 중복 ID를 찾아 주세요.",
    task: "12,14,12,18에서 중복 키를 찾습니다.",
  },
  fr: {
    name: "Clé primaire",
    meaning: "Clé unique et non nulle d’une ligne.",
    prompt: "L’import en {target} écrase les titres identiques. Utilise une clé primaire stable et signale les doublons avant enregistrement.",
    task: "Cherche les doublons dans 12,14,12,18.",
  },
  tags: "database SQL PK unique ID 主键",
  related: ['data-model', 'database-schema', 'foreign-key'],
  effect: [
    "ID {0} occurs twice. Resolve the duplicate before importing.",
    "编号 {0} 出现两次，导入前要先解决冲突。",
    "ID {0} が重複しています。",
    "El ID {0} se repite.",
    "ID {0}이 중복됩니다.",
    "L’identifiant {0} est en double.",
  ],
  demo: () => {
    const ids = [12,14,12,18]
    return ids.filter((id,index) => ids.indexOf(id) !== index)
  },
  expected: [12],
} satisfies WordDefinition
