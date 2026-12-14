import { fields, type Field } from '../data/word'
import { byId, catalog, type Word } from '../dictionary'
import type { Phase } from '../../content/types'
import programming from '../../content/flows/programming'
import games from '../../content/flows/games'
import systems from '../../content/flows/systems'
import math from '../../content/flows/math'
import decompilation from '../../content/flows/decompilation'
import hardware from '../../content/flows/hardware'
import cuda from '../../content/flows/cuda'
import inference from '../../content/flows/inference'
import pretraining from '../../content/flows/pretraining'
import posttraining from '../../content/flows/posttraining'
import video from '../../content/flows/video'

const descriptions = { programming, games, systems, math, decompilation, hardware, cuda, inference, pretraining, posttraining, video }
export const flows = Object.fromEntries(fields.map(field => [
  field, descriptions[field].map((phase, index) => ({
    ...phase,
    terms: [
      ...phase.core,
      ...catalog[field].filter(entry => entry.phase === index + 1 && !phase.core.includes(entry.id))
        .sort((left, right) => (left.phaseOrder ?? Infinity) - (right.phaseOrder ?? Infinity))
        .map(entry => entry.id),
    ],
  })),
])) as Record<Field, (Phase & { terms: string[] })[]>

export function phaseWords(field: Field, step: number, coreOnly = false) {
  const phase = flows[field][step]
  return (coreOnly ? phase.core : phase.terms).map(id => {
    const entry = byId.get(id)
    if (!entry) throw new Error(`Unknown term ${id} in ${field} step ${step + 1}`)
    return entry
  })
}

export function phaseIndex(entry: Word) {
  return entry.phase - 1
}
