# hushlock

Encrypt short messages and files in the browser: offline, on the device, in a single HTML file.

<img src="docs/hushlock-demo.gif" width="440" alt="Screen recording of hushlock: a short message and a password go in and come out as one emoji. Pasted under Decrypt with the same password, that emoji turns back into the message.">

**Use it:** <https://hushlock.aim-to-pace.ai/> · **Check a file:** <https://aim-to-pace.ai/tools/verify/#hushlock>

hushlock is for secrets that have to travel through channels you do not fully trust: a password, an
address, a note, sent over a work chat, mail or a family group in a messenger. It encrypts with a
password you share some other way. Nothing is uploaded, there is no account, no server part and no
analytics.

## What it does

- **Encryption:** AES-256-GCM from the browser's Web Crypto API. Key and IV come from
  PBKDF2-HMAC-SHA256 with 600,000 iterations over the password (Unicode-normalised to NFC, up to 256 characters when
  encrypting) and a random 12-byte salt.
- **Carriers:** the encrypted message can travel *obviously* as a Base64 text block, an emoji chain or
  a word list, or *hidden* in a single emoji (payload in Unicode variation selectors), in a harmless
  cover text (zero-width characters), in an audio recording or appended to a file of your own. It can
  also go as a link with a QR code (the message sits after the `#`, which browsers never send to a
  server).
- **Channel test:** checks whether a given messenger passes a carrier through unchanged before you rely
  on it.
- **Offline:** after the first visit <https://hushlock.aim-to-pace.ai/> works without a connection and
  can be installed as an app. The release file in this repository runs from disk by double-click (the browser console then
  reports the missing manifest and icon; both only matter for the installed app).

## This repository

| File | What it is |
| --- | --- |
| `hushlock.html` | The whole tool. The file is its complete source code: no build step, nothing loaded from elsewhere. |
| `SHA256SUMS` | SHA-256 of `hushlock.html` for this release. |
| `web/` | What lies next to the page at its address: service worker, web manifest, icons, response headers, asset links for the Android app. |
| `build-site.sh`, `wrangler.jsonc` | How <https://hushlock.aim-to-pace.ai> is built from this repository: `build-site.sh` copies `web/` and puts `hushlock.html` there as `index.html`, and the result is uploaded to Cloudflare by hand. A file that does not match `SHA256SUMS` stops the build. |
| `CHANGELOG.md` | What changed, release by release. |
| `LICENSE`, `ADDITIONAL-TERMS.md` | AGPL-3.0-only plus the additional terms under its section 7. |
| `.github/workflows/release.yml` | Creates the GitHub release from a version tag, after checking the file against `SHA256SUMS`. |

Development happens in a private repository. This one receives each release by hand, with a curated
changelog. Every release on GitHub carries `hushlock.html` and `SHA256SUMS` as files.

## Verify a release

The checksum is published in two places that do not depend on each other: the GitHub release and
<https://aim-to-pace.ai/tools/verify/#hushlock>. Compare the file you have with both:

```sh
sha256sum hushlock.html                     # Linux
shasum -a 256 hushlock.html                 # macOS
certutil -hashfile hushlock.html SHA256     # Windows
```

The live page is built from this repository and is the same file. While it carries the current
release, its bytes match too:

```sh
curl -s https://hushlock.aim-to-pace.ai/ | sha256sum
```

In the tool, **Offline → Check version** answers without leaving the tool: it hashes the copy your
browser has stored and compares it with the checksum and release number that its service worker
carries, and asks the browser whether the address has a newer one. It shows the full SHA-256.

That is a convenience, not a proof: it is the tool checking itself, so a dishonest server could serve
a page that says whatever it likes. For a second opinion compare the SHA-256 the panel shows with
`SHA256SUMS` in the GitHub release (the panel links there) and with
<https://aim-to-pace.ai/tools/verify/#hushlock>, which is built from a different source. hushlock
itself still opens no connection; the only request is the browser's own update check for the service
worker.

