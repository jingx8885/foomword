import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Byte Pair Encoding (BPE)",
    meaning: "Learns subword units by repeatedly merging frequent adjacent pairs.",
    prompt: "Trace the BPE merges for product names in our {target} tokenizer. Check whether frequent names still split into many pieces and verify lossless decoding.",
    task: "banana · merge (a, n) → an",
  },
  zh: {
    name: "字节对编码",
    meaning: "反复合并高频相邻符号对，形成子词单元。",
    prompt: "用 {target} 追踪产品名的 BPE 合并过程。找出还被切得很碎的高频名称，验证编码后能无损还原。",
    task: "banana · merge (a, n) → an",
  },
  ja: {
    name: "バイト対符号化",
    meaning: "頻出する隣接ペアを繰り返し結合します。",
    prompt: "{target} で商品名の BPE 結合を追い、細かく分かれる語と復元結果を確認してください。",
    task: "banana · merge (a, n) → an",
  },
  es: {
    name: "Codificación por pares de bytes",
    meaning: "Fusiona pares frecuentes para crear subpalabras.",
    prompt: "Traza fusiones BPE de nombres en {target}, identifica fragmentaciones y verifica la recuperación exacta.",
    task: "banana · merge (a, n) → an",
  },
  ko: {
    name: "바이트 쌍 인코딩",
    meaning: "자주 나오는 이웃 기호를 반복 병합해요.",
    prompt: "{target}로 상품명의 BPE 병합을 추적하고 잘게 나뉜 단어와 원문 복원을 확인해 주세요.",
    task: "banana · merge (a, n) → an",
  },
  fr: {
    name: "Encodage par paires d’octets",
    meaning: "Fusionne les paires fréquentes en sous-mots.",
    prompt: "Trace les fusions BPE des produits en {target}, repère les noms fragmentés et vérifie le décodage exact.",
    task: "banana · merge (a, n) → an",
  },
  tags: "llm python 预训练 大模型 byte pair encoding tokenizer 字节对编码",
  related: ['corpus', 'deduplication', 'data-mixture'],
  demo: () => {
    const text = 'banana'
    return text.replaceAll('an', 'X').split('').map(piece => piece === 'X' ? 'an' : piece)
  },
  expected: ['b','an','an','a'],
} satisfies WordDefinition
