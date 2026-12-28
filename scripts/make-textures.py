"""產生網站用的材質貼圖（可無縫拼接）。需要 numpy、opencv-python。
用法：python scripts/make-textures.py
"""
from pathlib import Path

import cv2
import numpy as np

OUT = Path(__file__).resolve().parent.parent / "src" / "assets"
N = 384
rng = np.random.default_rng(4)


def noise(sigma):
    a = np.tile(rng.standard_normal((N, N)).astype("f4"), (3, 3))
    a = cv2.GaussianBlur(a, (0, 0), sigma)[N : 2 * N, N : 2 * N]
    return (a - a.mean()) / a.std()


def fibres(count):
    big = np.zeros((N * 3, N * 3), "f4")
    for _ in range(count):
        x, y = rng.integers(0, N, 2)
        angle, length, curl = rng.random() * 6.28, rng.integers(6, 26), rng.random() * 1.2 - 0.6
        pts = np.array(
            [[x + np.cos(angle + curl * k / 6) * length * k / 6, y + np.sin(angle + curl * k / 6) * length * k / 6] for k in range(7)]
        )
        value = float(rng.choice([-1, 1]) * rng.uniform(0.4, 1))
        for a in range(3):
            for b in range(3):
                cv2.polylines(big, [np.int32((pts + [a * N, b * N]) * 16)], False, value, 1, cv2.LINE_AA, 4)
    return big[N : 2 * N, N : 2 * N]


def save(name, rgba):
    cv2.imwrite(str(OUT / f"{name}.webp"), rgba, [cv2.IMWRITE_WEBP_QUALITY, 40])


def relief(height, strength):
    """正值疊白、負值疊黑，蓋在任何底色上都像表面起伏。"""
    rgba = np.zeros((N, N, 4), "u1")
    rgba[..., :3] = np.where(height[..., None] > 0, 255, 0)
    rgba[..., 3] = np.clip(np.abs(height) * strength, 0, 255)
    return rgba


# 用左上打光的方向性差分做出「壓紋」，比單純的斑點乾淨
def emboss(height):
    return height - np.roll(height, (1, 1), (0, 1))


paper = emboss(noise(1.1)) * 1.0 + noise(0.6) * 0.28 + fibres(260) * 0.9 + noise(60) * 0.12
save("paper", relief(paper, 11))
weave = np.sin(np.arange(N) * 2 * np.pi / 4)[None, :] * 0.3 + np.sin(np.arange(N) * 2 * np.pi / 4)[:, None] * 0.3
felt = emboss(noise(1.0)) * 1.1 + noise(0.6) * 0.4 + weave + noise(60) * 0.15
save("felt", relief(felt.astype("f4"), 8))

ink = noise(0.8) * 0.8 + noise(4) * 0.6
mask = np.zeros((N, N, 4), "u1")
mask[..., 3] = 255 - np.clip((ink - 1.9) * 330, 0, 210)
save("ink", mask)
