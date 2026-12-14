import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 3,
  order: 24,
  en: {
    name: "Particle System",
    meaning: "Animate many small, short-lived objects together to create effects such as rain.",
    prompt: "Rain particles accumulate offscreen in {target}. Advance lifetime by actual elapsed time and recycle drops immediately when it reaches zero.",
    task: "Advance raindrops with remaining lifetimes [30,100,180] ms by 60 ms and return the positive lifetimes",
  },
  zh: {
    name: "粒子系统",
    meaning: "同时更新大量短暂存在的小物体，模拟雨滴等特效。",
    prompt: "{target} 雨滴离开屏幕后越积越多。按实际经过的时间扣寿命，归零就回收到粒子池。",
    task: "雨滴剩余寿命为 [30,100,180] 毫秒，推进 60 毫秒后，返回仍为正数的寿命",
  },
  ja: {
    name: "パーティクルシステム",
    meaning: "短時間だけ存在する小さな物体を多数動かし、雨などの効果を作ります。",
    prompt: "{target} の雨粒の寿命を経過時間で減らし、ゼロになったら再利用してください。",
    task: "雨粒の残り寿命 [30,100,180] ms を 60 ms 進め、正の残り寿命だけ返して",
  },
  es: {
    name: "Sistema de partículas",
    meaning: "Anima muchos objetos pequeños de vida breve para crear efectos como la lluvia.",
    prompt: "Resta tiempo real a las gotas en {target} y recíclalas al expirar.",
    task: "Avanza 60 ms las gotas con vidas restantes [30,100,180] ms y devuelve solo los tiempos positivos",
  },
  ko: {
    name: "파티클 시스템",
    meaning: "수명이 짧은 작은 물체를 많이 움직여 빗방울 같은 효과를 냅니다.",
    prompt: "{target} 빗방울 수명을 경과 시간만큼 줄이고 0이면 회수해 주세요.",
    task: "남은 수명이 [30,100,180] ms인 빗방울을 60 ms 진행시킨 뒤 양수인 수명만 반환해 줘",
  },
  fr: {
    name: "Système de particules",
    meaning: "De nombreux petits objets éphémères animés ensemble produisent des effets comme la pluie.",
    prompt: "En {target} réduis la durée de vie des gouttes selon le temps écoulé et recycle à zéro.",
    task: "Avance de 60 ms les gouttes dont les durées restantes sont [30,100,180] ms et renvoie uniquement les durées positives",
  },
  tags: "VFX Unity Godot Unreal Niagara GPU particles",
  related: ['object-pooling', 'memory-pool'],
  demo: () => [30, 100, 180].map(life => life - 60).filter(life => life > 0),
  expected: [40, 120],
} satisfies WordDefinition
