#!/bin/sh
# Builds what https://hushlock.aim-to-pace.ai serves: the files in web/ plus hushlock.html as index.html.
# The page is the release file, byte for byte; a file that does not match SHA256SUMS stops the build.
set -eu
rm -rf _site            # first: a refused build leaves nothing old behind
sha256sum --check --strict SHA256SUMS
mkdir _site
cp -R web/. _site/
cp hushlock.html _site/index.html
