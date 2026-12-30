#!/usr/bin/env bash
# Installs everything once. Needs: python3.10+, node 18+, ffmpeg.
set -e
cd "$(dirname "$0")/.."
for c in python3 node npm ffmpeg curl; do command -v $c >/dev/null || { echo "Missing: $c"; exit 1; }; done
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q numpy scipy soundfile kokoro-onnx sherpa-onnx
NODE_PATH="$(npm root -g)" node -e "require('playwright')" 2>/dev/null || node -e "require('playwright')" 2>/dev/null || { [ -f package.json ] || npm init -y >/dev/null; npm i playwright && npx playwright install chromium; }
mkdir -p models && cd models
K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
A=sherpa-onnx-nemo-parakeet_tdt_transducer_110m-en-36000-int8
get(){ [ -s "$2" ] || { curl -fSL --retry 3 -o "$2.part" "$1" && mv "$2.part" "$2"; }; }
get $K/kokoro-v1.0.onnx kokoro-v1.0.onnx
get $K/voices-v1.0.bin voices-v1.0.bin
[ -d $A ] || { get https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$A.tar.bz2 asr.tar.bz2; tar xjf asr.tar.bz2; rm asr.tar.bz2; }
echo "Setup complete."
