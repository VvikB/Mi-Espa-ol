# R7 MANIFEST INTEGRITY FIX 01

Date: 2026-12-05  
Branch: `r7-adaptive-learning`  
Repository: `VvikB/Mi-Espa-ol`

## Finding confirmed from the local source inspection

The former `tools/build_r7_preview.py` called:

```python
out,_=build(output=out,revision='R6',audit_dir=ROOT/'audit/r7-preview')
```

The R6 builder wrote `artifact_sha256` to `build.json` before the R7 builder injected the adaptive modules and A2-01/A2-02 browser code into the HTML. The final HTML was therefore different from the artifact described by the manifest. The owner independently measured this mismatch on 2026-12-04:

- Manifest SHA-256: `606b1147571c95e261807d975e2951e4eb7cb125563aad7c2921a3a321837604`
- Final HTML SHA-256: `cc80599aa0ea8b17b1df4a08c6e14aaa190c8d4cc9d670cea2e635170d74336f`
- Match: `false`
- HTML size: 11,017,622 bytes

This proved a manifest timing/integrity defect. It did not prove HTML corruption.

## Changes written to the working branch

1. Commit `ced9386e5d8ffc1233c76c949cfdfbcb44c4003f` — `tools/build_r7_preview.py`
   - Keeps the R6 base build evidence under `audit/r7-preview/r6-base/`.
   - Does not overwrite the pre-existing `audit/r7-preview/build.json` or `catalog.json`.
   - After injecting the R7 code, hashes the final on-disk HTML bytes.
   - Writes a separate `audit/r7-preview/r7-build.json` with `revision: R7`, `base_revision: R6`, `base_artifact_sha256`, final `artifact_sha256`, and SHA-256 records for the three adaptive JS modules, A2-01 source, A2 web bridge, and A2-02 source.
   - Reads the manifest back and checks its SHA against the final HTML.

2. Commit `44289abc33309a9d58be43e845fe6196081b7241` — `tools/verify_r7_local.sh`
   - Adds a separate R7 manifest check after the HTML build.
   - The local verifier fails if the manifest revision is not R7 or if its artifact SHA differs from the final HTML.
   - Existing Node, HTML, Expo and physical-device reporting distinctions remain.

3. Commit `9338c601cc45efa9df335469fdbbf526565871fe` — this checkpoint and `docs/CURRENT_POINTER.json`.

## Verification status — deliberately not overstated

- GitHub write + re-fetch of both changed source files: PASS.
- GitHub write + re-fetch of current pointer: PASS.
- Python builder execution on owner's Mac after this change: NOT RUN.
- Node regression suite after this change: NOT RUN.
- Final R7 SHA equality on owner's Mac: NOT RUN.
- Expo iOS JS bundle after this change: NOT RUN.
- Physical iPhone and Safari acceptance: NOT TESTED.
- No historical product pass is closed or deducted by this technical repair.

## Next owner action

First inspect local changes and preserve all existing untracked files and Expo dependency work. Then fast-forward the branch and run:

```bash
cd ~/Projects/Mi-Espanol-R7
git status --short
git pull --ff-only origin r7-adaptive-learning
bash tools/verify_r7_local.sh --expo
```

Expected new evidence includes `audit/r7-preview/r7-build.json` and a `R7 manifest SHA-256: PASS` line in the QA output. Check `git-before.txt` and `git-after.txt`. Do not stage or delete `.expo`, `node_modules`, `package-lock.json`, existing preview artifacts, or other local work without reviewing each item.

After the automated gate, separately verify A2-01/A2-02 persistence in Expo Go and the standalone HTML in Safari, including preservation of existing A1 progress. Never clear app or browser storage as part of this test.
