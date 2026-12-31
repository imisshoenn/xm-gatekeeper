<p align="center">
  <img src="docs/logo.png" width="96" alt="XM Gatekeeper">
</p>

<h1 align="center">XM Gatekeeper</h1>

<p align="center">
  A self-hosted Telegram bot that checks new members before they can post in an Ingress group.
</p>

<p align="center">
  <a href="https://github.com/imisshoenn/xm-gatekeeper/releases/latest"><img src="https://img.shields.io/github/v/release/imisshoenn/xm-gatekeeper?style=flat-square&amp;label=release" alt="Latest GitHub release"></a>
  <a href="https://github.com/imisshoenn/xm-gatekeeper/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/imisshoenn/xm-gatekeeper/ci.yml?branch=master&amp;style=flat-square&amp;label=CI" alt="CI on master"></a>
  <a href="go.mod"><img src="https://img.shields.io/badge/Go-1.26.11%2B-007d9c?style=flat-square" alt="Go 1.26.11+"></a>
  <a href="docs/architecture.md"><img src="https://img.shields.io/badge/database-SQLite-185578?style=flat-square" alt="database SQLite"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MITNC--1.0-40754c?style=flat-square" alt="license MITNC-1.0"></a>
</p>

<p align="center">
  <a href="https://imisshoenn.com/projects/xm-gatekeeper/#demo">Try group verification</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick start</a> &nbsp;·&nbsp;
  <a href="#manage-a-group">Admin commands</a> &nbsp;·&nbsp;
  <a href="docs/deployment.md">Deployment</a> &nbsp;·&nbsp;
  <a href="SECURITY.md">Security</a> &nbsp;·&nbsp;
  <a href="CHANGELOG.md">Releases</a>
</p>

<p align="center">
  <img src="docs/screenshots/home.png" width="30%" alt="Mini App welcome screen in English">
  <img src="docs/screenshots/faction.png" width="30%" alt="Faction question in Traditional Chinese">
  <img src="docs/screenshots/cap.png" width="30%" alt="Browser check in Simplified Chinese">
</p>

<p align="center">
  <em>Optional Mini App · Welcome, faction question and browser check</em>
</p>

## Choose how members join

For a direct join, the bot can mute the newcomer while they answer picture questions. For a join request, the bot can check the applicant in private before they enter the group.

Each question has six panels labelled A–F. The member picks the matching picture. A wrong answer uses one attempt and restarts the picture rounds.

Switching languages or skipping a question keeps the original deadline. **Help** sends the case to a moderator.

| How they arrive | Where the check happens | What clears it |
| --- | --- | --- |
| Join the group directly with quarantine enabled | In the group, while muted | Two consecutive correct picture answers |
| Request to join without Cap | Private chat with the bot | Two consecutive correct picture answers |
| Request to join with Cap | Telegram Mini App, then private chat | Faction name, browser check and one correct picture answer |
| Added by a group administrator | No challenge | Immediate admission |

## Quick start

Use a dedicated test bot from [@BotFather](https://t.me/BotFather) and a private test supergroup. This setup uses long polling and the bundled geometric artwork.

**Replace the demo bank before protecting a real group.**

Upgrading from 1.x? Finish pending verifications and read the [migration notes](CHANGELOG.md#200) first. Older buttons cannot complete the new flow.

### 1. Build a fresh checkout

Use Go 1.26.11 or later and Node.js 24.12 or later. Run from the repository root.

```sh
npm ci
npm run build
npm run assets:build
npm run assets:validate
npm run boards:build -- assets/board-bank 40
npm run typecheck
npm test
```

The build embeds the TypeScript Mini App in the Go binary. The picture bank lives on disk. If a bank already exists, follow the [replacement procedure](assets/README.md#replace-a-bank) instead of rebuilding in place.

### 2. Configure a private instance

```sh
mkdir -p data
cp -n .env.example .env
chmod 600 .env
```

Set three values in the local `.env` file.

| Variable | Test value |
| --- | --- |
| `BOT_TOKEN` | The token from BotFather for the test bot |
| `DATABASE_PATH` | An absolute filename such as `/srv/xm/data/guard.sqlite` |
| `ASSETS_DIR` | The absolute path to the prepared assets directory |
 Leave the webhook and Cap options commented out for this test.

Run **one process per SQLite database**. For a new installation, run the migration while the service is stopped.

```sh
npm run migrate
./bin/gatekeeper check
./bin/gatekeeper
```

### 3. Test a join

Make the bot an administrator. **Ban users** lets it restrict and release members, **Invite users via link** lets it handle join requests and **Delete messages** lets it clean up spam and expired prompts.

The group owner runs `/setup` inside the group. Send `/group` privately to the bot and select the test group.

Have a second account join through an invite link. Confirm that posting is restricted until both answers are correct. Try **Help** on a fresh join and check that the request appears in `/review`.

## Manage a group

| Task | Commands |
| --- | --- |
| Check activity | `/status`, `/audit` |
| Review a pending join | `/review` to approve, retry or decline |
| Route arrivals to moderators | `/raid on`, then `/raid off` to resume automatic checks |
| Inspect or change policy | `/settings`, for example `/settings challengeTimeoutSec 90` |
| Manage filters | `/keywords`, `/bannames`, with `add` or `remove` and a term |
| Act on an account | `/ban`, `/mute`, `/unban` by reply or numeric ID |
| Find language and account details | `/language`, `/whoami`, `/help` |

The bot checks Telegram permissions again for each management command. Some admin replies are English only.

## Enable the Mini App

The optional Mini App adds a faction question and a browser check to join requests.

<details>
<summary>Configure the Mini App and webhook</summary>

Prepare a reviewed [picture bank](assets/README.md) and back up the database before switching an existing installation. Keep Node.js available at runtime for Cap.

1. Configure the five webhook and Cap settings in [.env.example](.env.example) in your private environment. Use distinct HTTPS paths on one origin for `WEBHOOK_URL` and `CAP_PUBLIC_URL`.
2. Generate independent URL-safe secrets for `WEBHOOK_SECRET` and `CAP_SECRET`. Use at least 24 and 32 characters respectively.
3. Proxy both paths to the loopback listener on `WEBHOOK_PORT`. Exclude those paths from caching and interactive CDN challenges.
4. In BotFather, set the **Main Mini App** URL to `CAP_PUBLIC_URL`. Restart the bot and test a join request from a second account.

See [deployment and recovery](docs/deployment.md) for the release layout, backups and rollback.

The [architecture notes](docs/architecture.md) describe Telegram delivery, SQLite recovery and the boundary between Go and the Mini App. An [assisted setup checklist](docs/assisted-setup.md) is also available.

</details>

## Licence

XM Gatekeeper is an unofficial community project with no affiliation to Niantic Spatial. Ingress and its artwork belong to their respective owners.

The code and original demo artwork use [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) and the [earlier MIT terms](LICENSE-MIT) for exceptions.
