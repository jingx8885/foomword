import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 12,
  order: 28,
  en: {
    name: "Dependency Injection",
    meaning: "Pass a service into a component from outside so it is easy to replace in tests.",
    task: "Inject a clock that always returns 9 into a greeting function and return \"AM\" before 12 or \"PM\" otherwise",
  },
  zh: {
    name: "依赖注入",
    meaning: "从外部传入组件需要的服务，方便在测试中随时替换。",
    task: "为问候函数注入恒定返回 9 的时钟，12 点前返回 \"AM\"，否则返回 \"PM\"",
  },
  ja: {
    name: "依存性注入",
    meaning: "必要なサービスを外から渡し、テスト時に簡単に差し替えられるようにします。",
    task: "常に 9 を返す時計を挨拶関数に渡し、12 時前は \"AM\"、それ以外は \"PM\" を返す",
  },
  es: {
    name: "Inyección de dependencias",
    meaning: "Pasa los servicios a un componente desde fuera para sustituirlos fácilmente en las pruebas.",
    task: "Inyecta en una función de saludo un reloj que siempre devuelva 9. Devuelve \"AM\" antes de las 12 y \"PM\" en otro caso",
  },
  ko: {
    name: "의존성 주입",
    meaning: "필요한 서비스를 외부에서 전달해 테스트할 때 쉽게 교체할 수 있습니다.",
    task: "항상 9를 반환하는 시계를 인사 함수에 주입하고 12시 전에는 \"AM\", 그 외에는 \"PM\"을 반환해 줘",
  },
  fr: {
    name: "Injection de dépendances",
    meaning: "Fournis les services de l’extérieur pour pouvoir les remplacer facilement dans les tests.",
    task: "Injecte une horloge qui renvoie toujours 9 dans une fonction de salutation et renvoie \"AM\" avant 12 h ou \"PM\" sinon",
  },
  tags: "DI Java Spring C# .NET TypeScript Angular Kotlin Dart architecture testing",
  related: ['unit-test', 'mock', 'polymorphism'],
  demo: () => {
    const greet = (clock = () => new Date().getHours()) => clock() < 12 ? 'AM' : 'PM'
    const testClock = () => 9
    return greet(testClock)
  },
  expected: 'AM',
} satisfies WordDefinition
