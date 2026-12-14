// content/ 폴더의 작품·사진 정보를 읽어 홈페이지가 쓰는 목록 파일을 만든다.
// 새로 올린 사진(public/images/uploads/)은 방향을 바로 세우고, 크기를 줄이고, 톤을 가볍게 맞춰 public/images/u/ 에 저장한다.
// npm run build / npm run dev 앞에서 자동으로 실행된다.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const ASK = "문의 시 안내";
const UP = "/images/uploads/";
const OUT = "/images/u/";
const problems = [];

const exists = (webPath) => fs.existsSync(path.join(root, "public", webPath));

// 올린 사진 한 장을 홈페이지용으로 가공하고, 홈페이지에서 쓸 주소를 돌려준다.
async function prepare(webPath, where) {
  if (!webPath) return webPath;
  if (!webPath.startsWith(UP)) {
    if (!exists(webPath)) problems.push(`${where}: 사진 파일이 없습니다 → ${webPath}`);
    return webPath;
  }
  const src = path.join(root, "public", webPath);
  if (!fs.existsSync(src)) {
    problems.push(`${where}: 올린 사진을 찾지 못했습니다 → ${webPath}`);
    return webPath;
  }
  const name = path.basename(webPath).replace(/\.[^.]+$/, "") + ".jpg";
  const dst = path.join(root, "public", OUT, name);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  if (!fs.existsSync(dst) || fs.statSync(dst).mtimeMs < fs.statSync(src).mtimeMs) {
    try {
      await sharp(src)
        .rotate() // 휴대폰 사진의 방향 정보대로 바로 세운다
        .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
        .modulate({ saturation: 0.8 }) // 사진마다 다른 색감을 가볍게 눌러 톤을 맞춘다
        .linear(1.05, -6)
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(dst);
    } catch {
      problems.push(`${where}: 사진을 가공하지 못했습니다(JPG·PNG·WebP만 됩니다) → ${webPath}`);
      return webPath;
    }
  }
  return OUT + name;
}

// 1) 작품
const worksDir = path.join(root, "content/works");
const works = [];
for (const f of fs.readdirSync(worksDir).filter((f) => f.endsWith(".json")).sort()) {
  const where = `content/works/${f}`;
  let w;
  try {
    w = JSON.parse(fs.readFileSync(path.join(worksDir, f), "utf8"));
  } catch {
    problems.push(`${where}: 파일 형식이 깨졌습니다`);
    continue;
  }
  w.slug = (w.slug || f.replace(/\.json$/, "")).trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  if (!w.slug || !w.titleKo) {
    problems.push(`${where}: 영문 주소(slug)와 한글 제목은 꼭 있어야 합니다`);
    continue;
  }
  w.title = w.title || w.titleKo;
  w.category = w.category || "오리지널 퍼포먼스";
  w.summary = w.summary || "";
  w.record = (w.record || []).filter(Boolean);
  w.description = (w.description || []).filter(Boolean);
  const s = w.specs || {};
  w.specs = { runtime: s.runtime || ASK, cast: s.cast || ASK, audience: s.audience || ASK, tech: s.tech || ASK };
  for (const k of ["status", "premiere", "youtubeId"]) if (!w[k]) delete w[k];
  if (w.youtubeId) w.youtubeId = String(w.youtubeId).replace(/^.*(?:youtu\.be\/|v=|embed\/)([\w-]{11}).*$/, "$1");
  w.image = await prepare(w.image || `/images/works/${w.slug}.jpg`, where);
  w.imageAlt = w.imageAlt || `${w.titleKo} 공연 장면`;
  w.imageReady = exists(w.image);
  if (w.gallery?.length) {
    const g = [];
    for (const p of w.gallery) {
      const src = await prepare(p.src || p.image, where);
      if (src && exists(src)) g.push({ src, alt: p.alt || `${w.titleKo} 공연 사진` });
    }
    w.gallery = g;
    if (!g.length) delete w.gallery;
  } else delete w.gallery;
  for (const k of ["reviews", "credits"]) if (!w[k]?.length) delete w[k];
  works.push(w);
}
works.sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.titleKo.localeCompare(b.titleKo, "ko"));
const dup = works.map((w) => w.slug).filter((s, i, a) => a.indexOf(s) !== i);
if (dup.length) problems.push(`작품 영문 주소가 겹칩니다 → ${dup.join(", ")}`);

// 2) 무대와 현장 사진
const gallery = [];
const gFile = path.join(root, "content/gallery.json");
for (const [i, p] of JSON.parse(fs.readFileSync(gFile, "utf8")).entries()) {
  const src = await prepare(p.image, `content/gallery.json ${i + 1}번째`);
  if (!src || !exists(src)) continue;
  gallery.push({ src, alt: p.alt || "아트지 공연 현장 사진", pos: p.position || "center" });
}

fs.mkdirSync(path.join(root, "src/data/generated"), { recursive: true });
fs.writeFileSync(path.join(root, "src/data/generated/works.json"), JSON.stringify(works, null, 2) + "\n");
fs.writeFileSync(path.join(root, "src/data/generated/gallery.json"), JSON.stringify(gallery, null, 2) + "\n");
console.log(`작품 ${works.length}개, 무대와 현장 사진 ${gallery.length}장을 준비했습니다.`);
if (problems.length) {
  console.log("\n확인이 필요한 항목:");
  for (const p of problems) console.log(" - " + p);
}
