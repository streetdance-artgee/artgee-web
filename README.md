# 아트지 협동조합 홈페이지 (artgee.kr)

Next.js(App Router) + TypeScript + Tailwind CSS로 만든 정적 홈페이지입니다. 서버가 필요 없어 GitHub Pages 같은 무료 호스팅에 올릴 수 있습니다.

## 내용 고치는 곳

글자와 목록은 모두 `src/data/` 폴더에 있습니다. 파일을 고쳐 저장소에 올리면 홈페이지가 자동으로 다시 만들어집니다.

| 고칠 내용 | 파일 |
|---|---|
| 단체명, 슬로건, 연락처, SNS·블로그 주소 | `src/data/site.ts` |
| 연혁, 수상·인증, 해외 초청, 핵심 가치 | `src/data/awards.ts` |
| 작품 목록과 상세 설명 | `src/data/works.ts` |
| 축제·배틀 기획, 교육 프로젝트 | `src/data/projects.ts` |
| 멤버 | `src/data/members.ts` |
| 섭외 FAQ | `src/data/faq.ts` |
| 대상별 섭외 안내(학교, 축제, 기업) | `src/data/audiences.ts` |
| AI 검색용 요약 | `public/llms.txt` |

## NEWS (네이버 블로그 연동)

`src/data/site.ts`의 `naverBlogId`에 블로그 아이디를, `social.blog`에 블로그 주소를 적으면 됩니다. 이후에는 네이버 블로그에 글을 올리기만 하면 하루 네 번 자동으로 NEWS에 반영됩니다. 블로그 관리 화면에서 RSS 공개가 켜져 있어야 합니다.

## 사진 넣기

사진 자리에는 넣어야 할 파일 경로가 적혀 있습니다. `public/images/` 아래 같은 경로에 사진을 넣고, 해당 위치의 `ImageSlot`을 `<img>`로 바꿉니다. 검색·SNS 공유용 대표 이미지는 `public/images/og.jpg`(1200×630)입니다.

## 문의 접수와 소개서

- 섭외 문의는 BOOKING 페이지에 넣은 구글 폼으로 받습니다. 응답은 구글 폼의 "응답" 탭에서 시트로 연결하면 자동으로 쌓입니다. 질문 항목은 구글 폼 편집 화면에서 고칩니다.
- 자료실(`/booking/resources/`)의 소개서·기술 조건표·활동지·로고는 `src/data/resources.ts`에서 관리합니다. 파일을 `public/files/`에 넣고 해당 줄의 `ready`를 `true`로 바꾸면 "준비 중"이 내려받기 링크로 바뀝니다. 기술 조건표는 `rider-작품슬러그.pdf`로 저장하고 `readyRiders`에 슬러그를 적습니다.
- 작품별 언론·심사평(`reviews`), 출연·제작진(`credits`), 공연 사진(`gallery`), 섭외 가능 표시(`bookable`)는 `src/data/works.ts`에서 작품마다 적습니다.
- ABOUT "숫자로 보는 아트지"의 누적 공연 횟수와 교육 참여 인원은 `src/data/stats.ts`의 `value`에 적습니다.
- 메일 앱으로 보내는 예전 방식의 폼은 `src/components/BookingForm.tsx`에 남겨 두었습니다. 필요하면 다시 쓸 수 있습니다.

## 검색 등록과 방문 측정

`src/data/site.ts`의 `analytics`에 값을 적으면 켜집니다.

| 항목 | 어디서 받는가 |
|---|---|
| `naverSiteVerification` | 네이버 서치어드바이저 → 사이트 등록 → HTML 태그 방식의 content 값 |
| `googleSiteVerification` | 구글 서치콘솔 → 속성 추가(URL 접두어) → HTML 태그 방식의 content 값 |
| `ga4Id` | 구글 애널리틱스 → 관리 → 데이터 스트림 → 측정 ID (G-로 시작) |

등록 뒤 두 검색 도구에 `https://artgee.kr/sitemap.xml`을 제출합니다. 구글 애널리틱스에는 섭외 버튼(`booking_click`), 전화(`call_click`), 이메일(`email_click`), 소개서 내려받기(`download`) 클릭이 이벤트로 기록됩니다.

## 배경 사진

