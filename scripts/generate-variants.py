#!/usr/bin/env python3
"""
Generate 18 consistent HD Blazak Coffee packaging variant images
matching assets-archive/packaging/robusta-natural-250g.jpg (same design,
same studio lighting, same botanical pouch, same exact position).

Outputs:
  - assets-archive/packaging/variants/<variant>-<size>.jpg  (1920x1440 HD)
  - src/assets/img/variants/<variant>-<size>.webp   (1152x864 web-optimized)
"""

import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

MASTER_SRC = "assets-archive/packaging/robusta-natural-250g.jpg"
OUT_HD_DIR = "assets-archive/packaging/variants"
OUT_WEB_DIR = "src/assets/img/variants"

FONT_SEMIBOLD = "/usr/share/fonts/julietaula-montserrat-fonts/Montserrat-SemiBold.otf"
FONT_MEDIUM = "/usr/share/fonts/julietaula-montserrat-fonts/Montserrat-Medium.otf"
FONT_BOLD = "/usr/share/fonts/julietaula-montserrat-fonts/Montserrat-Bold.otf"

# Sub-pixel corners detected on 1152x864 master (TL, TR, BR, BL)
# Inset by ~0.4px outward to cleanly cover the original brown edge with zero halo
BASE_CORNERS = np.array([
    [513.5, 513.4],
    [711.4, 505.7],
    [711.2, 644.4],
    [515.3, 658.8],
], dtype=np.float64)

SCALE_HD = 2  # Supersample master 1152x864 -> 2304x1728, output 1920x1440 HD
OUT_HD_SIZE = (1920, 1440)
OUT_WEB_SIZE = (1152, 864)

# Label canvas in high resolution before perspective warp (matches ~198x142 ratio = 1.394)
LBL_W, LBL_H = 1120, 804

VARIANTS = [
    ("robusta", "ROBUSTA"),
    ("arabica", "ARABICA"),
    ("liberica", "LIBERICA"),
    ("luwak-liar", "LUWAK LIAR"),
    ("lanang", "LANANG"),
    ("wine", "WINE"),
]

SIZES = [
    ("100g", "100g"),
    ("200g", "200g"),
    ("1kg", "1kg"),
]


def find_perspective_coeffs(src_pts, dst_pts):
    """Return 8 coefficients for PIL Image.Transform.PERSPECTIVE (dst -> src mapping)."""
    matrix = []
    for (x, y), (u, v) in zip(dst_pts, src_pts):
        matrix.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        matrix.append([0, 0, 0, x, y, 1, -v * x, -v * y])
    A = np.array(matrix, dtype=np.float64)
    B = np.array(src_pts, dtype=np.float64).reshape(8)
    coeffs = np.linalg.solve(A, B)
    return coeffs.tolist()


def draw_tracked_text(draw, center_x, y, text, font, fill, tracking=0.0):
    """Draw horizontally centered text with custom letter-spacing."""
    widths = [draw.textlength(ch, font=font) for ch in text]
    total_w = sum(widths) + tracking * max(0, len(text) - 1)
    x = center_x - total_w / 2.0
    for ch, cw in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill)
        x += cw + tracking


