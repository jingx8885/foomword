import { fields, type Field } from '../data/word'
import { byId, catalog, type Word } from '../dictionary'
import type { Phase } from '../../content/types'
import programming from '../../content/flows/programming'
import games from '../../content/flows/games'
import systems from '../../content/flows/systems'
import math from '../../content/flows/math'
import decompilation from '../../content/flows/decompilation'
import hardware from '../../content/flows/hardware'

const descriptions = { programming, games, systems, math, decompilation, hardware }
export const flows = Object.fromEntries(fields.map(field => [
  field, descriptions[field].map((phase, index) => ({
    ...phase,
    terms: catalog[field].filter(entry => entry.phase === index + 1)
      .sort((left, right) => (left.phaseOrder ?? Infinity) - (right.phaseOrder ?? Infinity))
      .map(entry => entry.id),
  })),
])) as Record<Field, (Phase & { terms: string[] })[]>

export function phaseWords(field: Field, step: number) {
  return flows[field][step].terms.map(id => byId.get(id)!)
}

export function phaseIndex(entry: Word) {
  return entry.phase - 1
}
