---
version: alpha
name: ARTGEE Stage
description: 스트릿댄스 공연예술단체 아트지(ARTGEE) 홈페이지 디자인 시스템. 흰 면과 검정 면이 번갈아 나오고, 색은 톤을 맞춘 공연 사진이 맡는 화면.
omitted:
  - section: elevation
    reason: "그림자를 쓰지 않는 평면 디자인. 위계는 면의 밝기와 선으로만 구분한다."
---

# ARTGEE Stage

## Overview

아트지 홈페이지는 흰 전시장 벽에 공연 사진을 건 화면이다. 흰 면과 검정 면이 번갈아 나오며 리듬을 만들고, 색은 같은 톤으로 보정한 컬러 공연 사진과 주황 강조색 하나가 맡는다.

- **누가 보는가:** 학교·교육청, 공연장·문화재단, 지자체와 기업의 섭외 담당자. 팬과 관객은 인스타그램과 유튜브에서 만난다.
- **무엇을 하게 하는가:** 10초 안에 "검증된 팀"임을 확인하고, 작품을 고르고, 섭외 문의를 남긴다.
- **슬로건:** 예술가의 시선으로 그리는 거리문화의 축.
- **성격:** 대담하고 유쾌하되 가볍지 않다. 세계 무대 수상 실적은 큰 글자로 담담하게 말하고, 꾸밈말은 쓰지 않는다.
- **고유한 장치:** 작품과 소식 목록은 공연 진행표(큐시트)처럼 번호와 한 줄로 나열한다. 번호는 실제 순서를 뜻할 때만 붙인다.
- **주인공은 영상과 사진이다.** 장식 그래픽, 그라데이션 배경, 색 블록, 아이콘 꾸밈은 쓰지 않는다.
- **사진은 컬러로 쓰되 톤을 맞춘다.** 새 사진은 `scripts/grade-photos.py`로 보정한 뒤 넣는다. 첫 화면 사진은 숲 앞에 선 미러볼 맨이다.

이 문서의 색은 제안값이다. 아트지 로고의 공식 색이 확인되면 `colors.primary`를 그 색으로 바꾼다.

## Colors

흰색, 검정, 주황 하나. 주황은 한 화면에서 가장 중요한 행동 하나와 강조 낱말, 수상 결과에만 쓴다.