def draw_halal_badge(draw, x, y, scale=1.0, color=(253, 250, 245, 255)):
    """Draw a crisp Halal Indonesia vector-style badge."""
    w = 96 * scale
    h = 122 * scale
    sw = max(2, int(round(3.6 * scale)))

    # Rounded outer border
    draw.rounded_rectangle(
        [x, y, x + w, y + h],
        radius=int(8 * scale),
        outline=color,
        width=sw,
    )

    # Gunungan / arch silhouette
    arch = [
        (x + w * 0.50, y + h * 0.11),
        (x + w * 0.80, y + h * 0.40),
        (x + w * 0.72, y + h * 0.69),
        (x + w * 0.28, y + h * 0.69),
        (x + w * 0.20, y + h * 0.40),
    ]
    draw.polygon(arch, outline=color, width=max(2, int(round(3.1 * scale))))

    # Stylized minimal Arabic-inspired lines inside arch
    cx = x + w * 0.50
    draw.line([(cx, y + h * 0.28), (cx, y + h * 0.56)], fill=color, width=sw)
    draw.line([(x + w * 0.36, y + h * 0.39), (x + w * 0.64, y + h * 0.39)], fill=color, width=sw)
    draw.arc(
        [x + w * 0.33, y + h * 0.42, x + w * 0.55, y + h * 0.62],
        start=10,
        end=200,
        fill=color,
        width=max(2, int(round(3.0 * scale))),
    )
    draw.arc(
        [x + w * 0.46, y + h * 0.42, x + w * 0.68, y + h * 0.62],
        start=340,
        end=170,
        fill=color,
        width=max(2, int(round(3.0 * scale))),
    )

    font_halal = ImageFont.truetype(FONT_BOLD, max(10, int(round(16 * scale))))
    font_id = ImageFont.truetype(FONT_MEDIUM, max(8, int(round(9.5 * scale))))
    draw_tracked_text(draw, cx, y + h * 0.735, "HALAL", font_halal, color, tracking=1.6 * scale)
    draw_tracked_text(draw, cx, y + h * 0.875, "INDONESIA", font_id, color, tracking=1.0 * scale)


def make_label_canvas(title_text, weight_text, rng):
    """Render high-res brown bottom label with authentic matte studio lighting & paper grain."""
    # Exact corner brown tones sampled from master photo:
    # TL=(131,74,44), TR=(130,74,41), BL=(126,73,41), BR=(128,73,43)
    tl = np.array([133, 75, 45], dtype=np.float32)
    tr = np.array([131, 74, 42], dtype=np.float32)
    bl = np.array([124, 71, 40], dtype=np.float32)
    br = np.array([127, 73, 42], dtype=np.float32)

    xs = np.linspace(0.0, 1.0, LBL_W, dtype=np.float32)[None, :, None]
    ys = np.linspace(0.0, 1.0, LBL_H, dtype=np.float32)[:, None, None]

    top_row = tl * (1.0 - xs) + tr * xs
    bot_row = bl * (1.0 - xs) + br * xs
    grad = top_row * (1.0 - ys) + bot_row * ys

    # Subtle matte paper micro-grain matching studio photography
    noise = rng.normal(0.0, 1.45, size=(LBL_H, LBL_W, 1)).astype(np.float32)
    rgb = np.clip(grad + noise, 0, 255).astype(np.uint8)
    alpha = np.full((LBL_H, LBL_W, 1), 255, dtype=np.uint8)
    rgba = np.concatenate([rgb, alpha], axis=2)

    canvas = Image.fromarray(rgba, mode="RGBA")
    draw = ImageDraw.Draw(canvas)

    white = (252, 248, 242, 255)
    cream_soft = (244, 229, 213, 255)
    rule_col = (244, 229, 213, 155)

    cx = LBL_W * 0.495

    # Variant headline sizing: prominent & matched to master pouch label
    if len(title_text) >= 9:
        title_size = 114
        title_track = 4.0
        title_y = 148
    elif len(title_text) >= 7:
        title_size = 128
        title_track = 5.5
        title_y = 138
    else:
        title_size = 142
        title_track = 7.5
        title_y = 128

    font_title = ImageFont.truetype(FONT_SEMIBOLD, title_size)
    font_origin = ImageFont.truetype(FONT_MEDIUM, 44)
    font_weight = ImageFont.truetype(FONT_SEMIBOLD, 78)

    draw_tracked_text(draw, cx, title_y, title_text, font_title, white, tracking=title_track)
    draw_tracked_text(draw, cx, 322, "KALIBARU · BANYUWANGI", font_origin, cream_soft, tracking=3.2)

    # Subtle horizontal hairline
    rule_half = 185
    draw.line([(cx - rule_half, 422), (cx + rule_half, 422)], fill=rule_col, width=3)

    # Weight text centered nicely, balanced horizontally with the Halal badge
    draw_tracked_text(draw, cx, 526, weight_text, font_weight, white, tracking=2.0)

    # Crisp Halal badge bottom-right (matching master placement)
    draw_halal_badge(draw, x=LBL_W - 222, y=LBL_H - 278, scale=1.52, color=white)

    return canvas


