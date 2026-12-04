#!/usr/bin/env bash
# Non-destructive R7 QA; run from checkout: bash tools/verify_r7_local.sh [--expo]
set -uo pipefail
cd "$(dirname "$0")/.." || exit 2
ROOT="$(pwd)"
OUT="$ROOT/.audit/qa/local-r7-$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$OUT"
if ! command -v node >/dev/null || ! command -v python3 >/dev/null; then echo "Node.js and python3 required"; exit 2; fi
BRANCH="$(git branch --show-current)"
HEAD="$(git rev-parse HEAD)"
if [ "$BRANCH" != "r7-adaptive-learning" ]; then echo "Wrong branch: $BRANCH"; exit 2; fi
git status --short > "$OUT/git-before.txt"
FAILED=0
echo "Running R7 Node tests"
node --test tests/adaptive-core.test.cjs tests/adaptive-bridge.test.cjs tests/mobile-course.test.cjs tests/a2-01-course.test.cjs tests/a2-02-course.test.cjs tests/web-a2-course.test.cjs tests/native-backup.test.cjs tests/native-restore-preview.test.cjs tests/native-originals.test.cjs tests/native-alphabet.test.cjs tests/native-answer-quality.test.cjs tests/native-scheme-practice.test.cjs tests/native-scheme-sources.test.cjs tests/web-scheme-sources.test.cjs tests/native-audio-session.test.cjs tests/native-voice-picker.test.cjs tests/native-library-index.test.cjs tests/web-library-search.test.cjs tests/native-grammar-links.test.cjs tests/native-table-recall.test.cjs tests/web-grammar-practice.test.cjs tests/premium-visual.test.cjs tests/native-journey.test.cjs tests/native-feedback.test.cjs tests/web-study-save.test.cjs >"$OUT/node.log" 2>&1
NODE_RC=$?
if [ "$NODE_RC" -ne 0 ]; then FAILED=1; fi
echo "Building separate R7 HTML"
python3 tools/build_r7_preview.py >"$OUT/web.log" 2>&1
WEB_RC=$?
if [ "$WEB_RC" -eq 0 ] && [ -s ".audit/working/Mi_Espanol_R7_WEB_PREVIEW.html" ]; then
  shasum -a 256 ".audit/working/Mi_Espanol_R7_WEB_PREVIEW.html" >"$OUT/web.sha256" 2>/dev/null || true
  echo "Verifying final R7 artifact manifest"
  python3 - "$ROOT" <<'PY'
import hashlib, json, pathlib, sys
root = pathlib.Path(sys.argv[1])
artifact = root/'.audit/working/Mi_Espanol_R7_WEB_PREVIEW.html'
manifest_path = root/'audit/r7-preview/r7-build.json'
manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
actual = hashlib.sha256(artifact.read_bytes()).hexdigest()
if manifest.get('revision') != 'R7':
    raise SystemExit('FAIL: manifest revision is not R7')
if manifest.get('artifact_sha256') != actual:
    raise SystemExit('FAIL: R7 manifest SHA-256 does not match HTML')
print('R7 manifest SHA-256: PASS')
print('R7 revision: PASS')
print('SHA-256:', actual)
PY
  MANIFEST_RC=$?
  if [ "$MANIFEST_RC" -ne 0 ]; then FAILED=1; fi
else
  FAILED=1
fi
EXPO="SKIPPED"
if [ "$#" -gt 0 ] && [ "$1" = "--expo" ]; then
  if [ -x "mobile/node_modules/.bin/expo" ]; then
    (cd mobile && ./node_modules/.bin/expo install --check && ./node_modules/.bin/expo export --platform ios --output-dir "$OUT/expo-ios") >"$OUT/expo.log" 2>&1
    EXPO_RC=$?
    if [ "$EXPO_RC" -eq 0 ]; then EXPO="PASS_BUNDLE_ONLY"; else EXPO="FAIL"; FAILED=1; fi
  else EXPO="SKIPPED_NO_DEPENDENCIES"; fi
fi
git status --short >"$OUT/git-after.txt"
{
 echo "Mi Espanol R7 | branch=$BRANCH | commit=$HEAD"
 echo "Node test exit: $NODE_RC"
 echo "Web build exit: $WEB_RC"
 echo "R7 manifest check: $([ "${MANIFEST_RC:-1}" -eq 0 ] && echo PASS || echo FAIL_OR_NOT_RUN)"
 echo "Expo iOS JS bundle: $EXPO"
 echo "Physical iPhone, audio, visuals, owner acceptance: NOT_TESTED"
 echo "Compare git-before.txt and git-after.txt for source changes."
 echo "QA evidence: $OUT"
} | tee "$OUT/SUMMARY.txt"
exit "$FAILED"
