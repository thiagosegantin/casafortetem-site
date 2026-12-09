#!/bin/bash
# Gera o site em docs/ (publicado pelo GitHub Pages). Uso: ./build.sh
set -e
OUT=docs
mkdir -p $OUT/assets
cp src/style.css src/app.js $OUT/assets/
cp assets-fonte/*.woff assets-fonte/logo-*.png assets-fonte/og.png $OUT/assets/
cp assets-fonte/google*.html $OUT/
cp assets-fonte/favicon.png assets-fonte/apple-touch-icon.png $OUT/
NODE_PATH=${NODE_PATH:-/opt/npm-tools/node_modules} npx --no-install tsx src/build.tsx $OUT
