from PIL import Image, ImageDraw, ImageFont

FONT = "/System/Library/Fonts/Hiragino Sans GB.ttc"
W, H = 1200, 630
BG, TEXT, MUTED, PRIMARY, PANEL = "#ffffff", "#3a2a1c", "#6b5744", "#99661a", "#f7f5f1"

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)
d.rectangle([0, 0, 24, H], fill=PRIMARY)

wm = ImageFont.truetype(FONT, 250, index=2)
d.text((W - 40, H - 30), "JDCL", font=wm, fill=PANEL, anchor="rs")

k = ImageFont.truetype(FONT, 26, index=2)
d.text((80, 88), "JAPAN DIGITAL CREATORS LICENSE", font=k, fill=PRIMARY)

t = ImageFont.truetype(FONT, 76, index=2)
d.text((80, 150), "創作のための", font=t, fill=TEXT)
d.text((80, 252), "選べるライセンス", font=t, fill=TEXT)

s = ImageFont.truetype(FONT, 32, index=0)
d.text((80, 382), "フラグ組み合わせ式ライセンス", font=s, fill=MUTED)

m = ImageFont.truetype(FONT, 24, index=0)
d.text(
    (80, 540),
    "JDCL 1.0 (ドラフト)  ／  正本 日本語  ／  準拠法 日本法",
    font=m,
    fill=MUTED,
)

img.save("public/og.png", optimize=True)
print("wrote public/og.png", img.size)
