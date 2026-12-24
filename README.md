# TailorTrade posts

**[Open the TailorTrade posts page](https://joshhansen4.github.io/tailortrade-posts/index.html)**

This is the public home for social media posts from [TailorTrade](https://joshhansen4.github.io/tailortrade-posts/index.html). Each post gives one useful fact about money, shows its source, and stops. There is nothing to sign up for on the page.

## What you will find

There are 29 posts, grouped into six weeks. The first one, “What is TailorTrade?”, is the post to pin at the top of each profile.

| Kind | What it does | Posts |
| --- | --- | --- |
| Chart | Shows how something moved | 9 |
| Data | One number worth knowing | 6 |
| Tool | Something to use today, like a checklist or a two-step sum | 10 |
| Quote | Short, real and sourced | 3 |
| About | What TailorTrade is | 1 |

Topics include retirement account limits, Social Security, inflation, order types, fees and market history. 18 of the posts also have a short video.

## Using the page

- Click a post to open it, then use the arrows to flip through its slides.
- Click **Watch the video** to play it, or save the video or any slide.
- Pick a platform to see the caption written for it, then copy it.
- Follow the source links to check the numbers.

## How it is built

It is a plain web page with no accounts and no tracking code, hosted for free by GitHub Pages. When a change is saved to the `main` branch, the live page updates by itself, usually within a few minutes.

| File | What it holds |
| --- | --- |
| `posts.js` | The words, numbers and sources for every post |
| `render.js`, `logo.js` | The code that draws the slides and logo |
| `index.html`, `page.js` | The page itself |
| `edit.js`, `edit.css`, `changes.js` | The post editor |
| `videos/` | The videos |
| `tools/` | Scripts that check the posts and rebuild videos |
| `Jost.ttf` | The font, used under the SIL Open Font License (`Jost-OFL.txt`) |

## The post editor

Add `?edit` to the page address to open it: https://joshhansen4.github.io/tailortrade-posts/index.html?edit

- Click any words, logo or graphic on a slide to change, move, resize, recolor or delete it.
- Under **Background**, pick a look for the whole post: White, Cream, Sand, Sea mist or Black.
- Add text, logos, lines, shapes and pictures, or add, copy and delete slides.
- Drag a post by its picture, or by the dotted handle on a phone, to move it within a week or to another week.
- Save finished slides as images. If a post has a video, **Make the video with my edits** records a new one.

**Edits are saved only in the browser you make them in.** Nobody else sees them, and the public page does not change. The editor has no password, so anyone who knows the address can open it, but they only ever change their own copy.

To share edits or put them on the public page, click **Save changes file**. Someone else can load that file with **Open changes file**. To publish it, run this, rebuild any videos it lists, and open a pull request:

```
npm run apply tailortrade-changes.json
```

## Changing a post by hand

1. Open `posts.js` and find the post by its title.
2. Change the words or numbers. The images on the page redraw themselves.
3. If the post has a video and you changed its slides, rebuild the video. The page keeps showing the old one until you do.
4. Open a pull request. The live page updates once it is merged.

To check posts or rebuild a video on your own computer, you need Node.js, plus `ffmpeg` for videos:

```
npm install
npx playwright install chromium
npm run check
npm run check:editor
npm run video limit-order
```

This repo is public, including its history and open pull requests. Only add things that are ready for anyone to read.

## Switching between Claude and Codex

Both assistants follow the same rules, in [AGENTS.md](AGENTS.md), and leave each other notes in [HANDOFF.md](HANDOFF.md). Use one at a time on the same piece of work.

**Before you leave one of them**, paste this if you still have usage left:

> Stop here. Update HANDOFF.md with what works, what is half done and the very next step. Then commit, push, and give me the pull request link.

**When you start with the other one**, paste this:

> Read AGENTS.md and HANDOFF.md, and check open pull requests and recent branches for unfinished work. Run `npm run check` and `npm run check:safety`. Tell me in plain words where things stand, then wait for me to say what to do.

**Before you merge a pull request**, look for the green check mark at the bottom. A red X means something is broken, so don't merge. Paste the link to either assistant and ask for a fix.

**If something breaks after a merge**, open that pull request on GitHub and click **Revert**. That makes a new pull request that undoes it.

## Please note

TailorTrade LLC is not a registered investment adviser or broker-dealer. This is education, not personal financial advice. Investing involves risk, including the loss of money. Figures were current when each post was written, in December 2026.
