import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 20,
  en: {
    name: "CRUD",
    meaning: "Most data screens let users create, read, update and delete records.",
    prompt: "Wire the {target} notes editor to real create, read, update and delete operations. After each change reload the note and confirm deleted IDs no longer resolve.",
    task: "Create note 1 with text \"Hi\", read it, change it to \"Bye\", then delete it and return both texts and the remaining count",
  },
  zh: {
    name: "增删改查",
    meaning: "大多数数据管理界面都提供创建、读取、更新和删除记录的操作。",
    prompt: "给 {target} 笔记页接上增删改查。新建和编辑后刷新仍能读到，删除后用原 ID 再查应返回不存在。",
    task: "创建内容为 \"Hi\" 的笔记 1，读取后改成 \"Bye\" 再删除，返回修改前后的内容和剩余数量",
  },
  ja: {
    name: "作成・読取・更新・削除",
    meaning: "多くのデータ管理画面はレコードの作成、読み取り、更新、削除に対応します。",
    prompt: "{target} のメモに CRUD を接続し、再読込で編集が残り削除後は取得できないことを確認してください。",
    task: "メモ 1 に \"Hi\" を書き、読み取ってから \"Bye\" に更新し、削除する。変更前後の内容と残りの件数を返す",
  },
  es: {
    name: "Crear, leer, actualizar y eliminar",
    meaning: "Las pantallas de datos suelen permitir crear, leer, actualizar y eliminar registros.",
    prompt: "Conecta CRUD de notas en {target}, verifica persistencia al recargar y ausencia tras borrar.",
    task: "Crea la nota 1 con \"Hi\", léela, cámbiala a \"Bye\", elimínala y devuelve los dos textos y el número de notas restantes",
  },
  ko: {
    name: "생성·조회·수정·삭제",
    meaning: "대부분의 데이터 관리 화면에서 레코드를 생성하고 조회하고 수정하고 삭제할 수 있습니다.",
    prompt: "{target} 메모에 CRUD를 연결하고 새로고침 후 수정 유지와 삭제 결과를 확인해 주세요.",
    task: "메모 1에 \"Hi\"를 적고 읽은 뒤 \"Bye\"로 바꾸고 삭제해 줘. 두 텍스트와 남은 개수를 반환해 줘",
  },
  fr: {
    name: "Création, lecture, mise à jour et suppression",
    meaning: "La plupart des interfaces de données permettent de créer, lire, modifier et supprimer des enregistrements.",
    prompt: "Branche le CRUD des notes en {target}, vérifie les modifications après recharge et l’absence après suppression.",
    task: "Crée la note 1 contenant \"Hi\", lis-la, remplace son texte par \"Bye\" et supprime-la. Renvoie les deux textes et le nombre de notes restantes",
  },
  tags: "REST SQL ORM Python Java Go PHP Ruby Rails database backend",
  related: ['pagination', 'sql-join', 'database-index', 'transaction'],
  effect: [
    "The note changed from {0} to {1}. After deletion, {2} remain.",
    "内容从 {0} 改为 {1}，删除后剩余 {2} 条。",
    "{0} から {1} に変更し、削除後は {2} 件。",
    "De {0} a {1}. Tras borrar quedan {2}.",
    "{0}에서 {1}로 변경 후 삭제하면 {2}개입니다.",
    "De {0} à {1}. Après suppression, il en reste {2}.",
  ],
  demo: () => {
    const notes = new Map()
    notes.set(1, 'Hi')
    const before = notes.get(1)
    notes.set(1, 'Bye')
    const after = notes.get(1)
    notes.delete(1)
    return [before, after, notes.size]
  },
  expected: ['Hi', 'Bye', 0],
} satisfies WordDefinition
