# cerise

a simple OBS overlay for Navidrome, built using [Svelte](https://svelte.dev) with SvelteKit.

## why?

i started self-hosting Navidrome for music because Spotify didn't have a lot of the things i wanted to listen to.

i also started streaming every now and then and there wasn't any solutions that existed for Navidrome.

## why SvelteKit?

it's overkill, i know, but i wanted to test things out and see how they worked.

probably more practical to just write raw HTML + JavaScript and do a bunch of `setTimeout()` calls but, hey, what do you know.

## how do i use this?

support? probably none. this was written in an hour after work.

if i'm not lazy, you'll get automated releases that you can download and use with OBS's browser source.

if i'm lazy: this repository uses [Bun](https://bun.com).

- clone the repository
- `bun install && bun run build`
- in the `build/` directory you should find the built overlay. edit `config.json` to configure your server URL and credentials.

### cerise?

[Cerise Bouquet](https://love-live.fandom.com/wiki/Cerise_Bouquet).

## license

MIT ([LICENSE](LICENSE) or http://opensource.org/licenses/MIT)
