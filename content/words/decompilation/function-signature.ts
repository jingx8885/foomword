import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 9,
  order: 29,
  en: {
    name: "Function Signature",
    meaning: "A compact description of a function’s interface, including the parameters a caller supplies.",
    task: "Render the C declaration for scale with return type int and two unnamed int parameters, ending with a semicolon",
  },
  zh: {
    name: "函数签名",
    meaning: "简明描述函数的调用接口，包括调用者传入的参数。",
    task: "生成 C 函数 scale 的声明，返回 int，两个参数均为匿名 int，末尾加分号",
  },
  ja: {
    name: "関数シグネチャ",
    meaning: "渡す引数など関数のインターフェースを簡潔に表します。",
    task: "戻り値が int で名前のない int 引数を二つ持つ scale の C 宣言をセミコロン付きで出力して",
  },
  es: {
    name: "Firma de función",
    meaning: "Resume la interfaz de una función, incluidos los parámetros que recibe.",
    task: "Genera la declaración en C de scale con retorno int y dos parámetros int anónimos, terminada en punto y coma",
  },
  ko: {
    name: "함수 시그니처",
    meaning: "인수 등 함수의 호출 인터페이스를 간결하게 표현합니다.",
    task: "반환형이 int이고 이름 없는 int 매개변수가 두 개인 scale의 C 선언을 세미콜론으로 끝내 줘",
  },
  fr: {
    name: "Signature de fonction",
    meaning: "Elle résume l’interface d’une fonction, notamment les paramètres reçus.",
    task: "Écris la déclaration C de scale avec retour int, deux paramètres int anonymes et un point-virgule final",
  },
  tags: "prototype parameter C C++ Java return type",
  related: ['type-recovery', 'structure-recovery', 'array-stride', 'enum-recovery'],
  demo: () => {
    const signature = { name: 'scale', params: ['int', 'int'], result: 'int' }
    return `${signature.result} ${signature.name}(${signature.params.join(', ')});`
  },
  expected: 'int scale(int, int);',
} satisfies WordDefinition