- **Primary (#D9300A):** 강조색. 섭외 문의 버튼, 강조 낱말, 수상 결과, 현재 위치 표시. 흰 면 위에서 글자 대비 4.5:1 이상.
- **Primary-on-dark (#FF6A3D):** 검정 면과 사진 위에서 쓰는 강조색.
- **Secondary (#6A6A66):** 보조 글자. 날짜, 분류, 캡션.
- **Neutral (#FFFFFF):** 기본 배경.
- **Surface (#F5F5F3):** 한 단 어두운 면. 목록에 마우스를 올렸을 때, 영상 틀.
- **On-surface (#111111):** 기본 글자.
- **Line (#E4E4E0):** 구분선.
- **Paper (#111111) / Ink (#FFFFFF):** 수상 실적, 사업 소개, 문의처럼 힘을 줄 구역에 쓰는 검정 면과 그 위 글자.

```yaml
colors:
  primary: "#D9300A"
  primary-on-dark: "#FF6A3D"
  secondary: "#6A6A66"
  neutral: "#FFFFFF"
  surface: "#F5F5F3"
  on-surface: "#111111"
  line: "#E4E4E0"
  paper: "#111111"
  ink: "#FFFFFF"
```

## Typography

영문 제목과 큰 숫자는 Anton, 한글은 전부 Pretendard. 한글이 섞인 문장에는 Anton을 쓰지 않는다. 위계는 크기와 굵기로만 만든다.

```yaml
typography:
  headline-display:
    fontFamily: Anton
    fontSize: 160px
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: 0.01em
  headline-lg:
    fontFamily: Pretendard Variable
    fontSize: 44px
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Pretendard Variable
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.01em
  title-en:
    fontFamily: Anton
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.02em
  number-lg:
    fontFamily: Anton
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0em
  body-lg:
    fontFamily: Pretendard Variable
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-md:
    fontFamily: Pretendard Variable
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-sm:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: Anton
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.12em
```

- `headline-display`는 첫 화면의 ARTGEE 한 번만 쓴다. 휴대폰에서는 화면 너비의 약 28%까지 줄인다.
- 본문 한 줄은 한글 기준 40자 안팎으로 끊는다.

## Layout

최대 너비 1200px, 좌우 여백은 휴대폰 20px·데스크톱 48px. 구역 사이는 넉넉히 띄우고 구역 안은 촘촘히 묶는다. 목록은 카드 격자가 아니라 가로줄(큐시트 행)로 쌓는다. 휴대폰에서는 모든 행이 한 단으로 접힌다.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  section: 120px
  gutter: 48px
  gutter-mobile: 20px
```

## Shapes

모서리는 각지게 둔다. 영상 틀과 버튼 모두 둥글리지 않는다. 액자와 큐시트의 직선을 따른다.

```yaml
rounded:
  none: 0px
  sm: 2px
  full: 9999px
```

`full`은 상태 표시 점에만 쓴다.

## Motion

움직임의 주인공은 춤 영상이다. 화면 자체는 거의 움직이지 않는다.

- 첫 화면의 영문 글자 띠만 천천히 옆으로 흐른다.
- 목록 행과 버튼은 가리킬 때 색만 빠르게 바뀐다.
- 스크롤에 따라 나타나는 효과는 쓰지 않는다. 모든 글은 처음부터 보인다.
- 움직임 줄이기 설정을 켠 방문자에게는 모든 움직임을 끈다.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  marquee-drift:
    duration: 46000ms
    delay: 0ms
    timingFunction: linear
```

## Voice & Content Strategy

- **슬로건:** "예술가의 시선으로 그리는 거리문화의 축". ABOUT 첫머리와 모든 페이지 하단에 글자 그대로 쓴다. 줄이거나 바꿔 쓰지 않는다. 첫 화면 제목 아래 문구는 "스트릿댄스로 가장 흥미로운 무대를 만듭니다."를 유지한다.
- 문장은 '~합니다' 체로 짧게 쓴다. 한 문장에 한 가지만 말한다.
- 실적은 연도, 대회명, 결과 순으로 쓴다. 예: 2019 Got Talent España 골든부저.
- 꾸밈말(최고의, 혁신적인, 독보적인)은 쓰지 않는다. 숫자와 고유명사가 대신 말한다.
- 단체명은 한글 '아트지', 영문 'ARTGEE'. 장르명은 '스트릿댄스'로 통일한다.
- 메뉴와 구역 이름은 영문 대문자(ABOUT, WORKS, EDUCATION, PROJECT, NEWS, CONTACT), 그 아래 설명은 한글.
- 버튼은 행동을 그대로 말한다: '섭외 문의하기', '영상 보기', '작품 전체 보기'.
- 날짜는 2026.08.28 형식. 기간은 2026.08.28–29.
- 대표자명은 쓰지 않는다. 인물 표기는 '총괄 예술감독 강선구'만 둔다.

## Components

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.on-surface}"
    textColor: "{colors.neutral}"
  button-ghost:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    padding: 16px
  cue-row:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    padding: 24px
  cue-row-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  video-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
  paper-section:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
```

- **button-ghost**에는 `colors.line` 색 1px 테두리를 둔다.
- **cue-row:** 번호(Anton) · 제목 · 한 줄 설명 · 실적 · 화살표. 위아래 `colors.line` 1px 선. 행 전체가 링크다.
- **video-frame:** 16:9. 유튜브 미리보기 그림 위에 '영상 보기' 표시. 누르면 그 자리에서 유튜브 영상이 재생된다. 영상 파일을 홈페이지에 직접 올리지 않는다.
- **paper-section:** 검정 면. 이 안과 사진 위에서 강조색은 `colors.primary-on-dark`를 쓴다.
- **photo-backdrop:** 페이지 머리의 사진 구역. 톤 보정한 컬러 사진 위에 검정을 옅게 덮고 글자는 흰색으로 둔다.
- **marquee:** 첫 화면에 한 번만 쓰는 큰 영문 글자 띠. 외곽선 글자가 천천히 옆으로 흐른다. 움직임 줄이기 설정에서는 멈춘다.

## Do's and Don'ts

- Do: 강조색은 한 화면에 한 번의 핵심 행동(섭외 문의)과 강조 낱말에만 쓴다.
- Do: 모든 작품에 영상 하나, 한 줄 설명, 실적, 문의 버튼을 같은 순서로 둔다.
- Do: 사진은 무대 현장 사진을 컬러로 쓰고, 넣기 전에 같은 톤으로 보정한다.
- Do: 흰 면과 검정 면을 번갈아 둔다. 검정 면이 두 번 이어지지 않게 한다.
- Do: 영상은 유튜브로만 넣는다.
- Don't: 한글에 Anton을 쓰지 않는다. 한글 제목은 Pretendard 800.
- Don't: 둥근 카드, 그림자, 그라데이션 배경, 넓은 색 블록, 이모지를 쓰지 않는다.
- Don't: 번호를 장식으로 붙이지 않는다. 순서가 있을 때만 붙인다.
- Don't: 수상 실적을 확인 없이 고쳐 쓰지 않는다. 연도와 결과는 소개자료 기준으로 맞춘다.
