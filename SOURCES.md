# UI2YA · 출처 및 권리 관리

## 자료의 역할

UI2YA의 컴포넌트·모션 정의는 일반적인 인터페이스 기술의 명칭과 작동 원리를 설명하는 자체 작성 요약입니다. 실습 코드는 프로젝트에서 별도로 작성한 HTML/CSS/JavaScript 데모입니다.

공식 웹 표준과 디자인 시스템은 정의·용어 및 키보드 동작의 참고 자료입니다. 비교 화면에 포함한 오픈소스 아이콘의 출처와 배포 고지는 아래에서 확인할 수 있습니다.

## 주요 출처

- 비교표에서 열에 아이콘의 역할, 행에 라이브러리 이름을 연결하는 `scope` 사용을 참고했습니다. [W3C WAI · Tables with Two Headers](https://www.w3.org/WAI/tutorials/tables/two-headers/)
- 좁은 화면에서 문서 본문을 다시 배치하고 비교표의 가로 스크롤을 표 안에 두는 기준을 참고했습니다. [W3C · Understanding Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
- 한글 문구를 어절 단위로 배치하는 `word-break` 속성을 확인했습니다. [W3C · CSS Text Module Level 3](https://www.w3.org/TR/css-text-3/#word-break-property)
- W3C WAI-ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/patterns/ — 컴포넌트 의미, 키보드 상호작용
- MDN Web Docs: https://developer.mozilla.org/ — CSS transition / Web Animations API / Scroll-driven Animations 등
- Apple Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/ — 플랫폼 동작·재질
- Microsoft Fluent 2: https://fluent2.microsoft.design/ — 컴포넌트/플랫폼 디자인
- Google Material 3: https://m3.material.io/ — 플랫폼 디자인 시스템
- IBM Carbon: https://carbondesignsystem.com/ — 일반 컴포넌트·기업 인터페이스
- USWDS: https://designsystem.digital.gov/ — 웹 표준 컴포넌트·접근성
- Living UI Design Gallery: https://mdsagormunshi.github.io/UIDesignGallery/ — 스타일 명칭과 분류의 참고, 코드·에셋 직접 전용하지 않음
- 사용자가 제공한 UI 용어 영상 두 개: https://www.youtube.com/watch?v=mlhKEy-2bgI , https://www.youtube.com/watch?v=r7iS0Gw3Jq4 — UI 및 모션 용어 후보 확인 용도(영상·자막 직접 포함하지 않음)

상세 출처 URL, 해당 문서의 이용 범위, 코드 재사용 여부는 `research.js`와 `expansion.js`의 소스 메타데이터에도 관리합니다.

## v0.10 디자인 기초와 비교 실습

2026-12-13에 확인한 자료입니다. 구현과 문구, 작업 대시보드 및 소식지 견본은 자체 제작했습니다. 면적 배치는 학습용 관례이며 특정 디자인 시스템의 필수 비율로 제시하지 않습니다.

- CSS 색 공간, sRGB 선형화 및 OKLab 변환은 [CSS Color 4](https://www.w3.org/TR/css-color-4/)를 참고했습니다. 고정 L·H에서 C만 줄이는 실습용 매핑과 브라우저별 색역 처리는 다를 수 있습니다. 역할별 색은 [Carbon 색상 토큰](https://carbondesignsystem.com/elements/color/tokens/)과 연결했습니다.
- [WCAG 글자 대비](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)와 [필수 조작 단서](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)를 구분합니다. [텍스트 간격](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html), [드래그 대안](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html), [MDN 숫자 폭](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric), [IBM 타입 스케일](https://www.ibm.com/design/language/typography/type-scale/)도 참고했습니다.
- [APG 콤보박스](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/), [메뉴](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/), [탭](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), [Apple 탭 바](https://developer.apple.com/design/human-interface-guidelines/tab-bars)를 각 플랫폼의 상호작용에 연결했습니다.
- [Hick의 선택 반응 시간 연구](https://doi.org/10.1080/17470215208416600), [Carbon 버튼](https://carbondesignsystem.com/components/button/usage/), [NN/g 시각 디자인 원리](https://www.nngroup.com/articles/principles-visual-design/)를 참고했습니다. 삼각형의 면적 중심은 보정값을 정하는 절대 기준이 아닙니다.
- 스타일 비교의 기존 항목은 해당 도감 ID의 출처로 이어집니다. 새 편집·글꼴·스케치 견본은 교육용 해석입니다. 추가 용어별 용례는 `design-lessons.js`의 `tags`에서 역사·예술 자료, 장르 해설과 사전으로 직접 연결됩니다. 시대나 문화의 명칭을 UI 표준으로 취급하지 않습니다.
- 새 팔레트 아이콘은 [Lucide Palette](https://github.com/lucide-icons/lucide/blob/main/icons/palette.svg) 계열을 참고해 외곽선과 점 위치를 조정한 별도 SVG입니다. 기존 Lucide 고지를 함께 유지합니다.

### 작업 단계별 참고 프로젝트

원문 코드·명령이나 프롬프트를 번들에 포함하지 않았습니다. 지원 도구와 조건은 공식 자료 기준이며 설치·실행을 시험하지 않았습니다. 기존 다섯 항목은 아래 표에 있습니다.

| 프로젝트 | 확인한 범위 |
| --- | --- |
| [Hallmark](https://github.com/Nutlope/hallmark) | MIT · 시각 방향과 재설계 점검 |
| [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | 해당 폴더 [Apache-2.0](https://github.com/anthropics/skills/blob/main/skills/frontend-design/LICENSE.txt) |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT · 배색, 글꼴과 시스템 선택 |
| [Emil Design Engineering](https://github.com/emilkowalski/skills) | MIT · 인터랙션의 이유와 전환 |
| [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines) | [저장소 README](https://github.com/vercel-labs/agent-skills#license)에 MIT 표시. 스킬 파일은 링크만 제공 |
| [Archify](https://github.com/tt-a1i/archify) | Apache-2.0 및 기존 MIT 배포 범위 구분 |
| [Next AI Draw.io](https://github.com/DayuanJiang/next-ai-draw-io) | Apache-2.0 |
| [구이장 PPT 스킬](https://github.com/op7418/guizang-ppt-skill) | AGPL-3.0 |

## v0.9 컴포넌트 구조·모션·플랫폼

- 레이블과 키보드의 연결, 라디오·슬라이더·탭·메뉴·대화상자 동작은 ARIA APG를 참고했습니다. 시각적 크기와 실제 입력 범위는 별도의 웹 접근성 항목입니다. [W3C APG 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/) · [WCAG Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- 패딩, 테두리, 마진은 CSS 박스 모델의 서로 다른 영역입니다. Gap은 배치 방식에서 인접한 항목 사이에 간격을 지정합니다. Label Gap 같은 실무 용어는 문맥에 따라 `gap`이나 컨트롤과 레이블 간 거리로 표현합니다. [CSS Box Model 3](https://www.w3.org/TR/css-box-3/) · [CSS Box Alignment 3](https://www.w3.org/TR/css-align-3/#gaps)
- 경로를 따라가는 광점과 선이 점차 그려지는 동작을 구분했습니다. UI2YA의 테두리 효과는 자체 SVG 경로와 대시 오프셋으로 구현했습니다. [CSS Motion Path](https://www.w3.org/TR/motion-1/) · [SVG 2 Stroking](https://www.w3.org/TR/SVG2/painting.html#StrokeDasharrayProperty)
- 운영체제 창 레벨·시스템 메뉴 막대·전역 단축키의 범위는 Apple과 Microsoft 자료를 참고했습니다. UI2YA의 이동·정렬·초점 실습은 브라우저 안의 시뮬레이션입니다. [Apple NSWindow](https://developer.apple.com/documentation/appkit/nswindow) · [Apple NSStatusItem](https://developer.apple.com/documentation/appkit/nsstatusitem) · [Windows SetWindowPos](https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-setwindowpos) · [Windows RegisterHotKey](https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-registerhotkey)

### 소개한 AI 디자인 스킬

| 프로젝트 | 공식 배포 조건 |
| --- | --- |
| [Impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | MIT |
| [unslop](https://github.com/heydamir/unslop) | CC BY 4.0 |
| [UI Skills](https://www.ui-skills.com/) | 카탈로그 [MIT](https://github.com/ibelick/ui-skills/blob/main/LICENSE), 개별 스킬의 원본 조건 적용 |
| [Interface Design](https://github.com/Dammyjay93/interface-design) | MIT |

UI2YA에는 공식 링크와 자체 작성한 프로젝트 소개를 담았습니다. 각 프로젝트의 스킬 파일과 설치 프로그램은 외부 원본에서 관리합니다.

## v0.8 디자인 스타일과 스크롤 사례

### 디자인 스타일과 웹 기술

- 역사적 Metro의 타이포그래피와 타일 탐색, Panorama와 Pivot, Live Tile 데이터 갱신을 확인했습니다. [Windows Phone 디자인 팀](https://blogs.windows.com/windowsdeveloper/2011/02/17/from-transportation-to-pixels/) · [Windows Phone 탐색](https://learn.microsoft.com/en-us/archive/msdn-magazine/2011/december/windows-phone-how-to-translate-common-design-principles-to-the-windows-phone) · [Windows 8과 Phone 8 타일](https://learn.microsoft.com/en-us/archive/msdn-magazine/2013/june/windows-8-building-apps-for-windows-8-and-windows-phone-8)
- 현재 Windows의 Fluent 디자인은 재질, 표면 계층, 적응형 레이아웃을 다룹니다. [Windows 앱 디자인 원칙](https://learn.microsoft.com/en-us/windows/apps/design/design-principles)
- 뉴모피즘의 시각 표현과 명명 사례를 확인했습니다. 색이 비슷한 표면에서 필수 제어 경계와 상태가 인접 색과 3:1 이상 구별되는지 확인하는 기준을 참고했습니다. [Plyuto의 2019년 디자인 콘셉트](https://dribbble.com/shots/7994421-Skeuomorph-Mobile-Banking) · [Malewicz의 글](https://hype4.academy/articles/design/neumorphism-in-user-interfaces) · [W3C 비텍스트 대비](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- 전체 요소의 합성 투명도, 한 색의 알파, 요소 필터, 뒤쪽 픽셀에 적용하는 필터를 비교했습니다. [CSS Color 4](https://www.w3.org/TR/css-color-4/#transparency) · [Filter Effects 1](https://www.w3.org/TR/filter-effects-1/#FilterProperty) · [Filter Effects 2 편집자 초안](https://drafts.csswg.org/filter-effects-2/#BackdropFilterProperty)

### 브라우저에서 직접 스크롤한 사례

| 원본 | Safari 관찰 결과 |
| --- | --- |
| [Campo Santo · Firewatch](https://www.firewatchgame.com/) | 전경 절벽과 인물이 태양과 배경보다 빠르게 움직였습니다. 공식 구현에서 여덟 레이어의 다른 속도도 확인했습니다. |
| [Apple Vision Pro](https://www.apple.com/apple-vision-pro/) | 도입부에서 제품 이미지 위로 반투명 설명 영역이 올라오는 모습을 확인했습니다. 디자인 소개의 고정 구간과 기술 소개의 뷰포트 기준 키프레임은 공개 구현을 확인했습니다. |
| [Horizontal Scroll Section](https://scroll-driven-animations.style/demos/horizontal-section/css/) | 세로로 스크롤하는 동안 이미지 높이는 유지되고 가로 위치가 바뀌었습니다. |
| [Stacking Cards](https://scroll-driven-animations.style/demos/stacking-cards/css/) | 첫 카드가 상단에 머물며 축소되고 다음 카드가 순서대로 겹쳤습니다. |

### 공개 구현과 기술 문서에서 확인한 사례

- 커버→고정 헤더는 스크롤 타임라인에 연결된 고정 레이아웃, 역방향 열은 문서 스크롤과 반대 변환, Cover Flow는 가로 뷰 타임라인과 3D 변환을 사용합니다. 신발 데모는 뷰 타임라인과 모델 뷰어를 연결합니다. [커버→고정 헤더](https://scroll-driven-animations.style/demos/cover-to-fixed-header/css/) · [역방향 열](https://scroll-driven-animations.style/demos/reverse-scroll/css/) · [Cover Flow](https://scroll-driven-animations.style/demos/cover-flow/css/) · [3D Shoe Explorer](https://scroll-driven-animations.style/demos/3d-shoe-explorer/css/)
- Scroll Progress Timeline과 View Progress Timeline은 W3C 초안의 명칭입니다. 스크롤 진행에 따라 값이 바뀌는 방식, 진입을 감지해 시간 전환을 시작하는 방식, 특정 위치에 정렬하는 방식은 구현과 목적이 다릅니다. [W3C Scroll-driven Animations](https://www.w3.org/TR/scroll-animations-1/) · [MDN Scroll-driven Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) · [Intersection Observer](https://www.w3.org/TR/intersection-observer/) · [CSS Scroll Snap](https://www.w3.org/TR/css-scroll-snap-1/)
- 스크럽·핀·스냅 옵션, 프레임 인덱스에 대응하는 이미지 시퀀스 및 고정 그래픽으로 이야기를 보여주는 예시를 검토했습니다. [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [GSAP 이미지 시퀀스 예시](https://gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub/) · [The Pudding의 고정 스크롤 서사](https://pudding.cool/process/scrollytelling-sticky/)

스크롤 실습의 풍경, 오브젝트, CSS 3D 물체, 캔버스 이미지 프레임과 구현은 UI2YA에서 제작했습니다. 참고 사이트의 코드, 화면, 제품 이미지는 패키지에 포함되지 않습니다. 기존 이미지 배경과 아이콘의 이용 기록은 아래에 있습니다.

## v0.6 아이콘 자산

SVG 예제 90개와 기존 UI2YA 도구에 쓰는 Lucide 아이콘은 표의 공식 커밋에서 가져왔습니다. 패스 및 선 속성은 유지하면서 앱 표시 크기와 SVG 접근성 속성을 통일했습니다. 아이콘 이용 조건의 전문은 `third-party/`와 앱의 아이콘 라이브러리에 포함됩니다.

| 라이브러리 | 이용 조건 | 원본 커밋과 고지 |
|---|---|---|
| Lucide | ISC 및 일부 Feather MIT | [c1a02a0](https://github.com/lucide-icons/lucide/blob/c1a02a04d4f3f7049d44567d62b8b06cff0b9103/LICENSE) · `third-party/lucide.txt` |
| Tabler Icons | MIT | [85e870d](https://github.com/tabler/tabler-icons/blob/85e870dbe8680c2d6deefd062122d30ef1544a41/LICENSE) · `third-party/tabler.txt` |
| Phosphor | MIT | [2b75f3a](https://github.com/phosphor-icons/core/blob/2b75f3ad12b420c9504ef05df8d2564a28f8500e/LICENSE) · `third-party/phosphor.txt` |
| Heroicons | MIT | [616b7a4](https://github.com/tailwindlabs/heroicons/blob/616b7a4dbbf3d011760af8066262cd5c6b3868f3/LICENSE) · `third-party/hero.txt` |
| Google Material Symbols | Apache 2.0 | [10ecc14](https://github.com/google/material-design-icons/blob/10ecc14790612ca8fd164e3f4ffe9c16fc50d5b7/LICENSE) · `third-party/material.txt` |
| Bootstrap Icons | MIT | [829d2bc](https://github.com/twbs/icons/blob/829d2bc2b87543c7d781c815ca4f0feee8cf9e45/LICENSE) · `third-party/bootstrap.txt` |

## v0.6 인터랙션 검토 자료

- CSS의 sticky와 fixed의 기준 영역을 확인했습니다. [MDN position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position)
- 포커스 순환, Esc, 포커스 되돌리기와 탭의 방향키 상호작용을 대조했습니다. [W3C APG Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) · [W3C APG Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
- 색상 영역, 견본, 색상환과 입력 필드의 역할을 확인했습니다. [Adobe React Aria ColorArea](https://react-aria.adobe.com/ColorArea)
- 재질 계층과 스타일의 역사·사례를 정리했습니다. [Apple Materials](https://developer.apple.com/design/human-interface-guidelines/materials) · [Google Android 12와 Material You](https://blog.google/products-and-platforms/platforms/android/android-12/) · [Neubrutalism 사례를 소개한 Michal Malewicz의 글](https://uxdesign.cc/neubrutalism-is-taking-over-the-web-e9d09e0fe441)

## 글래스 예시 배경

`assets/acrylic-ribbon.jpg`는 UI2YA의 표면 비교용으로 기본 ImageGen 도구에서 생성했습니다. 비교 패널과 조작 요소는 HTML 및 CSS로 구현했습니다.

> Create a landscape premium 3D abstract wallpaper for a small interactive material swatch in a professional interface design atlas. Macro photograph of one folded, translucent indigo-to-cobalt acrylic ribbon with a polished ice-cyan edge layered over a soft lavender and blue backdrop; the ribbon curves diagonally from the lower left to the upper right. Strong dark violet and cyan transitions at the center, some lighter icy blue negative area at the upper left, fine realistic refraction and edge highlights, soft studio light, refined and minimal. Rich but restrained color. The wallpaper must have distinct edges visible through a real UI panel that will be layered on it later. Full-bleed landscape composition. No text, lettering, logos, icons, UI, windows, borders, or overlay panels.

## 제외 대상

이 공개 프로젝트에는 Instagram 계정 게시물 전수조사 결과, 유료 프롬프트, 유료 코드 구매 링크, SNS 동영상 및 이미지 사본을 포함하지 않습니다. 원래 제공받은 조사표는 프로젝트에 포함되지 않는 개인 자료로 남겨둡니다.

## 라이선스

프로젝트 자체에 대한 오픈소스 라이선스는 아직 별도로 선택하지 않았습니다. 공용 저장소에 올리더라도 오픈소스 라이선스 표기는 프로젝트 소유자의 결정이 필요합니다. 각 외부 참고 웹사이트의 문서·코드·미디어 이용 조건도 독립적으로 확인해야 합니다.
