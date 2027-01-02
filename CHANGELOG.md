# Changelog

Curated by hand, newest first. Versions are dates (`YYYY.MM.DD`, a further release on the same day adds
`.2`). Each release on GitHub carries `hushlock.html` and `SHA256SUMS`.

## 2027.01.01.2 · "Print QR code" prints the code again

**The printed sheet was empty:** "Print QR code" came out as a blank page, both for a message link and for the
explanation for your recipient. This was so from release 2026.12.20 on. If you handed out or put up such a
sheet without looking at it, print it again. Saving the QR code as a picture was not affected.

The message format is unchanged: everything written with an earlier version still opens.

- The page's footer was never closed, so the print sheet ended up inside it and was hidden together with it.
  Nothing changes on screen.

## 2027.01.01 · a copied password stays on the clipboard until you replace it

After you copied a password, the page promised to clear the clipboard after 30 seconds. **That promise was
wrong:** browsers do not reliably allow it. Firefox never cleared it, Chrome only while you stayed on the
page or when you came back to it. When you came back, it could also delete something you had copied
elsewhere in the meantime. If you relied on it, copy something else now, and delete the password from the
clipboard history if your device keeps one.

The message format is unchanged: everything written with an earlier version still opens.

- hushlock no longer clears the clipboard by itself, and no longer says it will.
- Copying a password still takes two presses. The warning now says what matters: other apps can read or
  store a copied password.
- "Clear" under the form still empties the clipboard at once if hushlock copied something into it, as far
  as the browser allows it.

## 2026.12.25.2 · the public example password no longer protects your own message

After "Try …", the example password stayed in the password field. Whoever then emptied or changed the
message and wrote their own sent it under that password, which is the same for everybody and stands in
the public source. **If you sent a message that way, send it again with a password of your own** and
treat the old one as readable by anyone who has it.

The message format is unchanged: everything written with an earlier version still opens.

- As soon as the content is no longer the untouched example (text edited or emptied, or a file
  chosen instead), the example password is removed and step 2 asks for your own.
- The two example passwords are not accepted for encrypting anything but their own example text. Messages
  already written with them still decrypt.
- The example password is no longer offered to your browser for saving. If your password manager kept it
  for hushlock, delete that entry.
- The path of a chosen file is no longer kept in the browser's session files.
- The update does not remove what earlier versions left in the browser's files (text, passwords shown in
  plain, file paths). **To remove it, clear the browsing history for all time and restart the browser.**
  Checked in Chromium on Windows; phones, Firefox and Safari were not checked.
- A message in the old format that asks for more than 10,000,000 key derivation rounds is refused as
  damaged, before any calculation. hushlock itself always wrote 600,000.

## 2026.12.25 · typed and decrypted text no longer reaches the browser's session files

Browsers could keep text from the page in their session files on the device: what you typed, what was
decrypted, the hidden text of a QR code, and a password while it was shown in plain. Anyone with access
to the browser profile could read it there. hushlock now tells the browser not to keep these fields.

The message format is unchanged: everything written with an earlier version still opens.

- The message field, the decrypted results and the hidden text of a QR code are never kept by the browser.
- A password is not kept while it is shown; hidden again, it behaves as before with your password manager.
- A side effect: a half-written message is not restored after the browser closed the tab.
- The update does not remove what a browser has already written.

## 2026.12.20 · no freeze on large photos, safer passwords and previews, a short introduction

The message format is unchanged: everything written with an earlier version still opens.

- Looking for a QR code in a picture no longer freezes the page. It runs beside it, stops when you
  choose another file, and is skipped where it cannot help.
- Passwords are no longer cut silently. Decrypting has no length limit; encrypting takes up to 256
  characters and says so. Passwords are normalised (NFC), so accented letters work between devices.
- The password help says that your browser may save the password in your account; hushlock itself
  stores nothing.
- A file preview opens only plain text, common images, PDF, audio and video, never HTML, XML or SVG.
- The web version can no longer be embedded in another page and sends stricter response headers.
- One line above the tabs says what hushlock does; unfolded it adds a sentence and a link to the video
  series. It is folded on every visit.
- Errors in the dark theme are easier to read; page landmarks and heading for screen readers; room for
  notches and the home bar; the help buttons stay inside their cards on narrow phones.
- The liability wording is now part of the additional terms.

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
