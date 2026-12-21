# Foomword 流量统计

线上由 Nginx 将同源 `POST /api/analytics` 转发至 Umami。管理后台仅监听宿主机 `127.0.0.1:3037`，数据库仅在 Compose 网络内提供服务。SSH 隧道连接方式见项目根目录的本地 `AGENTS.md`。

## 部署

1. 在独立目录放置 `compose.yaml`。在该目录使用权限为 `600` 的 `.env` 为 `APP_SECRET`、`TWO_FACTOR_ENCRYPTION_KEY` 和 `POSTGRES_PASSWORD` 分别生成独立的 `openssl rand -hex 32` 值。保留这些密钥，升级时复用。
2. 运行 `sudo docker compose up -d --wait`。首次通过隧道登录后更换默认密码，创建域名为 `foomword.ai` 的网站。备份数据库时使用 `sudo docker compose exec -T db pg_dump -U umami -Fc umami`，将输出保存到受保护的位置。
3. 将 `collect.conf` 安装到 `/etc/nginx/snippets/foomword-analytics.conf`，在站点 HTTPS `server` 中加入 `include /etc/nginx/snippets/foomword-analytics.conf;`。核对 Cloudflare 官方 IPv4、IPv6 网段，运行 `sudo nginx -t` 后重载。部署到其他域名时也要同步修改来源校验和前端域名列表。
4. 将网站 ID 写入前端 `.env.production.local` 中的 `VITE_UMAMI_WEBSITE_ID`，构建并发布。无 ID、本地开发、非正式域名、DNT 或 GPC 开启时不采集。可在浏览器网络面板筛选 `api/analytics`，确认请求成功后在后台核对页面浏览和事件。

## 指标口径

- 首次访问仅保留来源站点和格式受限的 `utm_source`、`utm_medium`、`utm_campaign`、`utm_content`。词条统一归入 `/words/<id>`。不发送 `q`、提示词、代码、练习答案或剪贴板内容。服务端接收访客 IP 和浏览器标识用于访客统计。未接入录屏。
- `search` 统计有结果的搜索，`search_empty` 统计零结果搜索。停止输入 600 毫秒或立即打开词条时结算。零结果率为 `search_empty / (search + search_empty)`。无法从这些事件还原搜索原文。
- `word_open` 记录打开词条。`demo_run` 记录主动运行、词条输入切换或主动播放。`word_save` 和 `word_mastered` 只记录新增，掌握由访客自行标记。`prompt_copy` 仅在复制成功时记录。
- `project_start` 统计每次整页加载后首次进入各项目步骤，包含继续学习。`project_complete` 只在补齐所有步骤时触发。`practice_complete` 记录进入答题结果页。`research_click` 记录研究原帖外链。`language_switch` 记录界面语言切换。
- 已配置搜索到动手、词条学习和项目完成三个漏斗。漏斗按访问者的事件顺序统计，可能跨词条或项目。需要单独分析时按事件属性 `word` 或 `project` 过滤。