**Offline → Offline check** is a short test to run yourself: airplane mode on, close hushlock and open
it again, encrypt something.

Only the file itself matches, byte for byte:

- **A browser's "Save page as…"** may rewrite the HTML. Download the file from the release instead.
- **Line endings:** a checkout that converts LF to CRLF changes the bytes. This repository marks every
  file `-text` in `.gitattributes`, so git leaves them alone; editors that convert on save do not.
- **No self-made copies:** the tool does not offer an "offline copy" of itself, because a copy written
  by the browser is never byte-identical with the release and could not be checked. For offline use,
  install the website as an app or keep the release file.

## Threat model

hushlock protects the **content** of a message against the channel that carries it and the platform
behind that channel.

It does **not** protect against:

- a compromised device, browser or browser extension: whatever can read the screen or the keyboard can
  read the message before it is encrypted;
- a weak or reused password. The password is the weak point, not the cipher. hushlock estimates how long
  a password would hold and shows it while you type;
- anyone who learns the password, by the same channel or otherwise. hushlock itself stores nothing, but
  the browser may offer to save the password; depending on its settings it then also lies in your Google,
  Apple or Mozilla account. For the strictest cases, do not save it;
- metadata: who sends what to whom, when, and how large;
- detection of the hiding itself. Steganography can be found by anyone who looks. The aim is to look
  harmless, not to be undetectable: the security comes from AES-GCM, not from the hiding place.

**The web version** depends on the server delivering honest code at every visit. If that matters for
you, check the release file against both checksums and run it from disk. The page sets a
Content-Security-Policy with `connect-src 'none'`: its scripts cannot open a connection to any
server, its own included (no fetch, XHR, WebSocket or beacon).

**Symmetric only.** There is no public-key step, so the known quantum attacks on public-key schemes
do not apply; against key search, AES-256 keeps a wide margin. No claim beyond that.

**Format (v2).** One version byte, 12-byte salt, ciphertext with a 64-bit GCM tag: 21 bytes of overhead,
which matters because every byte of a hidden carrier costs a visible character. The IV is derived
together with the key from password and salt, so key and IV repeat only if a salt repeats under the
same password: with 96 random bits, that becomes likely only after about 2⁴⁸ messages with one password. The
older v1 format is still read, never written.

**No audit.** hushlock has not had an independent security audit. It was built with heavy AI assistance;
each release is reviewed and tested before it is published. Feedback on the cryptography and on this
threat model is welcome as an issue.

## Licence

AGPL-3.0-only (`LICENSE`) with additional terms under section 7 (`ADDITIONAL-TERMS.md`):

- **Attribution (7 b):** the author attribution "hushlock by Andreas Schnorr · aim-to-pace.ai" stays
  visible in the legal notices of the user interface.
- **Name (7 e):** no rights to the name "hushlock", the aim-to-pace mark or the logos. A modified
  version carries a different name; saying it is based on hushlock is fine.
- **Liability (7 a):** § 9 of the terms at <https://aim-to-pace.ai/en/terms/> applies instead of
  sections 15 and 16 of the AGPL.

You may use, study, change and pass on hushlock, also for money, as long as you make the source of
your version available under the same licence; that also applies when you offer a modified version
over a network, as a website for example.

Third-party parts inside the file keep their own licence: jsQR 1.4.0 (Apache-2.0, modified) and the
interface icons from Lucide 1.94.0 (ISC; some of them derive from Feather, MIT). Their full notices are
in the file, in the element with `id="licenses"`. The hushlock mark is not part of any icon set (see
*Name* above).

## Issues, no pull requests

Issues are welcome: bugs, channels that break a carrier, questions about the cryptography. Pull
requests are not accepted, so that hushlock keeps a single author. For the same reason, please
describe a problem rather than post a patch: code from issues is not taken over.

---

hushlock by Andreas Schnorr · [aim-to-pace.ai](https://aim-to-pace.ai/) ·
[Legal notice](https://aim-to-pace.ai/en/imprint/) · [Privacy](https://aim-to-pace.ai/en/privacy/)
