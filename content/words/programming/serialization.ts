import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 2,
  order: 22,
  en: {
    name: "Serialization",
    meaning: "Convert structured data to a format you can store or send, such as JSON text.",
    task: "Convert an object with id 7 and name \"Ada\" into a compact JSON string in that order",
  },
  zh: {
    name: "序列化",
    meaning: "将结构化数据转换为可存储或传输的格式，例如 JSON 文本。",
    task: "将 id 为 7、name 为 \"Ada\" 的对象按此顺序转换为紧凑的 JSON 字符串",
  },
  ja: {
    name: "シリアライズ",
    meaning: "構造化データを JSON などの保存や送信に適した形式に変換します。",
    task: "id が 7、name が \"Ada\" のオブジェクトをこの順序で空白のない JSON 文字列にする",
  },
  es: {
    name: "Serialización",
    meaning: "Convierte datos estructurados a un formato que se puede guardar o enviar, como texto JSON.",
    task: "Convierte un objeto con id 7 y name \"Ada\" en una cadena JSON compacta en ese orden",
  },
  ko: {
    name: "직렬화",
    meaning: "구조화된 데이터를 JSON 텍스트처럼 저장하거나 전송할 수 있는 형식으로 바꿉니다.",
    task: "id가 7이고 name이 \"Ada\"인 객체를 이 순서대로 공백 없는 JSON 문자열로 변환해 줘",
  },
  fr: {
    name: "Sérialisation",
    meaning: "Transforme les données structurées en un format stockable ou transmissible, comme le texte JSON.",
    task: "Convertis un objet avec id 7 et name \"Ada\" en une chaîne JSON compacte dans cet ordre",
  },
  tags: "JSON Python JavaScript Java Go Protobuf encoding",
  related: ['api', 'middleware', 'validation', 'regular-expression'],
  demo: () => JSON.stringify({ id: 7, name: 'Ada' }),
  expected: '{"id":7,"name":"Ada"}',
} satisfies WordDefinition
