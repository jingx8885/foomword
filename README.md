# Foomword

[在线使用 · Live site](https://foomword.ai/) · [Workflows](https://foomword.ai/#flow) · [Guided projects](https://foomword.ai/#projects) · [Dictionary](https://foomword.ai/#words)

[![CI](https://github.com/jingx8885/foomword/actions/workflows/ci.yml/badge.svg)](https://github.com/jingx8885/foomword/actions/workflows/ci.yml)
· [提词或纠错 · Suggest content](https://github.com/jingx8885/foomword/issues/new?template=content.yml)
· [报告故障 · Report a bug](https://github.com/jingx8885/foomword/issues/new?template=bug.yml)

Foomword 是一本可以直接运行示例的 Vibe Coding 词典。首页默认英文，右上角可以切换简体中文、日语、西班牙语、韩语和法语。每个词保留英文名称，方便学习者在代码、文档和提示词之间对照。

Learn the words behind the effect you want. Follow a workflow, build a guided project or search the dictionary. Run the examples in your browser and see how the results change. Use Node.js 22.12+ and run `npm ci` followed by `npm run dev` to start locally.

[参与共创 · Contribute](CONTRIBUTING.md) · [示例词条 · Sample term](content/words/programming/debounce.ts) · [Code · MIT](LICENSE) · [Content & art · CC BY 4.0](LICENSE-CONTENT.md)

![Foomword AI 视频生成流程，第三步选择景别与构图 · AI video workflow, step 3](docs/workflow.jpg)

选词思路来自 [Lauren Tan（@poteto，土豆姐）在 X 的分享](https://x.com/poteto/status/2128224903812006072)。命名一个概念后，学习者就能用更具体的条件向编程助手描述期望的效果。搜索 `@poteto` 或「土豆姐」可以找到原帖的 12 个入门词和研究动态的关联词。练习仍从原来的 12 个词中抽题。

## 参与共创

想学一个效果，即使叫不出名字，也可以在 GitHub 的 **Issues → New issue → 内容共创** 里描述它。例如，角色走出平台后，晚按一瞬间跳跃键也能起跳。这个效果对应 [Coyote Time](content/words/games/coyote-time.ts)。

新增一个普通编程词只需提交一个文件。安装依赖后运行下面的命令，打开 `content/words/programming/request-cache.ts`，参考[中英双语贡献指南](CONTRIBUTING.md) 补齐内容、修改示例并验证。

```sh
npm run new:word -- programming 4 request-cache "Request Cache"
npm test
```

| 想做什么 | 从这里开始 |
| --- | --- |
| 提词、勘误、建议项目 | [内容共创表单](https://github.com/jingx8885/foomword/issues/new?template=content.yml) |
| 新增词条、补译、修改可运行示例 | [content/words](content/words) 按领域分目录，一词一文件 |
| 修改标准流程的阶段标题和任务 | [content/flows](content/flows) 每个领域一个文件 |
| 调整项目步骤、输入和预期结果 | [content/projects](content/projects) 每个项目一个文件 |
| 查看字段约定 | [content/types.ts](content/types.ts) |
| 改进网站、图解或自动检查 | [src](src) 和 [scripts](scripts) |

## 开始使用

使用 Node.js 20.19+ 的 20.x 版本或 22.12+。如果已经在项目根目录，可以从 `npm ci` 开始。

```sh
git clone https://github.com/jingx8885/foomword.git
cd foomword
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

打开 [本地首页](http://127.0.0.1:5173/)，按 `/` 搜索，按回车打开首条结果。试试 `JS debounce`、`C++ raycasting`、`防抖` 或 `土豆姐`。搜索词保存在地址栏的 `q` 参数里，词条链接使用 `#` 和英文标识。收藏、掌握状态、主题、语言和布局保存在当前浏览器的本地存储中。

## 四种视图

| 入口 | 适合的学习目标 |
| --- | --- |
| [标准流程](https://foomword.ai/#flow) | 先了解一个领域的工作顺序，再看每个阶段的任务和术语。 |
| [跟着项目学](https://foomword.ai/#projects) | 从想做的成品出发，逐步改变输入、运行模拟、核对输出。 |
| [纯词库](https://foomword.ai/#words) | 直接搜索、按领域筛选或收藏词条。从词条中的标准流程按钮能跳到相应阶段。 |
| [研究动态](https://foomword.ai/#research) | 按作者筛选 X 和 GitHub 发言摘要，查看原帖或打开相关词条运行示例。在词库中搜索 `@tdoublep` 等作者账号可找到关联词。 |

首页默认展示标准流程。11 个领域各有五个阶段，收录的每个词都按一个主要使用场景归类。阶段顺序为教学建议，真实项目可能多次回到前面的步骤。每一步先展示三个重点词，再列出其余核心词，进阶阅读默认折叠。点击首页的小电脑会带着这三个词起飞。启用系统的减少动态效果选项后，角色、星星和项目演示保留静态画面。

例如在 [游戏开发第二阶段](https://foomword.ai/#flow/games/2) 可以了解角色操控时用到的词。点开 [Coyote Time](https://foomword.ai/#flow/games/2/coyote-time) 测试稍晚按跳的效果，关闭后回到原阶段。阶段练习从该阶段抽取五个核心词，掌握进度与纯词库共享。

## 跟着项目学

从 [全部 11 个项目](https://foomword.ai/#projects) 里选一个目标。每一步都能看到任务、两个词在当前任务里的作用、模拟结果和累积提示词。切换输入时会从头重算，下一步会带上之前的结果。点开词条可以单独运行示例，关闭后回到原步骤。完成全部五步后可以回顾成果、复制完整提示词，或从本项目的十个词里抽五个练习。

| 项目 | 从开始到完成 | 试试看 |
| --- | --- | --- |
| [给曲库做即时搜索](https://foomword.ai/#projects/programming/1) | 整理输入、等待停顿、筛选曲风、按热度排序、显示歌曲 | 选 LoFi，搜索只发出一次，推荐 Moon 和 Dawn。 |
| [跳过缺口摘星](https://foomword.ai/#projects/games/1) | 铺设平台、跑出边缘、判断起跳、计算落点、拾取星星 | 离开平台 50 毫秒按跳能摘星，100 毫秒跳过了星星，150 毫秒就会掉下去。 |
| [做一个音频播放缓冲器](https://foomword.ai/#projects/systems/1) | 接收音频、解码、写入缓冲区、补静音、恢复并调节增益 | 把增益改成 2 倍，观察哪些样本被限制在 16 位有符号整数范围内。 |
| [推荐下一首歌](https://foomword.ai/#projects/math/1) | 计算偏好、点积、余弦相似度、标准化、输出推荐 | 把第二首歌的向量改成 `[0,10]`，首选从 Orbit 变为 Echo。 |
| [还原积木里的算式](https://foomword.ai/#projects/decompilation/1) | 读课堂积木、分离数字与运算、画表达式树、写出算式、核对结果 | 第一项选 7，验证 `(7 + 2) × 4` 得到 36。 |
| [做一盏调光灯](https://foomword.ai/#projects/hardware/1) | 读取旋钮、平滑读数、换算占空比、产生脉冲、点亮虚拟 LED | 从 25% 调到 75%，亮灯时间由 2 拍变成 6 拍，平均功耗由 10 mW 变成 30 mW。 |
| [CUDA 向量加法](https://foomword.ai/#projects/cuda/1) | 分配内存、传输、划分线程块、计算、回传核对 | 选 6 个元素，8 个线程中有 2 个跳过，结果为 `[3,6,9,12,15,18]`。 |
| [推理引擎调度两条对话](https://foomword.ai/#projects/inference/1) | 分词、分配预算、分块预填充、解码、计算延迟 | 请求 B 分别输入 2、4、7 个词元，模拟首词元耗时为 6、12、18 ms。 |
| [预训练：预测下一个词元](https://foomword.ai/#projects/pretraining/1) | 编码、错位标签、因果掩码、交叉熵、困惑度 | 选 `I like tea`，用给定的两个概率 0.5 和 0.25 算出 PPL 约为 2.828。 |
| [后训练：比较偏好回答](https://foomword.ai/#projects/posttraining/1) | 读入样本、确认偏好、计算策略分差、扣除参考分差、算 DPO 损失 | 首选回答的对数概率从 −2 提到 −1，损失从 0.4741 降到 0.3133。 |
| [雨夜站台，等的人来了](https://foomword.ai/#projects/video/1) | 固定造型、表演、构图、推轨、定光与收尾 | 切换 16:9、1:1、9:16，观察人物和留白，再复制 6 秒视频提示词。 |

11 条路线覆盖 110 个不同词条。当前步骤、已完成的步骤和输入选项保存在浏览器的 `foomword:projects` 中。项目链接可以直达步骤和词条，例如 [第三步的 Coyote Time](https://foomword.ai/#projects/games/3/coyote-time)。链接不包含个人进度。

## AI 视频生成 · AI Video

[五步流程](https://foomword.ai/#flow/video/1)包含 40 个核心词和 7 个扩展词。拖动分镜时间轴，在同一时刻切换[推轨和变焦](https://foomword.ai/#words/push-in)，或比较[视线、转头和眨眼](https://foomword.ai/#words/eyeline)。点「关键帧」查看转瞬即逝的[微表情](https://foomword.ai/#words/microexpression)。可以复制适合视频生成的完整提示词，或只复制所选术语的关键短句。提示词语言独立于页面语言。

Use the [six-second storyboard](https://foomword.ai/#projects/video/1) to compare framing, performance, camera movement and lighting. All 47 terms include a six-language cue and an illustrated preview. The preview is drawn locally, not generated by a video model. For tools that accept reference images, download the [character reference](public/video-character-reference.png) or [first frame](public/video-first-frame.png). Set duration and aspect ratio in your generator where supported.

分镜由浏览器绘制，未调用视频模型，不代表模型实测结果。人物参考图与首帧均为原创 1280×720 PNG，授权见 [CC BY 4.0](LICENSE-CONTENT.md)。支持画幅和时长设置的生成器需要在工具中同步设置这些参数。

## 单词实验

| 入口 | 可以动手验证的效果 |
| --- | --- |
| [12 个入门词](https://foomword.ai/?q=poteto) | 点击 Practice，从当前词组随机抽取五题。答完可逐项回看示例。 |
| [Coyote Time](https://foomword.ai/#coyote-time) | 玩家离开平台后分别在 50、100、140 毫秒尝试跳跃。将宽限时间从 100 毫秒调至 150 毫秒，第三次也会成功。 |
| [Debounce](https://foomword.ai/#debounce) | 四次按键在延迟 200 毫秒时触发两次搜索，延迟改为 400 毫秒只触发一次。 |
| [Gradient Descent](https://foomword.ai/#gradient-descent) | 学习率 0.5 时一步到达最小点，改为 1 后在 −5 和 11 之间振荡。 |
| [PWM](https://foomword.ai/#pwm) | 单周期有 8 个时钟节拍。将占空比从 25% 调至 75%，高电平从 2 拍延长至 6 拍。 |

## 收录与验证范围

传统编程 76 词、底层开发 59 词、游戏开发 62 词、数学 63 词、反编译 52 词、硬件开发 57 词、CUDA 开发 25 词、大模型推理引擎 28 词、预训练和后训练各 25 词、AI 视频生成 47 词。共 519 词，其中 324 个核心词。词库包含 124 个图解，17 个词提供三档参数，共有 506 组可运行的输入与预期输出。核心词优先选取完成各阶段必需的概念，不是行业词频排名。

[研究动态](content/research.ts)按原帖的 UTC 发布日期倒序收录，摘要由编辑撰写。RFC 是征求意见的提案，PR 是代码改动请求，是否已合并或发布请查看原帖。试试[前缀快照](https://foomword.ai/#research/prefix-snapshot)，看看为什么匹配 8 个词元时只能跳过 4 个。

编程词条有两种提示词，复制按钮只复制当前选中的内容：

- **工作中这样问**：面向真实需求。例：[PRD](https://foomword.ai/#words/prd) 展示自动保存需求的交付样例，和下方检查缺失指标的程序分开。交付样例是编辑撰写的参考，不是在线生成或实测的回答。
- **复现示例**：把当前语言、输入、预期输出和验证要求组合成独立提示词。试试 [Debounce](https://foomword.ai/#words/debounce)，把等待时间从 200 ms 改成 400 ms，搜索从两次变成一次，预期输出同步变为 `[900]`。

浏览器只运行配套的 JavaScript 示例。「与预期一致」指该示例返回值匹配，不表示整项工作完成。例如防抖只验证触发时机，旧响应回填另见[回归测试](https://foomword.ai/#words/regression-test)。

CUDA 和大模型项目是浏览器中的教学模拟。延迟、词元概率和策略分数来自示例设定，不是 GPU 跑分、实际推理或训练结果。延伸阅读：[CUDA 编程模型](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html) · [vLLM 指标](https://docs.vllm.ai/en/stable/design/metrics/) · [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) · [TRL DPO](https://huggingface.co/docs/trl/en/dpo_trainer)。

提示词可指定 JavaScript、Python、TypeScript、C、C++、CUDA C++、C#、Rust、Go、Java、Swift、Kotlin、PHP、Ruby、Lua、GDScript、R、Julia 或 Dart。切换目标语言会重写提示词，可复制到自己的编程助手。网页只在浏览器中运行随站点提供的 JavaScript 示例，不调用外部模型，也不执行用户输入。测试通过表示这组输入的实际输出与示例指定的预期值一致。

硬件时序、系统调度、网络、游戏物理等用简化模型演示。反编译使用教学指令、表达式和中间表示。验证范围不含实体设备、原生运行时、商业游戏引擎或外部模型生成的代码。

## 构建与维护

- `npm test` 用和网站相同的 Vite 插件加载词条，检查唯一标识、关联词、搜索、翻译与英文回退、提示词、图表和输出。页面展示的 JavaScript 源码也会在 Node.js 中独立运行，对照预期值。
- 标准流程测试逐领域核对每个词的位置、六语阶段文案和词条往返链接。文件名决定链接，词条中的 `phase` 决定它属于哪一步。新增词条会自动进入词库和流程。
- 项目测试另外对照 11 个项目各 3 组输入的 5 步结果，共 165 组。检查图解、词条链接和六语文案。编程项目检查 19 种编程语言的累积提示词；视频项目按画幅检查每步新增的镜头指令。
- `npm run build` 依次执行 TypeScript 检查、词库测试和 Vite 构建，产物写入 `dist/`。静态站点以域名根路径为基准。
- `npm run preview -- --host 127.0.0.1 --port 4173` 在本机预览生产构建。

[GitHub Actions](.github/workflows/ci.yml) 在推送和 Pull Request 时执行 `npm ci` 与 `npm run build`。检查会执行投稿代码，工作流只申请读取仓库内容的权限。维护者应审阅新增的可执行代码。

页头 GitHub 图标和页脚「参与共创」默认指向 [jingx8885/foomword](https://github.com/jingx8885/foomword)。词条内的「建议修改」会将词名和文件位置带入共创表单。维护分支版本时，可在部署环境或本地 `.env.local` 中设置 `VITE_GITHUB_REPOSITORY=所有者/仓库名` 并启用该仓库的 Issues。显式设置 `VITE_GITHUB_REPOSITORY=` 可以隐藏这三个入口。修改后重启开发服务器或重新构建。

## 许可

程序代码采用 [MIT](LICENSE)，包括教学示例和项目中的可执行函数。原创词库、翻译、教学内容与插画采用 [CC BY 4.0](LICENSE-CONTENT.md)。使用教学内容时请署名 **Foomword contributors**，附上出处、许可链接和改动说明。

第三方依赖和素材保留各自的许可。构建会将项目许可和随站点分发的第三方声明汇集到 `dist/licenses.txt`。其中 React、React DOM、Scheduler、Vite 与 Rolldown 使用 MIT，Lucide 包含 ISC 和 MIT 声明，DM Sans 与 Jersey 10 字体使用 SIL OFL 1.1。

## 视觉素材

四个计算项目的 SVG 封面位于 `src/Projects.tsx`。星空、飞行角色和前六个项目封面使用内置 `image_gen` 工具生成，压缩成 WebP。站标和领域图标分别位于 `public/foom.svg` 和 `src/Pixel.tsx`。界面使用本地打包的 DM Sans、Jersey 10 和 Lucide 图标。

<details>
<summary>升空主题素材与生成提示词摘要</summary>

- [public/sky.webp](public/sky.webp) 超宽幅 16 位像素游戏天空，从顶部深蓝星空过渡到明亮的蓝色大气层，底部有一层起伏云海。右侧安排斜向速度线，左侧保持干净的深色空间，不加文字和人物。
- [public/boost.webp](public/boost.webp) 透明背景的像素风复古 CRT 小电脑，明亮的蓝色眼睛、红围巾和红色运动鞋，举拳冲向右上方。背包喷出明亮的橙黄色双尾焰和烟雾，拖尾延伸到左下角。
- [public/projects.webp](public/projects.webp) 两列三行的无文字像素横幅。按从左到右、从上到下排列蓝色播放器与放大镜、红色晚霞下的平台和星星、紫色磁带、金色唱片与耳机、橙色算术积木和电脑、绿色电路板上的 LED 与旋钮。

</details>

早期的草地阅读横幅保存在 [public/meadow.webp](public/meadow.webp)。

<details>
<summary>横幅生成提示词原文</summary>

Create one beautiful ultra-wide PANORAMIC 3:1 landscape illustration, 3072x1024 pixels, full-bleed website banner background in bold charming, truly pixelated, hand-crafted 16-bit retro pixel game art. No typography. Art direction: fresh breezy bright spring day, delightful, clean and iconic, limited palette, big crisp square pixels on a consistent grid, dark near-black navy chunky pixel outlines on the foreground, subtle clustered pixel shading, pure hard edges with stair steps, no anti-aliasing. Composition is VERY asymmetric for a website. The LEFT 55 percent must be almost completely EMPTY clean uniform PALE light powder azure sky, leaving an entirely clear area for a designer to overlay heading and search later (do not draw UI). Only place a cut-off white fluffy stepped pixel cloud at the extreme left border, and a small thin layer of distant pale sky-blue rolling pixel hills and tiny bushes at the very bottom edge on left (bottom 8% ONLY on the left). The focal illustration is on the RIGHT centered around x=75%, y=54%: a SINGLE adorable quirky chunky off-white vintage boxy Macintosh CRT desktop computer mascot with a cute glossy dark deep navy screen face, two vertical shiny light cyan pixel bar eyes, a little curved smile, pink blush pixels, air vents and a floppy slot, little white round glove hands and tiny sneakered feet. It is SITTING on a grassy hillside and READING a large open bright vermilion red-orange programming textbook with a bold simple white `</>` coding symbol on its cover, 3/4 view turned a bit toward the left. The character should be large, roughly 65% of the image HEIGHT and very legible as a happy computer reading a programming book. Above and right of the character a little WHITE pixel speech bubble outlined in black with a bright RED 8bit heart inside. A few shining floating bright yellow gold four-point pixel sparkles with dark outlines and white shine near the character. A few bright fluffy white pixel clouds, pure blue layered mountains and pastel blue pine trees in far distance. On right, lush grassy green pixel platform with tiny detailed grass, cute small yellow and white daisies, a few rocks and bushy green shrubs along bottom edge. Terrain rises toward right corner, entirely below the left copy space. Strong editorial composition, nostalgic and joyful with a professional pixel artist's attention to detail. Background paler than foreground. NO text, no watermark, no words, no title, no letters, no borders, no interface, no signs. WIDE 3:1 panorama.

</details>
