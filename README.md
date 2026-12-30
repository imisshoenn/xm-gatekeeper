# XM Gatekeeper

**A self-hosted Telegram bot that verifies newcomers before they can post in an Ingress group.**

[![Release](https://img.shields.io/badge/release-v2.1.0-0ea5e9?style=flat-square)](CHANGELOG.md)
[![Framework](https://img.shields.io/badge/telego-1.14.0-3b82f6?style=flat-square&logo=telegram&logoColor=white)](https://github.com/mymmrac/telego)
[![Database](https://img.shields.io/badge/SQLite-WAL-003b57?style=flat-square&logo=sqlite&logoColor=white)](docs/architecture.md)
[![License](https://img.shields.io/badge/license-MITNC--1.0-22c55e?style=flat-square)](LICENSE)

[Set up a test bot](#quick-start) · [Admin commands](#manage-a-group) · [Deployment](docs/deployment.md) · [Security](SECURITY.md)

## What a newcomer sees

| How they arrive | Where the check happens | What clears it |
| --- | --- | --- |
| Join the group directly with quarantine enabled | In the group, while muted | Two consecutive correct picture answers |
| Request to join without Cap | Private chat with the bot | Two consecutive correct picture answers |
| Request to join with Cap | Telegram Mini App, then private chat | Faction name, browser check and one correct picture answer |
| Added by a group administrator | No challenge | Immediate admission |

<p>
  <img src="docs/screenshots/home.png" width="29%" alt="Mini App welcome screen in English">
  <img src="docs/screenshots/faction.png" width="29%" alt="Faction emblem and answer field in Traditional Chinese">
  <img src="docs/screenshots/cap.png" width="29%" alt="Browser verification in Simplified Chinese">
</p>

The Mini App is optional. The picture question happens in Telegram. A member chooses one of six panels labelled A–F. A wrong answer spends an attempt and restarts the picture rounds. Changing language or skipping preserves the deadline. **Help** sends the case to a moderator.

## Quick start

Use a dedicated test bot from [@BotFather](https://t.me/BotFather) and a private test supergroup. This setup uses long polling and the bundled geometric artwork. The shapes are easy to recognise. **Replace the demo bank before protecting a real group.**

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

Edit the local `.env`. Set `BOT_TOKEN` to the test token, `DATABASE_PATH` to an absolute filename such as `/srv/xm/data/guard.sqlite`, and `ASSETS_DIR` to the absolute path of the prepared assets directory. Leave the webhook and Cap options commented out for this test.

Run **one process per SQLite database**. For a new installation, run the migration while the service is stopped.

```sh
npm run migrate
./bin/gatekeeper check
./bin/gatekeeper
```

### 3. Test a join

Make the bot an administrator. **Ban users** lets it restrict and release members, **Invite users via link** lets it handle join requests and **Delete messages** lets it clean up spam and expired prompts.

The group owner runs `/setup` inside the group. Send `/group` privately to the bot and select the test group. Have a second account join through an invite link. Confirm that posting is restricted until both answers are correct. Try **Help** on a fresh join and check that the request appears in `/review`.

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

Prepare a reviewed [picture bank](assets/README.md) and back up the database before switching an existing installation. Keep Node.js available at runtime for Cap.

1. Configure the five webhook and Cap settings in [.env.example](.env.example) in your private environment. Use distinct HTTPS paths on one origin for `WEBHOOK_URL` and `CAP_PUBLIC_URL`.
2. Generate independent URL-safe secrets for `WEBHOOK_SECRET` and `CAP_SECRET`. Use at least 24 and 32 characters respectively.
3. Proxy both paths to the loopback listener on `WEBHOOK_PORT`. Exclude those paths from caching and interactive CDN challenges.
4. In BotFather, set the **Main Mini App** URL to `CAP_PUBLIC_URL`. Restart the bot and test a join request from a second account.

See [deployment and recovery](docs/deployment.md) for the release layout, backups and rollback. The [architecture notes](docs/architecture.md) describe Telegram delivery, SQLite recovery and the boundary between Go and the Mini App. An [assisted setup checklist](docs/assisted-setup.md) is also available.

## Licence

XM Gatekeeper is an unofficial community project with no affiliation to Niantic Spatial. Ingress and its artwork belong to their respective owners.

The code and original demo artwork use [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) and the [earlier MIT terms](LICENSE-MIT) for exceptions.
