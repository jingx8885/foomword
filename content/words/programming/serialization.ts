import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 2,
  order: 22,
  en: {
    name: "Serialization",
    meaning: "Convert structured data to a format you can store or send, such as JSON text.",
    prompt: "The {target} export changes on each run. Serialize the public fields in a stable order as compact JSON and add a round-trip check.",
    task: "Convert an object with id 7 and name \"Ada\" into a compact JSON string in that order",
  },
  zh: {
    name: "序列化",
    meaning: "将结构化数据转换为可存储或传输的格式，例如 JSON 文本。",
    prompt: "{target} 导出文件每次 diff 都有变化。按固定顺序把公开字段序列化成紧凑 JSON，再反序列化核对内容。",
    task: "将 id 为 7、name 为 \"Ada\" 的对象按此顺序转换为紧凑的 JSON 字符串",
  },
  ja: {
    name: "シリアライズ",
    meaning: "構造化データを JSON などの保存や送信に適した形式に変換します。",
    prompt: "{target} で公開項目を固定順の JSON にし、復元後も一致するか検証してください。",
    task: "id が 7、name が \"Ada\" のオブジェクトをこの順序で空白のない JSON 文字列にする",
  },
  es: {
    name: "Serialización",
    meaning: "Convierte datos estructurados a un formato que se puede guardar o enviar, como texto JSON.",
    prompt: "Serializa campos públicos en JSON compacto y estable en {target} y comprueba la lectura de vuelta.",
    task: "Convierte un objeto con id 7 y name \"Ada\" en una cadena JSON compacta en ese orden",
  },
  ko: {
    name: "직렬화",
    meaning: "구조화된 데이터를 JSON 텍스트처럼 저장하거나 전송할 수 있는 형식으로 바꿉니다.",
    prompt: "{target}로 공개 필드를 고정 순서의 JSON으로 만들고 복원 결과를 검사해 주세요.",
    task: "id가 7이고 name이 \"Ada\"인 객체를 이 순서대로 공백 없는 JSON 문자열로 변환해 줘",
  },
  fr: {
    name: "Sérialisation",
    meaning: "Transforme les données structurées en un format stockable ou transmissible, comme le texte JSON.",
    prompt: "En {target} sérialise les champs publics en JSON compact dans un ordre fixe et teste la relecture.",
    task: "Convertis un objet avec id 7 et name \"Ada\" en une chaîne JSON compacte dans cet ordre",
  },
  tags: "JSON Python JavaScript Java Go Protobuf encoding",
  related: ['api', 'middleware', 'validation', 'regular-expression'],
  demo: () => JSON.stringify({ id: 7, name: 'Ada' }),
  expected: '{"id":7,"name":"Ada"}',
} satisfies WordDefinition
