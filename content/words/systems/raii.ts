import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 5,
  order: 45,
  en: {
    name: "RAII",
    meaning: "Tie a resource to an object’s lifetime. Construction acquires it and destruction releases it, even on early exit.",
    prompt: "The {target} importer leaks a file when parsing throws. Tie cleanup to scope exit and verify exactly one close on success and failure.",
    task: "Model RAII cleanup with try/finally. Log \"open\", return early after logging \"read\" and log \"close\" on exit. Return the log",
  },
  zh: {
    name: "资源获取即初始化",
    meaning: "将资源绑定到对象的生命周期，构造时获取、析构时释放，提前退出时也能清理。",
    prompt: "{target} 导入器解析抛错后文件没关。让资源随作用域退出自动清理，成功和失败都只关闭一次。",
    task: "用 try/finally 模拟 RAII 清理。记录 \"open\"，记录 \"read\" 后提前返回，在退出时记录 \"close\"，返回日志",
  },
  ja: {
    name: "リソース取得は初期化",
    meaning: "資源をオブジェクトの寿命に結び付け、構築時に取得し、途中で抜けても破棄時に解放します。",
    prompt: "{target} でスコープ終了に解放を結び付け、例外時も一度だけ閉じてください。",
    task: "try/finally で RAII を模擬し、\"open\" と \"read\" を記録後に早期リターンする。終了時に \"close\" を記録し、ログを返して",
  },
  es: {
    name: "Adquisición de recursos en la inicialización",
    meaning: "Vincula el recurso a la vida de un objeto. Lo adquiere al construirlo y lo libera al destruirlo, incluso en una salida anticipada.",
    prompt: "En {target} liga la limpieza al ámbito y verifica un cierre tanto si funciona como si falla.",
    task: "Simula RAII con try/finally. Registra \"open\", retorna anticipadamente tras \"read\" y registra \"close\" al salir. Devuelve el registro",
  },
  ko: {
    name: "자원 획득은 초기화",
    meaning: "자원을 객체 수명에 연결합니다. 생성할 때 얻고 중간에 반환하더라도 소멸할 때 해제합니다.",
    prompt: "{target}에서 스코프 종료 시 자원을 정리해 예외에도 한 번만 닫아 주세요.",
    task: "try/finally로 RAII를 모의 실행해 \"open\"과 \"read\"를 기록하고 조기 반환하면서 종료 시 \"close\"도 기록한 로그를 반환해 줘",
  },
  fr: {
    name: "Acquisition de ressources à l’initialisation",
    meaning: "Lie la ressource à la durée de vie d’un objet. La construction l’acquiert et la destruction la libère même en cas de sortie anticipée.",
    prompt: "En {target} libère à la sortie de portée et vérifie une seule fermeture même sur exception.",
    task: "Simule RAII avec try/finally. Inscris \"open\", retourne le journal juste après \"read\" et inscris \"close\" à la sortie",
  },
  tags: "C++ Rust Drop scope destructor resource acquisition is initialization lifetime",
  related: ['reference-counting', 'garbage-collection', 'ownership', 'borrowing'],
  demo: () => {
    const log = ['open']
    try {
      log.push('read')
      return log
    } finally {
      log.push('close')
    }
  },
  expected: ['open', 'read', 'close'],
} satisfies WordDefinition
