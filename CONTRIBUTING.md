# 参与 Foomword / Contributing to Foomword

**第一次参与？** 打开[内容共创表单](https://github.com/jingx8885/foomword/issues/new?template=content.yml)提词、纠错或申请翻译。想不起术语时，描述你想实现的效果就行。纠错或翻译请附上原文、目标语言和建议写法。

**First contribution?** Open the [content suggestion form](https://github.com/jingx8885/foomword/issues/new?template=content.yml) to suggest a term, report a mistake or request a translation. You can describe the effect you want in any language. For corrections or translations, include the original text, target language and suggested wording.

## 新增一个词 / Add a term

使用 Node.js 22.12+，在项目根目录运行以下命令。参数依次为领域、主要使用阶段（1–5）、唯一的词条 ID 和英文名称。

Use Node.js 22.12+ and run these commands from the project root. The arguments are the field, one primary phase (1–5), a unique term ID and the English name.

```sh
npm ci
npm run new:word -- programming 4 request-cache "Request Cache"
```

可选领域 / Available fields `programming` · `games` · `systems` · `math` · `decompilation` · `hardware` · `cuda` · `inference` · `pretraining` · `posttraining` · `video`

### 视频词条 / Video terms

运行 `npm run new:word -- video 4 crane-up "Crane Up"`。参考 [Push-In](content/words/video/push-in.ts) 的 `VideoDefinition`，按 `en, zh, ja, es, ko, fr` 写 `name`、`meaning` 和 `cue`。短句直接描述看得到的动作、速度和停止位置，不含编程语言。共用场景由 `src/VideoLesson.tsx` 添加。请在 `src/FilmFrame.tsx` 配套实现分镜，在 0、3、6 秒检查取景，并在 `scripts/verify.ts` 测试关键变化。

Run `npm run new:word -- video 4 crane-up "Crane Up"`. Follow [Push-In](content/words/video/push-in.ts) for the six-language `name`, `meaning` and direct video `cue`. The common setting is added by `src/VideoLesson.tsx`. Implement the illustrated preview in `src/FilmFrame.tsx`, inspect frames at 0, 3 and 6 seconds, and test the change in `scripts/verify.ts`. This is a storyboard, not model output.

### 编程词条 / Code terms

每个词只改 `content/words/<field>/<id>.ts`，词库和标准流程会自动收录。参考 [Debounce](content/words/programming/debounce.ts)，在生成的 `content/words/programming/request-cache.ts` 中补齐所有 `TODO`。翻译已有词时，直接编辑原文件即可。

Edit only `content/words/<field>/<id>.ts` for each term. The dictionary and workflow pick it up automatically. See [Debounce](content/words/programming/debounce.ts) and fill in every `TODO` in the generated `content/words/programming/request-cache.ts`. To translate an existing term, edit its file directly.

```ts
import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: 'Request Cache',
    meaning: 'Save a response so a repeated request can reuse it.',
    prompt: 'Our {target} product page reloads details when switching back to a previous item. Cache successful responses by product ID for this session. Verify that opening A, B, then A makes only two requests and that failures can be retried.',
    task: 'Simulate requests for A, B and A. Return the number of loads after caching each response.',
  },
  zh: {
    name: '请求缓存',
    meaning: '保存请求结果，下次发出相同请求时就能复用。',
    prompt: '用 {target} 写的商品页，切回刚看过的商品还会重新加载。按商品 ID 缓存本次会话里成功的响应，失败后要能重试。验证依次打开 A、B、A 只请求两次。',
    task: '依次模拟请求 A、B、A，缓存每次加载的结果，返回实际加载次数。',
  },
  tags: 'JavaScript cache request frontend',
  related: ['debounce'],
  demo: () => {
    const cache = new Map()
    let loads = 0
    for (const key of ['A', 'B', 'A']) {
      if (cache.has(key)) continue
      cache.set(key, `Response ${key}`)
      loads++
    }
    return loads
  },
  expected: 2,
} satisfies WordDefinition
```

英语 `en` 必填。`zh`、`ja`、`es`、`ko`、`fr` 可分批补充，缺译时显示英文。每种语言都写明名称、通俗释义和包含输入及目标的任务。`tags` 用空格分隔，`related` 填已有词条的 ID。

English (`en`) is required. Add `zh`, `ja`, `es`, `ko` and `fr` in any order. Missing translations fall back to English. Each language needs a name, a plain definition and a task with inputs and a goal. Separate tags with spaces and use existing term IDs in `related`.

`prompt` 写成同行会发出的请求，说明实际问题、约束和验收标准，含一次 `{target}`。`task` 只描述 `demo` 实际验证的输入和行为。示例中只检查加载次数，不代表已经测试失败重试。

Write `prompt` as a real request with context, constraints and acceptance criteria. Include `{target}` exactly once. Limit `task` to the behavior tested by `demo`. Here we check the load count, not retry behavior.

「复现示例」自动组合 `task` 和当前参数的 `expected`，因此 `task` 需写明复现所需的输入。可选的 `deliverable` 是工作请求的交付样例（如 [PRD](content/words/programming/prd.ts)），`effect` 是对示例结果的解释（如 [Debounce](content/words/programming/debounce.ts)）。二者按 `en, zh, ja, es, ko, fr` 排列。`effect` 可引用 `{input}`、`{value}`、数组下标 `{0}`、数组长度 `{count}`、布尔数组中真值数量 `{passed}` 或结果对象的字段如 `{cacheMiB}`。不要把演示之外的功能描述为已验证。

“Reproduce example” combines `task` with the selected variant’s `expected`, so specify the inputs. Optional `deliverable` shows an editorial work sample; `effect` interprets a passing example. Both use the order `en, zh, ja, es, ko, fr`. Effects can reference `{input}`, `{value}`, an index like `{0}`, array length `{count}`, number of true entries `{passed}`, or an output field such as `{cacheMiB}`. Do not claim to verify behavior outside the demo.

文件名决定词条 ID，请保留已有 ID，让旧链接与收藏继续有效。`phase` 选用[标准流程](content/flows)中最常用的阶段。可省略 `order` 和 `phaseOrder`，新词默认进入进阶区。若是完成该阶段必需的概念，请将 ID 加入 `content/flows/<field>.ts` 对应阶段的 `core`，并在 PR 中说明原因。每阶段至少五个核心词，前三个展示为重点卡片。

The filename determines the ID. Keep existing IDs stable for links and bookmarks. Choose the most relevant [workflow](content/flows) step for `phase`. Leave `order` and `phaseOrder` out to place new terms after explicitly ordered terms.

New terms appear under further reading. For a prerequisite, add the ID to the matching step’s `core` in `content/flows/<field>.ts` and explain why in the PR. List at least five core terms per step; the first three get featured cards.

`demo` 使用自包含的纯 JavaScript，可异步，必须能在浏览器本地运行。避免外部访问、随机数和系统时间。每次运行都应返回与 `expected` 一致、可用 JSON 表示的结果。

Write `demo` in self-contained JavaScript that runs locally in the browser. Async functions are welcome. Avoid external access, randomness and the system clock. Each run must return a deterministic, JSON-serializable value matching `expected`.

可调示例可参考 [Debounce](content/words/programming/debounce.ts) 的 `trial`。每种语言的 `prompt` 和 `task` 都要用 `{input}` 标记可调参数。`alternatives` 将每个备选数字对应到预期结果。

For interactive examples, follow `trial` in [Debounce](content/words/programming/debounce.ts). Put `{input}` in both `prompt` and `task` for each language. Map each alternative numeric input to its expected result in `alternatives`.

## 验证与提交 / Verify and submit

示例会在测试和构建时执行。只在本地运行你信任的代码，切勿在开发机上直接运行未经审查的外部提交。维护者负责管理 CI。

Tests and builds execute examples. Run only trusted code locally. Never run unreviewed contributions on your development machine. Maintainers manage CI.

```sh
npm test
npm run build
npm run dev
```

在终端显示的本地地址后加上 `#words/request-cache`，打开词条并确认输出为 `2`。提交 Pull Request 时简述改动和验证结果。

Append `#words/request-cache` to the local URL printed in the terminal. Open the term and check that the output is `2`. In your pull request, summarize the change and your test results.

标准流程文案位于 `content/flows/<field>.ts`，跟着项目学的内容位于 `content/projects/<field>.ts`。

Workflow text lives in `content/flows/<field>.ts`. Guided projects live in `content/projects/<field>.ts`.

流程和项目的翻译数组依次为 `en`、`zh`、`ja`、`es`、`ko`、`fr`。每个项目有五步，每步用两个词，`cases` 为三种输入记录逐步预期结果。词条图解见 `src/Visualization.tsx` 和 `src/StarterPlots.tsx`，项目图解见 `src/ProjectGraphic.tsx`。

Flow and project translation arrays use `en`, `zh`, `ja`, `es`, `ko`, `fr` in that order. Each project has five steps with two terms each. Record the output of every step for three inputs in `cases`. Word diagrams live in `src/Visualization.tsx` and `src/StarterPlots.tsx`. Project diagrams live in `src/ProjectGraphic.tsx`.

## 投稿许可 / Contribution licenses

提交时，请确认你有权按以下许可分享贡献。代码（含词条的 `demo` 和项目的 `run`）采用 [MIT](LICENSE)。原创教学内容（含词条、翻译、流程和项目说明）与原创插画采用 [CC BY 4.0](LICENSE-CONTENT.md)。第三方素材保留原许可，请注明来源、作者和许可。

By contributing, you confirm that you can share your work under these terms. Code, including each term’s `demo` and each project’s `run`, uses the [MIT License](LICENSE). Original educational content, including definitions, translations, workflow and project descriptions, and original illustrations use [CC BY 4.0](LICENSE-CONTENT.md). Third-party materials retain their original licenses. Please credit the author and include the source and license.
