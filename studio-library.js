'use strict';
(() => {
  const A=window.Atlas;
  const skillsData=[
    ['Impeccable','디자인 방향을 정하고 시각적 문제를 점검하며, 글자·레이아웃·모션·문구를 다듬는 도구입니다.','Claude Code, Codex CLI, Cursor, GitHub Copilot 등','Apache-2.0','시안의 시각 언어를 정하거나 배포 전 디자인을 검토할 때','https://github.com/pbakaus/impeccable'],
    ['Taste Skill','참고 이미지에서 조형 원칙을 찾고, 브라우저에서 조판과 화면 구성의 일관성을 점검합니다.','Claude Code, Codex','MIT','새 화면을 처음 만들거나 시각 방향을 정해 다시 설계할 때','https://github.com/Leonxlnx/taste-skill'],
    ['unslop','기존 화면에서 반복적인 장식과 어색한 간격을 찾아 제품의 목적에 맞춰 정리합니다.','Claude Code, Codex, Google Antigravity','CC BY 4.0','이미 동작하는 화면의 색·타이포그래피·레이아웃을 다듬을 때','https://github.com/heydamir/unslop'],
    ['UI Skills','디자인 엔지니어링에 필요한 스킬을 주제에 따라 찾을 수 있는 카탈로그입니다.','CLI·MCP 연결 지원. 개별 스킬의 호환 환경 확인','카탈로그 MIT · 개별 스킬은 원본 조건 적용','접근성, 모션, UI 점검처럼 한 가지 문제에 맞는 스킬을 찾을 때','https://www.ui-skills.com/'],
    ['Interface Design','앱의 간격·색·깊이 같은 결정을 기록하고 이후 화면에서도 일관되게 적용하도록 돕습니다.','Claude Code, Codex','MIT','대시보드나 업무 앱의 기존 디자인 결정을 장기간 유지할 때','https://github.com/Dammyjay93/interface-design'],
  ];
  skillsData.push(
    ['Hallmark','기존 브랜드 자료와 화면을 토대로 시각 방향을 잡고 반복되는 장식을 점검합니다.','Claude Code, Cursor, Codex','MIT','재설계 전에 유지할 시각 언어를 고를 때','https://github.com/Nutlope/hallmark'],
    ['Anthropic frontend-design','제품의 용도에 맞는 글꼴, 색, 구성과 구현 방향을 제시합니다.','Claude Code · Claude 스킬','Apache-2.0 · 해당 폴더','첫 화면의 구성을 구현할 때','https://github.com/anthropics/skills/tree/main/skills/frontend-design'],
    ['UI UX Pro Max','배색과 글꼴 조합, 인터페이스 패턴을 검색해 시스템을 구성하도록 돕습니다.','Claude Code, Codex, Cursor 등','MIT','작업에 맞는 스타일과 토큰을 고를 때','https://github.com/nextlevelbuilder/ui-ux-pro-max-skill'],
    ['Emil Design Engineering','피드백의 이유와 빈도에 맞춰 이징과 지속 시간을 검토합니다.','Claude Code, Codex, Cursor','MIT','반복 입력과 전환의 감각을 조정할 때','https://github.com/emilkowalski/skills'],
    ['Vercel Web Design Guidelines','포커스, 폼, 모션과 접근성을 웹 인터페이스 지침에 따라 검토합니다.','Agent Skills · 웹 UI 코드 검토','저장소 README에 MIT 표기 · 링크만 제공','배포 전 키보드와 상태 표시를 검수할 때','https://vercel.com/design/guidelines']
  );
  const tools=[
    ['Archify','시스템 구조와 데이터 흐름을 인터랙티브 HTML 도식으로 표현합니다.','Claude Code, Codex, Cursor 등','Apache-2.0 · 이전 배포분은 해당 MIT 조건 확인','화면 사이의 흐름을 정리할 때','https://github.com/tt-a1i/archify'],
    ['Next AI Draw.io','대화로 편집 가능한 draw.io 도식을 만듭니다.','웹, 데스크톱, MCP','Apache-2.0','사용자 여정과 분기 경로를 그릴 때','https://github.com/DayuanJiang/next-ai-draw-io'],
    ['구이장 PPT 스킬','웹 발표 자료의 조판과 정보 위계를 구성합니다.','Claude Code, Codex','AGPL-3.0','발표용 제목과 칼럼을 배치할 때','https://github.com/op7418/guizang-ppt-skill']
  ];
  const desktopData=[
    ['widget','플로팅 위젯','Floating Widget','작은 트리거와 확장 작업 영역을 같은 표면에 놓습니다.','웹 작업공간에서 열고 닫으며 비교할 수 있습니다.'],
    ['topmost','항상 위에','Always on Top','다른 앱 창보다 앞선 창 레벨에 배치합니다.','Windows의 HWND_TOPMOST, macOS의 NSWindow.Level처럼 운영체제의 창 순서 기능이 필요합니다.'],
    ['drag','끌어서 이동','Draggable Window','손잡이를 드래그해 현재 창을 옮깁니다.','웹 예제에서는 작업공간 안에서만 이동합니다. 손잡이에 초점을 두고 방향키를 눌러도 됩니다.'],
    ['collapse','자동 접힘','Auto-collapse','포커스가 떠날 때 보조 화면을 닫는 동작입니다.','플로팅 위젯 내부 조작을 마치고 초점을 옮기면 접힙니다. 고정을 켜면 열어 둡니다.'],
    ['snap','가장자리 정렬','Edge Snapping','놓은 위치가 경계 근처일 때 가장자리에 맞춥니다.','웹 예제에서는 미리보기 경계에 맞춥니다. Windows Snap Layouts의 운영체제 배치와 범위가 다릅니다.'],
    ['tray','시스템 트레이','System Tray','앱 상태나 빠른 동작을 운영체제 메뉴에 둡니다.','Windows 알림 영역은 Shell_NotifyIcon, macOS 메뉴 막대는 NSStatusItem이 담당합니다.'],
    ['hotkey','전역 단축키','Global Hotkey','현재 앱에 초점이 없어도 앱 동작을 요청하는 단축키입니다.','Windows의 RegisterHotKey 같은 네이티브 기능이 필요합니다. 이 실습의 키 입력은 페이지에 초점이 있을 때 작동합니다.'],
    ['activation','창 활성화','Window Activation','사용자가 작업할 창을 선택해 입력 초점을 전달합니다.','웹에서 활성 보기를 선택하고 초점을 이동할 수 있습니다. 운영체제 창 전면 전환에는 별도 규칙이 적용됩니다.'],
    ['focus','초점 관리','Focus Management','화면을 열고 닫을 때 키보드 초점이 갈 위치를 지정합니다.','선택 패널을 닫으면 열기 버튼으로 초점을 돌려줍니다.'],
    ['restore','상태 복원','State Restoration','이전에 작업한 위치와 상태를 다음 방문 때 복구합니다.','미리보기 작업공간의 위치와 펼침 상태를 이 브라우저에 저장합니다.'],
  ];
  const lessons=[
    ['0080','comet','혜성 테두리','Comet Border Animation','짧은 빛과 꼬리가 외곽 경로를 따라 이동합니다. 설명용 이름이며 단일 표준 효과명은 아닙니다.','테두리를 따라 빛이 도는 효과,혜성,stroke dasharray,motion path,conic gradient','border'],
    ['0081','glow','테두리 글로우','Animated Border Glow','테두리 전체에 빛이 퍼졌다가 약해집니다. 빛의 중심은 경로를 돌지 않습니다.','빛나는 테두리,glow effect','border'],
    ['0082','pulse','빛의 맥동','Glow Pulse','빛의 강도가 짧게 커졌다가 돌아옵니다. 완료 피드백의 예입니다.','광량,glow pulse','border'],
    ['0083','shine','광택 스윕','Shine Sweep','빛 띠가 버튼의 표면을 가로질러 지나갑니다.','반사광,shine,css mask','border'],
    ['0084','trace','테두리 그리기','Border Trace','외곽선이 시작점부터 점차 드러나며 경로를 완성합니다.','stroke dashoffset,svg stroke animation','border'],
    ['0085','expand','컨테이너 전환','Container Transform','작은 트리거에서 세부 화면으로 이어지는 동안 너비, 높이, 모서리와 내용을 바꿉니다.','작은 아이콘이 큰 창으로 변하는 효과,animated resize,auto sizing transition,auto-collapse,shared axis','content'],
    ['0086','axis','공유 축 전환','Shared Axis','새 장면의 내용이 이동 방향을 이어받아 같은 흐름의 다음 보기임을 보여줍니다.','shared axis,같은 축 전환','content'],
    ['0087','auto-size','콘텐츠 높이 전환','Auto-sizing Transition','내용이 추가되기 전후의 높이를 실측해 두 높이 사이를 전환합니다.','animated resize,auto-sizing,height auto','container'],
  ];
  const routes=new Map();
  for(const [n,key,ko,en,definition,aliases,part] of lessons){
    const isLayout=['expand','axis','auto-size'].includes(key);
    const id='MOT-'+n, component=isLayout?'CMP-1201':'CMP-0029';
    const preset={duration:isLayout?380:950,distance:24};
    A.motions.push({id,key:'studio-'+key,ko,en,kind:'motion',group:'확장 표현',definition,
      aliases:aliases.split(','),related:[component,...(isLayout?['MOT-0028','MOT-0013','MOT-0029']:[])],
      sources:isLayout?['views','mdnMotion']:['cssMotionPath','svgPainting'],difficulty:'중급',rights:'일반 기법 · 자체 구현',
      implementation:'실습 가능',studioDemo:true,duration:preset.duration,controls:[]});
    routes.set(id,{key,component,part,...preset});
  }
  A.sources.cssMotionPath={name:'W3C · CSS Motion Path',url:'https://www.w3.org/TR/motion-1/',tag:'컴포넌트 스튜디오',scope:'경로에 대한 거리와 방향의 정의',license:'문서 참고'};
  A.sources.svgPainting={name:'W3C · SVG 2 Painting',url:'https://www.w3.org/TR/SVG2/painting.html#StrokeDasharrayProperty',tag:'컴포넌트 스튜디오',scope:'SVG 경로의 대시 배열·오프셋',license:'문서 참고'};
  function skillMatches(query){
    const clean=s=>s.toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
    const q=clean(query);
    if(q.length<2)return '';
    const links=[...skillsData,...tools].map(([name],i)=>clean(name).includes(q)||q.includes(clean(name))||['디자인스킬','ai스킬'].includes(q)?`<a class="u-action" href="#skills/${i}">${name}</a>`:'').join('');
    return links?`<section class="studio-search-results"><h2>스킬과 참고 도구</h2><div>${links}</div></section>`:'';
  }
  function skills(root,index){
    const h=A.html;
    const guide=root.querySelector('.design-skill-grid');
    const stages=['검수','방향','검수','검수','시스템','방향','구현','시스템','동작','검수','도식','도식','발표'];
    const targets=['space','style','space','menus','color','style','type','color','tabs','choice','space','choice','style'];
    const row=([name,summary,platform,license,use,url],i)=>`<article class="skill-line" data-stage="${stages[i]}">
      <div><small>${stages[i]}</small><h3>${h(name)}</h3>${A.foundations.external('공식 자료',url)}
      ${i===9?A.foundations.external('스킬','https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines'):''}</div>
      <div><b>${use}</b><p>${summary}</p><small>${platform} · ${license}</small></div>
      <a href="#foundations/${targets[i]}">${A.foundations.items.find(x=>x.key===targets[i]).ko} →</a></article>`;
    guide.insertAdjacentHTML('beforebegin',`<section class="studio-skill-library" aria-labelledby="studio-skills-heading">
      <div class="df-line"><h2 id="studio-skills-heading">공식 스킬 프로젝트</h2><label>작업 단계 <select aria-label="작업 단계">${A.foundations.options(['전체','방향','시스템','구현','동작','검수'])}</select></label></div>
      <p>2026-12-13 공식 자료 확인 · 외부 스킬은 설치하거나 실행하지 않습니다. 아래에서 UI2YA가 작성한 지시문을 복사할 수 있습니다.</p>
      ${skillsData.map(row).join('')}</section><section class="skill-tools"><h2>도식과 발표 참고 도구</h2>${tools.map((v,i)=>row(v,i+10)).join('')}</section><h2>UI2YA 복사 예제</h2>`);
    const section=root.querySelector('.studio-skill-library');
    const match=root.querySelectorAll('.skill-line')[index];
    if(match?.classList){
      match.classList.add('df-match');
      requestAnimationFrame(()=>{if(match.isConnected)match.scrollIntoView({block:'center'})});
    }
    section.querySelector('select').onchange=e=>section.querySelectorAll('article').forEach(a=>a.hidden=e.target.value!=='전체'&&e.target.value!==a.dataset.stage);
  }
  function desktopMatches(query){
    const normalize=value=>value.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
    const term=normalize(query);
    if(term.length<3)return '';
    const links=desktopData.filter(([,ko,en])=>normalize(ko).includes(term)||normalize(en).includes(term))
      .map(([id,ko,en])=>`<a class="u-action" href="#desktop/${id}">${ko}<small>${en}</small></a>`);
    return links.length?`<section class="studio-search-results"><h2>데스크톱 인터랙션</h2><div>${links.join('')}</div></section>`:'';
  }
  function desktop(root,initial){
    root.innerHTML=`<section class="desktop-lab"><div class="studio-header"><div><a href="#catalog/pattern">UX 패턴</a><h1>데스크톱 인터랙션</h1><p>웹 미리보기의 작업공간 안에서 창의 위치, 상태, 키보드 초점을 살펴보세요.</p></div><a class="u-action" href="#studio/CMP-1201">플로팅 위젯 스튜디오</a></div>
      <div class="desktop-lab-grid"><div class="desktop-preview"><div class="desktop-scene"><div class="desktop-toolbar">작업공간 <button type="button" data-desktop-launch>위젯 보기</button></div><div class="desktop-window" hidden><div><button type="button" class="desktop-grip" aria-label="이동 손잡이. 방향키로 이동">빠른 작업 · 이동</button><button type="button" data-desktop-close aria-label="위젯 닫기">×</button></div><div><label><input type="checkbox" data-desktop-pin> 초점이 떠나도 열어 두기</label><p>위치를 옮기고 가장자리 가까이 놓아 보세요.</p></div></div></div><p data-desktop-status role="status"></p></div>
      <div class="desktop-terms">${desktopData.map(([id,ko,en,overview,note])=>`<details id="desktop-${id}" ${id===initial?'open':''}><summary><strong>${ko}</strong><small>${en}</small></summary><p>${overview} ${note}</p></details>`).join('')}</div></div>
      <p class="studio-references"><a href="https://developer.apple.com/documentation/appkit/nswindow" target="_blank" rel="noopener">Apple AppKit 창</a> · <a href="https://developer.apple.com/documentation/appkit/nsstatusitem" target="_blank" rel="noopener">macOS 메뉴 막대</a> · <a href="https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-setwindowpos" target="_blank" rel="noopener">Windows 창 위치</a> · <a href="https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-registerhotkey" target="_blank" rel="noopener">Windows 전역 단축키</a></p></section>`;
    const scene=root.querySelector('.desktop-scene'), widget=root.querySelector('.desktop-window');
    const opener=root.querySelector('[data-desktop-launch]'), grip=root.querySelector('.desktop-grip'), check=root.querySelector('[data-desktop-pin]');
    const status=root.querySelector('[data-desktop-status]');
    const data=window.AtlasUI.state;
    const restored=data.desktopLab||{};
    let position={x:restored.x??.43,y:restored.y??.45}, drag;
    check.checked=!!restored.pinned;
    function bounds(){return {x:Math.max(0,scene.clientWidth-widget.offsetWidth-12),y:Math.max(0,scene.clientHeight-widget.offsetHeight-43)};}
    function paint(){
      const max=bounds();
      widget.style.left=6+position.x*max.x+'px';widget.style.top=37+position.y*max.y+'px';
    }
    const save=()=>{data.desktopLab={...position,open:!widget.hidden,pinned:check.checked};window.AtlasUI.store();};
    function toggle(open,focus=true){
      widget.hidden=!open;opener.setAttribute('aria-expanded',String(open));paint();save();
      if(focus)(open?grip:opener).focus();
      status.textContent=open?'위젯이 열렸습니다.':'위젯이 접혔습니다.';
    }
    function move(x,y,snap=false){
      const max=bounds();
      const clamp=(value,max)=>Math.max(0,Math.min(max,value));
      const edge=(value,max)=>value<18?0:value>max-18?max:value;
      position={x:(snap?edge(clamp(x,max.x),max.x):clamp(x,max.x))/(max.x||1),
        y:(snap?edge(clamp(y,max.y),max.y):clamp(y,max.y))/(max.y||1)};
      paint();
    }
    opener.addEventListener('click',()=>toggle(widget.hidden));
    root.querySelector('[data-desktop-close]').addEventListener('click',()=>toggle(false));
    check.addEventListener('change',save);
    widget.addEventListener('focusout',event=>{
      if(event.relatedTarget&&(widget.contains(event.relatedTarget)||event.relatedTarget===opener))return;
      requestAnimationFrame(()=>{
        if(widget.isConnected&&!widget.hidden&&!check.checked&&!widget.contains(document.activeElement)&&document.activeElement!==opener&&!drag)toggle(false,false);
      });
    });
    grip.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      drag={x:event.clientX,y:event.clientY,left:position.x*bounds().x,top:position.y*bounds().y};
      grip.setPointerCapture(event.pointerId);
    });
    grip.addEventListener('pointermove',event=>{if(drag)move(drag.left+event.clientX-drag.x,drag.top+event.clientY-drag.y);});
    for(const event of ['pointerup','pointercancel'])grip.addEventListener(event,()=>{
      if(!drag)return;
      move(position.x*bounds().x,position.y*bounds().y,true);drag=null;save();
    });
    grip.addEventListener('keydown',event=>{
      const delta={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[event.key];
      if(!delta)return;
      event.preventDefault();move(position.x*bounds().x+delta[0],position.y*bounds().y+delta[1]);save();
    });
    widget.addEventListener('keydown',event=>{if(event.key==='Escape')toggle(false);});
    if(restored.open)toggle(true,false);else opener.setAttribute('aria-expanded','false');
    const resize=new ResizeObserver(()=>{if(!widget.hidden)paint();});
    resize.observe(scene);
    return ()=>resize.disconnect();
  }
  function mountMotion(root,item){
    const h=A.html, plan=routes.get(item.id);
    root.innerHTML=`<div class="studio-motion-lab"><div class="studio-motion-stage"><button type="button" class="studio-motion-sample" data-motion-lab-play>시연 재생<i aria-hidden="true"></i></button></div><div class="studio-head-actions"><button type="button" class="u-action" data-motion-lab-play>다시 재생</button><a class="u-action" href="#studio/${plan.component}/${plan.part}">구성 요소에 적용하기</a></div><p>${h(item.definition)}</p></div>`;
    const sample=root.querySelector('.studio-motion-sample'), inner=sample.querySelector('i');
    let anim;
    function play(){
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      anim?.cancel();inner.replaceChildren();inner.className='';
      const timing={duration:plan.duration,easing:'ease-in-out'};
      if(['comet','trace'].includes(plan.key)){
        inner.innerHTML='<svg viewBox="0 0 160 62" preserveAspectRatio="none"><rect x="3" y="3" width="154" height="56" rx="13" pathLength="100" fill="none" stroke="#8beeff" stroke-width="3"/></svg>';
        const line=inner.querySelector('rect');
        anim=line.animate(plan.key==='comet'?[{strokeDasharray:'24 100',strokeDashoffset:0},{strokeDasharray:'24 100',strokeDashoffset:-100}]:[{strokeDasharray:'100 100',strokeDashoffset:100},{strokeDasharray:'100 100',strokeDashoffset:0}],timing);
      }else if(plan.key==='shine'){
        inner.className='lab-shine';anim=inner.animate([{translate:'-110% 0',opacity:0},{opacity:.75},{translate:'110% 0',opacity:0}],timing);
      }else if(plan.key==='axis'){
        sample.textContent=sample.dataset.step==='2'?'1단계 · 개요':'2단계 · 작업';sample.dataset.step=sample.dataset.step==='2'?'1':'2';sample.append(inner);
        anim=sample.animate([{translate:sample.dataset.step==='2'?'24px 0':'-24px 0',opacity:.2},{translate:'0 0',opacity:1}],timing);
      }else if(plan.key==='expand'||plan.key==='auto-size'){
        const open=sample.hasAttribute('data-expanded'), before=sample.getBoundingClientRect();
        sample.toggleAttribute('data-expanded',!open);
        sample.dataset.heightOnly=String(plan.key==='auto-size');
        const after=sample.getBoundingClientRect();
        anim=sample.animate([{width:before.width+'px',height:before.height+'px',borderRadius:open?'13px':'25px'},{width:after.width+'px',height:after.height+'px',borderRadius:open?'25px':'13px'}],timing);
      }else{
        anim=inner.animate([{boxShadow:'0 0 0 transparent'},{boxShadow:plan.key==='glow'?'inset 0 0 18px #8beeff,0 0 20px #62bbf1':'0 0 0 7px #8beeff85,0 0 23px #8beeff',offset:.42},{boxShadow:'0 0 0 transparent'}],timing);
      }
    }
    root.querySelectorAll('[data-motion-lab-play]').forEach(button=>button.addEventListener('click',play));
    return ()=>anim?.cancel();
  }
  A.studioLibrary={skills,skillMatches,desktop,desktopMatches,mountMotion,route:id=>routes.get(id)};
})();