def main():
    os.makedirs(OUT_HD_DIR, exist_ok=True)
    os.makedirs(OUT_WEB_DIR, exist_ok=True)

    # Upscale master smoothly to 2304x1728 with subtle photographic sharpening
    master_raw = Image.open(MASTER_SRC).convert("RGBA")
    mw, mh = master_raw.size
    master_hd = master_raw.resize((mw * SCALE_HD, mh * SCALE_HD), Image.Resampling.LANCZOS)
    # Gentle unsharp mask on RGB only so botanical strokes stay crisp in HD
    rgb_sharp = master_hd.convert("RGB").filter(
        ImageFilter.UnsharpMask(radius=1.1, percent=65, threshold=4)
    )
    master_hd = rgb_sharp.convert("RGBA")

    dst_pts = (BASE_CORNERS * SCALE_HD).tolist()
    src_pts = [[0, 0], [LBL_W, 0], [LBL_W, LBL_H], [0, LBL_H]]
    coeffs = find_perspective_coeffs(src_pts, dst_pts)

    # Build clean antialiased quad mask
    mask_full = Image.new("L", master_hd.size, 0)
    mask_draw = ImageDraw.Draw(mask_full)
    mask_draw.polygon([tuple(p) for p in dst_pts], fill=255)
    # Very slight 0.6px feather so label edge blends like real ink on matte pouch
    mask_full = mask_full.filter(ImageFilter.GaussianBlur(radius=0.6))

    # Fixed seed per variant+size for deterministic grain
    generated = []
    for vi, (vslug, vlabel) in enumerate(VARIANTS):
        for si, (sslug, slabel) in enumerate(SIZES):
            rng = np.random.default_rng(1000 + vi * 31 + si * 7)
            lbl = make_label_canvas(vlabel, slabel, rng)

            warped = lbl.transform(
                master_hd.size,
                Image.Transform.PERSPECTIVE,
                coeffs,
                resample=Image.Resampling.BICUBIC,
            )

            composite = master_hd.copy()
            composite.paste(warped, (0, 0), mask_full)
            out_rgb = composite.convert("RGB")

            hd_img = out_rgb.resize(OUT_HD_SIZE, Image.Resampling.LANCZOS)
            hd_path = os.path.join(OUT_HD_DIR, f"{vslug}-{sslug}.jpg")
            hd_img.save(hd_path, "JPEG", quality=92, optimize=True, subsampling=0)

            web_img = out_rgb.resize(OUT_WEB_SIZE, Image.Resampling.LANCZOS)
            web_path = os.path.join(OUT_WEB_DIR, f"{vslug}-{sslug}.webp")
            web_img.save(web_path, "WEBP", quality=86, method=6)

            generated.append((hd_path, os.path.getsize(hd_path), web_path, os.path.getsize(web_path)))

    print(f"Generated {len(generated)} HD JPEGs + {len(generated)} WebPs:")
    total_hd = sum(x[1] for x in generated) / (1024 * 1024)
    total_web = sum(x[3] for x in generated) / (1024 * 1024)
    for hd_p, hd_b, web_p, web_b in generated[:6]:
        print(f"  {hd_p}: {hd_b//1024} KB | {web_p}: {web_b//1024} KB")
    print(f"  ... Total HD: {total_hd:.2f} MB | Total WebP: {total_web:.2f} MB")


if __name__ == "__main__":
    main()
