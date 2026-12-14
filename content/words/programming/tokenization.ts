import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 6,
  order: 44,
  en: {
    name: "Tokenization",
    meaning: "Split text into units a model can process. The exact pieces depend on the tokenizer.",
    prompt: "Our {target} syntax highlighter colors the equals sign as part of an identifier. Split names, integers and operators into separate tokens while skipping whitespace.",
    task: "Build a toy tokenizer for \"let sum=42\" that groups letters, groups digits, keeps \"=\" separately and skips spaces",
  },
  zh: {
    name: "分词",
    meaning: "将文本拆成模型可以处理的词元，具体切分方式取决于分词器。",
    prompt: "{target} 语法高亮把等号也算进变量名了。标识符、整数和运算符分别切成词法单元，跳过空白。",
    task: "给 \"let sum=42\" 写一个简易分词器，连续字母和连续数字分别成组，单独保留 \"=\"，跳过空格",
  },
  ja: {
    name: "トークン化",
    meaning: "文章をモデルが処理できる単位に分けます。分け方はトークナイザーによって変わります。",
    prompt: "{target} の強調表示で名前、整数、演算子を分け空白を飛ばしてください。",
    task: "\"let sum=42\" の連続する英字と数字を別々にまとめ、\"=\" を単独で残し、空白を除く簡易トークナイザーを作る",
  },
  es: {
    name: "Tokenización",
    meaning: "Separa el texto en unidades que procesa el modelo. La división depende del tokenizador.",
    prompt: "En {target} separa identificadores, enteros y operadores para el resaltado y omite espacios.",
    task: "Crea un tokenizador sencillo para \"let sum=42\" que agrupe letras y dígitos por separado, conserve \"=\" aparte e ignore espacios",
  },
  ko: {
    name: "토큰화",
    meaning: "텍스트를 모델이 처리할 수 있는 단위로 나눕니다. 토크나이저에 따라 나뉘는 방식이 달라집니다.",
    prompt: "{target} 구문 강조에서 식별자, 정수, 연산자를 구분하고 공백은 건너뛰어 주세요.",
    task: "\"let sum=42\"에서 연속된 글자와 숫자를 각각 묶고 \"=\"는 따로 남기며 공백은 건너뛰는 간단한 토크나이저를 만들어 줘",
  },
  fr: {
    name: "Segmentation en jetons",
    meaning: "Découpe le texte en unités que le modèle peut traiter. Le découpage dépend du système utilisé.",
    prompt: "En {target} sépare noms, entiers et opérateurs pour la coloration en ignorant les espaces.",
    task: "Découpe \"let sum=42\" en regroupant séparément les lettres et les chiffres, en isolant \"=\" et en ignorant les espaces",
  },
  tags: "AI LLM tokenizer NLP BPE prompt tokens Python JavaScript",
  related: ['context-window', 'rag', 'tool-calling'],
  demo: () => 'let sum=42'.match(/[a-z]+|\d+|=/g),
  expected: ['let', 'sum', '=', '42'],
} satisfies WordDefinition
