# Handoff

Notes between Claude and Codex. This file is public, so leave out anything private. Keep it to one screen: describe how things stand now and remove what no longer matters. Git keeps the history.

**Last updated:** December 24, 2026, by Claude

## Where things stand

- The page has 29 posts, and posts are changed directly in this repo. The first one is the pinned “What is TailorTrade?” post, and its wording comes from tailortrade.io.
- The shared rules and checks for Claude and Codex were just added.
- Posts now use light backgrounds. `THEMES` in `render.js` holds the five looks (White, Cream, Sand, Sea mist, Black), and `PILLARS` sets the usual look for each kind of post. A post can have its own `theme`. Changing a look means rebuilding every video that uses it.
- The page has a post editor at `?edit`. Edits stay in the browser. `npm run apply <file>` puts a saved changes file into `posts.js`.
- `changes.js` lists every field a slide can have. If you add a field to `render.js`, add it to `cleanSlide` too, or the editor will drop it.
- `npm run check:editor` tries the editor in a browser. The GitHub check does not run it yet.

## In progress

Nothing is half done.

<!-- When you stop partway, write: the branch and pull request, what works, what doesn't yet, and the very next step. -->

## Next

The owner decides what comes next.
