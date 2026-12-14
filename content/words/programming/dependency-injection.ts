import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 12,
  order: 28,
  en: {
    name: "Dependency Injection",
    meaning: "Pass a service into a component from outside so it is easy to replace in tests.",
    prompt: "The {target} greeting test fails after noon. Inject a clock and cover 11:59 and 12:00 without relying on the machine time.",
    task: "Inject a clock that always returns 9 into a greeting function and return \"AM\" before 12 or \"PM\" otherwise",
  },
  zh: {
    name: "依赖注入",
    meaning: "从外部传入组件需要的服务，方便在测试中随时替换。",
    prompt: "{target} 问候语测试过了中午就失败。把时钟作为依赖注入，固定测试 11:59 和 12:00 两个边界。",
    task: "为问候函数注入恒定返回 9 的时钟，12 点前返回 \"AM\"，否则返回 \"PM\"",
  },
  ja: {
    name: "依存性注入",
    meaning: "必要なサービスを外から渡し、テスト時に簡単に差し替えられるようにします。",
    prompt: "{target} の挨拶に時計を注入し、11:59 と 12:00 を固定して試してください。",
    task: "常に 9 を返す時計を挨拶関数に渡し、12 時前は \"AM\"、それ以外は \"PM\" を返す",
  },
  es: {
    name: "Inyección de dependencias",
    meaning: "Pasa los servicios a un componente desde fuera para sustituirlos fácilmente en las pruebas.",
    prompt: "Inyecta un reloj en {target} y prueba el saludo a las 11:59 y las 12:00 sin depender del sistema.",
    task: "Inyecta en una función de saludo un reloj que siempre devuelva 9. Devuelve \"AM\" antes de las 12 y \"PM\" en otro caso",
  },
  ko: {
    name: "의존성 주입",
    meaning: "필요한 서비스를 외부에서 전달해 테스트할 때 쉽게 교체할 수 있습니다.",
    prompt: "{target} 인사말 테스트에 시계를 주입해 11:59와 12:00을 고정해 주세요.",
    task: "항상 9를 반환하는 시계를 인사 함수에 주입하고 12시 전에는 \"AM\", 그 외에는 \"PM\"을 반환해 줘",
  },
  fr: {
    name: "Injection de dépendances",
    meaning: "Fournis les services de l’extérieur pour pouvoir les remplacer facilement dans les tests.",
    prompt: "Injecte une horloge en {target} et teste le message à 11:59 et 12:00 sans utiliser l’heure système.",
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
