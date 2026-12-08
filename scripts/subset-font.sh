#!/usr/bin/env bash
# 重新生成标题宋体子集（public/fonts/gnr-serif-sub.woff2）。
#
# 背景：标题用的 Noto Serif CJK SC 整包约 20MB，这里只保留页面用到的字形。
# 什么时候需要重跑：页面文案新增了子集里没有的汉字，标题会回退到系统字体。
#
# 依赖：fonttools（`pip install fonttools brotli`）与本机的 Noto Serif CJK SC。
# 用法：改动文案后执行 scripts/subset-font.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC_FONT="${SRC_FONT:-/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc}"
OUT="$ROOT/public/fonts/gnr-serif-sub.woff2"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

if [ ! -f "$SRC_FONT" ]; then
  echo "找不到源字体：$SRC_FONT（可用 SRC_FONT=... 指定）" >&2
  exit 1
fi

# 收集源码里出现的所有字符：注释里的文案也算，宁可多一点。
python3 - "$ROOT" "$TMP/chars.txt" <<'PY'
import pathlib, sys
root, out = pathlib.Path(sys.argv[1]), sys.argv[2]
chars = set()
for path in (root / "src").rglob("*"):
    if path.suffix not in {".ts", ".tsx", ".css", ".html"}:
        continue
    chars.update(path.read_text(encoding="utf-8"))
chars.update(chr(c) for c in range(32, 127))
pathlib.Path(out).write_text("".join(sorted(chars)), encoding="utf-8")
print(f"待子集字符：{len(chars)}")
PY

# TTC 里的第 2 个子字体是 Noto Serif CJK SC。
pyftsubset "$SRC_FONT" \
  --font-number=2 \
  --text-file="$TMP/chars.txt" \
  --flavor=woff2 \
  --layout-features='*' \
  --no-hinting \
  --desubroutinize \
  --output-file="$OUT"

echo "已生成 $OUT（$(du -h "$OUT" | cut -f1)）"
