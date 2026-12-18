# THDeb 的個人部落格

[简体中文](../README.md) · **繁體中文** · [English](../README.en.md) · [日本語](../docs/README.ja.md)

**[blog.thdeb.us.ci](https://blog.thdeb.us.ci/)** · [GitHub Pages](https://touhoudebian.github.io/Firefly/) · [個人首頁](https://thdeb.us.ci/)

我在這裡收藏東方 Project 的音樂，也寫 Debian 和 Linux 筆記。第一次來，可以從[〈音樂室開張了〉](https://blog.thdeb.us.ci/posts/music-room/)讀起。

[文章彙整](https://blog.thdeb.us.ci/archive/) · [標籤](https://blog.thdeb.us.ci/tags/) · [音樂室](https://blog.thdeb.us.ci/music/) · [留言板](https://blog.thdeb.us.ci/guestbook/) · [關於我](https://blog.thdeb.us.ci/about/)

## 在部落格裡聽歌和讀文章

音樂室收錄《東方フィルハーモニー交響楽団》的「紅、妖、永、花」四張專輯，共 28 首。點選曲名播放，再點一次暫停。每張封面都連到 Spotify 上的原專輯。

在電腦上開啟文章，點選 Live2D 看板娘的聊天按鈕，就能請她解讀內文。線上對話會將問題、近期對話和最多 7,000 個字元的內文傳給 DeepSeek。服務無法使用時，看板娘會改用本機預設台詞。

文章評論和留言板使用 Giscus，討論串保存在本儲存庫的 [GitHub Discussions](https://github.com/TouhouDebian/Firefly/discussions) 中。

## 在本機執行

Node.js 24 · pnpm 12.23.0

```sh
git clone https://github.com/TouhouDebian/Firefly.git
cd Firefly
pnpm install --frozen-lockfile
pnpm dev
```

使用 `pnpm new-post my-post` 建立文章，檔案位於 `src/content/posts/`。執行 `pnpm build` 產生 `dist/`，再用 `pnpm preview` 預覽。

## 部署

Cloudflare Pages 從 `master` 建置主站。GitHub Pages 使用 `DEPLOY_BASE=/Firefly/`。兩個網站共用 Cloudflare Pages Functions 提供的對話介面。`DEEPSEEK_API_KEY` 只在伺服器端設定，請勿提交至儲存庫。

## 致謝與授權

- [Astro](https://astro.build/) · [Firefly](https://github.com/CuteLeaf/Firefly) · [Fuwari](https://github.com/saicaca/fuwari)
- 背景插畫: [Pixiv #61269686](https://www.pixiv.net/artworks/61269686)
- Live2D: [Creamzenzai666](https://x.com/Creamzenzai666)
- 音樂: ZUN · [交響アクティブNEETs](https://open.spotify.com/artist/7zWsYDdOdderAU20zDNGtv)

程式碼採用 [MIT 授權條款](../LICENSE)。音樂、封面、插畫與模型的權利歸各自的權利人所有。
