import assert from 'node:assert/strict'
import { analyticsPath, campaign } from '../src/analytics'
import { runInNewContext } from 'node:vm'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { posts, researchers } from '../content/research'
import { Research } from '../src/Research'
import { Tools } from '../src/Tools'
import { Daily } from '../src/Daily'
import { Support } from '../src/Support'
import { defaultTarget, fields, locales, targets } from '../src/data/word'
import { byId, catalog, execute, explain, searchWords, starters, words } from '../src/dictionary'
import { Visualization } from '../src/Visualization'
import { ProjectGraphic } from '../src/ProjectGraphic'
import { FilmFrame, shotLayout } from '../src/FilmFrame'
import { videoPrompt } from '../src/VideoLesson'
import { local, projectPrompt, projects } from '../src/projects/index'
import { flows, phaseIndex, phaseWords } from '../src/flows'
import { flowLink, readRoute, stageLink, viewLink } from '../src/routes'
import { effectFor, variant } from '../src/trials'
import { examplePrompt, promptFor, testCaseFor } from '../src/i18n'
import { searchResearch } from '../src/researchSearch'
import { toolIds } from '../content/tools'

function checkText(value: string, context: string) {
  assert.ok(typeof value === 'string' && value.trim(), `Missing ${context}`)
  assert.doesNotMatch(value, /\bTODO\b/, `Unfinished ${context}`)
}

