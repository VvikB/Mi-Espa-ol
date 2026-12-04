#!/usr/bin/env python3
"""Build an additive R7 preview on top of R6 without mixing their manifests."""
from pathlib import Path
import hashlib
import json
import subprocess
import tempfile

from build import build
from audit import ROOT


def file_record(path, display_path):
    return {
        'path': display_path,
        'sha256': hashlib.sha256(path.read_bytes()).hexdigest(),
    }


def main():
    out = ROOT/'.audit/working/Mi_Espanol_R7_WEB_PREVIEW.html'

    # Keep the R6 build evidence separate. The legacy audit/r7-preview/build.json
    # is intentionally not overwritten: it records the earlier R6-only build.
    r6_audit = ROOT/'audit/r7-preview/r6-base'
    out, r6_manifest = build(
        output=out,
        revision='R6',
        audit_dir=r6_audit,
    )

    adaptive_paths = [
        ROOT/'src/adaptive/core.js',
        ROOT/'src/adaptive/bridge.js',
        ROOT/'src/adaptive/web.js',
    ]
    js = '\n'.join(p.read_text(encoding='utf-8') for p in adaptive_paths)

    # Reuse the EXACT A2 lesson objects from the native modules. Do not hand-copy
    # lesson text into HTML and risk diverging answers or source claims.
    a2_path = ROOT/'mobile/content/a2-01.js'
    a2_json = subprocess.check_output(
        ['node', '-e', 'process.stdout.write(JSON.stringify(require(process.argv[1])))', str(a2_path)],
        text=True,
        encoding='utf-8',
    )
    a2_web_path = ROOT/'src/a2-web.js'
    browser_js = (
        'const MI_A2_WEB_DATA=' + a2_json.replace('<', '\\u003c') + ';\n'
        + a2_web_path.read_text(encoding='utf-8')
    )

    a2_02_path = ROOT/'mobile/content/a2-02.js'
    a2_02_json = subprocess.check_output(
        ['node', '-e', 'process.stdout.write(JSON.stringify(require(process.argv[1])))', str(a2_02_path)],
        text=True,
        encoding='utf-8',
    )
    browser_js = (
        'const MI_A2_WEB_DATA_02=' + a2_02_json.replace('<', '\\u003c') + ';\n'
        + browser_js
    )

    js += '\n' + browser_js
    with tempfile.TemporaryDirectory() as tmp:
        p = Path(tmp)/'r7.js'
        p.write_text(js, encoding='utf-8')
        subprocess.run(['node', '--check', str(p)], check=True)

    html = out.read_text(encoding='utf-8')
    if html.count('</body>') != 1:
        raise ValueError('Unexpected HTML shell')

    # Inline script, same offline behavior as the existing R6 HTML.
    safe = js.replace('</script', '<\\/script')
    final_html = html.replace('</body>', '<script>\n' + safe + '\n</script></body>')
    out.write_text(final_html, encoding='utf-8')

    # Hash the final on-disk R7 artifact, after all R7 code has been injected.
    artifact_sha256 = hashlib.sha256(out.read_bytes()).hexdigest()
    manifest = dict(r6_manifest)
    manifest.update({
        'revision': 'R7',
        'base_revision': 'R6',
        'base_artifact_sha256': r6_manifest['artifact_sha256'],
        'artifact_sha256': artifact_sha256,
        'r7_modules': [
            file_record(adaptive_paths[0], 'src/adaptive/core.js'),
            file_record(adaptive_paths[1], 'src/adaptive/bridge.js'),
            file_record(adaptive_paths[2], 'src/adaptive/web.js'),
            file_record(a2_path, 'mobile/content/a2-01.js'),
            file_record(a2_web_path, 'src/a2-web.js'),
            file_record(a2_02_path, 'mobile/content/a2-02.js'),
        ],
    })

    manifest_path = ROOT/'audit/r7-preview/r7-build.json'
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + '\n',
        encoding='utf-8',
    )

    # Independent read-back check: the manifest must describe the exact bytes
    # that will be opened by the browser.
    recorded = json.loads(manifest_path.read_text(encoding='utf-8'))
    actual = hashlib.sha256(out.read_bytes()).hexdigest()
    if recorded.get('revision') != 'R7' or recorded.get('artifact_sha256') != actual:
        raise ValueError('R7 artifact SHA-256 verification failed')

    print('R7 WEB PREVIEW:', out)
    print('R7 MANIFEST:', manifest_path)
    print('R7 HTML SHA-256:', actual)


if __name__ == '__main__':
    main()
