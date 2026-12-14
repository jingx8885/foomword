import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Data Model",
    meaning: "The entities a system stores and how they relate.",
    prompt: "Model authors, drafts and revisions for our {target} editor. Show which relations are one-to-many and where the current version belongs.",
    task: "Count drafts per author for author IDs 1,2,1.",
  },
  zh: {
    name: "数据模型",
    meaning: "系统要记录哪些对象、对象之间有什么关系。",
    prompt: "给 {target} 编辑器设计作者、草稿和版本的数据模型，标出一对多关系，说明当前版本的引用放在哪。",
    task: "把作者编号为 1、2、1 的草稿按作者计数。",
  },
  ja: {
    name: "データモデル",
    meaning: "記録する対象とその関係です。",
    prompt: "{target} の編集機能で著者、下書き、版の関係をモデル化し、最新版の参照先を示してください。",
    task: "著者 1、2、1 の件数を集計します。",
  },
  es: {
    name: "Modelo de datos",
    meaning: "Entidades guardadas y relaciones entre ellas.",
    prompt: "Modela autores, borradores y versiones del editor en {target}. Marca relaciones de uno a muchos y la versión actual.",
    task: "Cuenta borradores de los autores 1,2,1.",
  },
  ko: {
    name: "데이터 모델",
    meaning: "저장할 대상과 관계를 정의해요.",
    prompt: "{target} 편집기의 작성자, 초안, 버전 관계와 현재 버전의 참조 위치를 설계해 주세요.",
    task: "작성자 1,2,1의 초안 수를 셉니다.",
  },
  fr: {
    name: "Modèle de données",
    meaning: "Objets conservés et liens entre eux.",
    prompt: "Modélise les auteurs, brouillons et versions de l’éditeur en {target}. Indique les liens un-à-plusieurs et la version courante.",
    task: "Compte les brouillons des auteurs 1,2,1.",
  },
  tags: "entity relationship ER diagram entities 数据建模",
  related: ['database-schema', 'primary-key', 'foreign-key'],
  effect: [
    "Author 1 owns {0} drafts and author 2 owns {1}.",
    "作者 1 有 {0} 篇草稿，作者 2 有 {1} 篇。",
    "著者 1 は {0} 件、著者 2 は {1} 件。",
    "Autor 1: {0} borradores. Autor 2: {1}.",
    "작성자 1은 {0}개, 작성자 2는 {1}개입니다.",
    "Auteur 1 : {0} brouillons. Auteur 2 : {1}.",
  ],
  demo: () => {
    const owners = [{ id: 1 }, { id: 2 }]
    const drafts = [{ author: 1 }, { author: 2 }, { author: 1 }]
    return owners.map(owner => drafts.filter(item => item.author === owner.id).length)
  },
  expected: [2,1],
} satisfies WordDefinition
