#!/usr/bin/env python3
"""Generate JDCL image badges (SVG + PNG): text + logo only."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "badges"
OUT.mkdir(parents=True, exist_ok=True)

FONT = "/System/Library/Fonts/Hiragino Sans GB.ttc"
W, H, S = 160, 36, 4
PRIMARY = (153, 102, 26, 255)
TEXT = (58, 42, 28, 255)
MUTED = (107, 87, 68, 255)
BORDER = (226, 211, 188, 255)
WHITE = (255, 255, 255, 255)

PRESETS = [
    "JDCL-0",
    "JDCL-BY",
    "JDCL-BY-RD",
    "JDCL-BY-SA-RD",
    "JDCL-BY-ND-RD",
    "JDCL-BY-NC-RD",
    "JDCL-BY-NC-SA-RD",
    "JDCL-BY-CRD",
    "JDCL-BY-PM-RD",
    "JDCL-BY-RD-AI",
    "JDCL-BY-PM-RD-AI",
]


def draw_badge(text: str) -> Image.Image:
    img = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle(
        [0, 0, W * S - 1, H * S - 1],
        radius=4 * S,
        fill=WHITE,
        outline=BORDER,
        width=1 * S,
    )

    # アイコン（チェック＋デジタルドット）
    cx, cy, r = 16 * S, 18 * S, 12 * S
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PRIMARY)
    d.line(
        [(9 * S, 20 * S), (13 * S, 24 * S), (21 * S, 14 * S)],
        fill=WHITE,
        width=int(2.5 * S),
        joint="curve",
    )
    d.rounded_rectangle(
        [20 * S, 8 * S, 23 * S, 11 * S],
        radius=int(0.5 * S),
        fill=WHITE,
    )

    small = ImageFont.truetype(FONT, 8 * S, index=2)
    d.text((34 * S, 11 * S), "Licensed by", font=small, fill=MUTED, anchor="lm")
    font = ImageFont.truetype(FONT, 11 * S, index=2)
    d.text((34 * S, 25 * S), text, font=font, fill=TEXT, anchor="lm")

    return img.resize((W, H), Image.LANCZOS)


def svg(text: str) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <rect x="0.5" y="0.5" width="{W - 1}" height="{H - 1}" rx="4" fill="#ffffff" stroke="#E2D3BC"/>
  <circle cx="16" cy="18" r="12" fill="#99661A"/>
  <path d="M9 20 L13 24 L21 14" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="20" y="8" width="3" height="3" rx="0.5" fill="#ffffff"/>
  <text x="34" y="11" font-family="Hiragino Sans, Noto Sans JP, sans-serif" font-size="8" fill="#6B5744">Licensed by</text>
  <text x="34" y="25" font-family="Hiragino Sans, Noto Sans JP, sans-serif" font-size="11" fill="#3A2A1C">{text}</text>
</svg>
"""


def main() -> None:
    for text in ["JDCL", *PRESETS]:
        name = text.lower()
        (OUT / f"{name}.svg").write_text(svg(text), encoding="utf-8")
        draw_badge(text).save(OUT / f"{name}.png", optimize=True)
    print(f"wrote {len(PRESETS) + 1} badges to {OUT}")


if __name__ == "__main__":
    main()