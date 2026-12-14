import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 11,
  order: 30,
  en: {
    name: "Polymorphism",
    meaning: "Different objects can respond to the same method call with their own behavior.",
    task: "Give a 3×4 rectangle and a triangle of base 3 and height 4 the same area method and return both areas",
  },
  zh: {
    name: "多态",
    meaning: "不同对象可以对同一个方法调用给出各自的行为。",
    task: "给 3×4 的矩形和底 3 高 4 的三角形提供同名 area 方法，依次返回它们的面积",
  },
  ja: {
    name: "多態性",
    meaning: "同じメソッドを呼び出しても、オブジェクトごとに異なる処理を行えます。",
    task: "3×4 の長方形と底辺 3、高さ 4 の三角形に同名の area メソッドを持たせ、両方の面積を返す",
  },
  es: {
    name: "Polimorfismo",
    meaning: "Cada objeto puede responder a la misma llamada de método con su propio comportamiento.",
    task: "Define un método area para un rectángulo de 3×4 y un triángulo de base 3 y altura 4 y devuelve ambas áreas",
  },
  ko: {
    name: "다형성",
    meaning: "같은 메서드를 호출해도 객체에 따라 다른 동작을 할 수 있습니다.",
    task: "3×4 직사각형과 밑변 3, 높이 4인 삼각형에 같은 이름의 area 메서드를 만들고 두 넓이를 반환해 줘",
  },
  fr: {
    name: "Polymorphisme",
    meaning: "Chaque objet peut répondre à un même appel de méthode avec son propre comportement.",
    task: "Donne la même méthode area à un rectangle de 3×4 et à un triangle de base 3 et de hauteur 4 puis renvoie les deux aires",
  },
  tags: "OOP object oriented interface Java C++ Python C# TypeScript",
  related: ['unit-test', 'mock', 'dependency-injection'],
  demo: () => {
    const rectangle = { area: () => 3 * 4 }
    const triangle = { area: () => 3 * 4 / 2 }
    return [rectangle, triangle].map(shape => shape.area())
  },
  expected: [12, 6],
} satisfies WordDefinition
