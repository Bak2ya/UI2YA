'use strict';
(() => {
  const A=window.Atlas;
  const styles=[['flat2','모던'],['glass','글래스'],['material-you','머티리얼'],['neo-brutal','네오브루탈'],['metro','메트로'],['neumorphic','뉴모피즘']];
  const refs={
    metroHistory:['Microsoft · Windows Phone 디자인 팀','https://blogs.windows.com/windowsdeveloper/2011/02/17/from-transportation-to-pixels/','Windows Phone UI의 타이포그래피, 정보와 모션의 역할.'],
    metroPivot:['Microsoft · Windows Phone의 탐색','https://learn.microsoft.com/en-us/archive/msdn-magazine/2011/december/windows-phone-how-to-translate-common-design-principles-to-the-windows-phone','연속 탐색 캔버스 Panorama와 형제 보기 전환 Pivot.'],
    metroTiles:['Microsoft · Windows 8과 Phone 8의 타일','https://learn.microsoft.com/en-us/archive/msdn-magazine/2013/june/windows-8-building-apps-for-windows-8-and-windows-phone-8','기본·보조 타일과 내용을 갱신하는 라이브 타일.'],
    fluentNow:['Microsoft · Windows 앱 디자인 원칙','https://learn.microsoft.com/en-us/windows/apps/design/design-principles','현대 Windows의 Fluent, 표면 계층·재질·적응형 레이아웃.'],
    softNaming:['Michal Malewicz · Neumorphism in user interfaces','https://hype4.academy/articles/design/neumorphism-in-user-interfaces','재질 표현의 설명과 명명에 관한 저자의 기록.'],
    nonTextContrast:['W3C · Non-text Contrast','https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html','컨트롤과 상태의 필수 시각 경계를 인접 색과 구별하는 기준.'],
    colorSpec:['W3C · CSS Color 4','https://www.w3.org/TR/css-color-4/#transparency','요소 전체 opacity와 배경색의 알파를 구별.'],
    filterSpec:['W3C · Filter Effects 1','https://www.w3.org/TR/filter-effects-1/#FilterProperty','filter는 요소와 자식이 렌더링된 결과에 적용.'],
    backdropSpec:['CSSWG · Filter Effects 2','https://drafts.csswg.org/filter-effects-2/#BackdropFilterProperty','backdrop-filter는 뒤쪽에 그려진 픽셀을 처리. 편집자 초안.'],
    scrollSpec:['W3C · Scroll-driven Animations','https://www.w3.org/TR/scroll-animations-1/','스크롤 진행과 뷰 진행 타임라인. 작업 초안.'],
    stickySpec:['W3C · CSS Positioned Layout','https://www.w3.org/TR/css-position-3/#sticky-pos','스크롤 영역과 포함 블록을 기준으로 고정되는 sticky 위치.'],
    snapSpec:['W3C · CSS Scroll Snap','https://www.w3.org/TR/css-scroll-snap-1/','정렬 지점과 정렬 강도를 정의하는 기술.'],
    scrollTrigger:['GSAP · ScrollTrigger','https://gsap.com/docs/v3/Plugins/ScrollTrigger/','라이브러리 옵션 scrub, pin, snap의 용례.'],
    scrollama:['The Pudding · Sticky Scrollytelling','https://pudding.cool/process/scrollytelling-sticky/','고정 그래픽과 설명 단계가 결합되는 제작자의 예제.'],
    appleScroll:['Apple · Vision Pro','https://www.apple.com/apple-vision-pro/','공개 구현에서 고정 영상과 뷰포트 기준 키프레임 확인.'],
    firewatch:['Campo Santo · Firewatch','https://www.firewatchgame.com/','공개 구현에서 서로 다른 속도를 가진 여덟 시차 레이어 확인.'],
    intersection:['W3C · Intersection Observer','https://www.w3.org/TR/intersection-observer/','요소가 스크롤 영역과 만나는 조건을 관찰하는 API.'],
    stackDemo:['Scroll-driven Animations · Stacking Cards','https://scroll-driven-animations.style/demos/stacking-cards/css/','제작자 데모 구현에서 sticky 카드와 뷰 타임라인 확인.'],
    horizontalDemo:['Scroll-driven Animations · Horizontal Section','https://scroll-driven-animations.style/demos/horizontal-section/css/','제작자 데모 구현에서 세로 진행과 가로 변환 연결 확인.'],
    reverseDemo:['Scroll-driven Animations · Reverse Scroll','https://scroll-driven-animations.style/demos/reverse-scroll/css/','제작자 데모 구현에서 열의 역방향 이동 확인.'],
    coverFlowDemo:['Scroll-driven Animations · Cover Flow','https://scroll-driven-animations.style/demos/cover-flow/css/','제작자 데모 구현에서 가로 뷰 진행과 3D 회전 확인.'],
    coverHeaderDemo:['Scroll-driven Animations · Cover to Fixed Header','https://scroll-driven-animations.style/demos/cover-to-fixed-header/css/','제작자 데모 구현에서 커버의 고정 헤더 전환 확인.'],
    frameDemo:['GSAP · Image Sequence Scrub','https://gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub/','정규화한 진행률을 이미지 프레임 번호로 대응하는 예시.'],
    threeDemo:['Scroll-driven Animations · 3D Shoe Explorer','https://scroll-driven-animations.style/demos/3d-shoe-explorer/css/','제작자 데모 구현에서 모델 뷰어와 스크롤 타임라인 확인.'],
  };
  Object.assign(A.sources,Object.fromEntries(Object.entries(refs).map(([key,[name,url,scope]])=>[key,{name,url,scope,tag:'스타일·스크롤 참고',license:'출처 참고 · 구현과 에셋은 자체 제작'}])));
  A.styles.push({
    id:'STY-0025', key:'metro', kind:'style', ko:'메트로 UI', en:'Metro UI', group:'플랫폼 디자인 언어',
    definition:'큰 타이포그래피, 장식이 적은 화면과 평면 타일을 통해 콘텐츠와 탐색의 우선순위를 드러냅니다.',
    history:'Windows Phone 7과 Windows 8 시기의 Microsoft 디자인 언어입니다. 현재 Windows의 Fluent는 재질, 둥근 형태, 표면 계층과 적응형 레이아웃을 사용합니다.',
    features:'Tile Navigation은 각 목적지로 이어지고, Live Tile은 열기 전에도 요약 정보가 갱신됩니다. Pivot은 형제 보기를 바꾸고, Panorama는 옆으로 이어지는 넓은 화면을 탐색합니다.',
    example:'아래 실습에서 알림을 보내면 라이브 타일이 갱신됩니다. 타일을 누르면 상세 보기가 열립니다. 넓은 보기에서는 다음 열의 일부를 볼 수 있습니다.',
    caution:'중요한 상태를 타일의 색이나 전환으로만 표시하지 마세요. 움직임을 줄여도 이름, 알림 수, 현재 보기가 읽혀야 합니다.',
    aliases:['windows phone','windows 8','live tile','tile navigation','pivot','panorama','메트로','라이브 타일'],
    difficulty:'중급', implementation:'실습 가능', related:['MOT-0007','MOT-0002','MOT-0017','STY-0018'], sources:['metroHistory','metroPivot','metroTiles','fluentNow'],
  });
  const soft=A.styles.find(style=>style.key==='neumorphic');
  soft.implementation='실습 가능';
  soft.sources.push('softNaming','nonTextContrast');
  soft.related.push('CMP-0029','CMP-0001','CMP-0003','CMP-0006');
  const glass=A.styles.find(style=>style.key==='glass');
  glass.sources.push('colorSpec','filterSpec','backdropSpec');
  glass.related.push('VFX-1101');
  for(const [number,refs] of [['0057',['frameDemo']],['0058',['threeDemo']]]){
    A.motions.find(item=>item.id==='MOT-'+number)?.sources.push(...refs);
  }
  const sticky=A.layouts.find(item=>item.id==='LAY-0005');
  sticky.related.push('MOT-0031','MOT-0055');
  const glassDefaults={glassBackdrop:'pattern',highlight:55,tint:'#c5d5ff',brightness:100};
  const backdropChoices=[['solid','단색'],['gradient','그라디언트'],['pattern','추상 패턴'],['image','이미지']];
  const glassFields={
    backdrop:{field:'glassBackdrop',label:'배경 유형',choices:backdropChoices},
    opacity:{field:'opacity',label:'표면 불투명도',min:38,max:100,step:2,unit:'%'},
    blur:{field:'blur',label:'배경 흐림',min:0,max:35,step:1,unit:'px'},
    highlight:{field:'highlight',label:'테두리 하이라이트',min:0,max:100,step:5,unit:'%'},
    tint:{field:'tint',label:'유리 색조',type:'color'},
    brightness:{field:'brightness',label:'배경 밝기',min:55,max:135,step:5,unit:'%'},
  };
  const guide=[
    ['글래스 표면','배경·재질·읽기 대비를 함께 지정합니다.','모던 앱의 상세 패널 한 곳에 Glass Panel을 적용해 주세요. 뒤에 색 경계가 있는 배경을 배치하고 패널 배경색의 알파와 backdrop-filter를 조절해 주세요. 텍스트는 선명하게 유지하고 밝은 배경과 어두운 배경에서 각각 대비를 확인해 주세요.','#item/VFX-1101'],
    ['스크롤 장면','스크롤에 연결되는 값과 움직임 감소 상태를 적습니다.','스크롤 영역의 시작과 끝 사이 진행률을 0~1로 정규화해 주세요. 전경, 중경, 배경에 서로 다른 이동 배율을 주고 역방향 스크롤에서 같은 위치로 돌아오게 해 주세요. 키보드와 터치로 조작할 수 있고, 움직임 감소 설정에서는 정적 장면을 표시해 주세요.','#motion/MOT-0050'],
    ['컴포넌트 상태','입력 방식과 상태별 피드백을 함께 지정합니다.','기본·호버·키보드 포커스·눌림·비활성 상태가 구별되는 버튼을 구현해 주세요. 브라우저 기본 버튼 의미를 유지하고, 파괴적 동작은 이름과 상태를 명확하게 표시해 주세요. 실제 포인터와 키보드 입력으로 확인해 주세요.','#item/CMP-0029'],
  ];
  const optionsHTML=choices=>choices.map(([value,label])=>`<option value="${value}">${label}</option>`).join('');
  function fields(keys){
    return keys.map(key=>{
      const item=glassFields[key];
      const attributes=`data-glass-setting="${item.field}"${key==='opacity'||key==='blur'?` data-editor-${key}=""`:''}`;
      if(item.choices)return `<label class="glass-setting-select"><span>${item.label}</span><select ${attributes}>${optionsHTML(item.choices)}</select></label>`;
      if(item.type==='color')return `<label class="glass-setting-tint"><span>${item.label}</span><input type="color" ${attributes}></label>`;
      return `<label class="glass-setting-range"><span>${item.label}</span><output data-glass-output="${item.field}"${key==='opacity'||key==='blur'?` data-${key}-output=""`:''} aria-hidden="true"></output><input type="range" aria-label="${item.label}" min="${item.min}" max="${item.max}" step="${item.step}" ${attributes}></label>`;
    }).join('');
  }
  function glassSettings(){
    return fields(['backdrop','opacity','blur','highlight','tint','brightness']);
  }
  function syncGlass(state){
    const body=document.body, backdrop=backdropChoices.some(([value])=>value===state.glassBackdrop)?state.glassBackdrop:glassDefaults.glassBackdrop;
    body.dataset.glassBackdrop=backdrop;
    body.style.setProperty('--demo-glass-blur',state.blur+'px');
    body.style.setProperty('--demo-glass-opacity',state.opacity+'%');
    body.style.setProperty('--demo-glass-highlight',state.highlight+'%');
    body.style.setProperty('--demo-glass-tint',state.tint);
    body.style.setProperty('--demo-glass-brightness',state.brightness+'%');
    for(const {field,unit} of Object.values(glassFields)){
      document.querySelectorAll(`[data-glass-setting="${field}"]`).forEach(control=>{control.value=state[field];});
      document.querySelectorAll(`[data-glass-output="${field}"]`).forEach(output=>{output.textContent=state[field]+unit;});
    }
  }
  function materialCompare(){
    const pane='<div class="glass-demo-pane"><strong>패널 내용</strong><span aria-hidden="true"></span><span aria-hidden="true"></span></div>';
    return `<div class="material-comparison glass-comparison">
      <figure><div class="material-example demo-glass-backdrop solid-material">${pane}</div><figcaption>불투명 패널</figcaption></figure>
      <figure><div class="material-example demo-glass-backdrop single-material">${pane}</div><figcaption>개별 글래스 패널</figcaption></figure>
      <figure><div class="material-example demo-glass-backdrop glass-system"><i></i>${pane}<b></b></div><figcaption>글래스모피즘 화면의 패널</figcaption></figure>
    </div>
    <fieldset class="glass-compare-controls material-settings"><legend>같은 배경에서 재질 조절</legend>${glassSettings()}</fieldset>
    <p>개별 글래스 패널은 모던 같은 다른 스타일 안에서도 사용할 수 있습니다. 글래스모피즘 화면은 패널, 탐색, 도구 영역에 유리 표현을 일관되게 적용합니다.</p>
    <details class="glass-techniques"><summary>CSS 속성 네 가지의 차이</summary><dl>
      <dt><code>opacity</code></dt><dd>문자와 자식을 포함한 요소 전체를 투명하게 합성합니다.</dd>
      <dt><code>background: rgba(...)</code></dt><dd>배경색의 투명도만 바꿉니다. 글자는 선명합니다.</dd>
      <dt><code>backdrop-filter: blur(...)</code></dt><dd>반투명 표면 뒤의 픽셀을 흐립니다. 패널 안의 글자는 선명합니다.</dd>
      <dt><code>filter: blur(...)</code></dt><dd>해당 요소와 그 안의 콘텐츠가 렌더링된 결과를 흐립니다.</dd></dl></details>`;
  }
  function metroExample(context='drawer'){
    return `<section class="metro-example ${context==='layout'?'metro-home':''}" aria-label="메트로 UI 타일과 탐색">
      <header><h3>오늘</h3><button type="button" data-metro-update>알림 보내기</button></header>
      <div class="metro-tiles">
        <button type="button" class="metro-tile metro-tile-inbox" data-metro-target="inbox"><span>미확인</span><strong data-metro-count aria-live="polite">2</strong><span>받은 알림</span></button>
        <button type="button" class="metro-tile metro-tile-record" data-metro-target="records"><span>최근 항목</span><strong>기록</strong></button>
      </div>
      <div class="metro-pivot" role="group" aria-label="피벗 탐색"><button type="button" data-metro-target="inbox" aria-pressed="true">받은 알림</button><button type="button" data-metro-target="records" aria-pressed="false">기록</button></div>
      <p class="metro-content" data-metro-detail>프로젝트 알림 2건을 확인하세요.</p>
      <p class="metro-panorama-caption">파노라마 · 오른쪽으로 이어지는 보기</p>
      <div class="metro-panorama" tabindex="0" role="region" aria-label="가로로 스크롤하는 파노라마"><div>오늘의 변경</div><div>팀 소식</div><div>다음 일정</div></div>
    </section>`;
  }
  function softExample(){
    const name='soft-preview';
    return `<div class="soft-example neumorphic-surface" aria-label="뉴모피즘 컨트롤 예제">
      <button type="button" class="soft-ctl" data-soft-press aria-pressed="false">중요 표시</button><button type="button" class="soft-ctl" disabled>비활성</button>
      <label class="soft-inline"><input type="checkbox"> 선택</label><label class="soft-inline"><input class="soft-switch" type="checkbox" role="switch"> 조명</label>
      <label class="soft-range">밝기 <output data-soft-level aria-hidden="true">55%</output><input type="range" aria-label="밝기" min="0" max="100" value="55" data-soft-range></label>
      <fieldset class="soft-segments"><legend>보기</legend><label><input type="radio" name="${name}" checked><span>목록</span></label><label><input type="radio" name="${name}"><span>격자</span></label></fieldset>
      <label class="soft-text">프로젝트 이름<input type="text" placeholder="이름 입력"></label>
    </div>`;
  }
  function story(key){
    if(key==='metro')return metroExample();
    if(key==='neumorphic')return softExample();
    return '';
  }
  function skills(root){
    const h=A.html;
    root.innerHTML=`<div class="section-head"><div><h1>AI 디자인 스킬</h1><p>UI2YA에서 확인한 패턴을 구현 지시문으로 가져가세요.</p></div></div>
      <div class="design-skill-grid">${guide.map(([title,desc,body,link],i)=>`<article><h2>${h(title)}</h2><p>${h(desc)}</p><details><summary>지시문 읽기</summary><p>${h(body)}</p></details><div><button class="u-action" type="button" data-skill-copy="${i}">지시문 복사</button><a class="u-action" href="${link}">관련 실습</a></div></article>`).join('')}</div>`;
  }
  document.addEventListener('input',event=>{
    const control=event.target,field=control.dataset.glassSetting;
    if(field){
      const ui=window.AtlasUI;
      ui.state[field]=control.type==='range'?Number(control.value):control.value;
      ui.applyTheme();
    }
    if(control.matches('[data-soft-range]'))control.closest('.soft-example').querySelector('[data-soft-level]').textContent=control.value+'%';
  });
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    const tile=button.closest('.metro-example');
    if(tile&&(button.dataset.metroTarget||button.hasAttribute('data-metro-update'))){
      const count=tile.querySelector('[data-metro-count]'), panel=tile.querySelector('[data-metro-detail]');
      let active=tile.dataset.pivot||'inbox';
      if(button.hasAttribute('data-metro-update')){
        count.textContent=Number(count.textContent)+1;
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches)count.animate([{transform:'translateY(5px)',opacity:.35},{transform:'none',opacity:1}],{duration:190,easing:'ease-out'});
      }else active=button.dataset.metroTarget;
      if(active!==tile.dataset.pivot&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        panel.animate([{transform:'translateX(10px)',opacity:.2},{transform:'none',opacity:1}],{duration:180,easing:'ease-out'});
      }
      tile.dataset.pivot=active;
      tile.querySelectorAll('.metro-pivot button').forEach(control=>control.setAttribute('aria-pressed',String(control.dataset.metroTarget===active)));
      panel.textContent=active==='inbox'?`프로젝트 알림 ${count.textContent}건을 확인하세요.`:'최근 프로젝트와 변경 이력이 여기에 모입니다.';
    }
    if(button.hasAttribute('data-soft-press'))button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
    if(button.dataset.skillCopy!==undefined)A.copy(guide[Number(button.dataset.skillCopy)][2]);
  });
  A.styleLab={styles,glassDefaults,syncGlass,glassSettings,materialCompare,metroExample,story,skills};
})();