assert.equal(words.length, byId.size, 'Every word must have a unique URL')
assert.equal(new Set(posts.map(post => post.source)).size, posts.length)
assert.equal(readRoute('#research').section, 'research')
assert.equal(readRoute('#tools').section, 'tools')
assert.equal(readRoute('#daily').section, 'daily')
assert.equal(readRoute('#support').section, 'support')
const research = renderToStaticMarkup(createElement(Research, { open: () => {} }))
for (const [index, post] of posts.entries()) {
  if (post.kind === 'X') {
    assert.match(post.source, /^https:\/\/x\.com\/\w+\/status\/\d+$/)
    assert.equal(post.source.split('/')[3], post.author)
    checkText(post.topic ?? '', post.source)
  } else {
    assert.match(post.source, /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(pull|issues)\/\d+$/)
    assert.equal(post.source.split('/')[5], post.kind === 'PR' ? 'pull' : 'issues')
  }
  assert.ok(research.includes(post.source) && research.includes(researchers[post.author]))
  assert.equal(new Date(post.date).toISOString().slice(0, 10), post.date)
  if (index) assert.ok(posts[index - 1].date >= post.date, 'Newest posts first')
  assert.equal(post.summary.length, locales.length)
  for (const text of post.summary) checkText(text, post.source)
  assert.ok(post.terms.length && new Set(post.terms).size === post.terms.length)
  const matches = searchWords(words, `@${post.author}`, 'en')
  for (const id of post.terms) {
    const route = readRoute(`#research/${id}`)
    assert.equal(viewLink(route), '#research')
    assert.ok(route.lesson && route.lesson.id === id && matches.includes(route.lesson), id)
  }
}
assert.equal(toolIds.length, 8)
assert.ok(renderToStaticMarkup(createElement(Tools, { id: toolIds[0] })).includes('tool-shell'))
assert.ok(renderToStaticMarkup(createElement(Tools, {})).includes('tool-cards'))
assert.ok(renderToStaticMarkup(createElement(Daily)).includes('daily-page'))
assert.ok(renderToStaticMarkup(createElement(Support)).includes('support-grid'))
assert.equal(searchResearch('34.34')[0]?.id, 'vllm-kv-offload-76091')
const potetoWords = searchWords(words, '土豆姐', 'zh')
assert.deepEqual(searchWords(words, '@poteto', 'en'), potetoWords)
assert.equal(starters.length, 12)
assert.ok(starters.every(entry => potetoWords.includes(entry)))
assert.ok(potetoWords.some(entry => entry.id === 'agent-trust-level'))
assert.equal(defaultTarget('cuda'), 'CUDA C++')
for (const field of ['inference', 'pretraining', 'posttraining'] as const) assert.equal(defaultTarget(field), 'Python')
for (const target of targets) {
  const matches = searchWords(words, target, 'en')
  assert.ok(matches.length && matches.every(entry => target.toLowerCase().split(' ').every(token =>
    entry.tags.toLowerCase().split(' ').includes(token))), target)
}
for (const [query, id] of [
  ['cpp raycasting', 'raycasting'], ['C# raycasting', 'raycasting'], ['A*', 'a-star-search'],
  ["Ohm's Law", 'ohms-law'], ['gradient-descent', 'gradient-descent'], ['Bézier curve', 'bezier-curve'],
  ['Go API', 'api'], ['JS debounce', 'debounce'], ['Ｃ＋＋ raycasting', 'raycasting'],
  ['CUDA C++ kernel', 'kernel'], ['KV cache', 'kv-cache'], ['DPO', 'dpo'],
  ['push-in', 'push-in'], ['微表情', 'microexpression'], ['dolly zoom', 'dolly-zoom'], ['过肩镜头', 'over-the-shoulder'],
]) assert.equal(searchWords(words, query, 'en')[0]?.id, id, query)
const pushed = shotLayout('push-in', 6)
const zoomed = shotLayout('zoom-in', 6)
assert.equal(pushed.scale, zoomed.scale)
assert.ok(pushed.farScale < zoomed.farScale && pushed.nearScale > zoomed.nearScale)
assert.equal(shotLayout('tracking-shot', 0).left, shotLayout('tracking-shot', 6).left)
assert.notEqual(shotLayout('tracking-shot', 0).nearX, shotLayout('tracking-shot', 6).nearX)
assert.equal(shotLayout('project', 5, 4).scale, 2 * shotLayout('project', 0, 4).scale)
let total = 0
let diagrams = 0
for (const field of fields) {
  const entries = catalog[field]
  for (const word of entries) {
    const title = `content/words/${field}/${word.id}.ts`
    assert.ok(Number.isInteger(word.phase) && word.phase >= 1 && word.phase <= flows[field].length, `Invalid phase in ${title}`)
    checkText(word.tags, `${title} tags`)
    assert.ok(Array.isArray(word.related) && word.related.length, `Missing related words in ${title}`)
    assert.equal(word.related.length, new Set(word.related).size, `Repeated related word in ${title}`)
    for (const id of word.related) assert.ok(id !== word.id && byId.has(id), `Invalid related word ${id} in ${title}`)
    if (word.field === 'video') {
      for (const lang of locales) {
        checkText(word.name[lang], title)
        checkText(explain(word, lang).meaning, title)
        const cue = videoPrompt(word, lang, true)
        checkText(cue, title)
        const prompt = videoPrompt(word, lang)
        assert.ok(prompt.endsWith(cue) && prompt.length > cue.length)
        assert.doesNotMatch(prompt, /undefined|\{target\}|JavaScript/, title)
      }
      for (const time of [0, 3, 6]) {
        const svg = renderToStaticMarkup(createElement(FilmFrame, { shot: word.id, time }))
        assert.match(svg, /class="film-frame"/)
        assert.doesNotMatch(svg, /undefined|NaN|Infinity/, title)
      }
      continue
    }
    for (const lang of locales) {
      const copy: typeof word.en = explain(word, lang)
      checkText(copy.name, `${title} ${lang}.name`)
      checkText(copy.meaning, `${title} ${lang}.meaning`)
      checkText(copy.prompt, `${title} ${lang}.prompt`)
      checkText(copy.task, `${title} ${lang}.task`)
      assert.equal(copy.prompt.split('{target}').length, 2, `Use {target} once in ${title} ${lang}.prompt`)
      assert.notEqual(copy.prompt.replace('{target}', '').trim(), copy.task.trim(), `${title} ${lang} needs a distinct work request`)
      for (const text of [copy.prompt, copy.task]) {
        assert.equal(text.includes('{input}'), !!word.trial, `Check {input} in ${title} ${lang}`)
      }
    }
    const trial = word.trial
    if (word.deliverable) {
      assert.equal(word.deliverable.length, locales.length, title)
      for (const text of word.deliverable) checkText(text, title)
    }
    if (word.effect) assert.equal(word.effect.length, locales.length, title)
    if (trial) {
      checkText(trial.variable, `${title} trial.variable`)
      assert.ok(Number.isFinite(trial.initial) && Object.keys(trial.alternatives).length, `Invalid trial in ${title}`)
      assert.deepEqual(await word.demo(trial.initial), word.expected, `Initial trial value in ${title}`)
      for (const key of Object.keys(trial.alternatives)) {
        assert.ok(Number.isFinite(Number(key)) && String(Number(key)) === key && Number(key) !== trial.initial, `Invalid trial input ${key} in ${title}`)
      }
    }
    for (const input of [undefined, ...Object.keys(trial?.alternatives ?? {}).map(Number)]) {
      const sample = variant(word, input)
      const expected = JSON.stringify(sample.expected)
      assert.ok(expected, `Missing JSON result in ${title}`)
      assert.deepEqual(JSON.parse(expected), sample.expected, `Non-JSON value in ${title}`)
      assert.deepEqual(await sample.demo(), sample.expected, `${title} ${input}`)
      let printed: unknown
      await runInNewContext(sample.source, { console: { log(value: unknown) { printed = value } } }, { timeout: 1000, filename: title })
      assert.equal(JSON.stringify(printed), JSON.stringify(sample.expected), `Displayed code: ${title}`)
      const result = await execute(sample)
      assert.ok(result.passed, `${title} ${input}`)
      for (const lang of locales) {
        if (word.effect) {
          const effect = effectFor(word, lang, result.output, input)!
          checkText(effect, title)
          assert.doesNotMatch(effect, /undefined|NaN|\{\w+\}|\[object Object\]/, `${title} ${lang}`)
        }
        for (const target of targets) {
          const reproduction = examplePrompt(word, lang, target, input)
          assert.ok(reproduction.includes(target) && reproduction.includes(word.name.en))
          assert.ok(reproduction.includes(testCaseFor(word, lang, input)), title)
          assert.ok(reproduction.includes(`: ${result.output}\n`), `${title} ${lang} ${input}`)
          assert.doesNotMatch(reproduction, /\{(?:input|target|name)\}|undefined/, title)
        }
      }
      const chart = Visualization({ entry: word, output: result.output, input: input ?? trial?.initial })
      if (starters.includes(word) || word.id === 'kernel') assert.ok(chart, `Missing diagram: ${title}`)
      if (chart) {
        const svg = renderToStaticMarkup(chart)
        assert.doesNotMatch(svg, /NaN|Infinity|undefined/, `Diagram: ${title}`)
        if (input === undefined) diagrams++
      }
      if (input !== undefined) {
        for (const lang of locales) {
          assert.notEqual(promptFor(word, lang, 'JavaScript', input), promptFor(word, lang, 'JavaScript'), `${lang} ${title}`)
          assert.notEqual(testCaseFor(word, lang, input), testCaseFor(word, lang), `${lang} ${title}`)
        }
      }
      total++
    }
  }
  console.log(`${field}: ${entries.length} ${field === 'video' ? 'storyboards and cues' : 'examples and snippets'} verified`)
}
for (const lang of locales) {
  const prompts = new Set<string>()
  for (const entry of words) {
    assert.ok(searchWords([entry], entry.name[lang], lang).includes(entry))
    if (entry.field === 'video') {
      const cue = videoPrompt(entry, lang, true)
      assert.ok(!prompts.has(cue), entry.id)
      prompts.add(cue)
      continue
    }
    const copy = explain(entry, lang)
    assert.equal(entry.name[lang], copy.name)
    assert.ok(!prompts.has(copy.prompt), `Duplicate work request in ${entry.id} ${lang}`)
    prompts.add(copy.prompt)
    assert.doesNotMatch(testCaseFor(entry, lang), /\{(?:input|target)\}|undefined/, entry.id)
    for (const target of targets) {
      const prompt = promptFor(entry, lang, target)
      assert.ok(prompt.includes(target), `${entry.id} ${target}`)
      assert.doesNotMatch(prompt, /\{(?:input|target)\}|undefined/, `${entry.id} ${lang} ${target}`)
      if (!entry[lang]) assert.equal(prompt, promptFor(entry, 'en', target))
    }
  }
}
console.log(`${words.length} terms, ${total} examples and variants, ${diagrams} diagrams, ${locales.length} languages, ${targets.length} prompt targets verified`)

