# Security policy

hushlock encrypts in the browser, so a weakness in it can expose what people trust it with.
Please report security problems privately, not as a public issue.

## How to report

Use GitHub's private reporting: **Security → Report a vulnerability** in this repository
(<https://github.com/aim-to-pace/hushlock/security/advisories/new>). Only the maintainer sees the
report.

Helpful to include:

- the release (`hushlock.html` version or its SHA-256) or "live page" and the date you checked;
- what an attacker could do, and under which conditions;
- steps or a sample message that shows it.

## What counts

In scope: the cryptography and message format, the carriers (hiding places), the
Content-Security-Policy and anything that makes data leave the device, and the integrity of the
published file and its checksum.

Out of scope, as described in the threat model in the README: a compromised device, browser or
extension, weak or shared passwords, metadata of the channel, and the fact that hidden carriers
can be detected by someone who looks for them.

## What to expect

hushlock is maintained by one person alongside other work. Reports are read and answered as
soon as possible; a confirmed problem is fixed in a new release with a note in `CHANGELOG.md`.
There is no bug bounty.
