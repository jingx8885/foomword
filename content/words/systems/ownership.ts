import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 1,
  order: 21,
  en: {
    name: "Ownership",
    meaning: "Ownership identifies who is responsible for a resource and when it should be released.",
    prompt: "Make file ownership explicit in the {target} importer. Transfer responsibility to the worker once and ensure the caller no longer closes the handle.",
    task: "Simulate moving the string \"file\" from owner A to owner B, clearing the source to null. Return [A,B]",
  },
  zh: {
    name: "所有权",
    meaning: "所有权规定谁负责管理一个资源，以及什么时候释放它。",
    prompt: "{target} 导入器里文件到底谁关不清楚。交给工作线程后由它负责释放，调用方别再关一次。",
    task: "模拟将字符串 \"file\" 从拥有者 A 移交给 B，原位置清为 null，返回 [A,B]",
  },
  ja: {
    name: "所有権",
    meaning: "資源の管理者と解放するタイミングを決めます。",
    prompt: "{target} でファイル所有権を作業側に移し呼出元の二重クローズを防いでください。",
    task: "文字列 \"file\" を所有者 A から B に移し、移動元を null にして [A,B] を返して",
  },
  es: {
    name: "Propiedad",
    meaning: "Define quién se encarga de un recurso y cuándo debe liberarse.",
    prompt: "Transfiere en {target} el archivo al trabajador sin que el llamador vuelva a cerrarlo.",
    task: "Mueve la cadena \"file\" del propietario A a B, deja el origen en null y devuelve [A,B]",
  },
  ko: {
    name: "소유권",
    meaning: "자원을 누가 관리하고 언제 해제할지 정합니다.",
    prompt: "{target} 파일 소유권을 작업자에게 넘기고 호출자가 다시 닫지 않게 해 주세요.",
    task: "문자열 \"file\"을 소유자 A에서 B로 옮기고 원본을 null로 비운 후 [A,B]를 반환해 줘",
  },
  fr: {
    name: "Propriété",
    meaning: "Elle indique qui est responsable d’une ressource et quand la libérer.",
    prompt: "En {target} transfère la propriété du fichier au worker et évite une seconde fermeture.",
    task: "Transfère la chaîne \"file\" du propriétaire A à B, mets la source à null et renvoie [A,B]",
  },
  tags: "Rust move C++ unique_ptr RAII lifetime resources",
  related: ['reference-counting', 'garbage-collection', 'borrowing', 'raii'],
  demo: () => {
    const owners = ['file', null]
    owners[1] = owners[0]
    owners[0] = null
    return owners
  },
  expected: [null, 'file'],
} satisfies WordDefinition
