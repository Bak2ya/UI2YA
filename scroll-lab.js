'use strict';
(() => {
  const A = window.Atlas;
  const group = '스크롤·스토리텔링';
  const range = (key, label, value, min, max, step, unit) => ({key, label, value, min, max, step, unit});
  const choice = (key, label, value, choices) => ({key, label, value, choices});
  const distance = range('scrollRangePx', '스크롤 구간', 620, 240, 1260, 20, 'px');
  const direction = choice('direction', '이동 방향', 'up', [['up','위로'],['down','아래로']]);
  const travel = range('travelPx', '이동 거리', 80, 20, 160, 5, 'px');
  const speed = (key,label,value) => range(key,label,value,0,1.6,.05,'×');
  const depth = range('depth', '레이어 깊이', 1, .3, 1.5, .05, '×');
  const rotation = range('rotationDeg', '회전 범위', 150, 30, 360, 5, '°');
  const scale = range('endScale', '최종 배율', 1.45, .6, 1.8, .05, '×');
  const steps = range('scenes','장면 수',4,3,5,1,'');
  const preset = (name, values) => ({name, values});
  const lens = [preset('미세한 깊이',{travelPx:45,depth:.7}),preset('균형 잡힌 깊이',{travelPx:80,depth:1}),preset('깊은 시차',{travelPx:130,depth:1.35})];
  const dossier = [
    ['0040','parallax','시차 스크롤','Parallax Scrolling','전경과 배경을 다른 속도로 움직여 거리감을 만듭니다.','위로 스크롤하며 가까운 능선과 뒤의 하늘이 얼마나 다르게 이동하는지 보세요.',[speed('backgroundSpeed','배경 속도',.25),speed('foregroundSpeed','전경 속도',1),direction,travel,depth,distance],lens,['MOT-0050','LAY-0005']],
    ['0050','layers','다층 시차 스크롤','Multi-layer Parallax','배경·중경·전경에 서로 다른 속도를 주어 원근을 표현합니다.','세 레이어의 속도를 같은 값으로 맞추면 상대적인 이동과 깊이감이 줄어듭니다.',[speed('backgroundSpeed','배경 속도',.2),speed('midgroundSpeed','중경 속도',.5),speed('foregroundSpeed','전경 속도',1),direction,travel,depth,distance],lens,['MOT-0040','MOT-0051']],
    ['0051','scrub','스크롤 스크러빙','Scroll Scrubbing','스크롤 위치를 재생 위치에 대응시킵니다. 역방향 스크롤은 장면도 되돌립니다.','재생 기준을 바꿔 세 방식을 비교하세요. 시간 기준은 재생 버튼으로, 진입 기준은 장면이 보이는 순간에 시작합니다.',[choice('drive','재생 기준','scroll',[['scroll','스크롤 위치'],['time','경과 시간'],['reveal','장면 진입 시 한 번']]),range('durationMs','시간 기반 지속 시간',1100,400,2600,100,'ms'),rotation,distance],[preset('위치에 연결',{drive:'scroll'}),preset('시간으로 재생',{drive:'time'}),preset('진입 시 시작',{drive:'reveal'})],['MOT-0041','MOT-0052','MOT-0070','MOT-0071']],
    ['0031','pin','고정 구간','Pinned Section','일정 구간 동안 장면이 같은 자리에 머물고, 구간이 끝나면 다음 콘텐츠와 함께 화면 위로 사라집니다.','시작 안내 → 장면 고정 → 다음 구간을 순서대로 살펴보세요. 이 예시는 CSS position: sticky를 사용합니다.',[scale,distance],[preset('짧게 고정',{scrollRangePx:320}),preset('길게 고정',{scrollRangePx:1000})],['MOT-0052','LAY-0005','MOT-0072']],
    ['0052','story','스크롤 스토리텔링','Scrollytelling','스크롤을 따라 등장, 확대·회전, 기능 강조, 다음 설명을 순서대로 전달하는 콘텐츠 설계입니다.','각 장면 번호로 바로 이동할 수 있습니다. 미리보기 마지막에서 고정이 풀리며 다음 섹션이 나타납니다.',[steps,scale,rotation,distance],[preset('부드러운 제품 등장',{scenes:4,endScale:1.15,rotationDeg:55,scrollRangePx:760}),preset('확대와 회전',{scenes:4,endScale:1.5,rotationDeg:210,scrollRangePx:760}),preset('기능 강조를 길게',{scenes:5,endScale:1.3,rotationDeg:100,scrollRangePx:1100})],['MOT-0031','MOT-0072','MOT-0073']],
    ['0041','reveal','스크롤 등장','Scroll Reveal','요소가 화면에 들어오면 전환이 한 번 시작됩니다. 이전 위치로 돌아와도 다시 숨지 않습니다.','초기화한 뒤 각 행을 화면에 들여보세요. 스크롤 속도와 이미 시작된 전환 속도는 독립적입니다.',[range('offsetPx','등장 이동 거리',18,0,60,2,'px'),range('durationMs','전환 길이',360,100,1000,20,'ms'),range('staggerMs','요소별 시차',70,0,160,10,'ms')],[preset('부드러운 등장',{offsetPx:8,durationMs:360,staggerMs:0}),preset('슬라이드 등장',{offsetPx:42,durationMs:480,staggerMs:0}),preset('순차 등장',{offsetPx:24,durationMs:400,staggerMs:120})],['MOT-0051','MOT-0007','MOT-0071']],
    ['0053','scale','스크롤 연동 확대','Scroll-linked Scale','스크롤 위치에 따라 같은 오브젝트의 크기를 이어서 바꿉니다.','기준점과 최종 배율을 바꾸고 같은 스크롤 위치의 크기를 비교하세요.',[scale,choice('origin','확대 기준점','center',[['center','가운데'],['bottom','아래']]),distance],[preset('부드럽게 확대',{endScale:1.2}),preset('작아지기',{endScale:.65})],['MOT-0054','MOT-0051']],
    ['0054','rotation','스크롤 연동 회전','Scroll-linked Rotation','스크롤 위치를 화면 평면의 회전 각도에 연결합니다.','반대 방향으로 스크롤하면 각도가 원래대로 돌아옵니다. 축과 원근은 3D 예제에서 비교할 수 있습니다.',[rotation,choice('direction','회전 방향','clockwise',[['clockwise','시계 방향'],['counterclockwise','반시계 방향']]),distance],[preset('쿼터 턴',{rotationDeg:90}),preset('한 바퀴',{rotationDeg:360})],['MOT-0053','MOT-0058']],
    ['0055','stack','스티키 카드 쌓기','Sticky Stacking Cards','스크롤할 때 카드가 위쪽에 차례로 고정되면서 앞 카드 위에 포개집니다.','카드 간격이 작을수록 더 많이 겹칩니다. 끝에 이르면 카드 묶음이 고정 위치를 떠납니다.',[range('offsetPx','카드 간 오프셋',24,12,46,2,'px'),range('backScale','아래 카드 배율',.86,.72,1,.02,'×'),range('shadow','그림자 강도',38,0,65,1,'%'),distance],[preset('완만하게 쌓기',{offsetPx:34,backScale:.94,shadow:26}),preset('깊게 쌓기',{offsetPx:16,backScale:.8,shadow:58})],['MOT-0031','LAY-0005','MOT-0056']],
    ['0056','horizontal','가로 이동 구간','Horizontal Scroll Section','세로 스크롤 진행률이 장면 속 가로 배열의 이동을 제어합니다.','휠이나 터치는 세로로 사용합니다. 카드별로 이동하는 스냅 실습에서는 스크롤의 정지 위치를 비교할 수 있습니다.',[steps,distance],[preset('세 카드',{scenes:3,scrollRangePx:520}),preset('느린 전시',{scenes:5,scrollRangePx:1060})],['MOT-0023','MOT-0031','MOT-0074']],
    ['0057','frames','이미지 시퀀스 스크러빙','Image Sequence Scrubbing','스크롤 위치에 따라 순서가 있는 이미지에서 한 프레임씩 골라 보여 줍니다.','이 예제의 순차 비트맵은 실습을 열 때 자체 생성됩니다. 프레임 수를 줄이면 변경 간격을 확인하기 쉽습니다.',[range('frames','이미지 프레임 수',24,8,36,4,'장'),distance],[preset('프레임 구분',{frames:8}),preset('매끄러운 프레임',{frames:36})],['MOT-0051','MOT-0058']],
    ['0058','cube','스크롤 구동 3D 장면','Scroll-driven 3D Scene','스크롤 위치에 따라 CSS 3D 물체의 축 회전과 원근을 바꿉니다.','앞면과 옆면이 달라 보이도록 x축·y축을 함께 사용합니다.',[rotation,range('tiltDeg','세로축 기울기',28,0,70,2,'°'),range('perspectivePx','원근 거리',550,220,960,10,'px'),distance],[preset('정면에서 옆면으로',{rotationDeg:100,tiltDeg:18,perspectivePx:720}),preset('입체 회전',{rotationDeg:300,tiltDeg:54,perspectivePx:400})],['MOT-0054','MOT-0057','MOT-0075']],
    ['0023','snap','스크롤 스냅','Scroll Snap','스크롤을 놓으면 브라우저가 가까운 지정 정렬 지점에 맞춥니다.','휠·터치로 넘겨 정지 위치를 보세요. 타임라인 조작 중에는 스냅을 풀어 중간 위치도 살펴볼 수 있습니다.',[choice('snap','정렬 강도','mandatory',[['mandatory','항상 정렬'],['proximity','가까울 때 정렬']]),steps],[preset('호흡을 맞춘 장면',{snap:'mandatory',scenes:4}),preset('느슨한 정렬',{snap:'proximity',scenes:5})],['MOT-0056','CMP-0049']],
    ['0059','progress','스크롤 진행 표시','Scroll Progress Indicator','현재 스크롤 위치를 전체 이동 가능 거리의 비율로 표시합니다.','내용을 끝까지 내려 진행 막대가 100%에 닿는지 확인하세요. 이 표시에는 별도 재생 타이밍이 없습니다.',[range('sections','본문 단락 수',5,3,7,1,'')],[preset('짧은 문서',{sections:3}),preset('긴 문서',{sections:7})],['MOT-0070','CMP-0033']],
  ];
  const concepts = [
    ['0070','스크롤 진행 타임라인','Scroll Progress Timeline','스크롤 컨테이너의 전체 이동 가능 거리에서 현재 오프셋이 차지하는 비율입니다. CSS scroll() 또는 scroll-timeline으로 표현할 수 있습니다.','MOT-0059','표준 초안'],
    ['0071','뷰 진행 타임라인','View Progress Timeline','특정 요소가 스크롤 영역을 지나가는 구간의 진행률입니다. CSS view() 또는 view-timeline으로 표현할 수 있습니다.','MOT-0041','표준 초안'],
    ['0072','고정 그래픽','Sticky Graphic','설명은 움직이고 그림은 구간 안에서 머물러 두 내용의 맥락을 이어 줍니다.','MOT-0031','실무 표현'],
    ['0073','단계형 스토리','Step-driven Story','각 설명의 진입 시점에 장면을 선택합니다. 단계 사이에서 모든 프레임을 보간할 필요는 없습니다.','MOT-0052','실무 표현'],
    ['0074','역방향 스크롤 열','Reverse Scrolling Columns','같은 스크롤 위치를 한쪽 열의 반대 방향 이동에 연결하는 편집 레이아웃입니다.','MOT-0056','실무 표현'],
    ['0075','입체 커버 플로','3D Cover Flow','중앙 항목은 정면에 가깝고 양옆 항목은 원근과 회전을 받아 뒤로 물러납니다.','MOT-0058','실무 표현'],
    ['0076','커버에서 헤더로','Cover-to-Header Transition','인트로 커버의 제목이나 이미지가 축소·이동해 상단 헤더의 자리를 차지합니다.','MOT-0053','실무 표현'],
    ['0077','스크롤 구동 애니메이션','Scroll-driven Animation','스크롤 진행 또는 요소가 영역을 지나는 진행률을 애니메이션 타임라인으로 사용합니다.','MOT-0051','표준 초안'],
  ];
  const sharedSources = ['scrollSpec','mdnScroll','reduce'];
  const sourcesFor={parallax:['firewatch'],layers:['firewatch'],scrub:['scrollTrigger'],pin:['stickySpec','scrollTrigger'],story:['scrollama','appleScroll'],reveal:['intersection'],stack:['stackDemo'],horizontal:['horizontalDemo'],cube:['coverFlowDemo'],snap:['snapSpec']};
  const byKey = new Map();
  const motionItems = dossier.map(([number,key,ko,en,definition,caution,controls,presets,related]) => {
    const id='MOT-'+number;
    const existing=A.motions.find(item=>item.id===id)||A.pendingMotions.find(item=>item.id===id);
    const record=Object.assign(existing||{}, {id, key, ko, en, definition, group, kind:'motion', scroll:true,
      scrollKey:key, use:'전용 미리보기에서 스크롤하거나 타임라인을 움직여 비교합니다.', caution, difficulty:'중급', implementation:'실습 가능',
      aliases:[...(existing?.aliases||[]),'스크롤',...(key==='layers'?['멀티 레이어 패럴랙스','패럴랙스']:[])],related,
      sources:[...sharedSources,...(sourcesFor[key]||[])], rights:'일반 기법 · 자체 구현'});
    byKey.set(key,{controls,presets});
    if(!A.motions.includes(record))A.motions.push(record);
    return record;
  });
  A.pendingMotions=A.pendingMotions.filter(item=>!item.scroll);
  for(const [number,ko,en,definition,related,type] of concepts){
    A.pendingMotions.push({id:'MOT-'+number, key:'scroll-term-'+number, kind:'motion', group, ko, en, definition, related:[related],
      aliases:['스크롤',type], difficulty:'중급', implementation:'설명 제공', sources:[...sharedSources,...(number==='0074'?['reverseDemo']:number==='0075'?['coverFlowDemo']:number==='0076'?['coverHeaderDemo']:[])],
      use:`${type}에서 쓰는 명칭입니다. 관련 실습에서 동작을 비교할 수 있습니다.`});
  }

  const story = [
    ['실루엣','형태와 표면이 처음 드러납니다.'],
    ['비율과 각도','보는 방향이 달라지면서 표면의 깊이가 보입니다.'],
    ['코어 하이라이트','가운데 모듈에 빛을 모아 시선을 유도합니다.'],
    ['표면 디테일','둘레의 결을 살펴보고 다음 설명으로 넘어갑니다.'],
    ['다음 장면','고정 구간을 지나 새로운 내용으로 이동합니다.'],
  ];
  const sections = [
    ['실루엣','기본 형태와 비율은 첫 화면에서 읽을 수 있어야 합니다.'],
    ['표면','경계와 재질을 바꾸면 같은 구조도 다르게 보입니다.'],
    ['세부 요소','중요한 조작과 정보에는 독립된 이름과 초점이 필요합니다.'],
    ['움직임','위치, 속도, 방향을 연결해 장면의 관계를 표현합니다.'],
    ['마무리','다음 콘텐츠로 이동할 수 있는 지점을 제공합니다.'],
    ['접근성','움직임이 줄어들어도 설명과 상태를 읽을 수 있어야 합니다.'],
    ['다음 실습','실제 동작에 맞는 파라미터를 개발 지시문으로 복사합니다.'],
  ];
  const $ = (root, selector) => root.querySelector(selector);
  const clamp = (n, min=0, max=1) => Math.max(min,Math.min(max,n));
  const percent = value => Math.round(value*100);
  const radialProduct = '<div class="scroll-object-wrap"><div class="scroll-object"><div class="scroll-object-core"></div></div></div>';
  function comparison(id, settings){
    const item=motionItems.find(entry=>entry.id===id);
    const config=byKey.get(item.scrollKey);
    const values=Object.fromEntries(config.controls.map(control=>{
      const value=settings?.[control.key];
      if(control.choices)return [control.key,control.choices.some(([key])=>key===value)?value:control.value];
      return [control.key,typeof value==='number'&&Number.isFinite(value)?clamp(value,control.min,control.max):control.value];
    }));
    const selected=config.presets.find(entry=>entry.name===settings?.preset&&Object.entries(entry.values).every(([key,value])=>values[key]===value));
    return {...values,...(selected?{preset:selected.name}:{})};
  }
  function params(item,settings){
    const {preset,...values}=comparison(item.id,settings);
    const key=item.scrollKey;
    const extras={
      layers:{layers:3,speed:[values.backgroundSpeed,values.midgroundSpeed,values.foregroundSpeed]},
      parallax:{layers:2,speed:[values.backgroundSpeed,values.foregroundSpeed]},
      pin:{pin:true,scrub:true},story:{pin:true,scrub:true,transition:'scale + rotate + highlight'},
      horizontal:{pin:true,scrub:true,inputAxis:'vertical',outputAxis:'horizontal'},
      stack:{pin:'position:sticky'}, reveal:{once:true}, snap:{native:'scroll-snap'},
      frames:{scrub:true}, cube:{scrub:true,renderer:'CSS 3D Transform'},
    };
    return {trigger:key==='reveal'||values.drive==='reveal'?'enter':values.drive==='time'?'manual':'scroll',...values,...extras[key],...(preset?{preset}:{}),reducedMotion:'static or discrete'};
  }
  function art(key) {
    if(key==='parallax'||key==='layers')return `<div class="scroll-landscape" aria-hidden="true"><span class="scroll-landscape-sky" data-scroll-layer="background"></span>${key==='layers'?'<span class="scroll-landscape-ridge" data-scroll-layer="midground"></span>':''}<span class="scroll-landscape-foreground" data-scroll-layer="foreground"></span></div>`;
    if(key==='horizontal')return '<div class="scroll-horizontal-lane" aria-hidden="true"></div>';
    if(key==='frames')return '<canvas class="scroll-frame" width="320" height="204" role="img" aria-label="순차 이미지 미리보기"></canvas>';
    if(key==='cube')return '<div class="scroll-cube-space"><div class="scroll-cube" aria-hidden="true">'+['front','back','left','right','top','bottom'].map(face=>`<span class="scroll-cube-${face}"></span>`).join('')+'</div></div>';
    return radialProduct;
  }
  const article = (index,label,kind) => `<div class="scroll-article scroll-${kind}" style="--article-index:${index}"><span class="scroll-article-tag">${String(index+1).padStart(2,'0')}</span><strong>${label[0]}</strong><p>${label[1]}</p></div>`;
  const figure = key => `<div class="scroll-boundary">장면 시작</div><div class="scroll-runway"><div class="scroll-figure">${art(key)}
    <div class="scroll-legend"><strong data-scene-title></strong><span data-scene-text></span></div></div></div><div class="scroll-boundary scroll-boundary-end"><strong>다음 섹션</strong><span>고정 구간이 끝났습니다.</span></div>`;

  function rasterFrames(count){
    return Array.from({length:count},(_,index)=>{
      const canvas=document.createElement('canvas');
      canvas.width=320;canvas.height=204;
      const ctx=canvas.getContext('2d');
      if(!ctx)return canvas;
      const p=index/(count-1), angle=p*Math.PI*2, x=160+Math.cos(angle)*52, y=100+Math.sin(angle)*27;
      const glow=ctx.createRadialGradient(x,y,4,x,y,118);
      glow.addColorStop(0,'#3f5398');glow.addColorStop(1,'#101833');
      ctx.fillStyle=glow;ctx.fillRect(0,0,320,204);
      ctx.strokeStyle='#b4c2ff38';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(160,100,100,52,0,0,Math.PI*2);ctx.stroke();
      ctx.save();ctx.translate(x,y);ctx.rotate(angle*.6);
      const face=ctx.createLinearGradient(-36,-33,36,33);
      face.addColorStop(0,'#e5efff');face.addColorStop(.53,'#748bf8');face.addColorStop(1,'#2a3982');
      const frameShape=(size,radius)=>{
        ctx.beginPath();
        if(ctx.roundRect)ctx.roundRect(-size,-size,size*2,size*2,radius);
        else ctx.rect(-size,-size,size*2,size*2);
      };
      ctx.fillStyle=face;frameShape(34,16);ctx.fill();
      ctx.strokeStyle='#ebf6ff';frameShape(16,10);ctx.stroke();
      ctx.restore();
      return canvas;
    });
  }

  function mount(root,item,onChange){
    const h=A.html;
    const key=item.scrollKey, config=byKey.get(key);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const controller=new AbortController(), {signal}=controller;
    let options=comparison(item.id,A.scrollSettings[item.id]);
    let frame=0, playId=0, pinStart=0, pinEnd=0, scrollMax=1, visible=true;
    let sceneIndex=-1, revealPlayed=false, clock=0, clockStarted=false, frames=[], savedFrames=0;
    let observed, currentView, notice='';
    const header='스크롤 미리보기';
    const rowHTML=control=>{
      const optionsHTML=control.choices?.map(([value,label])=>`<option value="${value}">${label}</option>`).join('');
      return `<label class="scroll-setting"><span>${h(control.label)}</span>
        ${optionsHTML?`<select data-scroll-option="${control.key}">${optionsHTML}</select>`:`<output data-scroll-value="${control.key}" aria-live="off"></output><input type="range" aria-label="${h(control.label)}" data-scroll-option="${control.key}" min="${control.min}" max="${control.max}" step="${control.step}">`}</label>`;
    };
    root.innerHTML=`<section class="scroll-lab" data-scroll-demo="${key}" data-reduced="${reduced.matches}">
      <div class="scroll-preview-head"><strong>${header}</strong><span data-scroll-region-readout></span></div>
      <p id="scroll-instructions" class="scroll-instructions">미리보기 안에서 휠, 트랙패드, 터치 또는 방향키로 위아래로 스크롤하세요.</p>
      <div class="scroll-viewport" data-scroll-viewport="${key}" role="region" tabindex="0" aria-label="${header}" aria-describedby="scroll-instructions"><div class="scroll-content"></div></div>
      <div class="scroll-transport">
        <label class="scroll-timeline"><span>스크롤 타임라인</span><output data-scroll-readout aria-live="off">0%</output><input type="range" aria-label="스크롤 타임라인" min="0" max="100" value="0" step="1" data-scroll-timeline></label>
        <div class="scroll-actions"><button type="button" class="u-action" data-scroll-action="play">재생</button><button type="button" class="u-action" data-scroll-action="pause" disabled>일시정지</button><button type="button" class="u-action" data-scroll-action="reset">처음으로</button></div>
      </div>
      <div data-scroll-steps class="scroll-steps" role="group" aria-label="장면 이동" hidden></div>
      <p class="scroll-motion-note" data-scroll-motion-note hidden>움직임 감소가 켜져 있습니다. 직접 스크롤하거나 장면을 선택해 상태를 확인할 수 있습니다.</p>
      <fieldset class="scroll-parameters" data-scroll-parameters><legend>정밀 조절</legend>${config.controls.map(rowHTML).join('')}</fieldset>
      <details class="scroll-how"><summary>작동 원리와 출처</summary><p>${h(item.caution)}</p><div class="motion-detail-links">${item.sources.map(id=>A.sources[id]).filter(Boolean).map(source=>`<a href="${h(source.url)}" target="_blank" rel="noopener noreferrer">${h(source.name)}</a>`).join('')}</div></details>
    </section>`;
    const lab=$(root,'.scroll-lab'), view=$(lab,'.scroll-viewport'), content=$(lab,'.scroll-content'), timeline=$(lab,'[data-scroll-timeline]');
    const play=$(lab,'[data-scroll-action=play]'), pause=$(lab,'[data-scroll-action=pause]'), progress=$(lab,'[data-scroll-readout]');
    const readout=$(lab,'[data-scroll-region-readout]'), stepList=$(lab,'[data-scroll-steps]');
    const optionsFor=Object.fromEntries(config.controls.map(control=>[control.key,$(lab,`[data-scroll-option=${control.key}]`)]));
    const outputs=Object.fromEntries(config.controls.filter(control=>!control.choices).map(control=>[control.key,$(lab,`[data-scroll-value=${control.key}]`)]));
    const pixel=(value)=>value+'px';
    const show=(node,yes)=>{node.hidden=!yes;};
    function buildVisual(){
      observed?.disconnect();
      const totalSections=options.scenes||options.sections||4;
      if(key==='stack'){
        content.innerHTML='<div class="scroll-boundary">카드 묶음 시작</div><div class="scroll-stack-content">'+sections.slice(0,4).map((label,index)=>article(index,label,'stack-card')).join('')+'</div><div class="scroll-boundary scroll-boundary-end"><strong>다음 섹션</strong><span>카드 고정이 풀렸습니다.</span></div>';
      }else if(key==='snap'||key==='progress'||key==='reveal'){
        const intro=key==='reveal'?'<div class="scroll-boundary scroll-reveal-intro">아래로 스크롤해 다음 항목을 표시하세요.</div>':'';
        content.innerHTML=intro+sections.slice(0,key==='reveal'?5:totalSections).map((label,index)=>article(index,label,key+'-card')).join('');
        if(key==='progress')content.insertAdjacentHTML('afterbegin','<div class="scroll-progress-strip"><progress max="100" value="0" aria-label="문서 진행률"></progress></div>');
      }else{
        content.innerHTML=figure(key);
        if(key==='horizontal'){
          $(content,'.scroll-horizontal-lane').innerHTML=sections.slice(0,totalSections).map((label,index)=>article(index,label,'horizontal-card')).join('');
        }
      }
      const withSteps=key==='story'||key==='snap'||key==='horizontal';
      show(stepList,withSteps);
      if(withSteps)stepList.innerHTML=Array.from({length:totalSections},(_,index)=>`<button type="button" class="u-action" data-scroll-step="${index}" aria-label="${index+1}번째 장면 · ${h((key==='story'?story:sections)[index][0])}">${index+1}<span>${h((key==='story'?story:sections)[index][0])}</span></button>`).join('');
      currentView={
        runway:$(content,'.scroll-runway'), layer:[...content.querySelectorAll('[data-scroll-layer]')],
        object:$(content,'.scroll-object'), cube:$(content,'.scroll-cube'), canvas:$(content,'.scroll-frame'),
        figure:$(content,'.scroll-figure'), title:$(content,'[data-scene-title]'), caption:$(content,'[data-scene-text]'),
        lane:$(content,'.scroll-horizontal-lane'), bar:$(content,'progress'), cards:[...content.querySelectorAll('.scroll-stack-card')],
      };
      if(key==='reveal'){
        const rows=[...content.querySelectorAll('.scroll-reveal-card')];
        if('IntersectionObserver' in window){
          observed=new IntersectionObserver(entries=>{
            for(const [index,entry] of entries.entries())if(entry.isIntersecting){
              entry.target.style.setProperty('--reveal-delay',index*options.staggerMs+'ms');
              entry.target.dataset.revealed='true';
              observed.unobserve(entry.target);
            }
          },{root:view,threshold:.28});
          rows.forEach(row=>observed.observe(row));
        }else rows.forEach(row=>{row.dataset.revealed='true';});
      }
      sceneIndex=-1;
      if(resize){resize.disconnect();resize.observe(view);resize.observe(content);}
    }
    function measure(){
      scrollMax=Math.max(1,view.scrollHeight-view.clientHeight);
      const {runway,lane,figure}=currentView;
      pinStart=runway?.offsetTop||0;
      pinEnd=runway?pinStart+runway.offsetHeight-view.clientHeight:scrollMax;
      currentView.travel=lane&&figure?Math.max(0,lane.scrollWidth-figure.clientWidth):0;
    }
    function syncSettings(){
      for(const control of config.controls){
        const value=options[control.key];
        optionsFor[control.key].value=value;
        if(outputs[control.key])outputs[control.key].textContent=`${value}${control.unit||''}`;
      }
      for(const [css,value] of [
        ['--scroll-distance',pixel(options.scrollRangePx||620)],
        ['--stack-offset',pixel(options.offsetPx||24)],
        ['--stack-shadow',(options.shadow||0)/100],
        ['--reveal-offset',pixel(options.offsetPx||0)],
        ['--reveal-duration',(options.durationMs||360)+'ms'],
        ['--scene-perspective',pixel(options.perspectivePx||550)],
      ])lab.style.setProperty(css,value);
      view.dataset.snap=options.snap||'';
      show($(lab,'[data-scroll-motion-note]'),reduced.matches);
      lab.dataset.reduced=String(reduced.matches);
      play.disabled=reduced.matches||!!playId;
      pause.disabled=!playId;
      if(key==='frames'&&savedFrames!==options.frames){
        frames=rasterFrames(options.frames);savedFrames=options.frames;
      }
    }
    function move(value){
      view.scrollTop=clamp(value,0,scrollMax);
      schedule();
    }
    function paint(){
      frame=0;
      const top=view.scrollTop, g=clamp(top/scrollMax), p=clamp((top-pinStart)/Math.max(1,pinEnd-pinStart));
      const point=percent(g), {layer,object,cube,canvas,title,caption,lane,bar,cards}=currentView;
      const count=options.scenes||4;
      const step=key==='snap'?Math.round(g*(count-1)):Math.min(count-1,Math.floor(p*count));
      const phase=step/Math.max(1,count-1);
      const still=reduced.matches;
      timeline.value=point;progress.textContent=point+'%';
      if(bar)bar.value=point;
      if(step!==sceneIndex){
        sceneIndex=step;
        stepList.querySelectorAll('[data-scroll-step]').forEach((button,index)=>{
          if(index===step)button.setAttribute('aria-current','step');
          else button.removeAttribute('aria-current');
        });
      }
      if(layer.length){
        const y=(p-.5)*(options.direction==='down'?1:-1)*options.travelPx*options.depth;
        for(const node of layer)node.style.transform=`translate3d(0,${still?0:y*options[node.dataset.scrollLayer+'Speed']}px,0)`;
      }
      if(object){
        const q=options.drive==='scroll'?g:clock;
        let zoom=1,angle=0;
        if(key==='scrub'){zoom=.7+q*.5;angle=q*options.rotationDeg;}
        if(key==='rotation')angle=p*options.rotationDeg*(options.direction==='clockwise'?1:-1);
        if(key==='scale'||key==='pin')zoom=1+(options.endScale-1)*p;
        if(key==='story'){zoom=.7+(options.endScale-.7)*Math.sin(Math.PI*p/1.4);angle=p*options.rotationDeg;}
        object.style.transform=still?'none':`scale(${zoom}) rotate(${angle}deg)`;
        object.style.transformOrigin=options.origin||'center';
        object.dataset.highlight=String(key==='story'&&step===2);
      }
      if(cube)cube.style.transform=`rotateX(${still?-16:-16+Math.sin(p*Math.PI)*options.tiltDeg}deg) rotateY(${still?-24:-24+p*options.rotationDeg}deg)`;
      if(lane)lane.style.transform=`translate3d(${-(still?phase:p)*currentView.travel}px,0,0)`;
      if(canvas){
        const index=Math.round((still?Math.round(p*3)/3:p)*(frames.length-1));
        if(frames[index]&&canvas.dataset.frame!==String(index)){
          canvas.getContext('2d')?.drawImage(frames[index],0,0);canvas.dataset.frame=index;
        }
      }
      if(cards.length){
        cards.forEach((node,index)=>{
          const scale=options.backScale+(1-options.backScale)*index/(cards.length-1);
          const coverage=clamp((g*(cards.length+.6)-index-1)*1.2);
          node.style.scale=still?1:1-(1-scale)*coverage;
        });
      }
      if(title){
        let info=[item.ko,item.en];
        if(key==='story')info=story[step];
        if(key==='frames')info=['이미지 프레임',`${Number(canvas.dataset.frame||0)+1} / ${frames.length}`];
        if(key==='horizontal')info=sections[step];
        if(key==='pin')info=['구간 안에서 고정','스크롤을 계속하면 장면이 위로 이동합니다.'];
        if(title.textContent!==info[0])title.textContent=info[0];
        if(caption.textContent!==info[1])caption.textContent=info[1];
      }
      const region=key==='scrub'&&options.drive!=='scroll'
        ? (options.drive==='time'?'시간 재생 ':'진입 효과 ')+percent(clock)+'%'
        : key==='scrub'?'스크롤에 연결됨'
        : currentView.runway?(top<pinStart?'진입 전':top>pinEnd?'다음 섹션':'장면 구간 '+percent(p)+'%'):'';
      if(region!==notice){notice=region;readout.textContent=region;}
      if(key==='scrub'&&options.drive==='reveal'&&top>=pinStart&&top<pinEnd&&!revealPlayed&&!still){
        revealPlayed=true;startClock();
      }
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(paint);}
    function stop(){
      cancelAnimationFrame(playId);playId=0;
      play.disabled=reduced.matches;pause.disabled=true;
    }
    function animateTo(from,to,duration,update,done){
      stop();
      let started;
      function tick(now){
        if(!visible||document.hidden||reduced.matches){stop();return;}
        started??=now;
        const fraction=clamp((now-started)/duration);
        update(from+(to-from)*fraction);
        if(fraction<1)playId=requestAnimationFrame(tick);
        else{stop();done?.();}
      }
      playId=requestAnimationFrame(tick);play.disabled=true;pause.disabled=false;
    }
    function startClock(){
      if(clock>=1)clock=0;
      clockStarted=true;
      animateTo(clock,1,options.durationMs*(1-clock),value=>{clock=value;schedule();});
    }
    function start(){
      if(reduced.matches)return;
      if(key==='scrub'&&options.drive==='time'){startClock();return;}
      if(key==='scrub'&&options.drive==='reveal'&&clockStarted&&clock<1){startClock();return;}
      if(view.scrollTop>=scrollMax-1)move(0);
      view.dataset.scrubbing='true';
      const from=view.scrollTop;
      animateTo(from,scrollMax,Math.max(1200,(scrollMax-from)*3.4),move);
    }
    function reset(){
      stop();revealPlayed=false;clockStarted=false;clock=0;
      delete view.dataset.scrubbing;
      buildVisual();measure();move(0);
    }
    function save(next){
      stop();
      options=comparison(item.id,next);
      A.scrollSettings[item.id]=options;
      syncSettings();
      onChange?.(options);
    }
    function applyPreset(name){
      const selected=config.presets.find(entry=>entry.name===name);
      if(!selected)return;
      save({...options,...selected.values,preset:name});
      reset();
    }
    root.addEventListener('input',event=>{
      const node=event.target;
      if(node===timeline){
        stop();view.dataset.scrubbing='true';move(scrollMax*Number(node.value)/100);
      }
      const keyName=node.dataset.scrollOption;
      if(!keyName)return;
      const value=node.type==='range'?Number(node.value):node.value;
      const oldTop=view.scrollTop;
      save({...options,[keyName]:value,preset:undefined});
      if(keyName==='scenes'||keyName==='sections'||keyName==='frames'||keyName==='drive'){
        clock=0;revealPlayed=false;clockStarted=false;buildVisual();
      }
      measure();move(oldTop);
    },{signal});
    root.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(!button)return;
      const action=button.dataset.scrollAction;
      if(action==='play')start();
      if(action==='pause')stop();
      if(action==='reset')reset();
      if(button.dataset.scrollStep===undefined)return;
      stop();delete view.dataset.scrubbing;
      const index=Number(button.dataset.scrollStep);
      const target=key==='snap'?index*view.clientHeight:pinStart+(pinEnd-pinStart)*(index+.16)/options.scenes;
      move(target);
    },{signal});
    for(const event of ['wheel','touchstart','keydown','pointerdown']){
      view.addEventListener(event,()=>{
        if(playId&&!(key==='scrub'&&options.drive!=='scroll'&&clockStarted))stop();
        delete view.dataset.scrubbing;
      },{signal,passive:true});
    }
    view.addEventListener('scroll',schedule,{signal,passive:true});
    reduced.addEventListener('change',()=>{stop();syncSettings();schedule();},{signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();},{signal});
    const sizing=()=>{measure();schedule();};
    const resize='ResizeObserver' in window?new ResizeObserver(sizing):null;
    if(!resize)window.addEventListener('resize',sizing,{signal});
    const visibility='IntersectionObserver' in window?new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(!visible)stop();
    }):null;
    visibility?.observe(view);
    syncSettings();buildVisual();measure();schedule();
    return {applyPreset,dispose(){stop();cancelAnimationFrame(frame);controller.abort();observed?.disconnect();resize?.disconnect();visibility?.disconnect();}};
  }
  A.scrollSettings={};
  A.scrollLab={mount,comparison,params,presets:item=>byKey.get(item.scrollKey).presets,items:motionItems,group};
})();
