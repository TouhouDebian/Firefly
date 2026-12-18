# THDeb’s blog

[简体中文](README.md) · [繁體中文](docs/README.zh-TW.md) · **English** · [日本語](docs/README.ja.md)

**[blog.thdeb.us.ci](https://blog.thdeb.us.ci/)** · [GitHub Pages](https://touhoudebian.github.io/Firefly/) · [Personal homepage](https://thdeb.us.ci/)

I collect Touhou Project music here and write about Debian and Linux. If you’re new, start with [the music room introduction](https://blog.thdeb.us.ci/posts/music-room/) (in Chinese).

[Archive](https://blog.thdeb.us.ci/archive/) · [Tags](https://blog.thdeb.us.ci/tags/) · [Music room](https://blog.thdeb.us.ci/music/) · [Guestbook](https://blog.thdeb.us.ci/guestbook/) · [About](https://blog.thdeb.us.ci/about/)

## Listening and reading

The music room has 28 tracks from four 東方フィルハーモニー交響楽団 albums: 紅, 妖, 永 and 花. Select a track to play it, or select it again to pause. Each cover links to the album on Spotify.

On desktop, open a post and use the Live2D character’s chat button to ask about it. Online chat sends your question, recent messages and up to 7,000 characters of the article to DeepSeek. If the service is unavailable, the character switches to preset local replies.

Giscus stores post comments and guestbook entries in this repository’s [GitHub Discussions](https://github.com/TouhouDebian/Firefly/discussions).

## Run locally

Node.js 24 · pnpm 12.23.0

```sh
git clone https://github.com/TouhouDebian/Firefly.git
cd Firefly
pnpm install --frozen-lockfile
pnpm dev
```

Create a post with `pnpm new-post my-post` in `src/content/posts/`. Run `pnpm build` to generate `dist/`, then `pnpm preview` to preview it.

## Deployment

Cloudflare Pages builds the main site from `master`. GitHub Pages uses `DEPLOY_BASE=/Firefly/`. Both sites use the same chat endpoint on Cloudflare Pages Functions. Set `DEEPSEEK_API_KEY` only as a server-side secret. Never commit it.

## Credits and license

- [Astro](https://astro.build/) · [Firefly](https://github.com/CuteLeaf/Firefly) · [Fuwari](https://github.com/saicaca/fuwari)
- Background illustration: [Pixiv #61269686](https://www.pixiv.net/artworks/61269686)
- Live2D: [Creamzenzai666](https://x.com/Creamzenzai666)
- Music: ZUN · [交響アクティブNEETs](https://open.spotify.com/artist/7zWsYDdOdderAU20zDNGtv)

The code is [MIT-licensed](LICENSE). Music, cover art, illustrations and models belong to their respective rights holders.
