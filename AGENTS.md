# Rules for AI assistants working in this repo

Claude and Codex take turns on this project, often picking up where the other stopped. These rules apply to both. `CLAUDE.md` loads this file, so change the rules here and nowhere else.

The owner is new to coding and GitHub. Explain things in plain words, say what you changed and why, and give a link to anything they need to click.

## Everything here is public

Anyone can read this repo, including its history, branches, pull requests and comments. Deleting something later does not take it back.

- Only add posts and facts the owner has said are ready for the public. If you aren't sure, ask before you commit or push.
- Never add internal plans, prices, customer or member details, drafts waiting for approval, passwords, API keys or `.env` files.
- Don't copy anything from a private repo or file unless the owner asked for that exact item to be published.
- The same goes for `HANDOFF.md`, commit messages and pull requests. If something is being held back, tell the owner in your chat with them, not here.

## Start of every session

1. Run `git fetch`, and look at the open pull requests and recent branches. The other assistant may have unfinished work there.
2. Read `HANDOFF.md`. It says what is done, what is half done and what is next.
3. Run `npm run check` and `npm run check:safety` before you change anything. If either already fails, tell the owner first.

## Making changes

- Start a new branch from the latest `main` for each task. Codex uses `codex/<topic>` and Claude uses `claude/<topic>`. If your tool assigns the branch name, use that name.
- To continue the other assistant's unfinished work, keep using its branch and pull request. If you can't push there, start your own branch from it and link the old pull request.
- Only one assistant works on a branch at a time.
- Never push to `main`, force-push, or delete a branch that has unmerged work. `main` is the live website, and changes go in through a pull request that the owner merges.
- Do what was asked and leave the rest alone. Don't reformat, rename or reorganize files along the way.
- Ask the owner before you delete files, add a dependency, or change a check or anything in `.github/`. Never weaken a check to make it pass.
- Leave the `CNAME` file and the web address settings alone unless the owner asks about the address.
- Commit and push after each working step. Usage can run out without warning, and only pushed work can be picked up by the other assistant.

## Before you say it is done

1. Run `npm run check` and `npm run check:safety`. They need Node 22 and nothing installed.
2. Run `npm run check:browser` too. Set it up once with `npm install` and `npx playwright install chromium`. If your environment can't download a browser, say so. GitHub runs all three on every pull request.
3. Update `HANDOFF.md` in the same pull request.
4. Open a pull request that says what changed, how you checked it, and what you could not check.

GitHub shows a red X when a check fails. Tell the owner plainly not to merge while a check is failing.

## How the page fits together

The README lists the files. The parts that are easy to break:

- It is plain HTML and JavaScript with no build step or framework. Keep it that way. Files in the top folder are served as they are.
- `index.html` loads `logo.js`, `render.js`, `posts.js` and `page.js` in that order. They share global names, so the order matters and a name can't be declared twice.
- `posts.js` holds the words. The page draws the images from it, but each video is a finished file. If you change the slides of a post that has a video, or how `render.js` draws them, rebuild it with `npm run video <id>`. No check can tell that a video is out of date.
- A post's id is its link and its video name. Don't change an existing id.

## Content rules

TailorTrade LLC is not a registered investment adviser, so wording matters.

- Never promise or hint at returns, use simulated results, predict the market, or tell people what to do with their money.
- Every figure needs a source and a date. Never invent a figure, quote or source.
- Keep the disclaimers.
- Write in short, plain sentences. No exclamation marks, emojis or hype.
