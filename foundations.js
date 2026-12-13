'use strict';
(() => {
  const A=window.Atlas;
  const lessons=[
    ['color','색채','Color Studio','한 가지 색을 골라 두 작업 화면의 역할과 가독성을 비교하세요.','디자인 기초 Design Foundations 색채 실험실 컬러 배색 색상환 팔레트 색감 조합 포인트 컬러 왜 같은 색이 다르게 보이나요 동시 대비 글씨가 안 보여요 색상각 색도 색상환 색상 조합 명도 대비 채도 대비 한난 대비 색온도 warm cool saturation value contrast 60 30 10 명도 채도 색역 톤 접근성 OKLCH HSL HSV RGB HEX Color Harmony Complementary Analogous Monochromatic Split Complementary Triadic Tetradic Tonal Palette Simultaneous Contrast WCAG','CMP-0022 STY-0023 STY-0024','color4 contrast nontext roles'],
    ['type','타이포그래피','Typography','한글과 라틴 문자를 함께 놓고 글자와 숫자의 리듬을 맞춰 보세요.','글자 간격 크기 자간 행간 굵기 글꼴 조합 글씨 숫자가 흔들려요 기준선 font pairing type scale letter spacing baseline line height weight tabular numbers proportional numbers','CMP-0015 CMP-0029 CMP-0042 MOT-0020','ibmType numeric spacing'],
    ['space','구성과 배치','Composition & Layout','정렬선과 여백을 바꾸고 눈으로 느끼는 중심을 찾아보세요.','광학 정렬 가운데가 어색해요 중앙 재생 삼각형 여백 간격 그리드 정보 밀도 균형 시각적 무게 optical alignment offset padding gap grid visual weight negative space balance information density spacing system','CMP-0030 CMP-0029 LAY-0002','grid visual'],
    ['choice','디자인 원리','Design Principles','같은 초대 화면에서 다음 행동과 필수 정보가 어디에 보이는지 비교하세요.','버튼이 많아서 다음에 뭘 눌러야 할지 모르겠어요 고급 설정을 필요할 때만 보여 주세요 게슈탈트 근접성 유사성 연속성 전경 배경 반복 선택지 힉의 법칙 정보 위계 점진적 공개 빈 상태 hierarchy gestalt proximity repetition contrast Hick Hyman empty state progressive disclosure primary action','CMP-0029 PAT-0006 CMP-0054','hick buttons visual'],
    ['style','디자인 스타일','Design Styles','같은 소식지를 두 가지 방식으로 조판해 표현의 차이를 살펴보세요.','도시락처럼 크기가 다른 카드 스타일 사조 재질 레이아웃','LAY-0002 STY-0002 STY-0003 STY-0009','grid swiss'],
    ['menus','드롭다운 역할 비교','Dropdown anatomy','프로젝트의 상태를 바꿔 보세요. 값을 고르는 컨트롤과 명령을 실행하는 메뉴의 차이를 확인할 수 있습니다.','셀렉트 콤보박스 메뉴 버튼 검색 입력 명령 실행 하위 메뉴 단축키 선택 목록 펼치기 trigger offset anchor submenu action menu editable combobox native select shortcut hint','CMP-0010 CMP-0011 CMP-0031 CMP-1203 CMP-0055 CMP-0045','combo menu select'],
    ['tabs','탭과 전환','Retargetable Animation','다음 탭을 누른 직후 이전 탭으로 돌아와 보세요. 선택이 바뀌는 순간과 움직임이 끝나는 순간을 비교합니다.','탭 움직이는 밑줄 모션 재목표화 빠르게 다시 선택 중단 방향 반전 interruptible sliding pill liquid bulge floating notch icon fill expanding label bubble float','CMP-0035 CMP-0006 CMP-0047 CMP-1201 MOT-0015 MOT-0004 MOT-0036 MOT-0026 MOT-0085 MOT-0086','tabsRef bars webGuide'],
    ['micro','대시보드 미세 동작','Dashboard Interactions','프로젝트 목록의 순서를 바꾸고 삭제한 항목을 복구해 보세요.','마우스 따라오는 조명 자석 버튼 포인터 아이콘 형태 전환 드래그 정렬 삭제 복구 실행 취소 pointer following highlight magnetic button icon morph flip drag reorder undo toast count up','CMP-0042 CMP-0051 PAT-0002 PAT-0003 MOT-0003 MOT-0020 MOT-0025 MOT-0032 MOT-0044 MOT-0086','webGuide numeric dragging']
  ];
  const sources={
    color4:['W3C · CSS Color 4','https://www.w3.org/TR/css-color-4/','색 공간과 색역'],
    roles:['Carbon · Color tokens','https://carbondesignsystem.com/elements/color/tokens/','테마별 색상 역할'],
    contrast:['WCAG · 텍스트','https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html','글자 크기별 최소 대비'],
    nontext:['WCAG · 비텍스트','https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html','식별에 필수인 경계와 상태'],
    numeric:['MDN · 숫자 폭','https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric','숫자 글리프와 글꼴 기능'],
    ibmType:['IBM · Type scale','https://www.ibm.com/design/language/typography/type-scale/','타이포그래피 위계'],
    spacing:['WCAG · Text spacing','https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html','사용자 간격 재정의'],
    grid:['W3C · CSS Grid','https://www.w3.org/TR/css-grid-2/','격자와 배치'],
    visual:['Nielsen Norman Group · Visual design','https://www.nngroup.com/articles/principles-visual-design/','위계와 균형, 게슈탈트'],
    hick:['Hick · 연구 원문','https://doi.org/10.1080/17470215208416600','선택 반응 시간'],
    buttons:['Carbon · Buttons','https://carbondesignsystem.com/components/button/usage/','주 행동과 보조 행동'],
    combo:['APG · Combobox','https://www.w3.org/WAI/ARIA/apg/patterns/combobox/','입력과 제안 목록'],
    menu:['APG · Menu','https://www.w3.org/WAI/ARIA/apg/patterns/menubar/','명령·하위 메뉴와 키보드'],
    select:['WHATWG · Select','https://html.spec.whatwg.org/multipage/form-elements.html#the-select-element','기본 선택 컨트롤'],
    tabsRef:['APG · Tabs','https://www.w3.org/WAI/ARIA/apg/patterns/tabs/','패널 전환과 방향키'],
    bars:['Apple · Tab bars','https://developer.apple.com/design/human-interface-guidelines/tab-bars','앱의 주요 목적지'],
    webGuide:['Vercel · Web Interface Guidelines','https://vercel.com/design/guidelines','전환 중 입력과 포커스'],
    dragging:['WCAG · Dragging','https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html','드래그 대체 수단']
  };
  for(const [key,[name,url,scope]] of Object.entries(sources))A.sources['df_'+key]={name,url,scope,tag:'디자인 기초와 실습',license:'문서 참고'};
  const items=lessons.map(([key,ko,en,definition,words,ids,refs],i)=>({
    id:'FND-000'+(i+1),key,ko,en,definition,aliases:[words],related:ids.split(' '),sources:refs.split(' ').map(k=>sources[k]?'df_'+k:k),
    kind:'lesson',group:i<5?'디자인 기초':'비교 실습',difficulty:'입문',implementation:'실습 가능',searchOnly:true
  }));
  const url=(item,sub='')=>'#foundations/'+item.key+(sub?'/'+sub:'');
  const link=item=>`<a class="df-related" href="${url(item)}">${item.ko} ↗</a>`;
  const related=id=>items.filter(item=>item.related.includes(id)).map(link).join('');
  const f=A.foundations={items,related,url,views:{},sources};
  f.options=(list,selected)=>list.map(entry=>{
    const [k,label]=Array.isArray(entry)?entry:[entry,entry];
    return `<option value="${k}" ${k===selected?'selected':''}>${label}</option>`;
  }).join('');
  f.range=(key,label,min,max,value,step=1,unit='')=>`<label class="df-range">${label}<output data-unit="${unit}">${value}${unit}</output><input type="range" name="${key}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  f.external=(name,url)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${name} ↗</a>`;
  f.render=(root,key,sub,ctx)=>{
    const item=items.find(i=>i.key===key)||items[0], section=items.indexOf(item)<5?items.slice(0,5):items.slice(5);
    root.innerHTML=`<div class="df"><header class="df-heading"><h1>${item.group}</h1><nav aria-label="${item.group}">${section.map(i=>`<a href="${url(i)}" ${i===item?'aria-current="page"':''}>${i.ko}</a>`).join('')}</nav></header>
      <div class="df-intro"><div><h2>${item.key==='color'?'색채 실험실':item.ko} <small>${item.en}</small></h2><p>${item.definition}</p></div>${ctx.favorite(item)}</div>
      <section class="df-view"></section>
      <footer class="df-foot"><div><b>이어서 실습</b>${item.related.map(id=>A.byId.get(id)).filter(Boolean).map(i=>`<a href="#item/${i.id}">${A.html(i.ko)}</a>`).join('')}${item.key==='space'?'<a href="#layout">레이아웃 실험실</a>':''}${item.key==='type'?link(items[7]):''}${item.key==='choice'?link(items[5]):''}</div>
      <div><b>근거 자료</b>${item.sources.map(id=>A.sources[id]).filter(Boolean).map(s=>f.external(s.name,s.url)).join('')}</div></footer></div>`;
    const view=root.querySelector('.df-view');
    view.addEventListener('input',e=>{
      const out=e.target.closest('.df-range')?.querySelector('output');
      if(out)out.value=e.target.value+out.dataset.unit;
    });
    const cleanup=f.views[item.key](view,sub,{...ctx,item});
    return ()=>cleanup?.();
  };
})();
