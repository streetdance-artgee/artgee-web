"""공연 사진의 색감을 같은 톤으로 맞춘다.
사용법: python3 scripts/grade-photos.py 원본.jpg 결과.jpg
새 사진을 public/images/ 에 넣기 전에 한 번 돌리면 다른 사진과 색 분위기가 맞는다. (Pillow, numpy 필요)
"""
import sys
import numpy as np
from PIL import Image, ImageOps

LUMA = np.array([0.299, 0.587, 0.114])

def grade(src, dst):
    # 휴대폰 사진의 방향 정보를 먼저 반영한다 (안 하면 사진이 눕거나 뒤집힌다)
    im = np.asarray(ImageOps.exif_transpose(Image.open(src)).convert("RGB")).astype(np.float32) / 255
    # 1) 사진마다 다른 색온도 차이를 절반쯤 줄인다
    mean = im.reshape(-1, 3).mean(0)
    gain = 1 + (mean.mean() / np.maximum(mean, 1e-3) - 1) * 0.45
    im = np.clip(im * gain, 0, 1)
    # 2) 채도를 낮춘다
    l = (im * LUMA).sum(-1, keepdims=True)
    im = np.clip(l + (im - l) * 0.74, 0, 1)
    # 3) 부드러운 대비 곡선을 주고 어두운 곳을 살짝 띄운다
    im = im * im * (3 - 2 * im) * 0.5 + im * 0.5
    im = 0.032 + im * 0.958
    # 4) 어두운 곳은 차갑게, 밝은 곳은 따뜻하게
    l = (im * LUMA).sum(-1, keepdims=True)
    im = im + ((1 - l) ** 2) * np.array([-0.011, 0.004, 0.028]) + (l ** 2) * np.array([0.028, 0.011, -0.018])
    Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).save(dst, quality=85)

if __name__ == "__main__":
    grade(sys.argv[1], sys.argv[2])
