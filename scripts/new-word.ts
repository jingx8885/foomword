import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fields, validWordId } from '../src/data/word'

const usage = `用法 / Usage
  npm run new:word -- <field> <phase> <slug> "English Name"
  npm run new:word -- programming 4 request-cache "Request Cache"
领域 / Fields  ${fields.join(', ')}
阶段 / Phase  1–5`

function scaffold(args: string[]) {
  if (args.length === 1 && args[0] === '--help') {
    console.log(usage)
    return
  }
  if (args.length !== 4) throw new Error('需要四个参数，请给多词名称加引号。 / Supply four arguments and quote multi-word names.')
  const [domain, phase, slug, title] = args
  const field = fields.find(item => item === domain)
  if (!field) throw new Error('未知领域。 / Unknown field.')
  if (!/^[1-5]$/.test(phase)) throw new Error('阶段应为 1 到 5 的整数。 / The phase must be an integer from 1 to 5.')
  if (!validWordId(slug)) {
    throw new Error('标识只能用小写英文字母、数字和单个短横线，避开保留路径。 / Use lowercase letters or digits separated by single hyphens. Avoid flow, projects, words and saved.')
  }
  const name = title.trim()
  if (!name || /\p{Cc}/u.test(title)) throw new Error('请提供单行英文名称。 / Provide a nonempty, single-line English name.')

  const root = join('content', 'words')
  const filename = `${slug}.ts`
  const existing = fields.find(item => existsSync(join(root, item, filename)))
  if (existing) throw new Error(`词条标识已存在。 / Word ID already exists  ${join(root, existing, filename)}`)

  const directory = join(root, field)
  const path = join(directory, filename)
  const source = `import type { WordDefinition } from '../../types'

export default {
  phase: ${phase},
  en: {
    name: ${JSON.stringify(name)},
    meaning: 'TODO',
    task: 'TODO',
  },
  tags: 'JavaScript',
  related: ['TODO'],
  demo: () => {
    const values = [1, 2, 3]
    return values.map(value => value * 2)
  },
  expected: [2, 4, 6],
} satisfies WordDefinition
`
  mkdirSync(directory, { recursive: true })
  writeFileSync(path, source, { flag: 'wx' })
  console.log(`已创建 / Created  ${path}
词条链接 / Word link  #words/${slug}
测试会检查 TODO，请填写 en.meaning（释义）、en.task（提示词任务）和 related（相关词条的已有标识）。
Tests reject TODO in en.meaning, en.task and related. Use existing word IDs in related.
按词义调整 tags、demo 和 expected 后运行 npm test。其他语言可稍后补充。
Adapt tags, demo and expected to the term, then run npm test. Translations can follow later.`)
}

try {
  scaffold(process.argv.slice(2))
} catch (error) {
  console.error('创建词条失败 / Could not create word', error instanceof Error ? error.message : error)
  console.error(usage)
  process.exitCode = 1
}