각 페이지 머리와 첫 화면에는 공연 사진이 배경으로 깔립니다. 아래 이름으로 `public/images/bg/`에 넣으면 됩니다. 사진은 컬러로 나오므로, 넣기 전에 `python3 scripts/grade-photos.py 원본.jpg public/images/bg/이름.jpg`로 톤을 맞춰 주세요. 보정 전 원본은 `photos-original/`에 있습니다. 가로 2000px 안팎의 JPG를 권합니다. 파일이 없으면 배경 없이 나옵니다.

| 위치 | 파일 |
|---|---|
| 첫 화면 | `public/images/bg/home.jpg` |
| ABOUT | `public/images/bg/about.jpg` |
| WORKS | `public/images/bg/works.jpg` |
| PROJECT | `public/images/bg/project.jpg` |
| NEWS | `public/images/bg/news.jpg` |
| BOOKING, 첫 화면 하단 문의 구역 | `public/images/bg/booking.jpg` |
| 대상별 안내 | `public/images/bg/booking-school.jpg`, `booking-festival.jpg`, `booking-corporate.jpg` |
| 작품 상세 | `works.ts`의 각 작품 `image` 경로 |

## 내 컴퓨터에서 보기

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # out 폴더에 완성본 생성
```

## 배포

`.github/workflows/deploy.yml`이 GitHub Pages 배포를 맡습니다. 저장소 Settings → Pages에서 Source를 "GitHub Actions"로 지정하면 됩니다. 도메인 연결 전 미리보기 주소로 볼 때는 저장소 변수 `BASE_PATH`에 `/저장소이름`을 넣고, artgee.kr을 연결한 뒤에는 그 변수를 지웁니다.

디자인 규칙은 `DESIGN.md`에 있습니다.

## 첫 화면 영상과 움직임

- 첫 화면 배경 영상 주소는 `src/data/site.ts`의 `heroVideo`입니다. 지금은 기존 윅스 사이트에 올라가 있는 영상을 그대로 불러옵니다. **윅스를 해지하면 이 영상이 사라지므로**, 그 전에 영상 파일(가로 1280px 안팎, 20MB 이하 권장)을 `public/videos/hero.mp4`로 넣고 `heroVideo`를 `"/videos/hero.mp4"`로 바꿉니다. 영상이 재생되지 않는 환경에서는 `public/images/works/illusion-dance-show.jpg` 사진이 보입니다.
- 스크롤하면 글과 사진이 떠오르는 움직임은 `public/js/reveal.js`가 담당합니다. 움직임 줄이기 설정을 켠 방문자에게는 적용되지 않습니다.
- 이전 디자인은 보관해 두었습니다. 어두운 첫 버전은 `backup-dark`, 흰 바탕 버전은 `backup-white` 폴더(코드 폴더 밖)에 있습니다.

## 신작과 사진 올리기 (관리 화면)

작품과 "무대와 현장" 사진은 코드가 아니라 `content/` 폴더의 파일로 관리한다.

- `content/works/작품주소.json`: 작품 하나에 파일 하나. 새 파일을 만들면 WORKS 목록과 작품 페이지(`/works/작품주소/`)가 생긴다.
- `content/gallery.json`: 첫 화면 "무대와 현장" 사진 목록.
- `public/images/uploads/`: 새로 올리는 사진이 들어가는 곳.

가장 쉬운 방법은 관리 화면 Pages CMS(https://app.pagescms.org)다. GitHub 계정으로 로그인해 이 저장소를 고르면 `.pages.yml`에 정해 둔 입력 양식이 나온다. 저장하면 몇 분 뒤 홈페이지에 반영된다.

올린 사진은 `scripts/build-content.mjs`가 자동으로 가공한다. 휴대폰 사진의 방향을 바로 세우고, 긴 변을 2000px로 줄이고, 채도를 조금 낮춰 톤을 맞춘다. JPG·PNG·WebP만 된다(아이폰 HEIC는 JPG로 바꿔 올린다). 기존 사진의 정밀한 톤 보정은 `scripts/grade-photos.py`로 한 것이고, 자동 가공은 그보다 단순하다.

빌드 로그의 "확인이 필요한 항목"에 빠진 사진이나 잘못된 파일이 나온다.
