import { posts, researchers } from '../content/research'
import { briefings } from '../content/briefings'
import { byId, normalize } from './dictionary'

const index = posts.map(post => {
  const info = briefings[post.id]
  const title = normalize([post.author, researchers[post.author], post.author === 'poteto' ? '土豆姐' : '',
    post.source, post.kind, post.topic, ...info.title].join(' '))
  const body = normalize([...post.summary, ...info.context, ...info.takeaway,
    ...info.evidence?.flatMap(row => [...row.metric, row.baseline, row.result]) ?? [],
    ...post.terms.flatMap(id => Object.values(byId.get(id)!.name))].join(' '))
  return { post, title, body }
})

export function searchResearch(query: string, author = '') {
  const terms = normalize(query).split(' ')
  return index.filter(({ post, title, body }) => (!author || post.author === author) &&
    terms.every(term => title.includes(term) || body.includes(term)))
    .sort((left, right) => Number(terms.every(term => right.title.includes(term))) - Number(terms.every(term => left.title.includes(term))))
    .map(({ post }) => post)
}
