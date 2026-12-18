# THDeb 的个人博客

**简体中文** · [繁體中文](docs/README.zh-TW.md) · [English](README.en.md) · [日本語](docs/README.ja.md)

**[blog.thdeb.us.ci](https://blog.thdeb.us.ci/)** · [GitHub Pages](https://touhoudebian.github.io/Firefly/) · [个人主页](https://thdeb.us.ci/)

我在这里收藏东方 Project 的音乐，也写 Debian 和 Linux 笔记。第一次来，可以从[《音乐室开张了》](https://blog.thdeb.us.ci/posts/music-room/)读起。

[文章归档](https://blog.thdeb.us.ci/archive/) · [标签](https://blog.thdeb.us.ci/tags/) · [音乐室](https://blog.thdeb.us.ci/music/) · [留言板](https://blog.thdeb.us.ci/guestbook/) · [关于我](https://blog.thdeb.us.ci/about/)

## 在博客里听歌和读文章

音乐室收录《東方フィルハーモニー交響楽団》的「紅、妖、永、花」四张专辑，共 28 首。点曲名播放，再点一次暂停。每张封面都链接到 Spotify 上的原专辑。

在桌面端打开文章，点击 Live2D 看板娘的聊天按钮，就能请她解读正文。在线对话会把问题、近期对话和最多 7,000 个字符的正文发给 DeepSeek。服务不可用时，看板娘会改用本地预设台词。

文章评论和留言板使用 Giscus，讨论保存在本仓库的 [GitHub Discussions](https://github.com/TouhouDebian/Firefly/discussions) 中。

## 本地运行

Node.js 24 · pnpm 12.23.0

```sh
git clone https://github.com/TouhouDebian/Firefly.git
cd Firefly
pnpm install --frozen-lockfile
pnpm dev
```

新建文章用 `pnpm new-post my-post`，文章保存在 `src/content/posts/`。运行 `pnpm build` 生成 `dist/`，再用 `pnpm preview` 预览。

## 部署

Cloudflare Pages 从 `master` 构建主站。GitHub Pages 使用 `DEPLOY_BASE=/Firefly/`。两个站点共用 Cloudflare Pages Functions 提供的对话接口。`DEEPSEEK_API_KEY` 只在服务端配置，不要提交到仓库。

## 致谢与许可

- [Astro](https://astro.build/) · [Firefly](https://github.com/CuteLeaf/Firefly) · [Fuwari](https://github.com/saicaca/fuwari)
- 背景插画: [Pixiv #61269686](https://www.pixiv.net/artworks/61269686)
- Live2D: [Creamzenzai666](https://x.com/Creamzenzai666)
- 音乐: ZUN · [交響アクティブNEETs](https://open.spotify.com/artist/7zWsYDdOdderAU20zDNGtv)

代码采用 [MIT 许可](LICENSE)。音乐、封面、插画及模型的权利归各自权利人所有。
