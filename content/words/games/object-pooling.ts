import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 2,
  order: 13,
  en: {
    name: "Object Pooling",
    meaning: "Reuse inactive objects to avoid constantly allocating and discarding them.",
    prompt: "Bursts of sparks cause allocation spikes in {target}. Reuse inactive particles, reset their lifetime and never steal an active slot.",
    task: "Acquire the first inactive spark in [true,false,false], where true means active, then return all flags",
  },
  zh: {
    name: "对象池",
    meaning: "复用暂时闲置的对象，减少反复创建和销毁的开销。",
    prompt: "{target} 火花一多就卡。优先复用空闲粒子，重置寿命，不要覆盖还在播放的槽位。",
    task: "火花状态为 [true,false,false]，true 表示活跃，复用第一个空闲火花后返回所有状态",
  },
  ja: {
    name: "オブジェクトプール",
    meaning: "使っていないオブジェクトを再利用し、作成と破棄の繰り返しを減らします。",
    prompt: "{target} の火花は空きだけ再利用し寿命をリセットしてください。",
    task: "火花の状態 [true,false,false] で true は使用中。最初の空きを使い、全ての状態を返して",
  },
  es: {
    name: "Reserva de objetos",
    meaning: "Reutiliza objetos inactivos para evitar crearlos y descartarlos constantemente.",
    prompt: "Reutiliza en {target} las partículas libres, reinicia su vida y respeta las activas.",
    task: "Activa la primera chispa libre de [true,false,false], donde true indica actividad, y devuelve todos los estados",
  },
  ko: {
    name: "오브젝트 풀링",
    meaning: "비활성 객체를 재사용해 반복적인 생성과 삭제를 줄입니다.",
    prompt: "{target}에서 비활성 입자만 재사용하고 수명을 초기화해 주세요.",
    task: "true가 사용 중인 불꽃 상태 [true,false,false]에서 첫 번째 빈자리를 사용하고 전체 상태를 반환해 줘",
  },
  fr: {
    name: "Pool d’objets",
    meaning: "On réutilise les objets inactifs pour limiter les créations et suppressions répétées.",
    prompt: "En {target} recycle les particules libres, remets leur durée à zéro et préserve les actives.",
    task: "Active la première étincelle libre dans [true,false,false], où true signifie actif, puis renvoie tous les états",
  },
  tags: "Unity C# C++ Godot performance memory particles",
  related: ['particle-system', 'memory-pool'],
  demo: () => {
    const active = [true, false, false]
    const slot = active.indexOf(false)
    if (slot >= 0) active[slot] = true
    return active
  },
  expected: [true, true, false],
} satisfies WordDefinition