let stageCount = 0
for (const field of fields) {
  const project = projects[field]
  assert.equal(project.field, field)
  assert.equal(project.steps.length, 5, field)
  assert.equal(project.cases.length, 3, field)
  assert.equal(new Set(project.cases.map(item => item.label)).size, 3, field)
  const terms = project.steps.flatMap(stage => stage.terms)
  assert.equal(new Set(terms.map(([id]) => id)).size, 10, field)
  for (const [id] of terms) assert.ok(byId.has(id), `Missing project word ${field}/${id}`)
  const copy = [
    project.title, project.goal, project.control,
    ...project.steps.flatMap(stage => [stage.title, stage.task]),
    ...terms.map(([, usage]) => usage),
  ]
  for (const text of copy) {
    assert.equal(text.length, locales.length, field)
    for (const lang of locales) checkText(local(text, lang), `project ${field} ${lang}`)
  }
  for (const [step, stage] of project.steps.entries()) {
    assert.equal(stage.terms.length, 2, `${field} step ${step + 1}`)
    const link = stageLink(field, step)
    assert.deepEqual(readRoute(link), { section: 'projects', project: field, step, lesson: undefined })
    for (const [id] of stage.terms) assert.equal(readRoute(`${link}/${id}`).lesson, byId.get(id))
  }
  assert.equal(readRoute(stageLink(field, project.steps.length)).step, project.steps.length)
  for (const { label: input, expected } of project.cases) {
    const results = project.run(input)
    assert.equal(results.length, project.steps.length, field)
    assert.deepEqual(results, expected, `${field} input ${input}`)
    for (const step of project.steps.keys()) {
      const context = `${field} step ${step + 1} input ${input}`
      const output = results.slice(0, step + 1)
      const svg = renderToStaticMarkup(createElement(ProjectGraphic, { field, step, input, output }))
      assert.match(svg, /<svg\b/, context)
      assert.doesNotMatch(svg, /NaN|Infinity|undefined/, context)
      for (const lang of locales) {
        if (field === 'video') {
          const prompt = projectPrompt(project, lang, 'JavaScript', input, step)
          assert.deepEqual(prompt.split('\n'), project.steps.slice(0, step + 1).map(stage => local(stage.task, lang, input)))
          assert.ok(prompt.includes(input))
          assert.doesNotMatch(prompt, /undefined|\{input\}|JavaScript|Python/)
          continue
        }
        const requirements = project.steps.slice(0, step + 1).flatMap(stage => [
          local(stage.task, lang, input), ...stage.terms.map(([id]) => byId.get(id)!.name.en),
        ])
        for (const target of targets) {
          const prompt = projectPrompt(project, lang, target, input, step)
          assert.ok(prompt.includes(`${local(project.control, lang)}: ${input}\n`), context)
          assert.ok(output.every(value => prompt.includes(`: ${value}`)), context)
          assert.ok(prompt.includes(target) && requirements.every(part => prompt.includes(part)), `${context} ${lang} ${target}`)
          assert.doesNotMatch(prompt, /\{input\}|undefined/, context)
        }
      }
      stageCount++
    }
  }
}
console.log(`${fields.length} projects, ${stageCount} stage outputs, diagrams and cumulative prompts verified`)

