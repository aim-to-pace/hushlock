# Changelog

Curated by hand, newest first. Versions are dates (`YYYY.MM.DD`, a further release on the same day adds
`.2`). Each release on GitHub carries `hushlock.html` and `SHA256SUMS`.

## 2026.12.18 · first public release

First public release of hushlock as it runs at <https://aim-to-pace.ai/hushlock/>;
this repository starts with the current state.

- AES-256-GCM via Web Crypto, key and IV from PBKDF2-HMAC-SHA256 (600,000 iterations), compact v2
  format with 21 bytes of overhead; v1 messages are still read.
- Carriers: text block, emoji chain, word list, one emoji, cover text, audio, own file, link & QR code.
- Channel test: checks a messenger with a sample before you rely on a carrier.
- Content-Security-Policy with `connect-src 'none'`: the page's scripts cannot reach any server.
- No offline copy made by the tool itself: only the release file can be checked against its SHA-256.
- Licence: AGPL-3.0-only with additional terms under section 7 (attribution, name).
