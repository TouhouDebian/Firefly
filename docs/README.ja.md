# THDeb の個人ブログ

[简体中文](../README.md) · [繁體中文](../docs/README.zh-TW.md) · [English](../README.en.md) · **日本語**

**[blog.thdeb.us.ci](https://blog.thdeb.us.ci/)** · [GitHub Pages](https://touhoudebian.github.io/Firefly/) · [個人サイト](https://thdeb.us.ci/)

東方 Project の音楽を集めたり、Debian や Linux のメモを書いたりしています。初めての方は[音楽室の紹介記事](https://blog.thdeb.us.ci/posts/music-room/)（中国語）からどうぞ。

[記事一覧](https://blog.thdeb.us.ci/archive/) · [タグ](https://blog.thdeb.us.ci/tags/) · [音楽室](https://blog.thdeb.us.ci/music/) · [ゲストブック](https://blog.thdeb.us.ci/guestbook/) · [自己紹介](https://blog.thdeb.us.ci/about/)

## 音楽を聴く・記事を読む

音楽室には『東方フィルハーモニー交響楽団』の「紅」「妖」「永」「花」の4枚から全28曲を収録しています。曲名をクリックすると再生し、もう一度クリックすると一時停止します。ジャケットから Spotify の各アルバムを開けます。

パソコンで記事を開き、Live2D の看板娘のチャットボタンを押すと、記事について質問できます。オンライン時は質問と直近の会話、記事本文の先頭から最大7,000文字を DeepSeek に送信します。接続できない場合は、あらかじめ用意したセリフで応答します。

記事のコメントとゲストブックには Giscus を使用し、投稿はこのリポジトリの [GitHub Discussions](https://github.com/TouhouDebian/Firefly/discussions) に保存されます。

## ローカルでの起動

Node.js 24 · pnpm 12.23.0

```sh
git clone https://github.com/TouhouDebian/Firefly.git
cd Firefly
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm new-post my-post` で `src/content/posts/` に記事を作成できます。`pnpm build` で `dist/` を生成し、`pnpm preview` で表示を確認します。

## デプロイ

メインサイトは Cloudflare Pages が `master` からビルドします。GitHub Pages では `DEPLOY_BASE=/Firefly/` を使います。両サイトのチャットは共通の Cloudflare Pages Functions を利用します。`DEEPSEEK_API_KEY` はサーバー側のシークレットとして設定し、リポジトリにコミットしないでください。

## クレジットとライセンス

- [Astro](https://astro.build/) · [Firefly](https://github.com/CuteLeaf/Firefly) · [Fuwari](https://github.com/saicaca/fuwari)
- 背景イラスト: [Pixiv #61269686](https://www.pixiv.net/artworks/61269686)
- Live2D: [Creamzenzai666](https://x.com/Creamzenzai666)
- 音楽: ZUN · [交響アクティブNEETs](https://open.spotify.com/artist/7zWsYDdOdderAU20zDNGtv)

コードは [MIT ライセンス](../LICENSE) で公開しています。楽曲、ジャケット、イラスト、モデルの権利はそれぞれの権利者に帰属します。