assert.equal(readRoute('').section, 'flow')
assert.equal(readRoute('', '?q=poteto').section, 'words')
assert.equal(readRoute('#words').section, 'words')
assert.equal(readRoute('#debounce').lesson, byId.get('debounce'))
for (const link of ['#debounce', '#words/debounce', '#saved/debounce', '#research/debounce', '#flow/programming/1/debounce']) {
  assert.equal(analyticsPath(readRoute(link, '?q=private')), '/words/debounce')
}
assert.equal(analyticsPath(readRoute('#projects/video/3')), '/projects/video/3')
assert.equal(analyticsPath(readRoute('#words/unknown-data')), '/words')
assert.equal(campaign('?q=private&utm_source=github&utm_term=private&utm_medium=test%40example.com'), '?utm_source=github')
assert.equal(readRoute('#saved/debounce').saved, true)
assert.equal(readRoute('#flow/games/900').step, 4)
assert.equal(readRoute('#flow/games/1.5').step, 0)
for (const field of fields) {
  const phases = flows[field]
  assert.equal(phases.length, 5)
  const expected = words.filter(entry => entry.field === field).map(entry => entry.id)
  assert.deepEqual(phases.flatMap(phase => phase.terms).sort(), expected.sort(), `Coverage for ${field}`)
  for (const [step, phase] of phases.entries()) {
    assert.ok(phase.core.length >= 5, `Five core terms required for practice in ${field} step ${step + 1}`)
    assert.deepEqual(phaseWords(field, step, true).map(entry => entry.id), phase.terms.slice(0, phase.core.length))
    for (const lang of locales) {
      checkText(local(phase.title, lang), `flow ${field} ${step + 1} ${lang} title`)
      checkText(local(phase.task, lang), `flow ${field} ${step + 1} ${lang} task`)
    }
    const link = flowLink(field, step)
    for (const entry of phaseWords(field, step)) {
      assert.equal(entry.field, field, entry.id)
      assert.equal(phaseIndex(entry), step)
      const route = readRoute(`${link}/${entry.id}`)
      assert.equal(route.flow, field)
      assert.equal(route.step, step)
      assert.equal(route.lesson, entry)
      assert.equal(viewLink(route), link)
      assert.equal(readRoute(`#words/${entry.id}`).lesson, entry)
    }
  }
}
console.log(`${fields.length} workflows, ${words.length} word placements and routes verified`)
