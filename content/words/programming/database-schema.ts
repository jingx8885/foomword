import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Database Schema",
    meaning: "The tables, columns, types and constraints of a database.",
    prompt: "Add updatedAt to the drafts schema used by {target}. Plan the migration so older rows remain readable during rollout.",
    task: "[id, title] → [id, title, updatedAt] · Find fields missing from a draft with only id and title.",
  },
  zh: {
    name: "数据库表结构",
    meaning: "表、字段、数据类型和约束的定义。",
    prompt: "给 {target} 服务的草稿表加 updatedAt，写出迁移顺序，确保灰度期间旧数据还能读取。",
    task: "[id, title] → [id, title, updatedAt] · 检查只有 id 和 title 的草稿缺了哪个字段。",
  },
  ja: {
    name: "データベーススキーマ",
    meaning: "表、列、型、制約の定義です。",
    prompt: "{target} の下書きテーブルに updatedAt を追加し、既存の行を読める状態で移行してください。",
    task: "[id, title] → [id, title, updatedAt] · id と title だけの行で不足する列を探します。",
  },
  es: {
    name: "Esquema de base de datos",
    meaning: "Define tablas, columnas, tipos y restricciones.",
    prompt: "Añade updatedAt a los borradores en {target} sin impedir la lectura de registros antiguos durante la migración.",
    task: "[id, title] → [id, title, updatedAt] · Busca columnas ausentes si solo hay id y title.",
  },
  ko: {
    name: "데이터베이스 스키마",
    meaning: "테이블, 열, 형식, 제약 조건을 정의해요.",
    prompt: "{target}의 초안 테이블에 updatedAt을 추가하되 마이그레이션 중 기존 행도 읽을 수 있게 해 주세요.",
    task: "[id, title] → [id, title, updatedAt] · id와 title만 있는 행에서 누락된 열을 찾습니다.",
  },
  fr: {
    name: "Schéma de base de données",
    meaning: "Définition des tables, colonnes, types et contraintes.",
    prompt: "Ajoute updatedAt aux brouillons en {target} en gardant les anciennes lignes lisibles pendant la migration.",
    task: "[id, title] → [id, title, updatedAt] · Trouve les colonnes absentes si seuls id et title existent.",
  },
  tags: "SQL schema database table column migration 表结构",
  related: ['data-model', 'primary-key', 'foreign-key'],
  effect: [
    "Existing drafts lack the {0} field.",
    "旧草稿缺少 {0} 字段，需要补齐更新时间。",
    "既存の下書きには {0} がありません。",
    "Falta el campo {0}.",
    "기존 초안에 {0} 필드가 없습니다.",
    "Il manque le champ {0}.",
  ],
  demo: () => {
    const fields = ['id','title','updatedAt']
    const record = { id: 7, title: 'Notes' }
    return fields.filter(field => !(field in record))
  },
  expected: ['updatedAt'],
} satisfies WordDefinition
