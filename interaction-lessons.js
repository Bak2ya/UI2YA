'use strict';
(() => {
  const A=window.Atlas,F=A.foundations,{range,options}=F;
  F.views.menus=(root,subroute,ctx)=>{
    const choices=['진행 중','검토 중','완료'];
    root.innerHTML=`<section class="df-panel df-stack"><div class="df-line"><h3>계절 소식지</h3><output class="df-current" role="status"></output></div>
      <div class="df-menu-grid">
        <label>값 선택 · Native Select<select name="native">${options(choices)}</select></label>
        <label>검색 후 선택 · Combobox<input role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="df-list" placeholder="예) 검토" autocomplete="off"></label>
        <div><b>명령 실행 · Action Menu</b><button class="u-action" data-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="df-menu">작업 메뉴　⌄</button></div>
      </div>
      <p>선택과 검색은 상태 값을 바꿉니다. 메뉴는 완료 처리나 복제 같은 명령을 실행합니다. 마우스 오른쪽 버튼 또는 Shift + F10으로도 작업 메뉴를 열 수 있습니다.</p>
      <div class="df-controls"><a href="#studio/CMP-0010">선택기 구조</a><a href="#studio/CMP-0011">입력 구조</a><a href="#studio/CMP-1203">문맥 메뉴</a><a href="#item/CMP-0055">명령 팔레트</a></div></section>
      <section class="df-panel df-stack"><h3>구조 검사기 · Menu Anatomy</h3>
        <div class="df-controls">${range('offset','기준점 간격 · Offset',0,28,8,1,'px')}${range('padding','행 안쪽 여백 · Padding',4,18,10,1,'px')}${range('gap','아이콘 간격 · Gap',2,20,10,1,'px')}</div>
        <label>강조할 부분<select name="part">${options([['trigger','트리거 · Trigger'],['row','항목 행 · Item row'],['pad','행 안쪽 여백 · Padding'],['gap','아이콘 간격 · Gap'],['divider','그룹 구분선 · Separator'],['hint','단축키 표기 · Shortcut hint'],['sub','하위 메뉴 · Submenu']])}</select></label>
        <div class="df-anatomy"></div>
        <p>기준점(Anchor)은 트리거의 위·아래 모서리입니다. 아래 공간이 부족하면 위로 열리고 하위 메뉴는 오른쪽 공간에 따라 왼쪽이나 같은 자리에서 열립니다. OS가 그리는 선택 목록의 내부는 조절하지 않습니다.</p><p>↑ ↓로 이동하고 Enter로 실행하세요. 콤보박스의 ✓는 확정한 값, 강조된 행은 현재 후보입니다. 메뉴에서는 →로 하위 메뉴를 열고 ← 또는 Esc로 돌아갑니다.</p></section>
      <div id="df-list" role="listbox" aria-label="상태 후보" class="df-pop" hidden></div>
      <div id="df-menu" role="menu" aria-label="작업 메뉴" class="df-pop" hidden></div>
      <div id="df-sub" role="menu" aria-label="상태 변경" class="df-pop" hidden></div>`;
    const $=s=>root.querySelector(s),box=$('[role=combobox]'),native=$('select'),trigger=$('[data-trigger]'),list=$('#df-list'),menu=$('#df-menu'),sub=$('#df-sub');
    let selected=choices[0],active=-1,matches=[],copies=0;
    const row=(cmd,icon,label,hint='')=>`<button role="menuitem" tabindex="-1" data-cmd="${cmd}" ${cmd==='sub'?'aria-haspopup="menu" aria-expanded="false" aria-controls="df-sub"':''}><i>${icon}</i><span>${label}</span><kbd>${hint}</kbd></button>`;
    menu.innerHTML=`<strong>계절 소식지</strong>${row('done','✓','완료 처리','D')}${row('sub','⇄','상태 변경','›')}<hr role="separator">${row('copy','＋','복제','C')}${row('delete','×','복제본 삭제')}`;
    sub.innerHTML=choices.map((v,i)=>row(i,'·',v)).join('');
    const parent=$('[data-cmd=sub]');
    const buttons=el=>[...el.querySelectorAll('button')];
    function commit(value,message=''){
      selected=value;native.value=box.value=value;
      $('.df-current').textContent=`${selected} · 복제본 ${copies}개 ${message}`;
      $('[data-cmd=delete]').setAttribute('aria-disabled',String(!copies));
    }
    const num=k=>+$('[name='+k+']').value;
    const gap=()=>num('offset');
    const anatomy=()=>({anchor:'trigger edge',offsetPx:gap(),rowPaddingPx:num('padding'),iconGapPx:num('gap'),placement:'flip at viewport boundary',nativePopup:'platform managed'});
    $('.df-anatomy').insertAdjacentHTML('afterend','<div class="df-controls"><button class="u-action" data-copy-menu>메뉴 명세 복사</button><button class="u-action" data-add-menu>조합에 담기</button></div>');
    $('[data-copy-menu]').onclick=()=>A.copy(JSON.stringify(anatomy()));
    $('[data-add-menu]').onclick=e=>ctx.save(ctx.item,anatomy(),e.currentTarget);
    function place(pop,anchor,child=false){
      const r=anchor.getBoundingClientRect(),w=innerWidth,h=innerHeight;
      pop.hidden=false;pop.style.maxHeight=Math.max(80,h-32)+'px';
      let x=r.left,y=r.bottom+gap(),dir='아래';
      if(child){
        x=r.right+4;y=r.top;dir='오른쪽';
        if(x+pop.offsetWidth>w-8){x=r.left-pop.offsetWidth-4;dir='왼쪽'}
        if(x<8){x=r.left;dir='겹쳐 열림'}
        parent.querySelector('kbd').textContent=dir==='왼쪽'?'‹':'›';
      }else{
        const top=document.querySelector('.topbar')?.getBoundingClientRect().bottom||0;
        const above=r.top-Math.max(0,top)-gap()-8,below=h-y-12;
        const up=pop.offsetHeight>below&&above>below;
        pop.style.maxHeight=Math.max(76,up?above:below)+'px';
        if(up){y=r.top-pop.offsetHeight-gap();dir='위'}
      }
      pop.style.left=Math.max(8,Math.min(x,w-pop.offsetWidth-8))+'px';
      pop.style.top=Math.max(8,Math.min(y,h-pop.offsetHeight-8))+'px';
      pop.dataset.direction=dir;
      $('.df-anatomy').textContent=`${child?'하위 메뉴':'팝업'} · ${dir} · ${pop.offsetWidth} × ${pop.offsetHeight}px · 행 ${pop.querySelector('button,[role=option]')?.offsetHeight||0}px`;
    }
    function position(){
      if(!menu.hidden)place(menu,trigger);
      if(!sub.hidden)place(sub,parent,true);
      if(!list.hidden)place(list,box);
    }
    function closeSub(){sub.hidden=true;parent.setAttribute('aria-expanded','false')}
    function close(restore=false){
      const focus=menu.hidden?box:trigger;
      closeSub();list.hidden=menu.hidden=true;
      [box,trigger].forEach(t=>t.setAttribute('aria-expanded','false'));
      box.removeAttribute('aria-activedescendant');box.value=selected;active=-1;
      if(restore)focus.focus({preventScroll:true});
    }
    function openMenu(last=false){
      close();place(menu,trigger);trigger.setAttribute('aria-expanded','true');
      buttons(menu).at(last?-1:0).focus({preventScroll:true});
    }
    function invoke(cmd){
      if(cmd==='sub'){place(sub,parent,true);parent.setAttribute('aria-expanded','true');buttons(sub)[0].focus();return}
      if(cmd==='delete'&&!copies)return;
      if(cmd==='copy')copies++;
      if(cmd==='delete')copies--;
      commit(cmd==='done'?choices[2]:choices[cmd]||selected);close(true);
    }
    function show(query=''){
      matches=choices.filter(x=>x.includes(query));active=-1;
      box.removeAttribute('aria-activedescendant');
      list.innerHTML=matches.map((v,i)=>`<div id="df-opt-${i}" role="option" data-opt="${i}" aria-selected="${selected===v}">${selected===v?'✓ ':'　'}${v}</div>`).join('')||'<div role="option" aria-disabled="true">일치하는 상태가 없습니다.</div>';
      place(list,box);box.setAttribute('aria-expanded','true');
    }
    function update(){
      ctx.state.menuLesson={offset:gap(),padding:num('padding'),gap:num('gap')};
      ctx.save(ctx.item,anatomy());
      for(const k of ['gap','padding'])root.style.setProperty('--menu-'+k,num(k)+'px');
      const part=$('[name=part]').value;
      root.dataset.inspect=part;
      $('.df-anatomy').textContent='작업 메뉴를 열면 실제 위치와 크기가 표시됩니다.';
      position();
    }
    root.querySelectorAll('input[type=range]').forEach(t=>t.oninput=update);
    $('[name=part]').onchange=()=>{update();openMenu();if(root.dataset.inspect==='sub')invoke('sub')};
    native.onchange=()=>commit(native.value);
    trigger.onclick=()=>menu.hidden?openMenu():close(true);
    $('.df-menu-grid').oncontextmenu=e=>{e.preventDefault();openMenu()};
    box.onclick=()=>{box.select();show()};
    box.oninput=()=>show(box.value);
    list.onpointerdown=e=>e.preventDefault();
    list.onclick=e=>{const opt=e.target.closest('[data-opt]');if(opt){commit(matches[opt.dataset.opt]);close(true)}};
    for(const pop of [menu,sub])pop.onclick=e=>{const b=e.target.closest('button');if(b)invoke(b.dataset.cmd)};
    root.addEventListener('keydown',e=>{
      const k=e.key,t=e.target;
      if(k==='F10'&&e.shiftKey&&t.closest('.df-menu-grid')){e.preventDefault();openMenu();return}
      if(k==='Tab'){if(!menu.hidden)trigger.focus();close();return}
      if(k==='Escape'&&(!menu.hidden||!list.hidden)){
        e.preventDefault();e.stopPropagation();
        if(!sub.hidden){closeSub();parent.focus()}else close(true);return;
      }
      if(t===box){
        if(e.isComposing)return;
        if(k==='Enter'&&active>=0){e.preventDefault();commit(matches[active]);close(true)}
        if(!['ArrowUp','ArrowDown'].includes(k))return;
        e.preventDefault();if(list.hidden)show();
        if(!matches.length)return;
        active=active<0?(k==='ArrowUp'?matches.length-1:0):(active+(k==='ArrowUp'?-1:1)+matches.length)%matches.length;
        [...list.children].forEach((el,i)=>el.classList.toggle('active',i===active));
        box.setAttribute('aria-activedescendant',list.children[active].id);
        list.children[active].scrollIntoView({block:'nearest'});return;
      }
      if(t===trigger&&['ArrowUp','ArrowDown'].includes(k)){e.preventDefault();openMenu(k==='ArrowUp');return}
      const pop=t.closest('[role=menu]');if(!pop)return;
      const rows=buttons(pop),i=rows.indexOf(t),n=rows.length;
      const next={ArrowDown:(i+1)%n,ArrowUp:(i+n-1)%n,Home:0,End:n-1}[k];
      if(next!==undefined){e.preventDefault();rows[next].focus()}
      if(k==='ArrowRight'&&t===parent){e.preventDefault();invoke('sub')}
      if(k==='ArrowLeft'&&pop===sub){e.preventDefault();closeSub();parent.focus()}
      if(pop===menu&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&/^[cd]$/i.test(k)){e.preventDefault();invoke(k.toLowerCase()==='c'?'copy':'done')}
    });
    const controller=new AbortController(),opts={signal:controller.signal,capture:true};
    function outside(e){
      if(!list.hidden&&e.target!==box&&!list.contains(e.target))close();
      if(!menu.hidden&&!menu.contains(e.target)&&!sub.contains(e.target)&&e.target!==trigger)close();
    }
    for(const name of ['pointerdown','focusin'])document.addEventListener(name,outside,opts);
    window.addEventListener('scroll',position,opts);window.addEventListener('resize',position,opts);
    for(const k of ['offset','padding','gap']){
      const input=$('[name='+k+']'),value=ctx.state.menuLesson?.[k];
      if(Number.isFinite(value)){input.value=value;input.previousElementSibling.value=input.value+'px'}
    }
    commit(selected);update();return ()=>controller.abort();
  };
  const variants=['Sliding Pill','Liquid Bulge','Floating Notch','Icon Fill','Expanding Label','Bubble Float'];
  const descriptions=['캡슐의 위치를 옮기며 선택 영역을 강조합니다.','바의 윗선을 들어 올립니다. 높이와 너비를 따로 바꿔 보세요.','오목한 홈과 그 위의 점은 서로 다른 높이를 가집니다.','원 안을 채우고 테두리의 잔상을 남깁니다.','선택한 이름과 밑줄이 넓어집니다. 모든 탭의 입력 영역은 그대로입니다.','입자가 사라진 뒤에도 선택 밑줄과 채운 원이 남습니다.'];
  F.views.tabs=(root,sub,ctx)=>{
    const baseMotion=A.byId.get('MOT-0015');
    const labTime=()=>Math.max(150,Math.min(1200,A.motionSettings[baseMotion.id]?.duration||baseMotion.duration||500));
    const settings={variant:variants[0],duration:500,width:76,height:14,lift:12,pieces:6,distance:38,easing:'ease-out',...ctx.state.tabLesson};
    if(!['instant','spring','ease-out'].includes(settings.easing))settings.easing='ease-out';
    if(!variants.includes(settings.variant))settings.variant=variants[0];
    for(const [key,min,max] of [['width',32,135],['lift',0,24],['height',4,24],['pieces',3,12],['duration',150,1200],['distance',15,55]]){
      if(!Number.isFinite(settings[key])||settings[key]<min||settings[key]>max)settings[key]=min;
    }
    const $=s=>root.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)');
    root.innerHTML=`<div class="df-panel df-stack"><div class="df-controls"><label>선택 표시<select name="variant">${options(variants,settings.variant)}</select></label>
      <label>전환 방식<select name="easing">${options([['ease-out','현재 위치에서 감속'],['spring','스프링'],['instant','즉시 전환']],settings.easing)}</select></label>${range('duration','기준 시간',150,1200,settings.duration,10,'ms')}</div>
      <div class="df-controls"><button class="u-action" data-import-time>슬라이딩 인디케이터 시간 가져오기</button><a href="#motion/MOT-0015">모션 실험실에서 조절</a></div>
      <div class="df-motion-scene">${A.controls.tabs('df',['개요','작업','기록'],['이번 주 소식지 · 3개 작업','표지 교정과 본문 검수','어제 · 초안 저장'])}</div>
      <div class="df-controls df-tab-tools"></div><p class="df-explain"></p>
      <div class="df-line"><b>전환 도중 다시 누르기</b><div class="df-controls"><button class="u-action" aria-expanded="false" aria-controls="df-drawer" data-toggle="drawer">드로어</button><button class="u-action" aria-expanded="false" aria-controls="df-widget" data-toggle="widget">위젯</button></div></div>
      <div class="df-retarget"><div id="df-widget" class="df-widget">오늘의 작업 <b>3건</b><span hidden>검토 2 · 완료 1</span></div><div id="df-drawer" aria-hidden="true" class="df-drawer">세부 정보<br>검토 2건</div></div>
      <p class="df-mode"></p><div class="df-controls"><button data-copy-tab class="u-action">전환 명세 복사</button><button class="u-action primary" data-add-tab>조합에 담기</button><a href="#studio/CMP-0035/indicator">탭 구조와 간격 →</a></div></div>
      <p>여섯 영문 이름은 표현을 비교하기 위한 예시 명칭입니다. 여기서는 같은 화면의 콘텐츠 패널을 바꾸는 웹 탭입니다. 주요 목적지를 이동하는 앱 탭 바는 탐색 구조입니다. 웹 페이지 이동에는 링크와 현재 위치 표시를 사용하세요.</p>`;
    const bar=$('[role=tablist]'),tabs=[...bar.children],scene=$('.df-motion-scene');
    tabs.forEach((b,i)=>{
      b.innerHTML=`<i></i><span>${b.textContent}</span>`;
      b.setAttribute('aria-label',b.textContent);
    });
    bar.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"><path/></svg><div class="df-marker" aria-hidden="true"></div>');
    const states={tab:{x:0,to:0},drawer:{x:0,to:0},widget:{x:0,to:0}};
    let frame=0;
    const variant=()=>variants.indexOf(settings.variant);
    function paint(){
      const w=bar.clientWidth,c=w*(states.tab.x+.5)/3,i=variant(),a=Math.min(settings.width/2,w/6-1),y=26,h=i===1?-settings.height:i===2?settings.height:0;
      bar.querySelector('path').setAttribute('d',`M0 ${y} H${c-a} C${c-a*.56} ${y} ${c-a*.6} ${y+h} ${c} ${y+h} S${c+a*.56} ${y} ${c+a} ${y} H${w} V90 H0Z`);
      bar.style.setProperty('--x',c+'px');
      bar.dataset.position=String(states.tab.x);
      bar.style.setProperty('--width',Math.min(w/3-6,settings.width)+'px');
      bar.style.setProperty('--lift',settings.lift+'px');
      $('.df-widget').style.inlineSize=(40+states.widget.x*56)+'%';
      $('.df-widget').style.blockSize=(64+states.widget.x*56)+'px';
      $('.df-drawer').style.transform='translateX('+(100-states.drawer.x*100)+'%)';
    }
    function tick(time){
      frame=0;
      let playing=false;
      for(const s of Object.values(states)){
        if(s.x===s.to)continue;
        const p=reduce.matches||settings.easing==='instant'?1:Math.min(1,Math.max(0,(time-s.start)/settings.duration));
        const t=settings.easing==='spring'?A.motion.spring(p*1000,{mass:1,stiffness:145,damping:15,velocity:0}):1-(1-p)**3;
        s.x=p===1?s.to:s.from+(s.to-s.from)*t;
        playing||=p<1;
      }
      paint();if(playing)frame=requestAnimationFrame(tick);
    }
    function move(key,to){
      const s=states[key];
      Object.assign(s,{from:s.x,start:performance.now(),to});
      cancelAnimationFrame(frame);tick(performance.now());
    }
    function settingsUI(){
      const i=variant();
      scene.dataset.fx=i;
      scene.style.setProperty('--label-time',settings.easing==='instant'?'0ms':settings.duration+'ms');
      $('.df-tab-tools').innerHTML=(i<3?range('width',i?'곡선 너비':'캡슐 너비',32,135,settings.width,1,'px'):'')+
        ([1,2].includes(i)?range('height',i===1?'돌출 높이':'홈 깊이',4,24,settings.height,1,'px'):'')+
        (i===2?range('lift','점 높이',0,24,settings.lift,1,'px'):'')+
        (i===5?range('pieces','입자 수',3,12,settings.pieces)+range('distance','거리',15,55,settings.distance,1,'px'):'');
      $('.df-explain').textContent=descriptions[i];
      $('.df-mode').textContent=(reduce.matches?'시스템 움직임 감소 · 즉시 전환. ':'')+'선택과 펼침 상태는 즉시 갱신합니다. 재선택하면 현재 위치에서 새 곡선으로 출발합니다. 속도까지 이어지지는 않습니다. 스프링은 감쇠 진동을 근사합니다.';
      paint();
    }
    function tabSpec(){
      const i=variant(),{variant:name,duration,easing,width,height,lift,pieces,distance}=settings;
      return {variant:name,component:'CMP-0035',durationMs:duration,easing,
        ...(i<3?{widthPx:width,bounds:'Clamp to tab cell width'}:{}),
        ...([1,2].includes(i)?{heightPx:height}:{}),...(i===2?{liftPx:lift}:{}),
        ...(i===5?{pieces,distancePx:distance}:{}),reducedMotion:'instant',selection:'immediate',retarget:'from current position'};
    }
    function save(b){
      ctx.state.tabLesson={...settings};ctx.save(ctx.item,tabSpec(),b);
    }
    A.controls.bindTabs(scene,i=>{
      move('tab',i);
      scene.querySelectorAll('.df-bubble').forEach(n=>n.remove());
      if(reduce.matches||settings.easing==='instant')return;
      if(variant()===3)tabs[i].querySelector('i').animate([{boxShadow:'0 0 0 0 currentColor'},{boxShadow:'0 0 0 11px transparent'}],settings.duration);
      if(variant()===5)for(let j=0;j<settings.pieces;j++){
        const dot=document.createElement('em');dot.className='df-bubble';dot.setAttribute('aria-hidden','true');tabs[i].append(dot);
        const x=(j/(settings.pieces-1)-.5)*54;
        dot.animate([{transform:'translate(0,0)'},{transform:`translate(${x}px,-${settings.distance-(j%3)*5}px)`,opacity:0}],{duration:settings.duration,fill:'forwards'}).finished.then(()=>dot.remove(),()=>dot.remove());
      }
    });
    root.addEventListener('input',e=>{
      const k=e.target.name;if(!Object.hasOwn(settings,k))return;
      settings[k]=e.target.type==='range'?+e.target.value:e.target.value;
      if(e.target.tagName==='SELECT')settingsUI();
      for(const [name,s] of Object.entries(states))move(name,s.to);
      save();
    });
    root.querySelectorAll('[data-toggle]').forEach(b=>b.onclick=()=>{
      const name=b.dataset.toggle,to=1-states[name].to;
      b.setAttribute('aria-expanded',String(!!to));
      if(name==='widget')$('.df-widget span').hidden=!to;
      else $('.df-drawer').setAttribute('aria-hidden',String(!to));
      move(name,to);
    });
    $('[data-import-time]').onclick=()=>{
      const input=$('[name=duration]');input.value=labTime();
      input.dispatchEvent(new Event('input',{bubbles:true}));
      ctx.notify('적용 시간 '+settings.duration+'ms · 실습 범위 150~1200ms');
    };
    $('[data-copy-tab]').onclick=()=>A.copy(JSON.stringify(tabSpec()));
    $('[data-add-tab]').onclick=e=>save(e.currentTarget);
    function accessibility(){
      if(reduce.matches){
        scene.querySelectorAll('.df-bubble').forEach(n=>n.remove());
        cancelAnimationFrame(frame);tick(performance.now());
      }
      settingsUI();
    }
    const resize=new ResizeObserver(paint);resize.observe(bar);
    settingsUI();reduce.addEventListener('change',accessibility);
    return ()=>{cancelAnimationFrame(frame);resize.disconnect();reduce.removeEventListener('change',accessibility)};
  };
  F.views.micro=root=>{
    const $=s=>root.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let rows=[['표지 디자인',32],['문장 검토',18],['시안 공유',49]],undo=[],sort='none',drag=null,frame;
    root.innerHTML=`<section class="df-panel df-stack"><div class="df-line"><h3>오늘의 프로젝트</h3><button class="u-action" data-undo disabled>실행 취소</button></div>
      <table class="df-table"><thead><tr><th scope="col">작업</th><th scope="col" aria-sort="none"><button class="u-action" data-sort>진행률 ↕</button></th><th scope="col">이동 · 삭제</th></tr></thead><tbody></tbody></table>
      <div role="status" class="df-toast">행을 끌거나 이동 버튼으로 순서를 바꾸세요.</div>
      <p>FLIP은 위치가 바뀌기 전후의 차이만큼 반대로 옮겼다가 새 자리로 움직입니다. 실행 취소는 정렬 상태와 삭제된 행도 복구합니다.</p></section>
      <section class="df-light df-panel df-stack"><div class="df-line"><h3>포인터 조명과 자석 버튼</h3><button class="df-morph" aria-expanded="false" aria-label="도구 열기" aria-controls="df-tools"><i></i><i></i><i></i></button></div>
      <div id="df-tools" hidden>세 줄이 닫기 기호로 바뀌었습니다. 같은 버튼으로 닫을 수 있습니다.</div>
      <div class="df-line"><div class="df-count">1,111</div><button class="df-magnet"><span>수치 변경</span></button></div>
      <div class="df-controls"><button class="u-action df-expand" aria-expanded="false">자세히</button><button class="u-action" data-axis="-1">이전</button><button class="u-action" data-axis="1">다음</button></div>
      <div class="df-slide" aria-live="polite"></div>
      <p>조명은 포인터 위치를 따릅니다. 안내 영역을 오려 보이는 Spotlight와 구분됩니다. 자석 버튼 안쪽만 움직이며 점선으로 표시한 입력 영역은 고정됩니다.</p></section>
      <a href="#foundations/type">비례 숫자와 고정 폭 숫자 비교 →</a>`;
    const body=$('tbody'),note=$('.df-toast');
    function draw(old=new Map()){
      $('[data-undo]').disabled=!undo.length;
      $('[aria-sort]').setAttribute('aria-sort',sort);
      $('[data-sort]').textContent='진행률 '+({ascending:'↑',descending:'↓',none:'↕'})[sort];
      body.innerHTML=rows.map(([name,value],i)=>`<tr draggable="true" data-row="${name}"><th scope="row">${name}</th><td>${value}%</td><td>${['↑','↓','×'].map((s,j)=>`<button class="u-action" aria-label="${name} ${['위로','아래로','삭제'][j]}" data-op="${j}" ${(!j&&!i||j===1&&i===rows.length-1)?'disabled':''}>${s}</button>`).join('')}</td></tr>`).join('')||'<tr><td colspan="3">작업이 없습니다. 실행 취소로 복구할 수 있습니다.</td></tr>';
      if(!reduce.matches)for(const row of body.rows){
        const y=old.get(row.dataset.row);
        row.animate(y==null?[{opacity:0},{opacity:1}]:[{transform:'translateY('+(y-row.getBoundingClientRect().top)+'px)'},{transform:'none'}],{duration:260,easing:'ease-out'});
      }
    }
    function change(action,i,to){
      if(!reduce.matches)note.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],180);
      const old=new Map([...body.rows].map(r=>[r.dataset.row,r.getBoundingClientRect().top]));
      const name=rows[i]?.[0];
      if(action==='undo'){
        ({rows,sort}=undo.pop());note.textContent='이전 목록과 정렬 상태를 복구했습니다.';
      }else{
        undo.push({rows:[...rows],sort});
        if(action==='sort'){
          sort=sort==='ascending'?'descending':'ascending';rows.sort((a,b)=>(a[1]-b[1])*(sort==='ascending'?1:-1));
          note.textContent=sort==='ascending'?'진행률 오름차순':'진행률 내림차순';
        }else if(action==='delete'){rows.splice(i,1);note.textContent=name+' 삭제 · 실행 취소로 복구할 수 있습니다.'}
        else{sort='none';rows.splice(to,0,rows.splice(i,1)[0]);note.textContent=name+' · '+(to+1)+'번째로 이동했습니다.'}
      }
      draw(old);
      if(action==='move'||action==='delete'){
        const row=body.rows[Math.min(to??i,rows.length-1)];
        (row?.querySelector('button:not(:disabled)')||$('[data-undo]')).focus();
      }else if(action==='undo'&&!undo.length)$('[data-sort]').focus();
    }
    $('[data-undo]').onclick=()=>change('undo');
    $('[data-sort]').onclick=()=>change('sort');
    body.onclick=e=>{
      const op=e.target.dataset.op;if(op==null)return;
      const i=e.target.closest('tr').sectionRowIndex;
      if(op==='2')change('delete',i);else change('move',i,i+(op==='0'?-1:1));
    };
    body.ondragstart=e=>{drag=e.target.closest('tr').sectionRowIndex;e.dataTransfer.setData('text/plain',String(drag))};
    body.ondragover=e=>{
      if(drag===null)return;e.preventDefault();
      const row=e.target.closest('tr');for(const r of body.rows)delete r.dataset.drop;
      if(row&&row.sectionRowIndex!==drag)row.dataset.drop=row.sectionRowIndex>drag?'below':'above';
    };
    body.ondragend=()=>{drag=null;for(const r of body.rows)delete r.dataset.drop};
    body.ondrop=e=>{
      if(drag===null)return;e.preventDefault();const target=e.target.closest('tr')?.sectionRowIndex;
      if(target!=null&&target!==drag)change('move',drag,target);body.ondragend();
    };
    const light=$('.df-light'),magnet=$('.df-magnet'),count=$('.df-count');
    light.onpointermove=e=>{
      if(e.pointerType==='touch'||reduce.matches)return;
      const r=light.getBoundingClientRect(),m=magnet.getBoundingClientRect();
      light.style.setProperty('--pos',(e.clientX-r.left)+'px '+(e.clientY-r.top)+'px');
      const x=e.clientX-m.x-m.width/2,y=e.clientY-m.y-m.height/2;
      magnet.firstChild.style.transform=Math.hypot(x,y)<88?`translate(${x*.11}px,${y*.11}px)`:'';
    };
    light.onpointerleave=()=>{magnet.firstChild.style.transform='';light.style.removeProperty('--pos')};
    let high=false,index=0;
    magnet.onclick=()=>{
      const from=Number(count.textContent.replaceAll(',','')),start=performance.now(),to=(high=!high)?10000:1111;
      cancelAnimationFrame(frame);
      function run(t){
        const p=reduce.matches?1:Math.min(1,(t-start)/450);
        count.textContent=Math.round(from+(to-from)*(1-(1-p)**3)).toLocaleString('en-US');
        if(p<1)frame=requestAnimationFrame(run);
      }
      run(start);
    };
    const morph=$('.df-morph');
    morph.onclick=()=>{
      const open=$('#df-tools').hidden;$('#df-tools').hidden=!open;
      morph.setAttribute('aria-expanded',open);morph.setAttribute('aria-label',open?'도구 닫기':'도구 열기');
    };
    const expand=$('.df-expand');
    expand.onclick=()=>{
      const open=expand.getAttribute('aria-expanded')!=='true';
      expand.setAttribute('aria-expanded',open);expand.textContent=open?'설명 접기':'자세히';slide(0);
    };
    function slide(dir){
      const el=$('.df-slide');
      index=(index+dir+3)%3;
      el.textContent=['01 · 눌림','02 · 폭 확장','03 · 공유 축'][index]+(expand.getAttribute('aria-expanded')==='true'?' — '+['누르는 동안 버튼 표면이 작아집니다.','자세히 버튼의 너비가 바뀝니다.','이전과 다음의 진입 방향이 다릅니다.'][index]:'');
      if(dir&&!reduce.matches)el.animate([{transform:'translateX('+dir*20+'px)',opacity:.1},{transform:'none',opacity:1}],250);
    }
    root.querySelectorAll('[data-axis]').forEach(b=>b.onclick=()=>slide(+b.dataset.axis));
    slide(0);draw();return ()=>cancelAnimationFrame(frame);
  };
})();
