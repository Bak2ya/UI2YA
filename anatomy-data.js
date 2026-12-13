'use strict';
(() => {
  const A = window.Atlas;
  // key | Korean | English | default | min | max | unit | meaning | everyday aliases
  const propertyRows = `
labelGap|컨트롤과 문자 사이|Control–Label Spacing / Label Gap|10|0|28|px|컨트롤의 바깥 경계부터 레이블의 배치 상자까지 떨어진 거리입니다.|체크박스랑 글자 사이 간격,체크박스와 문자 사이,글자 사이 간격
radius|모서리 반경|Corner Radius|10|0|40|px|모서리에서 둥근 부분의 크기입니다. CSS는 인접한 모서리의 반경 합이 경계보다 크면 반경을 줄입니다.|모서리 둥근 정도,곡률,R값
indicatorRadius|선택 배경 반경|Selection Indicator Corner Radius|7|0|28|px|선택 배경에만 적용되는 모서리 반경입니다.|선택 배경의 둥근 정도,인디케이터 곡률
borderWidth|테두리 두께|Border Width|1|0|4|px|콘텐츠와 패딩을 둘러싼 경계선의 두께입니다.|선 두께
paddingX|좌우 패딩|Horizontal Padding|16|2|34|px|컨테이너의 좌우 경계와 안쪽 콘텐츠 사이의 공간입니다.|버튼 안쪽 여백,버튼 안쪽 폭,내부 여백
paddingY|상하 패딩|Vertical Padding|10|2|22|px|컨테이너 위아래 경계와 안쪽 콘텐츠 사이의 공간입니다.|버튼 안쪽 여백,버튼 높이,내부 여백
iconGap|아이콘과 문자 사이|Icon–Label Gap|8|0|24|px|아이콘과 글자의 배치 상자 사이 간격입니다.|아이콘 글자 간격
segmentGap|세그먼트 사이|Segment Gap|4|0|18|px|인접한 선택지의 외곽 사이 간격입니다.|선택지 사이 간격,버튼 사이 간격
containerInset|컨테이너 인셋|Container Inset / Padding|4|0|16|px|이 예제에서는 컨테이너의 패딩이 안쪽 선택 배경을 외곽에서 밀어 넣습니다.|선택 배경과 외곽 사이 간격,선택 배경 바깥 여백
segmentPaddingX|레이블 좌우 패딩|Segment Padding|12|0|24|px|세그먼트 안에서 글자 주변에 확보한 공간입니다. 최소 너비나 균등 배치에 따른 여유 공간과 구별됩니다.|선택 배경 안쪽 간격
minWidth|최소 너비|Minimum Width|64|0|104|px|콘텐츠가 짧을 때 유지하는 너비의 하한입니다. 긴 내용에 맞춰 더 넓어질 수 있습니다.|버튼 최소 폭
boxSize|선택 상자 크기|Checkbox Box Size|22|14|36|px|체크박스의 시각적 크기입니다. 레이블을 포함한 입력 영역은 별도로 유지됩니다.|체크박스 크기
markSize|체크 표시 크기|Check Mark Size|15|8|24|px|체크 상자 안에 그려지는 표시의 크기입니다. 상자의 내부 폭에 맞춰 상한을 적용합니다.|체크 크기
dotSize|선택점 크기|Selection Dot Size|10|4|22|px|선택된 라디오의 내부 원 지름입니다.|라디오 점
trackHeight|트랙 두께|Track Height|10|3|30|px|값을 표시하는 트랙의 시각적 높이입니다.|슬라이더 막대 두께,막대 높이
trackRadius|트랙 반경|Track Radius|6|0|20|px|활성 트랙과 비활성 트랙의 외곽 모서리 반경입니다.|막대 둥글기
thumbSize|손잡이 크기|Thumb Size|22|12|32|px|손잡이의 시각적 지름입니다. 값 이동 범위 또는 터치 영역과 구별됩니다.|슬라이더 손잡이 크기,토글 손잡이 크기
thumbRadius|손잡이 반경|Thumb Radius|11|0|24|px|손잡이만의 모서리 반경입니다.|손잡이 둥글기
thumbInset|손잡이 인셋|Thumb Inset|0|0|20|px|가장자리 최대·최소값에서 손잡이의 바깥 경계를 트랙 끝 안쪽으로 옮기는 거리입니다.|슬라이더 손잡이 여백,thumb inset
switchWidth|스위치 트랙 너비|Switch Track Width|56|44|90|px|스위치 트랙의 너비입니다. 손잡이 크기와 인셋을 제외한 구간이 이동 거리를 결정합니다.|스위치 이동 거리
switchInset|스위치 내부 인셋|Switch Thumb Inset|4|2|12|px|트랙의 좌우 안쪽에서 손잡이가 정지하는 거리입니다.|토글 내부 여백
tabGap|탭 간격|Tab Gap|8|0|22|px|탭 버튼 두 개의 바깥 경계 사이 거리입니다.|탭 사이 공간
indicatorHeight|표시선 두께|Indicator Thickness|3|1|8|px|활성 탭 아래 선택 표시의 높이입니다.|탭 밑줄 두께
offset|대상과의 거리|Anchor / Edge Offset|8|0|20|px|트리거 또는 기준 경계로부터 표면이 떨어진 거리입니다.|툴팁 거리,드로어 가장자리 간격
arrowSize|툴팁 화살표 크기|Tooltip Arrow Size|8|3|16|px|내용과 트리거 사이 방향을 표시하는 화살표 크기입니다.|말풍선 꼭지
sectionGap|섹션 간격|Section Gap|12|0|24|px|헤더, 본문, 작업 영역 등 인접한 내부 요소 사이 간격입니다.|카드 안 요소 사이 간격
margin|바깥 여백|Margin|12|0|24|px|테두리 바깥에 예약되는 공간입니다. 내부 콘텐츠의 위치나 클릭 영역을 바꾸지 않습니다.|외부 여백
fontSize|글자 크기|Font Size|15|12|22|px|글꼴의 기본 문자 크기입니다. 글리프가 차지하는 면적은 글꼴에 따라 다릅니다.|폰트 크기
fontWeight|글자 굵기|Font Weight|650|400|800||글자의 두께입니다. 글꼴이 지원하는 굵기로 그려집니다.|글자 두께
lineHeight|한 줄 높이|Line Height|22|16|36|px|문자 한 줄의 상자 높이입니다. 글자 크기와 배치 여분을 따로 조절할 수 있습니다.|행간
letterSpacing|글자 간격|Letter Spacing|0|-1|3|px|글자 사이에 더해지는 간격입니다.|자간
iconSize|아이콘 크기|Icon Size|18|12|32|px|아이콘을 그리는 상자의 크기입니다. 실제 입력 영역과 별개입니다.|그림 크기
strokeWidth|아이콘 선 두께|Icon Stroke Width|2|1|4||SVG의 좌표계에 적용하는 선 두께입니다.|아이콘 외곽선
shadowX|그림자 가로 이동|Shadow X Offset|0|-12|12|px|양수일 때 그림자가 오른쪽으로 이동합니다.|그림자 좌우
shadowY|그림자 세로 이동|Shadow Y Offset|4|-8|18|px|양수일 때 그림자가 아래로 이동합니다.|그림자 위아래
shadowBlur|그림자 흐림|Shadow Blur Radius|12|0|30|px|그림자 경계의 부드러움을 조절합니다.|그림자 블러,elevation
shadowSpread|그림자 확산|Shadow Spread Radius|0|-6|12|px|흐림에 앞서 그림자 윤곽을 팽창하거나 수축시킵니다.|그림자 크기
shadowOpacity|그림자 불투명도|Shadow Opacity|16|0|70|%|그림자 색을 얼마나 진하게 표시하는지 결정합니다.|그림자 진하기
blur|배경 블러|Backdrop Blur|14|0|30|px|반투명 표면 뒤의 색과 모양을 흐립니다.|뒤가 비치는
opacity|표면 불투명도|Surface Opacity|78|45|100|%|표면 배경색의 알파를 조절합니다. 내용의 불투명도는 유지합니다.|유리 투명도
focusWidth|초점 테두리 두께|Focus Ring Width|2|2|5|px|키보드 초점일 때 보이는 시각적 링의 두께입니다.|키보드 초점 선
focusOffset|초점 링 거리|Focus Ring Offset|3|0|8|px|컨트롤 외곽과 초점 링 사이 거리입니다.|포커스 외곽 여백
labelPosition|레이블 위치|Label Position|above|above:위쪽,inline:왼쪽|||레이블을 입력란 위에 두거나 왼쪽에 나란히 배치합니다.|입력 레이블 위치
segmentSizing|세그먼트 너비 방식|Equal-width / Content-fit Layout|equal|equal:균등 너비,content-fit:내용 맞춤|||균등 너비는 각 선택지에 같은 폭을 배분하고, 내용 맞춤은 글자 길이에 따라 배치합니다.|균등 너비,글자 길이에 맞춤
activeFill|진행색|Active Track Fill|true|true:표시,false:숨김|||진행색이 켜지면 시작점부터 현재 손잡이 값까지 표시합니다.|진행색 유무,filled track,unfilled track
clipCorners|안쪽 모서리 자르기|Corner Clipping|true|true:바깥 반경으로 자르기,false:자르지 않기|||통합 카드의 내부 섹션은 각지게 두고 바깥 컨테이너의 반경으로 잘라 낼 수 있습니다.|내부 직각,unified card
cornerForm|모서리 형태|Corner Shape|rounded|rounded:둥근 사각형,pill:캡슐,circle:원,chamfer:모따기,squircle:스쿼클 근사|||반경을 쓰는 호와 초타원 근사, 모따기를 비교합니다. 스쿼클 버튼은 CSS polygon으로 근사하며 플랫폼의 연속 곡률과 일치한다고 가정하지 않습니다.|squircle,continuous corner,rounded rectangle,capsule,pill,circle,chamfer
cornerTL|왼쪽 위 반경|Top-left Corner Radius|10|0|40|px|개별 모서리 옵션의 왼쪽 위 반경입니다.|individual corner radius
cornerTR|오른쪽 위 반경|Top-right Corner Radius|10|0|40|px|개별 모서리 옵션의 오른쪽 위 반경입니다.|
cornerBR|오른쪽 아래 반경|Bottom-right Corner Radius|10|0|40|px|개별 모서리 옵션의 오른쪽 아래 반경입니다.|
cornerBL|왼쪽 아래 반경|Bottom-left Corner Radius|10|0|40|px|개별 모서리 옵션의 왼쪽 아래 반경입니다.|
cornerMode|반경 연동|Corner Radius Mode|linked|linked:같은 반경,separate:개별 반경|||같은 반경이나 각 모서리의 반경을 선택합니다.|개별 모서리
shadowColor|그림자 색|Shadow Color|#17264a|color|||그림자의 색입니다. 불투명도 조절과 함께 적용됩니다.|그림자 색상
shadowKind|그림자 방향|Inset Shadow|outer|outer:바깥,inset:안쪽|||그림자를 요소 외부 또는 내부에 표시합니다.|음각 그림자,elevation
surfaceColor|표면 색|Surface Tint|#4964bc|color|||사용자가 직접 고른 표면 색입니다. 프리셋의 외형과 별도로 기록합니다.|배경색,버튼 색
highlight|유리 테두리|Border Highlight|65|0|100|%|글래스 경계에 반사광을 표현하는 정도입니다.|글래스 하이라이트
`;
  const properties = Object.fromEntries(propertyRows.trim().split('\n').map(line => {
    const [key,ko,en,value,min,max,unit,description,aliases=''] = line.split('|');
    const type = min === 'color' ? 'color' : min.includes(':') ? 'select' : 'range';
    return [key,{key,ko,en,value:type==='range'?Number(value):value,min:Number(min),max:Number(max),unit,description,
      aliases:aliases.split(',').filter(Boolean),type,choices:type==='select'?min.split(',').map(entry=>entry.split(':')):null}];
  }));
  // key | selector(s) | Korean | English | measurement | property keys
  const part = (key,selector,ko,en,shape='rect',controls='',description='') => ({
    key,selector,ko,en,shape,controls:controls.split(' ').filter(Boolean),description
  });
  const make = rows => rows.trim().split('\n').map(line=>part(...line.trim().split('|')));
  const basics = make(`
hit|[data-hit]|입력 영역|Hit Area / Hit Target|hit||포인터나 터치가 입력되는 실제 범위입니다. 시각적 경계와 별도로 확보합니다.
focus|[data-hit]|키보드 초점|Focus Ring|focus|focusWidth focusOffset|탭 키로 해당 조작 요소에 초점을 이동했을 때 표시됩니다.
`);
  const checkbox=make(`
control|.an-box|체크박스 본체|Checkbox Control|rect|boxSize
mark|.an-checkmark|체크 표시|Check Mark|rect|markSize|선택 상태에서 상자 안에 표시됩니다.
label|.an-label|설명 문자|Label|rect|fontSize fontWeight lineHeight
labelGap|.an-box~.an-label|상자와 글자 사이|Control–Label Spacing / Label Gap|gap|labelGap
border|.an-box|테두리|Border Width|border|borderWidth
radius|.an-box|모서리|Corner Radius|radius|radius
`);
  const layouts={
    checkbox:[...checkbox,...basics],
    tristate:[...checkbox.map(p=>p.key==='mark'?{...p,ko:'체크·부분 체크 표시',en:'Check Mark / Mixed Indicator'}:p),...basics],
    radio:[...make(`
control|.an-box|바깥 원|Outer Circle|rect|boxSize borderWidth
dot|.an-dot|선택점|Selection Dot|rect|dotSize
label|.an-label|설명 문자|Label|rect|fontSize
labelGap|.an-box~.an-label|원과 글자 사이|Control–Label Spacing / Label Gap|gap|labelGap
`),...basics],
    switch:[...make(`
track|.an-switch-track|스위치 트랙|Track|rect|switchWidth trackHeight radius
thumb|.an-switch-thumb|손잡이|Thumb|rect|thumbSize thumbRadius
inset|.an-switch-track~.an-switch-thumb|내부 인셋|Thumb Inset|switch-inset|switchInset
travel|.an-switch-track|이동 거리|Travel Distance|switch-travel|switchWidth thumbSize switchInset
labelGap|.an-switch-track~.an-label|컨트롤과 글자 사이|Label Gap|gap|labelGap
`),...basics],
    segmented:[...make(`
container|.an-segmented|바깥 컨테이너|Container|rect|borderWidth
segment|.an-segment:has(input:checked)|선택지|Segment|rect|segmentSizing
label|.an-segment:has(input:checked) .an-label|레이블 배치 상자|Segment Label / Label Bounds|rect|fontSize lineHeight fontWeight
indicator|.an-indicator|선택 배경|Selection Indicator|rect|indicatorRadius
containerInset|.an-segmented~.an-segment:has(input:checked)|외곽 안쪽 인셋|Container Inset / Padding|inset|containerInset
segmentPadding|.an-segment:has(input:checked)~.an-segment:has(input:checked) .an-label|선택지 안쪽 여백|Segment Padding|segment-padding|segmentPaddingX
segmentGap|.an-segment:first-of-type~.an-segment:nth-of-type(2)|선택지 사이 간격|Segment Gap|gap|segmentGap
radius|.an-segmented|외곽 곡률|Container Corner Radius|radius|radius
indicatorRadius|.an-indicator|선택 배경 곡률|Selection Indicator Corner Radius|radius|indicatorRadius
sizing|.an-segment:has(input:checked)~.an-segment:has(input:checked) .an-label|너비에 따른 여유|Minimum Width / Equal-width / Content-fit|free|segmentSizing minWidth|균등 배치나 최소 너비가 만든 여유 공간입니다. 좌우 패딩을 제외한 부분만 표시합니다.
`),...basics],
    slider:[...make(`
track|.an-track|전체 트랙|Track|rect|trackHeight trackRadius
active|.an-fill|활성 트랙|Active Track / Filled Track|rect|activeFill
inactive|.an-inactive|비활성 트랙|Inactive Track|rect|activeFill
thumb|.an-thumb|손잡이|Thumb / Handle|rect|thumbSize thumbRadius
ticks|.an-ticks|눈금|Tick Marks|rect
value|.an-value|현재 값|Value Label|rect
inset|.an-track|손잡이 인셋|Thumb Inset|slider-inset|thumbInset
travel|.an-travel|손잡이 중심 이동 범위|Travel Range|measure|thumbSize thumbInset
`),...basics],
    buttons:[...make(`
container|.an-button|버튼 표면|Button Container|rect|surfaceColor
label|.an-button .an-label|문자 배치 상자|Label / Content Bounds|rect|fontSize fontWeight lineHeight letterSpacing
icon|.an-button svg|아이콘|Icon|rect|iconSize strokeWidth
iconGap|.an-button svg~.an-button .an-label|아이콘과 문자 사이|Icon–Label Gap|gap|iconGap
padding|.an-button|버튼 경계 안쪽|Padding|padding|paddingX paddingY
margin|.an-button|버튼 경계 바깥|Margin|margin|margin
radius|.an-button|모서리 반경과 형태|Corner Radius / Shape|radius|radius cornerForm cornerMode cornerTL cornerTR cornerBR cornerBL
border|.an-button|테두리|Border Width|border|borderWidth
minimum|.an-button|최소 너비|Minimum Width|rect|minWidth
shadow|.an-button|그림자|Box Shadow / Elevation|shadow|shadowX shadowY shadowBlur shadowSpread shadowOpacity shadowColor shadowKind
baseline|.an-button .an-label|문자와 아이콘 정렬|Baseline Alignment|measure|lineHeight|글자의 시각 기준선과 아이콘의 정렬 기준입니다. 이 표시는 현재 레이블 배치 상자의 높이를 나타냅니다.
`),...basics],
    text:[...make(`
label|.an-field > .an-label|입력 레이블|Label|rect|labelPosition fontSize
container|.an-field-shell|필드 경계|Field Container|border|radius borderWidth
placeholder|.an-field-shell input|안내 문구 영역|Placeholder / Input Area|rect||값이 없을 때 같은 입력 영역에 표시되는 안내 문구입니다.
leading|.an-field-shell svg|앞 아이콘|Leading Icon|rect|iconSize
trailing|.an-field-shell button|뒤쪽 지우기 버튼|Trailing Icon / Clear Button|rect
gap|.an-field-shell svg~.an-field-shell input|아이콘과 입력 영역 사이|Icon Gap|gap|iconGap
padding|.an-field-shell|입력 표면 안쪽|Input Padding|padding|paddingX paddingY
`),...basics],
    card:make(`
container|.an-card|카드 표면|Card Container|rect|radius borderWidth clipCorners
header|.an-card header|제목 영역|Header|rect|fontSize
body|.an-card .an-card-body|본문|Body|rect
footer|.an-card footer|작업 영역|Footer|rect
padding|.an-card header|내부 패딩|Internal Padding|padding|paddingX paddingY
sectionGap|.an-card header~.an-card-body|섹션 사이 간격|Section Gap|gap|sectionGap
shadow|.an-card|그림자|Shadow / Elevation|shadow|shadowX shadowY shadowBlur shadowSpread shadowOpacity shadowColor shadowKind
`),
    tabs:make(`
tab|.an-tab[aria-selected=true]|활성 탭|Tab / Tab Label|rect|paddingX paddingY fontSize
gap|.an-tab:first-child~.an-tab:nth-child(2)|탭 사이 간격|Tab Gap|gap|tabGap
indicator|.an-tab-line|선택 표시|Selection Indicator|rect|indicatorHeight offset
panel|.an-tab-panel:not([hidden])|콘텐츠 영역|Content Panel|rect|radius
`),
    tooltip:make(`
trigger|.an-tip-trigger|초점을 받는 대상|Tooltip Trigger|hit|focusWidth
content|.an-tip|보조 설명|Tooltip Content|rect|radius
arrow|.an-tip-arrow|화살표|Arrow|rect|arrowSize
padding|.an-tip|안쪽 여백|Tooltip Padding|padding|paddingX paddingY
offset|.an-tip-trigger~.an-tip|대상과 설명 거리|Target Offset|gap|offset
`),
    drawer:make(`
panel|.an-side-panel|측면 패널|Drawer Panel|rect|radius borderWidth
handle|.an-side-handle|조작 손잡이|Handle|hit|iconSize
offset|.an-side-stage~.an-side-panel|가장자리와 패널 사이|Edge Offset|edge|offset
scrim|.an-side-scrim|배경 가림막|Scrim / Backdrop|rect
padding|.an-side-panel|내용 안쪽 여백|Content Padding|padding|paddingX paddingY
`),
    'floating-widget':make(`
container|.an-float|플로팅 표면|Widget Container|rect|radius borderWidth
icon|.an-float button svg|트리거 아이콘|Icon|rect|iconSize strokeWidth
padding|.an-float|내부 여백|Padding|padding|paddingX paddingY
shadow|.an-float|그림자|Box Shadow|shadow|shadowX shadowY shadowBlur shadowSpread shadowOpacity shadowColor
hit|.an-float button|실제 입력 영역|Hit Area|hit
content|.an-float-body|확장된 내용|Expanded Content|rect|sectionGap
`)
  };
  const definitions = {
    checkbox:'',tristate:'',radio:'',switch:'',segmented:'',slider:'',buttons:'',text:'',search:'',card:'',tabs:'',tooltip:'',drawer:'','floating-widget':'',
    toggle:'button,고정 버튼,Toggle Button / Pin Button;button,선택 상태,Pressed State', 
    range:'.s-range-base,전체 트랙,Track;.s-range-selected,선택 구간,Selected Track;[data-bound=min],최솟값 입력 영역,Lower Thumb Input;[data-bound=max],최댓값 입력 영역,Upper Thumb Input;[data-range-output],현재 범위,Value Label',
    stepper:'[data-action=minus],감소 버튼,Decrement;[data-number],현재 수량,Value Label;[data-action=plus],증가 버튼,Increment',
    select:'.field>span,선택 레이블,Label;select,선택 영역,Native Select;[data-result],현재 값,Value Output',
    combobox:'.field>span,필드 레이블,Label;input[list],검색·선택 입력,Combobox Input;[data-result],현재 값,Value Output',
    multiselect:'.field>span,필드 이름,Label;select,옵션 목록,Multi-select Listbox;option:checked,선택된 옵션,Selected Option',
    rating:'legend,질문,Legend;.s-star-option,별점 항목,Rating Option;.s-star-option span,별 표시,Rating Glyph;[data-stars],별점 값,Value Label',
    chip:'.s-chip,필터 칩,Filter Chip;.sample-row,칩 그룹,Chip Group;[data-result],선택 결과,Status Output',
    textarea:'.field>span,입력 레이블,Label;textarea,여러 줄 편집 영역,Text Area;[data-result],입력 피드백,Input Status',
    password:'.field>span,입력 레이블,Label;[data-password],암호 입력,Password Input;[data-action=password],표시 전환,Visibility Toggle',
    number:'.field>span,수량 레이블,Label;input[type=number],숫자 및 기본 증감 영역,Native Number Input;[data-result],변경 결과,Value Output',
    date:'.field>span,날짜 레이블,Label;input[type=date],날짜 입력과 기본 캘린더 트리거,Native Date Input;[data-result],선택 날짜,Value Output',
    time:'.field>span,시각 레이블,Label;input[type=time],시각 선택 필드,Native Time Input;[data-result],선택 시각,Value Output',
    color:'.color-lab-tabs,선택 방식,Mode Tabs;[data-color-panel]:not([hidden]) .color-operation,선택 면,Color Area;[data-color-panel]:not([hidden]) .color-area i,현재 위치,Thumb;[data-color-panel]:not([hidden]) [data-color-range=h],색조 트랙,Hue Track;[data-color-panel]:not([hidden]) [data-color-range=alpha],알파 트랙,Alpha Track;[data-color-panel]:not([hidden]) .color-swatch,색상 견본,Color Swatch;.color-checker,현재 색상,Color Preview;[data-color-output],현재 색상 값,Color Value',
    file:'.field>span,파일 레이블,Label;input[type=file],시스템 선택 버튼과 파일명,Native File Input;[data-result],선택 결과,File Status',
    tags:'form input,태그 입력,Tag Input;form button,확정 버튼,Add Tag;[data-tag-list] button,삭제 가능한 태그,Removable Tag;[data-result],태그 수,Count',
    otp:'.field>span,코드 레이블,Label;[data-otp],코드 입력 영역,Code Input;[data-result],입력한 자리 수,Character Count',
    inline:'[data-name],현재 값,Display Value;[data-action=edit],편집 트리거,Edit Trigger;[data-edit] input,인라인 필드,Inline Input;[data-edit] .sample-row,저장·취소 영역,Action Group',
    counter:'textarea,편집 영역,Text Area;[data-result],문자 수,Character Count',
    validation:'.field>span,필수 입력 레이블,Label;input,검사할 입력,Validated Input;button,검사 실행,Submit;[data-result],오류·성공 안내,Validation Feedback',
    'icon-button':'button,아이콘 버튼·입력 영역,Icon-only Button;button,시각 아이콘,Icon Glyph;[data-result],선택 상태,Pressed State',
    split:'[data-action=notice],기본 동작,Primary Action;summary,부가 동작 열기,Menu Trigger;.s-popover[open]>div,옵션 목록,Menu Panel',
    fab:'.fab-stage,기준 화면,Stage;.fab,떠 있는 실행 버튼,Floating Action Button;[data-result],실행 결과,Status',
    loading:'button,실행·대기 버튼,Loading Button;button,현재 실행 상태,Button State;[data-result],결과 안내,Status Output',
    copy:'code,복사할 값,Copy Source;button,복사 버튼,Copy Trigger;[data-result],복사 피드백,Copy Status',
    sidebar:'nav,탐색 컨테이너,Navigation Rail;nav button,탐색 항목,Navigation Item;nav button[aria-current],현재 위치,Current Destination;[data-result],본문,Content Pane',
    breadcrumb:'nav,경로 컨테이너,Breadcrumb Navigation;nav button,상위 경로,Ancestor Crumb;nav span[aria-hidden],경로 분리 기호,Separator;[data-crumb-current],현재 페이지,Current Page',
    pagination:'[data-action=prev],이전 페이지,Previous;[data-page],현재 위치,Page Indicator;[data-action=next],다음 페이지,Next',
    wizard:'.demo-steps,진행 단계 목록,Step Indicator;.demo-steps [aria-current],현재 단계,Current Step;[data-wizard],단계의 내용,Step Content;.sample-row,단계 이동,Navigation Actions',
    accordion:'summary,펼치기 제목,Disclosure Trigger;details[open]>p,펼친 영역,Disclosure Panel;details,접힘 컨테이너,Accordion Item',
    table:'.s-table,표 컨테이너,Data Table;thead,열 제목,Column Header;th button,정렬 조작,Sort Button;tbody tr,데이터 행,Table Row;tbody td,데이터 셀,Data Cell',
    modal:'[data-action=dialog],열기 버튼,Dialog Trigger;dialog[open],대화상자 외곽,Dialog Container;dialog[open] h3,대화상자 제목,Dialog Header;dialog[open] p,설명 영역,Dialog Body;dialog[open] .sample-row,작업 영역,Action Area;dialog[open],배경 가림막,Backdrop',
    alert:'[data-action=alert],알림 열기,Trigger;.s-alert,긴급 알림,Alert Banner;[data-action=hide-alert],알림 닫기,Dismiss',
    popover:'summary,팝오버 열기,Trigger;.s-popover[open]>div,보조 선택 영역,Content Panel;summary,위치 기준점,Anchor',
    sheet:'[data-action=dialog],시트 열기,Sheet Trigger;dialog[open],시트 표면,Bottom Sheet;dialog[open] h3,제목,Header;dialog[open] p,보조 콘텐츠,Body;dialog[open] .sample-row,닫기·작업,Action Area;dialog[open],배경 가림막,Backdrop',
    carousel:'[data-slide],현재 슬라이드,Slide;[data-action=prev],이전 항목,Previous;[data-page],위치 안내,Position Indicator;[data-action=next],다음 항목,Next',
    badge:'[data-badge],알림 배지,Badge;[data-badge],숫자 내용,Badge Value;[data-action=count-add],알림 추가,Increment Trigger',
    toast:'[data-action=toast],상태 발동,Trigger;[data-toast],임시 메시지 표면,Toast Container;[data-toast] [role=status],메시지,Status Message;[data-action=hide-toast],닫기,Dismiss',
    progress:'progress,전체 진행 트랙,Track;progress,완료한 구간,Progress Fill;[data-result],완료율 문자,Value Label;input[type=range],실습용 값 조절,Demo Input',
    skeleton:'[data-action=skeleton],로딩 전환,Loading Toggle;[data-skeleton],로딩 윤곽,Skeleton Group;[data-skeleton] i,내용 자리 표시,Skeleton Bar;[data-loaded],실제 내용,Loaded Content',
    empty:'[data-empty],빈 상태 메시지,Empty Message;[data-action=fill-empty],다음 행동,Primary Action;[data-action=clear-empty],초기 상태로 돌아가기,Reset',
    palette:'[data-action=dialog],명령 팔레트 열기,Palette Trigger;dialog[open],명령 팔레트,Command Dialog;[data-query],명령 찾기,Search Field;[data-results],명령 결과 목록,Results',
    dropzone:'[data-dropzone],파일 놓기 범위,Drop Target;[data-file],파일 선택 대안,File Input;[data-result],선택 결과,File Status',
    'date-range':'[data-dates=start],시작 날짜,Start Date;[data-dates=end],종료 날짜,End Date;[data-result],선택 범위,Date Range Output',
    'quick-settings':'.an-quick summary,빠른 설정 열기,Settings Trigger;.an-quick[open] section,설정 영역,Settings Panel;.an-quick input[type=checkbox],설정 토글,Toggle;.an-quick input[type=range],값 조절,Slider',
    'context-menu':'.an-context [data-context-open],동작 대상,Context Target;.an-context [role=menu]:not([hidden]),문맥 메뉴,Context Menu;.an-context [role=menuitem],메뉴 항목,Menu Item',
    'expandable-panel':'summary,펼치기 트리거,Disclosure Trigger;details[open]>p,확장 영역,Expanded Content;details,패널 외곽,Panel Container',
    'box-model':'[data-hit],경계 상자,Control Bounds;[data-hit],테두리,Border;[data-hit],콘텐츠와 경계 사이,Padding;[data-hit],바깥 여백,Margin'
  };
  const nativeParts=(key)=>definitions[key].split(';').filter(Boolean).map((line,index)=>{
    const [selector,ko,en]=line.split(',');
    const name=en.toLowerCase();
    const type=name==='backdrop'?'backdrop':name==='progress fill'?'progress-fill':'rect';
    const control=name.includes('track')?'trackHeight':selector.startsWith('button')?'radius paddingX':selector==='textarea'?'paddingX paddingY':'';
    return part('part-'+(index+1),selector,ko,en,type,control);
  });
  layouts.search=layouts.text.map(p=>p.key==='trailing'?{...p,ko:'검색 지우기',en:'Clear Button'}:p);
  const colorParts=nativeParts('color');
  function anatomy(item){
    if(item.key==='box-model')return layouts.buttons;
    if(item.key==='unified-card')return layouts.card;
    if(item.key==='slider-variant')return layouts.slider;
    if(item.key==='icon-only'||item.key==='back-button'||item.key==='pin-button')return layouts.buttons.filter(row=>!['label','iconGap','baseline'].includes(row.key)||item.key==='pin-button');
    if(item.colorMode||item.key==='color')return colorParts;
    if(layouts[item.key])return layouts[item.key];
    if(definitions[item.key]===undefined)return [];
    const parts=nativeParts(item.key);
    const control=':is(button, input:not([type=hidden]), select, textarea, summary, [role=tab])';
    parts.push(part('liveBounds',control,'주 조작 영역','Control Bounds / Hit Area','hit','','현재 예제에서 보이는 조작 요소의 경계입니다. 네이티브 하위 영역의 치수는 브라우저에서 정합니다.'));
    parts.push(part('liveFocus',control,'키보드 초점','Focus Indicator','focus','focusWidth focusOffset'));
    return parts;
  }
  const presets={
    flat2:{label:'모던',radius:9,borderWidth:1,paddingX:16,paddingY:10,shadowY:4,shadowBlur:10},
    glass:{label:'글래스',radius:15,borderWidth:1,paddingX:18,paddingY:11,shadowY:6,shadowBlur:16},
    'material-you':{label:'머티리얼',radius:20,borderWidth:0,paddingX:20,paddingY:11,shadowY:3,shadowBlur:8},
    'neo-brutal':{label:'네오브루탈',radius:4,borderWidth:2,paddingX:14,paddingY:9,shadowX:4,shadowY:4,shadowBlur:0,shadowOpacity:68},
    metro:{label:'메트로',radius:0,borderWidth:1,paddingX:18,paddingY:11,shadowY:0,shadowBlur:0,shadowOpacity:0},
    neumorphic:{label:'뉴모피즘',radius:14,borderWidth:1,paddingX:16,paddingY:12,shadowY:5,shadowBlur:9},
  };
  const variants=[
    ['CMP-1201','floating-widget','플로팅 위젯','Floating Widget','작은 떠 있는 트리거를 열면 같은 표면에서 관련 작업과 설정이 펼쳐집니다.','작은 아이콘이 큰 창으로 변하는 효과,container transform,위젯 창'],
    ['CMP-1202','quick-settings','빠른 설정 패널','Quick Settings Panel','자주 바꾸는 값을 작은 패널에 모아 바로 조절합니다.','빠른 설정'],
    ['CMP-1203','context-menu','문맥 메뉴','Context Menu','현재 대상과 관련된 작업을 보조 클릭 또는 키보드로 표시합니다.','우클릭,오른쪽 클릭'],
    ['CMP-1204','expandable-panel','확장 패널','Expandable Panel','제목에 연결된 보조 내용을 펼쳤다가 접습니다.','펼치기,auto sizing'],
    ['CMP-1205','unified-card','통합 카드','Unified Card / Corner Clipping','바깥 모서리만 둥글게 두고 내부에 맞닿는 섹션의 경계를 비교합니다.','corner clipping,모서리 자르기'],
    ['CMP-1206','slider-variant','슬라이더 트랙 변형','Filled / Unfilled / Pill / Thin Track Slider','진행색의 유무와 트랙, 손잡이의 형태 및 비율을 비교합니다.','filled track,unfilled track,thin track,pill shaped slider'],
    ['CMP-1207','icon-only','아이콘 전용 버튼','Icon-only Button','화면에 아이콘만 보이고 보조 기술에는 접근 가능한 이름을 전달합니다.','icon only'],
    ['CMP-1208','back-button','뒤로 버튼','Back Button','이전 단계나 화면으로 돌아가는 조작입니다.','뒤로 가기'],
    ['CMP-1209','pin-button','고정 버튼','Pin Button','중요한 항목을 고정 상태로 표시하고 두 상태를 전환합니다.','고정,핀'],
  ];
  for(const [id,key,ko,en,definition,tags] of variants){
    A.components.push({id,key,ko,en,definition,aliases:tags.split(','),kind:'component',group:'스튜디오 변형',difficulty:'입문',
      implementation:'실습 가능',studioOnly:true,related:['CMP-0007','CMP-0040'],sources:['apg']});
  }
  const normalize=value=>String(value||'').toLocaleLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
  const direct=[
    ['CMP-0001','labelGap','체크박스랑 글자 사이 간격|체크박스와 문자 사이|control label spacing|label gap'],
    ['CMP-0029','padding','버튼 안쪽 여백|버튼 패딩|padding|내부 여백'],
    ['CMP-0006','segmentGap','버튼 사이 간격|segment gap|요소 간격'],
    ['CMP-0029','margin','바깥 여백|margin|css box model'],
    ['CMP-0029','radius','모서리 둥근 정도|corner radius|squircle|continuous corner|chamfer|pill'],
    ['CMP-0006','indicatorRadius','선택 배경의 둥근 정도|indicator corner radius|선택 배경 곡률'],
    ['CMP-0006','containerInset','선택 배경과 외곽 사이 간격|container inset|선택 배경 여백'],
    ['CMP-0007','thumb','슬라이더 손잡이 크기|thumb size|slider handle'],
    ['CMP-0007','track','슬라이더 막대 두께|track height'],
    ['CMP-0007','inset','슬라이더 손잡이 인셋|thumb inset'],
    ['CMP-0001','hit','실제로 눌리는 영역|hit area|hit target|터치 영역'],
    ['CMP-1201','content','작은 아이콘이 큰 창으로 변하는 효과|container transform|animated resize|shared axis|auto-collapse'],
  ];
  function find(query){
    const key=normalize(query);
    if(key.length<2)return [];
    const fixed=direct.filter(([,,words])=>words.split('|').some(word=>normalize(word)===key));
    if(fixed.length)return fixed.map(([id,part])=>({id,part}));
    return A.components.flatMap(item=>anatomy(item).filter(p=>{
      const terms=[p.en,p.ko,...p.controls.flatMap(key=>[properties[key]?.en,properties[key]?.ko,...(properties[key]?.aliases||[])])].map(normalize);
      return terms.some(term=>term===key||key.length>=5&&term.includes(key));
    }).map(p=>({id:item.id,part:p.key}))).slice(0,8);
  }
  A.anatomy={properties,anatomy,presets,find};
})();
