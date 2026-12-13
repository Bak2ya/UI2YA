'use strict';
(() => {
  const A = window.Atlas;
  const data = A.anatomy;
  const icon = name => A.icons.icon(name);
  const controls = {
    checkbox: '<label class="an-choice"><input type="checkbox" checked data-hit><span class="an-box"><svg class="an-checkmark" viewBox="0 0 20 20" aria-hidden="true"><path d="m3 10 5 5 9-10"/></svg></span><span class="an-label">검토 완료</span></label>',
    tristate: '<label class="an-choice"><input type="checkbox" data-an-mixed data-hit><span class="an-box"><svg class="an-checkmark" viewBox="0 0 20 20" aria-hidden="true"><path d="m3 10 5 5 9-10"/><path d="M4 10h12"/></svg></span><span class="an-label">모두 선택</span></label><div class="an-children"><label><input type="checkbox" checked data-an-child> 레이아웃</label><label><input type="checkbox" data-an-child> 모션</label></div>',
    radio: '<fieldset class="an-radio"><legend>표시 밀도</legend>'+['넉넉하게','촘촘하게'].map((name,index)=>`<label class="an-choice"><input type="radio" name="studio-radio" ${index?'':'checked'} data-hit><span class="an-box"><span class="an-dot"></span></span><span class="an-label">${name}</span></label>`).join('')+'</fieldset>',
    switch: '<label class="an-choice"><input type="checkbox" role="switch" data-hit><span class="an-switch-track"><span class="an-switch-thumb"></span></span><span class="an-label">알림 받기</span></label>',
    segmented: '<div class="an-segmented" role="radiogroup" aria-label="보기 선택"><span class="an-indicator" aria-hidden="true"></span>'+['목록','넓은 격자','보드'].map((name,index)=>`<label class="an-segment"><input type="radio" name="studio-segment" ${index?'':'checked'} data-hit><span class="an-label">${name}</span></label>`).join('')+'</div>',
    slider: '<div class="an-slider"><header><label for="studio-slider">밝기</label><output class="an-value" for="studio-slider">58%</output></header><div class="an-slider-hit"><div class="an-track" aria-hidden="true"><div class="an-inactive"></div><div class="an-fill"></div></div><div class="an-travel" aria-hidden="true"><div class="an-thumb"></div></div><input id="studio-slider" type="range" value="58" min="0" max="100" data-hit></div><div class="an-ticks" aria-hidden="true"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div>',
    buttons: () => `<div class="an-button-space"><button class="an-button" type="button" data-hit data-an-action>${icon('check')}<span class="an-label">저장하기</span><i class="an-light" aria-hidden="true"></i></button></div><output class="an-status" aria-live="polite"></output>`,
    text: () => `<div class="an-field"><label class="an-label" for="studio-text">프로젝트 이름</label><div class="an-field-shell">${icon('pencil')}<input id="studio-text" placeholder="이름을 입력하세요" type="text" data-hit><button type="button" class="an-clear" aria-label="입력 지우기">${icon('x')}</button></div></div>`,
    search: () => `<div class="an-field"><label class="an-label" for="studio-query">실습 찾기</label><div class="an-field-shell">${icon('search')}<input id="studio-query" type="search" value="모션" data-hit placeholder="실습 이름"><button type="button" class="an-clear" aria-label="검색어 지우기">${icon('x')}</button></div><output class="an-status">모션 · 1개</output></div>`,
    card: '<article class="an-card"><header><small>디자인 검토</small><strong>프로젝트 아틀라스</strong></header><div class="an-card-body">콘텐츠의 경계와 내부 여백을 확인합니다.</div><footer><button class="u-action" type="button" data-an-action>검토 완료</button><output class="an-status" aria-live="polite"></output></footer></article>',
    tabs: '<div class="an-tabs" data-tabs><div class="an-tab-row" role="tablist" aria-label="보기 선택">'+['개요','작업','기록'].map((name,index)=>`<button class="an-tab" type="button" id="an-tab-${index}" role="tab" aria-controls="an-panel-${index}" aria-selected="${!index}" tabindex="${index?-1:0}" data-hit>${name}</button>`).join('')+'<i class="an-tab-line" aria-hidden="true"></i></div>'+['프로젝트 상태를 확인합니다.','남은 작업은 두 개입니다.','변경 이력이 여기에 표시됩니다.'].map((label,index)=>`<section class="an-tab-panel" role="tabpanel" id="an-panel-${index}" aria-labelledby="an-tab-${index}" tabindex="0" ${index?'hidden':''}>${label}</section>`).join('')+'</div>',
    tooltip: '<div class="an-tip-wrap"><button class="u-action an-tip-trigger" type="button" aria-describedby="studio-tip" data-hit>도움말</button><div class="an-tip" id="studio-tip" role="tooltip">편집한 설정을 복사할 수 있습니다.<i class="an-tip-arrow" aria-hidden="true"></i></div></div>',
    drawer: () => `<div class="an-side-stage"><button class="u-action" type="button" data-an-drawer aria-controls="an-drawer" aria-expanded="true">사이드 패널</button><div class="an-side-scrim"></div><section class="an-side-panel" id="an-drawer"><button class="an-side-handle u-action" type="button" data-an-drawer aria-label="사이드 패널 닫기">${icon('x')}</button><strong>보기 설정</strong><label>밀도 <select><option>기본</option><option>촘촘하게</option></select></label></section></div>`,
    'floating-widget': () => `<div class="an-desktop"><div class="an-desktop-bar">웹 작업공간</div><div class="an-desktop-content">플로팅 위젯을 열어 보세요.</div><section class="an-float" data-an-floating><button type="button" data-an-float aria-controls="an-float-body" aria-expanded="false" aria-label="플로팅 위젯 열기">${icon('shapes')}</button><div id="an-float-body" class="an-float-body" hidden><strong>빠른 작업</strong><label><input type="checkbox" data-an-pin> 열어 둔 상태 유지</label><label>알림 강도 <input type="range" value="50"></label></div></section></div>`,
    'quick-settings':'<details class="an-quick" open><summary>빠른 설정</summary><section><label><input type="checkbox" checked> 알림 받기</label><label>밝기 <input type="range" value="58"></label></section></details>',
    'context-menu':'<div class="an-context"><button type="button" class="u-action" data-context-open aria-haspopup="menu" aria-expanded="false">이 항목의 작업</button><div role="menu" aria-label="항목 작업" hidden><button role="menuitem" type="button">이름 변경</button><button role="menuitem" type="button">복제</button></div><output class="an-status" aria-live="polite"></output></div>',
    'expandable-panel':'<details class="an-quick" open><summary>배치 세부 설정</summary><p>제목, 설명, 관련 링크가 같은 패널에서 펼쳐집니다.</p></details>',
  };
  const special = {'slider-variant':'slider','unified-card':'card','icon-only':'buttons','back-button':'buttons','pin-button':'buttons'};
  const styleChoices = {flat2:'모던',glass:'글래스','material-you':'머티리얼','neo-brutal':'네오브루탈',metro:'메트로',neumorphic:'뉴모피즘'};
  const vars = name => '--an-'+name.replace(/[A-Z]/g,letter=>'-'+letter.toLowerCase());
  const px = value => parseFloat(value)||0;
  const labelOf = item => item.en.replaceAll(/[^\p{L}\p{N}]+/gu,' ');
  const nativeEasings={linear:'linear',out:'ease-out',in:'ease-in',inout:'ease-in-out'};
  const availableModes = (key) => key==='slider'||key==='slider-variant'?[
    ['standard','진행색 트랙'],['unfilled','진행색 없음'],['thin','얇은 트랙'],['pill','캡슐·내장 손잡이'],
  ]:key==='floating-widget'?[['compact','아이콘'],['expanded','확장 패널']]:
    key==='tooltip'?[['interactive','호버·키보드'],['visible','항상 표시']]:[];
  const variants={
    standard:{},unfilled:{activeFill:'false'},thin:{trackHeight:4,thumbSize:16},
    pill:{trackHeight:26,trackRadius:15,thumbSize:20,thumbInset:4},
  };
  const shadowKeys = ['shadowX','shadowY','shadowBlur','shadowSpread','shadowOpacity','shadowColor','shadowKind'];
  const glassKeys = ['opacity','blur','highlight'];
  const raisedSurfaces=new Set(['buttons','card','floating-widget']);
  const glassSurfaces=new Set(['buttons','card','text','search','floating-widget']);
  const tintedSurfaces=new Set([...glassSurfaces,'checkbox','tristate','radio','switch','segmented','slider','tooltip','drawer','quick-settings','expandable-panel','tabs']);
  const labels = {press:'누름',hover:'포인터 진입',focus:'키보드 초점',state:'상태 변경',entrance:'등장',exit:'닫힘',success:'완료'};
  const animations = {
    'check-draw':{name:'Check Draw',trigger:'state',id:'MOT-0017'},
    'thumb-slide':{name:'Thumb Slide',trigger:'state',id:'MOT-0002'},
    'indicator-slide':{name:'Sliding Indicator',trigger:'state',id:'MOT-0015'},
    'indicator-spring':{name:'Spring',trigger:'state',id:'MOT-0004'},
    'indicator-fade':{name:'Crossfade',trigger:'state',id:'MOT-0029'},
    'press':{name:'Press Scale',trigger:'press',id:'MOT-0003'},
    'hover-lift':{name:'Hover Lift',trigger:'hover',id:'MOT-0047'},
    'focus':{name:'Focus Transition',trigger:'focus',id:'MOT-0045'},
    'fade-in':{name:'Fade',trigger:'entrance',id:'MOT-0001'},
    'fade-out':{name:'Exit Fade',trigger:'exit',id:'MOT-0001'},
    'comet':{name:'Comet Border',trigger:'press',id:'MOT-0080'},
    'glow':{name:'Animated Border Glow',trigger:'focus',id:'MOT-0081'},
    'pulse':{name:'Glow Pulse',trigger:'success',id:'MOT-0082'},
    'shine':{name:'Shine Sweep',trigger:'hover',id:'MOT-0083'},
    'trace':{name:'Border Trace',trigger:'press',id:'MOT-0084'},
    'expand':{name:'Container Transform',trigger:'state',id:'MOT-0085'},
    'content-crossfade':{name:'Content Crossfade',trigger:'entrance',id:'MOT-0029'},
    'shared-axis':{name:'Shared Axis',trigger:'entrance',id:'MOT-0086'},
    'auto-size':{name:'Auto-sizing Transition',trigger:'state',id:'MOT-0087'},
  };
  function motionChoices(part,key){
    if(part.key==='mark')return ['check-draw','indicator-fade'];
    if(part.key==='thumb')return ['thumb-slide','indicator-fade'];
    if(['indicator','indicatorRadius'].includes(part.key))return ['indicator-slide','indicator-spring','indicator-fade'];
    if(part.key==='focus')return ['focus'];
    if(key==='floating-widget')return part.key==='content'?['content-crossfade','shared-axis','fade-in','fade-out']:['expand','auto-size','fade-in','fade-out'];
    if(['buttons','box-model','pin-button','icon-only','back-button'].includes(key)){
      return part.key==='border'?['comet','glow','pulse','shine','trace']:['press','hover-lift','focus'];
    }
    if(['content','panel','part-2'].includes(part.key))return ['fade-in','fade-out'];
    return ['press','hover-lift','focus'];
  }
  function link(id,part=''){return '#studio/'+id+(part?'/'+part:'');}
  function render(root,item,requested,persist,onUpdate){
    const h=A.html, key=item.key, renderingKey=special[key]||key, custom=controls[renderingKey];
    const parts=data.anatomy(item);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const controller=new AbortController(), {signal}=controller;
    const basePreset=A.styleLab.styles.some(([name])=>name===persist.style)?persist.style:'';
    let style=basePreset, changed={...persist.values}, allMotions={...persist.motion};
    let view='anatomy', variant=persist.variant||availableModes(key)[0]?.[0]||'';
    let active=parts.find(part=>part.key===requested)||parts.find(part=>part.key===({checkbox:'labelGap',segmented:'containerInset',slider:'track',buttons:'padding'}[renderingKey]))||parts[0];
    let inspect='geometry', selecting=false, current, lastMeasure, raf=0, playing, disposeDemo;
    let positionMemory={}, pinnedMotion=false;
    const activePreset=()=>style||document.body.dataset.theme||'flat2';
    const values=()=>({...Object.fromEntries(Object.values(data.properties).map(prop=>[prop.key,prop.value])),
      ...data.presets[activePreset()],...({checkbox:{radius:5},tristate:{radius:5},switch:{trackHeight:32,radius:16},segmented:{radius:13},slider:{radius:6}}[renderingKey]||{}),
      ...(variants[variant]||{}),...changed});
    const initialValues=()=>{const save=changed;changed={};const base=values();changed=save;return base;};
    const modes=availableModes(key);
    const picker= A.components.reduce((groups,record)=>{
      const name=record.colorMode?'색상 선택 방식':record.group;
      if(!groups.has(name))groups.set(name,[]);
      groups.get(name).push(record);
      return groups;
    },new Map());
    const choiceOptions=(options,value)=>options.map(([id,name])=>`<option value="${h(id)}" ${id===value?'selected':''}>${h(name)}</option>`).join('');
    const groupOptions=()=>[...picker].map(([name,items])=>`<optgroup label="${h(name)}">${choiceOptions(items.map(record=>[record.id,record.ko]),item.id)}</optgroup>`).join('');
    root.innerHTML=`<section class="component-studio" data-studio-key="${h(key)}" aria-labelledby="studio-title">
      <div class="studio-header"><div><a href="#catalog/component">컴포넌트 도감</a><h1 id="studio-title">컴포넌트 스튜디오</h1><p>실제 구조를 보고 간격과 외형, 움직임을 조절해 보세요.</p></div><div class="studio-head-actions"><button type="button" class="u-action" data-studio-copy="spec">명세 복사</button><button type="button" class="u-action primary" data-studio-copy="combine">조합에 담기</button></div></div>
      <div class="studio-workspace">
        <aside class="studio-nav" aria-label="컴포넌트와 구성 요소"><label for="studio-picker">컴포넌트</label><select id="studio-picker">${groupOptions()}</select>
          ${modes.length?`<label for="studio-variant">변형</label><select id="studio-variant">${choiceOptions(modes,variant)}</select>`:''}
          <h2>구성 요소</h2><div class="studio-parts" role="group" aria-label="구성 요소">${parts.map(p=>`<button type="button" data-studio-part="${p.key}" aria-pressed="${p===active}"><strong>${h(p.ko)}</strong><small lang="en">${h(p.en)}</small></button>`).join('')}</div>
        </aside>
        <section class="studio-center" aria-label="실험 캔버스">
          <div class="studio-canvas-head"><div><p lang="en">${h(labelOf(item))}</p><h2>${h(item.ko)}</h2></div><div class="studio-view-switch" role="group" aria-label="캔버스 표시 방식"><button type="button" data-studio-view="live" aria-pressed="false">조작</button><button type="button" data-studio-view="anatomy" aria-pressed="true">구조</button><button type="button" data-studio-view="measure" aria-pressed="false">치수</button></div></div>
          <div class="studio-canvas" data-view="anatomy" data-studio-theme="${activePreset()}"><div class="studio-stage"><div class="studio-demo" data-demo-id="${item.id}" data-renderer="${custom?'studio':'native'}"></div><div class="studio-overlay"></div></div></div>
          <div class="studio-canvas-footer">${A.foundations.related(item.id)}<label><input type="checkbox" data-studio-pick> 화면에서 요소 선택</label><span data-studio-status role="status"></span></div>
        </section>
        <aside class="studio-inspector" aria-label="속성 검사기">
          <h2>속성 검사기</h2><div class="studio-term" data-studio-term></div>
          <div class="studio-inspector-tabs" role="group" aria-label="속성 분류"><button type="button" data-studio-inspect="geometry" aria-pressed="true">형태·간격</button><button type="button" data-studio-inspect="appearance" aria-pressed="false">외형</button><button type="button" data-studio-inspect="motion" aria-pressed="false">모션</button><button type="button" data-studio-inspect="spec" aria-pressed="false">명세</button></div><div class="studio-properties"></div>
        </aside>
      </div>
      <details class="studio-references"><summary>기준과 관련 실습</summary><p>Padding은 경계 안쪽, Margin은 바깥쪽, Gap은 인접 요소 사이의 공간입니다. Inset과 Offset은 예제에 표시한 기준 경계에서 측정합니다. 이 화면의 값은 CSS px이며 Apple 포인트·Windows DIP와 물리적으로 같다고 가정하지 않습니다.</p>
        <p>일상적으로 사용하는 이름은 영어와 함께 표시합니다. 플랫폼이나 디자인 시스템에서 API 이름이 다를 수 있습니다.</p><div class="item-related"><a href="https://www.w3.org/TR/css-box-3/" target="_blank" rel="noopener">CSS Box Model</a><a href="https://www.w3.org/WAI/ARIA/apg/patterns/" target="_blank" rel="noopener">ARIA APG 패턴</a><a href="https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" target="_blank" rel="noopener">입력 영역 기준</a><a href="#item/VFX-1101">글래스 재질 비교</a></div>
      </details>
    </section>`;
    const $=selector=>root.querySelector(selector);
    const stage=$('.studio-stage'), canvas=$('.studio-canvas'), demo=$('.studio-demo'), overlay=$('.studio-overlay'), propArea=$('.studio-properties');
    const studioStatus=$('[data-studio-status]');
    const save=()=>{
      const record={style:style||undefined,values:{...changed},motion:{...allMotions},variant:variant||undefined};
      onUpdate(record,specification());
    };
    function specification(){
      const props=Object.fromEntries(Object.entries(changed).filter(([name])=>data.properties[name]).map(([name,value])=>[name,
        data.properties[name].type==='range'&&data.properties[name].unit?value+data.properties[name].unit:['activeFill','clipCorners'].includes(name)?value==='true':value]));
      const motion=Object.entries(allMotions).filter(([,m])=>m&&m.key!=='default').map(([key,m])=>{
        const target=parts.find(part=>part.key===key);
        const effect=animations[m.key];
        return {target:target?.en||key,effect:effect?.name||'none',...(effect?{trigger:effect.trigger,...Object.fromEntries(Object.entries(resolvedMotion(m)).map(([key,value])=>[key,/^(delay|duration)$/.test(key)?value+'ms':value]))}:{})};
      });
      return {component:item.en,stylePreset:styleChoices[activePreset()],...(variant?{variant}:{}),overrides:props,...(motion.length?{motion}:{}),
        implementation:{sizing:'Fit content and available space',preserveNativeSemantics:true,preserveHitArea:true,preserveKeyboardFocus:true,reducedMotion:'Respect system preference'}};
    }
    function mountDemo(){
      if(custom)demo.innerHTML=typeof custom==='function'?custom():custom;
      else disposeDemo=A.controls.mount(demo,item);
      if(['icon-only','back-button','pin-button'].includes(key)){
        const control=demo.querySelector('.an-button');
        const glyph=key==='back-button'?icon('chevron-right'):icon('star');
        control.querySelector('svg').outerHTML=glyph;
        if(key==='back-button')control.querySelector('svg').classList.add('an-back-icon');
        control.setAttribute('aria-label',item.ko);
        control.querySelector('.an-label').hidden=key!=='pin-button';
        if(key==='pin-button'){
          control.setAttribute('aria-pressed','false');control.querySelector('.an-label').textContent='상단 고정';
        }
      }
      if(renderingKey==='tabs')A.controls.bindTabs(demo,()=>updatePositions(true));
      if(renderingKey==='floating-widget')setFloating(variant==='expanded',false);
      updateState();
    }
    function element(sel,preferFocus=false){
      if(!sel)return null;
      const nodes=[...demo.querySelectorAll(sel)].filter(node=>node.getClientRects().length&&node.getBoundingClientRect().width>0);
      if(preferFocus){
        const focused=document.activeElement;
        return nodes.find(node=>node===focused)||nodes.find(node=>node.matches(':checked'))||nodes[0]||null;
      }
      return nodes[0]||null;
    }
    const point=(left,top,width,height)=>({left,top,width,height,right:left+width,bottom:top+height});
    const rectOf=element=>element?.getBoundingClientRect();
    const padded=(r,x,y=x)=>point(r.left-x,r.top-y,r.width+2*x,r.height+2*y);
    function sliceHorizontal(r,start,end){
      return point(start,r.top,Math.max(0,end-start),r.height);
    }
    function gap(a,b){
      if(a.bottom<=b.top+1||b.bottom<=a.top+1){
        const left=Math.max(a.left,b.left), right=Math.min(a.right,b.right);
        const [first,last]=a.top<=b.top?[a,b]:[b,a];
        return point(left,first.bottom,Math.max(3,right-left),Math.max(0,last.top-first.bottom));
      }
      const [first,last]=a.left<=b.left?[a,b]:[b,a];
      const top=Math.max(first.top,last.top), bottom=Math.min(first.bottom,last.bottom);
      return point(first.right,top,Math.max(0,last.left-first.right),Math.max(3,bottom-top));
    }
    function measure(p){
      const [first,second]=p.selector.split('~');
      const node=element(first,p.shape==='hit'||p.shape==='focus'), other=element(second);
      if(!node)return null;
      const r=rectOf(node), s=rectOf(other), css=getComputedStyle(node), v=values();
      const border=px(css.borderLeftWidth);
      let box=r, inner=null, read='', axis='';
      switch(p.shape){
      case 'gap':
        if(!s)return null;
        box=gap(r,s);
        axis=r.bottom<=s.top+1||s.bottom<=r.top+1?'y':'x';
        read=(axis==='x'?box.width:box.height).toFixed(1)+' px';
        break;
      case 'padding': {
        const content=point(r.left+border+px(css.paddingLeft),r.top+px(css.borderTopWidth)+px(css.paddingTop),
          Math.max(1,r.width-border-px(css.borderRightWidth)-px(css.paddingLeft)-px(css.paddingRight)),
          Math.max(1,r.height-px(css.borderTopWidth)-px(css.borderBottomWidth)-px(css.paddingTop)-px(css.paddingBottom)));
        read=css.paddingTop+' / '+css.paddingRight;inner=content;
        break;
      }
      case 'margin':
        box=padded(r,v.margin);inner=r;read=v.margin+' px';break;
      case 'border':
        inner=padded(r,-border);read=css.borderLeftWidth;break;
      case 'focus':
        if(node.matches('input')&&node.closest('.an-choice,.an-segment,.an-slider-hit'))box=rectOf(node.closest('.an-choice,.an-segment,.an-slider-hit'));
        inner=padded(box,v.focusOffset);box=padded(box,v.focusOffset+v.focusWidth);
        read=v.focusWidth+' px';break;
      case 'hit':
        if(node.matches('input')&&node.closest('.an-choice,.an-segment,.an-slider-hit'))box=rectOf(node.closest('.an-choice,.an-segment,.an-slider-hit'));
        read=Math.round(box.width)+' × '+Math.round(box.height)+' px';break;
      case 'radius':
        read=css.borderTopLeftRadius;
        box=point(r.left,r.top,Math.min(r.width,Math.max(19,px(read))),Math.min(r.height,Math.max(19,px(read))));
        break;
      case 'shadow':
        inner=r;box=padded(point(r.left+v.shadowX,r.top+v.shadowY,r.width,r.height),Math.max(0,v.shadowBlur/2+v.shadowSpread));
        if(v.shadowKind==='inset'){box=r;inner=padded(r,-Math.min(12,Math.max(2,v.shadowBlur/2)));}
        read=v.shadowBlur+' px';break;
      case 'inset':
        box=point(r.left+border,r.top+border,r.width-2*border,Math.max(0,(s?.top||r.top+px(css.paddingTop))-r.top-border));
        axis='y';read=v.containerInset+' px';break;
      case 'segment-padding':
      case 'free': {
        if(!s)return null;
        const contentStart=p.shape==='free'?r.left+px(css.paddingLeft):r.left;
        const contentEnd=p.shape==='free'?s.left:r.left+px(css.paddingLeft);
        box=sliceHorizontal(r,contentStart,Math.max(contentStart,contentEnd));
        axis='x';read=box.width.toFixed(1)+' px';break;
      }
      case 'switch-inset':
        box=sliceHorizontal(r,r.left,r.left+v.switchInset);axis='x';read=v.switchInset+' px';break;
      case 'switch-travel':
        box=sliceHorizontal(r,r.left+v.switchInset+v.thumbSize/2,r.right-v.switchInset-v.thumbSize/2);axis='x';read=box.width.toFixed(1)+' px';break;
      case 'slider-inset':
        box=sliceHorizontal(r,r.left,r.left+v.thumbInset);axis='x';read=v.thumbInset+' px';break;
      case 'edge':
        if(!s)return null;
        box=point(s.right,s.top,Math.max(0,r.right-s.right),s.height);axis='x';read=box.width.toFixed(1)+' px';break;
      case 'backdrop':
        box=rectOf(stage);inner=r;read='';break;
      case 'progress-fill':
        box=point(r.left,r.top,r.width*(node.value/node.max),r.height);break;
      case 'measure':
        axis=p.key==='baseline'?'y':'x';read=(axis==='y'?r.height:r.width).toFixed(1)+' px';break;
      default:
        read=Math.round(r.width)+' × '+Math.round(r.height)+' px';
      }
      return {box,inner,read,axis,node};
    }
    function position(r,parent){
      return `left:${r.left-parent.left}px;top:${r.top-parent.top}px;width:${r.width}px;height:${r.height}px`;
    }
    function draw(){
      raf=0;
      let selected=current||active;
      let m=measure(selected);
      if(!m&&current){selected=active;m=measure(active);}
      const topDialog=m?.node.closest('dialog[open]');
      let annotationLayer=overlay;
      demo.querySelectorAll('dialog .studio-dialog-overlay').forEach(layer=>{if(layer.parentElement!==topDialog)layer.remove();});
      if(topDialog){
        annotationLayer=topDialog.querySelector('.studio-dialog-overlay');
        if(!annotationLayer){
          annotationLayer=document.createElement('div');annotationLayer.className='studio-dialog-overlay';topDialog.append(annotationLayer);
        }
      }
      if(view==='live'||!m){overlay.replaceChildren();if(annotationLayer!==overlay)annotationLayer.replaceChildren();}
      else {
        if(annotationLayer!==overlay)overlay.replaceChildren();
        const parent=(topDialog||stage).getBoundingClientRect();
        const localBox=point(m.box.left,m.box.top,Math.max(m.box.width,m.axis==='x'?1:3),Math.max(m.box.height,m.axis==='y'?1:3));
        const anchorX=Math.min(Math.max(9,localBox.left-parent.left+localBox.width/2),parent.width-9);
        const pillMargin=Math.min(96,parent.width/2);
        const pillX=Math.min(Math.max(pillMargin,anchorX),parent.width-pillMargin);
        const targetY=localBox.top-parent.top;
        const pillY=targetY>=39?targetY-37:Math.min(parent.height-28,targetY+localBox.height+15);
        const cuts=m.inner&&[m.inner.left-localBox.left,m.inner.top-localBox.top,m.inner.right-localBox.left,m.inner.bottom-localBox.top].map(value=>Math.max(0,value)+'px');
        const shape=cuts?`;--cut-left:${cuts[0]};--cut-top:${cuts[1]};--cut-right:${cuts[2]};--cut-bottom:${cuts[3]}`:'';
        annotationLayer.innerHTML=`<div class="studio-highlight ${m.inner?'has-inner':''}" data-highlight-part="${selected.key}" data-measure-axis="${m.axis}" style="${position(localBox,parent)}${shape}">${m.inner?`<i style="${position(m.inner,localBox)}"></i>`:''}</div>
          <i class="studio-leader" style="left:${anchorX}px;top:${Math.min(targetY,pillY+24)}px;height:${Math.max(4,Math.abs(targetY-pillY-24))}px"></i>
          <span class="studio-caption" style="left:${pillX}px;top:${pillY}px">${h(selected.en.split(' / ')[0])}${(view==='measure'||m.axis)&&m.read?`<b>${h(m.read)}</b>`:''}</span>`;
      }
      const read=measure(active)?.read||'';
      if(read!==lastMeasure){
        lastMeasure=read;
        const target=$('[data-studio-measure]');
        if(target)target.textContent=read;
      }
    }
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(draw);};
    function updatePositions(playMotion=false){
      const v=values();
      const indicator=demo.querySelector('.an-indicator,.an-tab-line');
      const chosen=demo.querySelector('.an-segment:has(:checked),.an-tab[aria-selected=true]');
      if(indicator&&chosen){
        const prior=positionMemory.indicator;
        const row=indicator.parentElement.getBoundingClientRect(), rect=chosen.getBoundingClientRect();
        const target={left:rect.left-row.left-indicator.parentElement.clientLeft,top:rect.top-row.top-indicator.parentElement.clientTop,width:rect.width,height:rect.height};
        positionMemory.indicator=target;
        for(const [name,value] of Object.entries(target))indicator.style.setProperty('--indicator-'+name,value+'px');
        if(prior&&playMotion&&Math.abs(prior.left-target.left)>.1){
          playFor(indicator,'state',{delta:prior.left-target.left,scale:prior.width/target.width});
        }
      }
      const slider=demo.querySelector('.an-slider input');
      if(slider){
        const value=Number(slider.value);
        const previous=positionMemory.slider;
        positionMemory.slider=value;
        const sliderWrap=slider.closest('.an-slider');
        sliderWrap.style.setProperty('--an-current',value+'%');
        sliderWrap.style.setProperty('--an-fill-edge',`calc(${value}% + (${.5-value/100} * (var(--an-thumb-size) + 2 * var(--an-thumb-inset))))`);
        sliderWrap.querySelector('output').textContent=value+'%';
        if(playMotion&&previous!==undefined&&previous!==value){
          const distance=sliderWrap.querySelector('.an-travel').clientWidth;
          playFor(sliderWrap.querySelector('.an-thumb'),'state',{delta:(previous-value)*distance/100});
        }
      }
      const switcher=demo.querySelector('.an-switch-track');
      if(switcher){
        const on=switcher.previousElementSibling.checked;
        const previous=positionMemory.switch;
        positionMemory.switch=on;
        if(playMotion&&previous!==undefined&&previous!==on){
          const distance=Math.max(0,v.switchWidth-v.switchInset*2-v.thumbSize);
          playFor(switcher.querySelector('.an-switch-thumb'),'state',{delta:on?-distance:distance});
        }
      }
      schedule();
    }
    function updateState(){
      const tri=demo.querySelector('[data-an-mixed]');
      if(tri){
        const children=[...demo.querySelectorAll('[data-an-child]')];
        const count=children.filter(input=>input.checked).length;
        tri.indeterminate=count>0&&count<children.length;
        tri.checked=count===children.length;
      }
      updatePositions();
    }
    function syncStyles(){
      const v=values();
      canvas.dataset.studioTheme=activePreset();
      for(const [name,prop] of Object.entries(data.properties)){
        const value=v[name];
        if(prop.type==='select')canvas.dataset[name]=value;
        else canvas.style.setProperty(vars(name),typeof value==='number'?value+prop.unit:value);
      }
      canvas.style.setProperty('--an-surface-override',changed.surfaceColor||'');
      if(changed.surfaceColor){
        const luminance=[1,3,5].map(i=>parseInt(changed.surfaceColor.slice(i,i+2),16)/255).map(c=>c<=.04?c/12.92:((c+.055)/1.055)**2.4);
        canvas.style.setProperty('--an-tint-ink',.2126*luminance[0]+.7152*luminance[1]+.0722*luminance[2]>.179?'#151a2d':'#fff');
      }else canvas.style.removeProperty('--an-tint-ink');
      if(!custom){
        for(const part of parts){
          const node=element(part.selector.split('~')[0]);
          if(!node)continue;
          const supported={radius:'borderRadius',paddingX:'paddingInline',paddingY:'paddingBlock',trackHeight:'blockSize'};
          for(const name of part.controls){
            if(supported[name])node.style[supported[name]]=name in changed?v[name]+'px':'';
          }
        }
      }
      updatePositions();
    }
    const propertiesFor=()=>[...new Set(active.controls)];
    function propertyInput(name){
      const p=data.properties[name], value=values()[name], base=initialValues()[name];
      const input=p.type==='select'?`<select data-studio-prop="${name}" aria-label="${h(p.ko)}">${choiceOptions(p.choices,value)}</select>`
        :p.type==='color'?`<input type="color" data-studio-prop="${name}" aria-label="${h(p.ko)}" value="${value}">`
        :`<div class="studio-number-row"><input type="range" data-studio-prop="${name}" aria-label="${h(p.ko)} 슬라이더" value="${value}" min="${p.min}" max="${p.max}"><label><span class="sr-only">${h(p.ko)} 숫자 입력</span><input type="number" data-studio-prop="${name}" value="${value}" min="${p.min}" max="${p.max}"><span>${h(p.unit)}</span></label></div>`;
      const baseName=p.choices?.find(([id])=>id===base)?.[1]||base;
      return `<section class="studio-property"><header><span><strong>${h(p.ko)}</strong><small lang="en">${h(p.en)}</small></span><button type="button" data-studio-reset="${name}" aria-label="${h(p.ko)} 초기화" ${name in changed?'':'disabled'}>${icon('x')}</button></header>
        ${input}<small class="studio-default">기본값 ${h(baseName)}${h(p.unit)} <b data-studio-override="${name}" ${name in changed?'':'hidden'}>수정됨</b></small><details><summary>이 값의 역할</summary><p>${h(p.description)}</p></details></section>`;
    }
    function updateInspector(){
      const p=active,resolved=measure(p);
      $('[data-studio-term]').innerHTML=`<strong>${h(p.ko)}</strong><small lang="en">${h(p.en)}</small><p>${h(p.description||data.properties[p.controls[0]]?.description||'현재 상태에서 이 구성 요소가 배치되는 영역입니다.')}</p>
        <output data-studio-measure>${h(resolved?.read||'')}</output><button class="u-action" type="button" data-studio-copy="term">용어 복사</button>`;
      const key=p.key;
      if(inspect==='geometry'){
        const applicable=propertiesFor().filter(name=>!shadowKeys.includes(name)&&!glassKeys.includes(name)&&name!=='surfaceColor');
        propArea.innerHTML=applicable.map(propertyInput).join('')||(resolved?'<p>구성 요소의 실제 배치를 확인할 수 있습니다.</p>':'<p>예제의 해당 상태를 열면 캔버스에 표시됩니다.</p>');
      }
      if(inspect==='appearance'){
        const appearance=[...(tintedSurfaces.has(renderingKey)?['surfaceColor']:[]),
          ...(activePreset()==='glass'&&glassSurfaces.has(renderingKey)?glassKeys:[]),...(raisedSurfaces.has(renderingKey)?shadowKeys:[])];
        propArea.innerHTML=`<label class="studio-preset-label">스튜디오 스타일<select data-studio-style>${choiceOptions([['','앱 스타일 따라가기'],...Object.entries(styleChoices)],style)}</select></label><p class="studio-inspector-note">스타일을 바꿔도 직접 수정한 값은 유지됩니다.</p>`
          +appearance.map(propertyInput).join('');
      }
      if(inspect==='motion'){
        const choices=motionChoices(p,renderingKey), motion=allMotions[key]||{key:'default',params:{}};
        const effect=animations[motion.key];
        let detail='';
        if(effect){
          const itemMotion=A.byId.get(effect.id);
          const params=motionParameters(motion.key,itemMotion);
          detail=`<p class="studio-inspector-note">대상 <strong>${h(p.ko)}</strong> · 실행 ${labels[effect.trigger]}</p><div class="studio-motion-values">${params.map(setting=>{
            const value=resolvedMotion(motion)[setting.key];
            const legal=setting.choices||setting.options;
            return `<label>${h(setting.label)}${legal?`<select data-studio-motion-param="${setting.key}">${choiceOptions(legal,value)}</select>`:`<input type="${setting.type||'number'}" data-studio-motion-param="${setting.key}" value="${h(value)}" min="${setting.min??''}" max="${setting.max??''}" step="${setting.step||1}">${h(setting.unit||'')}`}</label>`;
          }).join('')}</div><div class="studio-motion-controls"><button type="button" class="u-action" data-studio-play ${reduced.matches?'disabled':''}>시연 재생</button><a class="u-action" href="#motion/${effect.id}">모션 실험실</a></div>`;
        }
        propArea.innerHTML=`<label class="studio-preset-label">적용 모션<select data-studio-motion>${choiceOptions([['default','기본 동작'],['none','모션 없음'],...choices.map(name=>[name,animations[name].name])],motion.key)}</select></label>${detail}`;
      }
      if(item.id==='CMP-0035'&&inspect==='motion'){
        const timing=window.AtlasUI?.state.tabLesson;
        propArea.insertAdjacentHTML('beforeend',`<p class="studio-inspector-note">선택 표시 비교 실습 · ${h(timing?.variant||'Sliding Pill')} · ${h(timing?.duration||500)}ms</p><a class="studio-link" href="#foundations/tabs">6종 비교와 전환 명세 →</a>`);
      }
      if(inspect==='spec'){
        const spec=specification();
        propArea.innerHTML=`<p>직접 지정한 값 ${Object.keys(spec.overrides).length}개</p><pre data-studio-spec>${h(JSON.stringify(spec,null,2))}</pre><button type="button" class="u-action" data-studio-copy="spec">현재 명세 복사</button>`;
      }
      propArea.insertAdjacentHTML('beforeend','<button type="button" class="studio-reset" data-studio-reset-all>컴포넌트 설정 초기화</button>');
    }
    function select(p,open=true){
      current=null;active=p;lastMeasure=null;
      root.querySelectorAll('[data-studio-part]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.studioPart===p.key)));
      const [first]=p.selector.split('~');
      if(open&&!element(first)&&view!=='live'){
        const details=demo.querySelector(first.replaceAll('[open]',''))?.closest('details');
        if(details)details.open=true;
        const dialog=demo.querySelector('dialog');
        if(p.selector.includes('dialog[open]')&&dialog&&!dialog.open)dialog.show();
        if(!custom&&['alert','toast','skeleton','inline'].includes(renderingKey)){
          demo.querySelector('[data-action=alert],[data-action=toast],[data-action=skeleton],[data-action=edit]')?.click();
        }
        if(renderingKey==='floating-widget'&&p.key==='content')setFloating(true,false);
      }
      updateInspector();schedule();
    }
    function motionParameters(key,motion){
      const baseline=[{key:'duration',label:'재생 시간',value:motion?.duration||260,min:80,max:2400,unit:'ms'},
        {key:'delay',label:'지연',value:0,min:0,max:1000,unit:'ms'},
        {key:'ease',label:'이징',value:'out',choices:[['out','Ease out'],['in','Ease in'],['inout','Ease in-out'],['linear','Linear']]}];
      if(key==='indicator-spring')return [...baseline.slice(0,2),...motion.controls.filter(c=>['stiffness','damping','mass'].includes(c.key))];
      if(key==='comet'||key==='trace')return [...baseline,...(key==='comet'?[{key:'repeat',label:'회전 횟수',value:1,min:1,max:4},
        {key:'tail',label:'꼬리 길이',value:26,min:5,max:90,unit:'%'}]:[]),
        {key:'direction',label:'이동 방향',value:'clockwise',choices:[['clockwise','시계 방향'],['reverse','반시계 방향']]},
        {key:'lightColor',label:'빛 색상',type:'color',value:'#82eeff'},
        {key:'strength',label:'빛 강도',value:85,min:20,max:100,unit:'%'},
        {key:'stroke',label:'빛 두께',value:3,min:1,max:7,unit:'px'},
        {key:'fade',label:'마지막 흐려짐',value:'true',choices:[['true','사용'],['false','사용 안 함']]}];
      if(['glow','pulse','shine'].includes(key))return [...baseline,{key:'lightColor',label:'빛 색상',type:'color',value:'#82eeff'},
        {key:'strength',label:'빛 강도',value:75,min:10,max:100,unit:'%'}];
      if(key==='press')return [...baseline,{key:'scale',label:'눌림 배율',value:.92,min:.65,max:1,step:.01}];
      if(key==='hover-lift')return [...baseline,...(motion?.controls||[]).filter(c=>c.key==='height')];
      if(key==='shared-axis')return [...baseline,{key:'distance',label:'축 이동 거리',value:18,min:5,max:60,unit:'px'}];
      return baseline;
    }
    function resolvedMotion(config){
      const effect=animations[config.key], model=A.byId.get(effect.id), shared=A.motionSettings[effect.id];
      return Object.fromEntries(motionParameters(config.key,model).map(parameter=>[
        parameter.key,config.params?.[parameter.key]??shared?.[parameter.key]??parameter.value,
      ]));
    }
    function startMotion(part,node,config,meta={}){
      if(!node||reduced.matches||typeof node.animate!=='function'||config.key==='none'||config.key==='default')return;
      const model=A.byId.get(animations[config.key].id);
      const options=resolvedMotion(config);
      const duration=options.duration, delay=options.delay, easing=nativeEasings[options.ease]||'ease-out';
      const delta=meta.delta??-18;
      const ring=node.closest('.an-button')?.querySelector('.an-light');
      let frames;
      if(['comet','trace'].includes(config.key)&&ring){
        const width=node.offsetWidth,height=node.offsetHeight, color=options.lightColor;
        const radius=getComputedStyle(node).borderTopLeftRadius;
        ring.innerHTML=`<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true"><rect x="3" y="3" width="${Math.max(1,width-6)}" height="${Math.max(1,height-6)}" rx="${px(radius)}" pathLength="100" fill="none" stroke="${color}" stroke-width="${options.stroke}"/></svg>`;
        ring.className='an-light';ring.style.color=color;
        node=ring.querySelector('rect');
        const direction=options.direction==='reverse'?-1:1, opacity=options.strength/100;
        if(config.key==='comet'){
          const strokeDasharray=`${options.tail} ${100-options.tail}`;
          frames=[{strokeDasharray,strokeDashoffset:0,opacity},{strokeDasharray,strokeDashoffset:-100*direction*options.repeat,opacity,offset:.82},{strokeDasharray,strokeDashoffset:-100*direction*options.repeat,opacity:options.fade==='true'?0:opacity}];
        }
        else frames=[{strokeDasharray:'100 100',strokeDashoffset:100*direction,opacity},{strokeDasharray:'100 100',strokeDashoffset:0,opacity,offset:.81},{strokeDasharray:'100 100',strokeDashoffset:0,opacity:options.fade==='true'?0:opacity}];
      } else if(config.key==='shine'&&ring) {
        ring.replaceChildren();ring.className='an-light an-light-shine';ring.style.setProperty('--light',options.lightColor);
        node=ring;frames=[{translate:'-110% 0',opacity:0},{opacity:options.strength/100,offset:.38},{translate:'110% 0',opacity:0}];
      } else if(['glow','pulse'].includes(config.key)&&ring) {
        ring.replaceChildren();ring.className='an-light';node=ring;
        const light=options.lightColor;
        const halo=config.key==='pulse'?`0 0 0 6px color-mix(in srgb,${light} 50%,transparent),0 0 20px ${light}`:`inset 0 0 9px ${light},0 0 12px ${light}`;
        frames=[{boxShadow:'0 0 0 transparent',opacity:0},{boxShadow:halo,opacity:options.strength/100,offset:.44},{boxShadow:'0 0 0 transparent',opacity:0}];
      } else {
        const mark=node.querySelector?.('path')||node;
        const base=getComputedStyle(node).translate;
        const translate=base==='none'?'0px':base.split(' ')[0];
        const move=offset=>({transform:`translateX(${offset}px)`,translate});
        switch(config.key){
        case 'check-draw':
          node=mark;
          frames=[{strokeDasharray:'25',strokeDashoffset:'25',opacity:.2},{strokeDasharray:'25',strokeDashoffset:'0',opacity:1}];break;
        case 'thumb-slide':
        case 'indicator-slide':
          frames=[{...move(delta),scale:`${meta.scale||1} 1`},{...move(0),scale:'1 1'}];break;
        case 'indicator-spring':
          frames=Array.from({length:26},(_,i)=>move(delta*(1-A.motion.spring(duration*i/25000,{...A.motion.defaults(model),...options}))));break;
        case 'press': frames=[{scale:1},{scale:options.scale,offset:.36},{scale:1}];break;
        case 'hover-lift':frames=[{translate:'0 0'},{translate:`0 -${options.height}px`},{translate:'0 0'}];break;
        case 'focus':frames=[{outlineOffset:'0px',outlineColor:'transparent'},{outlineOffset:values().focusOffset+'px',outlineColor:'var(--an-focus)'}];break;
        case 'fade-out':frames=[{opacity:1},{opacity:.15}];break;
        case 'shared-axis':frames=[{translate:`${meta.open===false?-options.distance:options.distance}px 0`,opacity:.18},{translate:'0 0',opacity:1}];break;
        case 'auto-size':frames=meta.before?[{height:meta.before.height+'px'},{height:node.offsetHeight+'px'}]:[{clipPath:'inset(0 0 45% 0)'},{clipPath:'inset(0)'}];break;
        case 'expand':
          frames=meta.before?[{width:meta.before.width+'px',height:meta.before.height+'px',borderRadius:meta.before.radius},{width:node.offsetWidth+'px',height:node.offsetHeight+'px',borderRadius:getComputedStyle(node).borderRadius}]:[{scale:.83,opacity:.4},{scale:1,opacity:1}];break;
        default:frames=[{opacity:.2},{opacity:1}];
        }
      }
      playing?.cancel();
      playing=node.animate(frames,{duration,delay,easing});
      const started=playing;
      const mark=()=>{if(controller.signal.aborted)return;schedule();if(started.playState==='running')requestAnimationFrame(mark);};
      requestAnimationFrame(mark);
      return started;
    }
    function playFor(node,trigger,meta){
      for(const p of parts){
        const setting=allMotions[p.key];
        const def=animations[setting?.key];
        if(def?.trigger!==trigger)continue;
        const target=element(p.selector.split('~')[0],p.shape==='hit'||p.shape==='focus');
        if(target&&(target===node||node.contains?.(target)||target.contains(node)))startMotion(p,target,setting,meta);
      }
    }
    function selectArea(event){
      if(!selecting||view==='live'||!demo.contains(event.target))return;
      event.preventDefault();event.stopImmediatePropagation();
      const x=event.clientX,y=event.clientY;
      const hits=parts.map(p=>[p,measure(p)]).filter(([p,m])=>m&&x>=m.box.left-2&&x<=m.box.right+2&&y>=m.box.top-2&&y<=m.box.bottom+2
        &&(!m.inner||x<m.inner.left||x>m.inner.right||y<m.inner.top||y>m.inner.bottom)&&p.shape!=='shadow');
      const area=([,m])=>m.box.width*m.box.height;
      hits.sort((a,b)=>area(a)-area(b));
      if(hits.length)select(hits[0][0],false);
    }
    function setFloating(next,animate){
      const wrap=demo.querySelector('.an-float'),trigger=wrap?.querySelector('[data-an-float]');
      if(!wrap||trigger.getAttribute('aria-expanded')===String(next))return;
      const old=wrap.getBoundingClientRect();
      const previous={width:old.width,height:old.height,radius:getComputedStyle(wrap).borderRadius};
      trigger.setAttribute('aria-expanded',String(next));
      wrap.querySelector('.an-float-body').hidden=!next;
      wrap.dataset.expanded=String(next);
      if(!next&&wrap.contains(document.activeElement))trigger.focus();
      if(animate){
        const hasCustom=parts.some(p=>allMotions[p.key]&&allMotions[p.key].key!=='default');
        playFor(wrap,next?'entrance':'exit',{before:previous,open:next});
        playFor(wrap,'state',{before:previous,open:next});
        if(!hasCustom)startMotion(parts[0],wrap,{key:'expand',params:{duration:250}},{before:previous});
      }
      schedule();
    }
    function openContext(next,restore=false){
      const trigger=demo.querySelector('[data-context-open]'),menu=demo.querySelector('[role=menu]');
      trigger.setAttribute('aria-expanded',String(next));menu.hidden=!next;
      if(next)menu.firstElementChild.focus();
      if(restore)trigger.focus();
      schedule();
    }
    demo.addEventListener('click',selectArea,{signal,capture:true});
    demo.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(!button)return;
      playFor(button,'press');
      if(button.matches('[data-an-action]')){
        const status=demo.querySelector('.an-status');
        if(key==='pin-button'){
          button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
        }else status.textContent=key==='back-button'?'이전 화면 이동 예시':'검토 상태가 갱신됐습니다.';
        playFor(button,'success');
      }
      if(button.matches('.an-clear')){
        const field=button.parentElement.querySelector('input');field.value='';field.dispatchEvent(new Event('input',{bubbles:true}));field.focus();
      }
      if(button.matches('[data-an-drawer]')){
        const panel=demo.querySelector('.an-side-panel'), backdrop=demo.querySelector('.an-side-scrim'),trigger=demo.querySelector('[data-an-drawer]');
        const open=panel.hidden;
        panel.hidden=!open;backdrop.hidden=!open;trigger.setAttribute('aria-expanded',String(open));
        (open?panel.querySelector('.an-side-handle'):trigger).focus();schedule();
      }
      if(button.matches('[data-an-float]'))setFloating(button.getAttribute('aria-expanded')!=='true',true);
      if(button.matches('[data-context-open]'))openContext(button.getAttribute('aria-expanded')!=='true');
      if(button.getAttribute('role')==='menuitem'){
        demo.querySelector('.an-status').textContent=button.textContent+' 선택';openContext(false,true);
      }
    },{signal});
    demo.addEventListener('contextmenu',event=>{
      if(!event.target.closest('[data-context-open]'))return;
      event.preventDefault();openContext(true);
    },{signal});
    demo.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&demo.querySelector('.an-side-panel:not([hidden])')){
        demo.querySelector('.an-side-handle').click();return;
      }
      if(!demo.querySelector('.an-context'))return;
      if(event.key==='Escape'){event.preventDefault();openContext(false,true);return;}
      if(event.key==='ContextMenu'||event.shiftKey&&event.key==='F10'){event.preventDefault();openContext(true);return;}
      const buttons=[...demo.querySelectorAll('[role=menuitem]')];
      if(!buttons.includes(event.target)||!['ArrowUp','ArrowDown'].includes(event.key))return;
      event.preventDefault();buttons[(buttons.indexOf(event.target)+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus();
    },{signal});
    demo.addEventListener('input',event=>{
      const node=event.target;
      if(node.matches('[data-an-mixed]')){
        demo.querySelectorAll('[data-an-child]').forEach(control=>{control.checked=node.checked;});
        updateState();
      }
      if(node.matches('[data-an-child]'))updateState();
      if(node.matches('.an-choice input')&&node.checked){
        const mark=node.parentElement.querySelector('.an-checkmark,.an-dot');
        if(mark)playFor(mark,'state');
      }
      if(node.matches('#studio-query')){
        demo.querySelector('output').textContent=node.value.trim()?'입력된 검색어 · '+node.value:'검색어를 입력하세요.';
      }
      if(node.matches('[data-an-pin]'))pinnedMotion=node.checked;
      updatePositions(true);
    },{signal});
    demo.addEventListener('focusin',event=>{playFor(event.target,'focus');schedule();},{signal});
    demo.addEventListener('focusout',event=>{
      if(event.relatedTarget&&demo.contains(event.relatedTarget))return;
      requestAnimationFrame(()=>{
        if(!signal.aborted&&renderingKey==='floating-widget'&&!pinnedMotion&&!demo.contains(document.activeElement))setFloating(false,true);
        schedule();
      });
    },{signal});
    demo.addEventListener('pointerover',event=>{
      const target=event.target.closest('.an-button,.an-tip-trigger,button');
      if(target&&!target.contains(event.relatedTarget))playFor(target,'hover');
    },{signal});
    demo.addEventListener('toggle',schedule,{signal,capture:true});
    demo.addEventListener('close',schedule,{signal,capture:true});
    root.addEventListener('pointermove',event=>{
      const button=event.target.closest('[data-studio-part]');
      if(button){const next=parts.find(part=>part.key===button.dataset.studioPart);if(next!==current){current=next;schedule();}}
    },{signal});
    root.addEventListener('pointerout',event=>{
      const button=event.target.closest('[data-studio-part]');
      if(button&&!button.contains(event.relatedTarget)){current=null;schedule();}
    },{signal});
    root.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(!button||demo.contains(button))return;
      const {studioPart,studioView,studioInspect,studioCopy,studioReset}=button.dataset;
      if(studioPart){select(parts.find(p=>p.key===studioPart));return;}
      if(studioView){
        view=studioView;canvas.dataset.view=view;
        if(view==='live'){selecting=false;$('[data-studio-pick]').checked=false;}
        root.querySelectorAll('[data-studio-view]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===button)));
        schedule();return;
      }
      if(studioInspect){
        inspect=studioInspect;
        root.querySelectorAll('[data-studio-inspect]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===button)));
        updateInspector();return;
      }
      if(studioCopy==='term'){A.copy(active.en.split(' / ')[0]);return;}
      if(studioCopy==='spec'){A.copy(JSON.stringify(specification(),null,2));return;}
      if(studioCopy==='combine'){window.AtlasUI.addStudioSpec(item.id,specification(),button);return;}
      if(studioReset||button.hasAttribute('data-studio-reset-all')){
        if(studioReset)delete changed[studioReset];
        else{changed={};allMotions={};style='';variant=modes[0]?.[0]||'';playing?.cancel();if(modes.length)$('#studio-variant').value=variant;}
        syncStyles();updateInspector();save();studioStatus.textContent='기본값을 복원했습니다.';
        if(studioReset)propArea.querySelector(`[data-studio-prop="${studioReset}"]`)?.focus();
        else propArea.querySelector('[data-studio-reset-all]')?.focus();
        return;
      }
      if(button.hasAttribute('data-studio-play')){
        const setting=allMotions[active.key];
        if(!setting)return;
        const target=measure(active)?.node;
        if(!target){select(active);return;}
        if(['expand','auto-size'].includes(setting.key)){
          setFloating(demo.querySelector('[data-an-float]').getAttribute('aria-expanded')!=='true',true);
        }else startMotion(active,target,setting);
      }
    },{signal});
    function readValue(node,definition){
      if(definition.type!=='range'&&node.type!=='number')return node.value;
      const value=Number(node.value),lo=definition.min,hi=definition.max;
      return Math.max(lo,Math.min(hi,value));
    }
    root.addEventListener('input',event=>{
      const node=event.target, {studioProp}=node.dataset;
      if(!studioProp||node.value===''||node.validity?.badInput)return;
      const prop=data.properties[studioProp], value=readValue(node,prop);
      const initial=initialValues()[studioProp];
      if(value===initial)delete changed[studioProp];else changed[studioProp]=value;
      propArea.querySelectorAll(`[data-studio-prop="${studioProp}"]`).forEach(input=>{if(input!==node||node.type!=='number')input.value=value;});
      propArea.querySelector(`[data-studio-reset="${studioProp}"]`).disabled=!(studioProp in changed);
      propArea.querySelector(`[data-studio-override="${studioProp}"]`).hidden=!(studioProp in changed);
      current=parts.find(p=>p.key===studioProp)||parts.find(p=>p.controls.includes(studioProp))||active;
      syncStyles();save();
    },{signal});
    root.addEventListener('change',event=>{
      const node=event.target;
      if(node.id==='studio-picker'){location.hash=link(node.value);return;}
      if(node.id==='studio-variant'){
        variant=node.value;
        if(renderingKey==='floating-widget')setFloating(variant==='expanded',true);
        if(renderingKey==='tooltip')canvas.dataset.tipVisible=String(variant==='visible');
        syncStyles();updateInspector();save();return;
      }
      if(node.matches('[data-studio-pick]')){
        selecting=node.checked;
        if(selecting&&view==='live')$('[data-studio-view=anatomy]').click();
        return;
      }
      if(node.matches('[data-studio-style]')){style=node.value;syncStyles();updateInspector();$('[data-studio-style]').focus();save();return;}
      if(node.matches('[data-studio-motion]')){
        if(node.value==='default')delete allMotions[active.key];
        else allMotions[active.key]={key:node.value,params:{}};
        updateInspector();$('[data-studio-motion]').focus();save();return;
      }
      if(node.dataset.studioMotionParam){
        const motion=allMotions[active.key];
        const property=motionParameters(motion.key,A.byId.get(animations[motion.key].id)).find(p=>p.key===node.dataset.studioMotionParam);
        if(node.value===''){node.value=resolvedMotion(motion)[property.key];return;}
        (motion.params||={})[property.key]=['select-one','color'].includes(node.type)?node.value:Math.min(property.max,Math.max(property.min,Number(node.value)));
        node.value=motion.params[property.key];save();return;
      }
      if(node.type==='number'&&node.dataset.studioProp)node.value=values()[node.dataset.studioProp];
    },{signal});
    const resize=new ResizeObserver(()=>updatePositions());
    const mutation=new MutationObserver(records=>{
      for(const record of records){
        const target=record.target;
        if(target.closest?.('.studio-dialog-overlay'))continue;
        if(record.type==='childList'&&[...record.addedNodes,...record.removedNodes].every(node=>node.matches?.('.studio-dialog-overlay')))continue;
        if(!custom&&((record.attributeName==='open'&&target.open)||(record.attributeName==='hidden'&&!target.hidden)))playFor(target,'entrance');
        schedule();
      }
    });
    resize.observe(stage);resize.observe(demo);
    mutation.observe(demo,{childList:true,attributes:true,subtree:true,attributeFilter:['hidden','open','aria-pressed','aria-selected','class']});
    window.addEventListener('scroll',schedule,{signal,passive:true});
    reduced.addEventListener('change',()=>{playing?.cancel();if(inspect==='motion')updateInspector();},{signal});
    mountDemo();
    canvas.dataset.tipVisible=String(variant==='visible');
    syncStyles();
    select(active,!!requested);
    return {sync(){if(!style){syncStyles();if(inspect==='appearance'||inspect==='spec')updateInspector();}}, dispose(){
      controller.abort();resize.disconnect();mutation.disconnect();playing?.cancel();cancelAnimationFrame(raf);disposeDemo?.();
    }};
  }
  A.componentStudio={render,link};
})();
