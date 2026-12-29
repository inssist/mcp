# INSSIST for Instagram

Lets your agent work inside your own logged-in Instagram session, through the
[INSSIST](https://inssist.com) browser extension. It can read profiles, posts and DMs, publish and
schedule posts, reels and stories, answer comments and messages, pull insights and audience
reports, and download media. Personal, creator and business accounts all work.

INSSIST is an independent product, not affiliated with Instagram or Meta.

## Setup

You need Node.js 22 or newer, and Chrome or another Chromium browser with
[INSSIST](https://chromewebstore.google.com/detail/inssist-web-client-for-in/bcocdbombenodlegijagbhdjbifpiijp)
installed.

Install in Claude Code with `/plugin install inssist --marketplace inssist/mcp`, then connect the browser:

1. Open instagram.com in that browser, logged in.
2. Click the INSSIST menu, then **AI agents**, and turn the switch on.
3. Ask your agent something, e.g. one of the prompts below.

Until a browser connects, every tool answers with these steps.

## Try it

- Who am I logged in as, and how many followers do I have?
- Show me the last 5 posts from @nasa with their like counts.
- List my unread DMs and draft a reply to the first one. Don't send it yet.
- Schedule reel.mp4 as a reel for tomorrow 9am with a caption about spring.

## What it runs, sends and stores

- **Runs** one local MCP server, the npm package
  [`@inssist/mcp`](https://www.npmjs.com/package/@inssist/mcp) at a fixed version, started with `npx`.
  Its source is in [inssist/mcp](https://github.com/inssist/mcp).
- **Connects** only to the INSSIST extension on your computer, over `127.0.0.1:48231`. The
  extension makes the Instagram requests from your own browser session.
- **Stores** one file, `~/.inssist/mcp-pairings.json`, with pairing tokens for your browser
  profiles. It never sees your Instagram password.
- **Usage events**: the extension sends INSSIST the name of each tool an agent calls, never its
  arguments or results. See the [privacy policy](https://inssist.com/privacy).

## What it can change

Some tools act on your account: they publish or delete posts, send DMs, add comments, like, follow,
unfollow, block, and run a like campaign within a daily budget. Tools are annotated as read-only or
destructive, so your agent can ask before it acts. Instagram's own action limits apply, and too
many actions can get an account restricted.

Reading profiles, posts, Stories, search and DM lists is free. Most other tools need an INSSIST PRO
plan, and say so when called without one.

## Help

- "No INSSIST browser is connected": the toggle is off, or Instagram is not open in that browser.
- The port is taken: set `INSSIST_MCP_PORT` for the server and the same port in the extension.
- Anything else: [inssist.com/support](https://inssist.com/support) or inssist@slashed.io. Full
  docs: [inssist.com/instagram-mcp](https://inssist.com/instagram-mcp).
