import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 1,
  order: 41,
  en: {
    name: "Information Scent",
    meaning: "Labels and other clues help users predict which link will lead to their goal.",
    prompt: "Customers cannot find invoices in the {target} dashboard. Replace vague “More” links with destination-specific wording and test whether searching for invoice finds the right action.",
    task: "Approximate the clue in a link label by keyword matching. Find the label containing \"invoice\", ignoring case, among [\"More\",\"View invoices\",\"Settings\"]",
  },
  zh: {
    name: "信息气味",
    meaning: "链接文字和周围线索能帮助用户判断哪个入口最接近目标。",
    prompt: "用户在 {target} 后台找不到发票。把“更多”这类模糊链接改成“查看发票”这样的具体动作，测一下搜“发票”能不能定位入口。",
    task: "用关键词匹配近似衡量链接文字的线索。从 [\"More\",\"View invoices\",\"Settings\"] 找出含 \"invoice\" 的标签，忽略大小写",
  },
  ja: {
    name: "情報の匂い",
    meaning: "リンク名などの手掛かりからどのリンクが目的につながるかを予測できます。",
    prompt: "{target} で「詳細」を「請求書を見る」に変え、検索で見つかるか確認してください。",
    task: "キーワードを手掛かりの目安にし、[\"More\",\"View invoices\",\"Settings\"] から大文字と小文字を区別せず \"invoice\" を含むラベルを探す",
  },
  es: {
    name: "Rastro de información",
    meaning: "Los textos y otras pistas permiten anticipar qué enlace conduce al objetivo.",
    prompt: "En {target} cambia «Más» por «Ver facturas» y verifica que buscar factura localice la acción.",
    task: "Usa palabras clave como pista. Busca la etiqueta que contiene \"invoice\" en [\"More\",\"View invoices\",\"Settings\"] sin distinguir mayúsculas de minúsculas",
  },
  ko: {
    name: "정보 단서",
    meaning: "링크 문구 등의 단서로 원하는 곳으로 가는 링크를 예측할 수 있습니다.",
    prompt: "{target}에서 ‘더보기’를 ‘청구서 보기’로 바꾸고 청구서 검색으로 찾을 수 있는지 확인해 주세요.",
    task: "키워드를 단서로 삼아 [\"More\",\"View invoices\",\"Settings\"]에서 대소문자 구분 없이 \"invoice\"가 포함된 문구를 찾아 줘",
  },
  fr: {
    name: "Piste informationnelle",
    meaning: "Les libellés et autres indices aident à prévoir quel lien mène au but recherché.",
    prompt: "En {target} remplace « Plus » par « Voir les factures » et vérifie la recherche de facture.",
    task: "Prends un mot-clé comme indice et trouve le libellé contenant \"invoice\" dans [\"More\",\"View invoices\",\"Settings\"] sans tenir compte de la casse",
  },
  tags: "UX UI navigation copywriting search HTML JavaScript frontend",
  related: ['progressive-disclosure', 'perceived-latency'],
  demo: () => {
    const labels = ['More', 'View invoices', 'Settings']
    return labels.find(label => label.toLowerCase().includes('invoice'))
  },
  expected: 'View invoices',
} satisfies WordDefinition
