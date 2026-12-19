# Changelog

Curated by hand, newest first. Versions are dates (`YYYY.MM.DD`, a further release on the same day adds
`.2`). Each release on GitHub carries `hushlock.html` and `SHA256SUMS`.

## 2026.12.19.4 · source code link, a readable page without JavaScript

No change to the cryptography, the message format or stored data.

- A **Source code** link to this repository stands beside **Licence**, under the page and in ⓘ → Legal.
  Nothing is loaded from there unless you tap it.
- Without JavaScript the page no longer shows a form that does nothing: it says in a few lines what
  hushlock is and why it needs JavaScript, with the link to the source code.
- "Back hushlock" is now "Support hushlock".
- The mode switch has its English name in the English interface.
- The three help texts of the channel test were shown in German in the English interface; they are English now.

## 2026.12.19.3 · the hushlock sign in the QR codes

No change to the cryptography or the message format: everything written with an earlier version still
opens, and the other way round.

- The QR codes (message link and explanation for the recipient; on screen, shared, saved and printed)
  carry the hushlock sign in the middle instead of the author's picture. Same size of covered area and
  same error correction as before.

## 2026.12.19.2 · new address, both checks inside the tool

No change to the cryptography or the message format: everything written with an earlier version still
opens, and the other way round.

- hushlock has its own address: <https://hushlock.aim-to-pace.ai/>. The old address forwards there.
  An installed copy of the old address removes itself: install hushlock again from the new one.
- The new address is built directly from this repository (`build-site.sh`, `web/`).
- **Offline → Check version** no longer leaves hushlock. The check opens as a small panel: it hashes
  the stored copy, compares it with the release the service worker names, says when a newer release is
  ready, says what it cannot prove, and says plainly when it could not check. Looking installs nothing,
  also with automatic updates. One link leads out, to the release on GitHub.
- New: **Offline → Offline check**, a panel with one test in three steps: airplane mode, close and
  reopen, encrypt something. On a computer the network view and the source code follow.
- Without internet, a link that needs it says so instead of showing the browser's error page.
- The service worker names the release and the SHA-256 of the file it stored.

## 2026.12.19 · check the version, icons with one source

No change to the cryptography or the message format: everything written with an earlier version still
opens, and the other way round.

- New menu **Offline** in place of an empty "Export": *Check version*, and *Install as app* where the
  browser offers it. The check opens <https://aim-to-pace.ai/tools/verify/#hushlock> with the release
  number after the `#` (never sent to a server); that page compares the stored copy with the published
  checksums. hushlock itself still opens no connection.
- The file now names the release it belongs to (ⓘ → Version).
- Cover text: the suggested text was too short for almost every message, so the carrier asked for more
  right away. It now grows and shrinks with the message. Text of your own is never touched.
- All interface icons come from Lucide 1.94.0 (ISC, partly MIT); the full licence text is in the file.
- Service worker of the website version: a new version no longer picks up old icons from the browser's
  cache.

## 2026.12.18 · first public release

First public release of hushlock as it ran at <https://aim-to-pace.ai/hushlock/>;
this repository starts with the current state.

- AES-256-GCM via Web Crypto, key and IV from PBKDF2-HMAC-SHA256 (600,000 iterations), compact v2
  format with 21 bytes of overhead; v1 messages are still read.
- Carriers: text block, emoji chain, word list, one emoji, cover text, audio, own file, link & QR code.
- Channel test: checks a messenger with a sample before you rely on a carrier.
- Content-Security-Policy with `connect-src 'none'`: the page's scripts cannot reach any server.
- No offline copy made by the tool itself: only the release file can be checked against its SHA-256.
- Licence: AGPL-3.0-only with additional terms under section 7 (attribution, name).
