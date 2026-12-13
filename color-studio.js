'use strict';
(() => {
  const A=window.Atlas,F=A.foundations,{range,options}=F;
  const {hex,hsvFromRGB,rgbFromHSV,parseColor}=A.colors;
  const roles={
    background:'배경',surface:'카드·헤더',primary:'주 버튼',onPrimary:'버튼 글자',secondary:'비교선',accent:'선택·강조',
    text:'본문',muted:'보조 글자',border:'컨트롤 경계',focus:'초점',hover:'호버',pressed:'누름',
    success:'성공',warning:'경고',error:'오류',info:'정보'
  };
  const keys=Object.keys(roles);
  const presets=[
    ['F4F1EA FFFFFF 235047 FFFFFF 53776F 9A3E21 202522 4F5954 797C73 284D96 153C35 103026 2F6849 6E4A14 9D3038 254C98',
     '151A18 222B27 92E2C4 103026 87AB9C FFA783 F3F4EF BCC7C0 76897D AACBFF ACF9DE 78CFB0 94E0AC F0C879 FFADA9 ABC8FF'],
    ['EFF0FC FFFFFF 5141C5 FFFFFF 8263B4 B33568 211F42 565676 72718D 3F42AD 4231A5 32248F 166650 775100 AA1746 294D9B',
     '101126 212442 BDB4FF 231C4E B39ACC FFA2BE F8F8FF C8CBEC 888FB6 A6C4FF D4CFFF AEA0FF 85E4BB FFD078 FF94A1 97CAFF']
  ];
  const harmonies={
    mono:['단색 · Monochromatic',0,0,0],near:['유사색 · Analogous',0,-30,30],opposite:['보색 · Complementary',0,180],
    split:['분할 보색 · Split Complementary',0,150,210],tri:['삼각 · Triadic',0,120,240],
    square:['정사각 · Tetradic',0,90,180,270],rectangle:['직사각 · Tetradic',0,60,180,240]
  };
  const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));
  const linear=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;
  const lum=x=>rgb(x).map(linear).reduce((v,n,i)=>v+n*[.2126,.7152,.0722][i],0);
  function ratio(x,y){const a=lum(x),b=lum(y);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
  // sRGB ↔ OKLab. Reduce chroma at constant L and hue until all linear channels fit.
  function lch(x){
    const [r,g,b]=rgb(x).map(linear);
    const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),
      m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),
      s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
    const a=1.9779984951*l-2.428592205*m+.4505937099*s,
      t=.0259040371*l+.7827717662*m-.808675766*s;
    return {L:+(100*(.2104542553*l+.793617785*m-.0040720468*s)).toFixed(4),C:+Math.hypot(a,t).toFixed(6),H:r===g&&g===b?0:+((Math.atan2(t,a)*180/Math.PI+360)%360).toFixed(4)};
  }
  function map({L,C,H}){
    const rad=H*Math.PI/180;
    function channels(c){
      const a=c*Math.cos(rad),b=c*Math.sin(rad);
      const l=(L/100+.3963377774*a+.2158037573*b)**3,
        m=(L/100-.1055613458*a-.0638541728*b)**3,
        s=(L/100-.0894841775*a-1.291485548*b)**3;
      return [4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
    }
    const fits=c=>channels(c).every(n=>n>=-1e-7&&n<=1.0000001);
    let c=C;
    if(!fits(C)){
      let hi=C;c=0;
      for(let i=0;i<22;i++){const mid=(c+hi)/2;if(fits(mid))c=mid;else hi=mid}
    }
    const value=hex(channels(c).map(x=>255*Math.max(0,Math.min(1,x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055))));
    return {value,c,mapped:C!==c};
  }
  const pairs=[
    ['본문','text','surface'],['작업명','text','background'],['보조','muted','surface'],['부제','muted','background'],
    ['주 버튼','onPrimary','primary'],['호버','onPrimary','hover'],['누름','onPrimary','pressed'],
    ['기간 선택 경계','border','surface',3],['선택 표시','accent','surface',3],['초점 고리','focus','surface',3],
    ['현재 추이','primary','surface',3],['지난 기간','secondary','surface',3],
    ...['success','warning','error','info'].map(k=>[roles[k],k,'surface'])
  ];
  function checks(colors){
    return pairs.map(([name,a,b,limit=4.5])=>{
      const n=ratio(colors[a],colors[b]);
      return {name,a,b,limit,ratio:n,fail:n<limit};
    });
  }
  function initial(){
    const sets=presets.map(themes=>themes.map(str=>({
      pool:str.split(' ').map(s=>'#'+s),assign:keys.map((_,i)=>i),requests:{}
    })));
    return {sets,theme:0,side:1,role:2,other:5,harmony:'near',share:[60,30,10],perception:['#142C44','#999393','#F8EBD9'],variable:'free'};
  }
  F.color={ratio,checks,map,lch,initial};
  const valid=x=>/^#[0-9a-f]{6}$/i.test(x);
  const colorsFor=set=>Object.fromEntries(keys.map((k,i)=>[k,set.pool[set.assign[i]]]));
  const letters=['A','B'];
  function dashboard(i){
    return `<article class="cs-board" data-side="${i}">
      <header><strong>${letters[i]}　작업실</strong><button class="cs-primary" type="button">＋ 새 작업</button></header>
      <div class="cs-main"><div><b>나의 프로젝트</b> <small>오늘의 진행 상황</small></div>
      <div class="cs-panel"><div class="df-line"><strong>완료한 작업</strong><select aria-label="${letters[i]} 기간"><option>7일</option><option>30일</option></select></div>
      <div class="cs-value">24 <small>건</small></div>
      <svg viewBox="0 0 300 90" role="img" aria-label="완료 추이, 실선은 이번 기간, 점선은 지난 기간">
        <defs><linearGradient id="cs-fill-${i}" x2="0" y2="1"><stop stop-color="var(--primary)" stop-opacity=".24"/><stop offset="1" stop-color="var(--primary)" stop-opacity="0"/></linearGradient></defs>
        <path d="M0 8H300M0 44H300M0 80H300" stroke="var(--border)" opacity=".35"/>
        <path d="M0 72 Q45 30 95 56 T190 45 T300 35" stroke-width="2" stroke-dasharray="5 5" fill="none" stroke="var(--secondary)"/>
        <path class="cs-fill" fill="url(#cs-fill-${i})"/><path class="cs-curve" stroke-width="3" stroke="var(--primary)" fill="none"/>
      </svg>
      <div class="cs-days"><span>지난 기간 ┄</span><span>이번 기간 ━</span></div></div>
      <div class="cs-status"><b>프로젝트 상태</b><div>${['✓ 완료','△ 검토','× 오류','ⓘ 안내'].map((s,i)=>`<span style="color:var(--${keys[12+i]})">${s}</span>`).join('')}</div></div></div>
      </article>`;
  }
  F.views.color=(root,sub,ctx)=>{
    let d=ctx.state.colorStudio;
    if(!d||!['free','L','C','H'].includes(d.variable)||!Number.isInteger(d.role)||!Number.isInteger(d.other)||!keys[d.role]||!keys[d.other]||![0,1].includes(d.theme)||![0,1].includes(d.side)||!Object.hasOwn(harmonies,d.harmony)||!Array.isArray(d.share)||d.share.length!==3||!d.share.every(x=>Number.isFinite(x)&&x>=5&&x<=90)||d.share.reduce((a,b)=>a+b,0)!==100||!Array.isArray(d.perception)||d.perception.length!==3||!d.perception.every(valid)||![0,1].every(i=>[0,1].every(j=>{
      const set=d.sets?.[i]?.[j];return set&&set.pool?.length===keys.length&&set.requests&&keys.every((_,k)=>valid(set.pool[k])&&Number.isInteger(set.assign?.[k])&&keys[set.assign[k]]&&(!set.requests[k]||['L','C','H'].every(a=>Number.isFinite(set.requests[k][a]))));
    })))d=initial();
    const $=s=>root.querySelector(s);
    const sets=()=>d.sets.map(t=>t[d.theme]), current=()=>sets()[d.side],index=()=>current().assign[d.role];
    const base=()=>current().pool[index()];
    const request=()=>current().requests[index()]||lch(base());
    let previous;
    let step=['roles','area','eye','check'].includes(sub)?sub:'roles',period=0,count=0;
    const roleOptions=keys.map((k,i)=>[i,roles[k]+' · '+k]);
    const themes=['라이트','다크'];
    function skeleton(){
      root.innerHTML=`<div class="df-panel cs-work">
        <div class="cs-toolbar"><div class="df-switch">${[['roles','색과 역할'],['area','비중'],['eye','동시 대비'],['check','대비 검사']].map(([k,v])=>`<button data-step="${k}">${v}</button>`).join('')}</div>
        <div class="df-switch">${themes.map((s,i)=>`<button data-theme-index="${i}">${s}</button>`).join('')}</div></div>
        <div class="cs-body"><aside class="cs-edit"></aside><div class="cs-display"></div></div>
        <div class="cs-actions"><button class="u-action" data-reset-colors>실험 초기화</button><button class="u-action" data-restore-colors ${previous?'':'hidden'}>초기화 취소</button><button class="u-action" data-code>CSS 복사</button><button class="u-action" data-spec>명세 복사</button><button class="u-action primary" data-queue>조합에 담기</button></div></div>
        <details class="df-note"><summary>저장된 색상과 CSS 토큰 확인</summary><pre></pre></details>`;
      $('pre').parentNode.ontoggle=()=>{
        if($('pre').parentNode.open){const {css,text}=specification();$('pre').textContent=css+'\n'+text}
      };
      build();
    }
    function build(){
      root.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',step===b.dataset.step));
      root.querySelectorAll('[data-theme-index]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.themeIndex===d.theme));
      const edit=$('.cs-edit'),display=$('.cs-display');
      edit.innerHTML=`<div class="df-line"><b>편집 대상</b><div class="df-switch">${letters.map((s,i)=>`<button data-side-index="${i}" aria-pressed="${i===d.side}">팔레트 ${s}</button>`).join('')}</div></div>`;
      if(step==='eye'){
        edit.innerHTML=`<h3>동일한 중앙색</h3><label>주변색 변수<select name="variable">${options([['free','직접 설정'],['L','명도 L'],['C','색도 C'],['H','색상각 H']],d.variable)}</select></label>
          ${['왼쪽 배경','중앙 견본','오른쪽 배경'].map((s,i)=>`<label class="df-line">${s}<input type="color" name="eye${i}" value="${d.perception[i]}" ${i!==1&&d.variable!=='free'?'disabled':''}></label>`).join('')}`;
        display.innerHTML=`<div class="cs-eye"><div><i></i></div><div><i></i></div></div><p class="cs-reading"></p><h3>동시 대비 · Simultaneous Contrast</h3><p><small class="cs-diff"></small></p><p>주변이 바뀌면 같은 견본도 다르게 느껴질 수 있습니다. 명도 차이, 색의 선명함, 따뜻함과 차가움의 인상을 따로 비교하세요. 색의 인상은 문화와 사용 맥락에 따라 달라집니다.</p>`;
      }else if(step==='area'){
        edit.innerHTML+=`<h3>목표 비중 · 60–30–10</h3>${range('major','주조색 · 배경',10,90,d.share[0],1,'%')}${range('minor','보조색 · 표면',5,95-d.share[0],d.share[1],1,'%')}<strong class="cs-remain"></strong><p>주조색을 늘리면 남은 공간에 맞춰 보조색을 제한합니다. 강조색은 남는 비중입니다.</p>`;
        display.innerHTML=`<div class="cs-cover"><div>FORM<br>STUDY</div><div>02</div><div></div></div><p class="cs-reading"></p><p>같은 높이의 편집 지면에서 세 열의 너비를 바꿉니다. 비율은 글자와 픽셀 반올림을 제외한 바탕 면적입니다. 대시보드의 실측 면적과는 다릅니다. 작은 강조색도 먼저 눈에 띌 수 있습니다. 이 관례가 가독성을 보장하지는 않습니다.</p>`;
      }else{
        const {L,C,H}=request();
        edit.innerHTML+=`<label>색상 역할<select name="role">${options(roleOptions,d.role)}</select></label>
        <div class="cs-mini"></div><div class="cs-pool"></div>
        <label class="cs-base"><input type="color" aria-label="기준색" name="base" value="${base()}"><input aria-label="색상 코드" name="code" value="${base()}" spellcheck="false"></label><small role="status" class="cs-message"></small><small>견본을 누르면 선택한 역할에 연결됩니다. 색상 코드를 바꾸면 같은 원본을 쓰는 역할이 함께 바뀝니다.</small>
        <div class="cs-swap"><select name="other" aria-label="교환할 역할">${options(roleOptions,d.other)}</select><button class="u-action" data-swap>역할 교환</button></div>
        ${step==='roles'?`<label>배색 관계<select name="harmony">${options(Object.entries(harmonies).map(([k,v])=>[k,v[0]]),d.harmony)}</select></label>
        <div class="cs-mix"><div class="cs-wheel" aria-label="OKLCH 색상각 관계" role="img"></div><div>${range('L','명도 L',0,100,+L.toFixed(1),.1,'%')}${range('C','색도 C',0,.4,+C.toFixed(3),.001)}${range('H','색상각 H',0,360,+H.toFixed(1),.1,'°')}</div></div>
        <small class="cs-gamut"></small>`:'<p>색을 바꾸면 해당 역할을 쓰는 모든 쌍을 다시 계산합니다. 실패한 값도 그대로 유지합니다.</p>'}`;
        display.innerHTML=`<div class="cs-boards">${letters.map((s,i)=>`<div><div class="df-line"><b>${s} · ${themes[d.theme]}</b><button class="cs-score" data-audit="${i}"></button></div>${dashboard(i)}</div>`).join('')}</div>
        ${step==='roles'?`<div class="df-line"><b>조합 색상</b><small>누르면 현재 역할의 색을 바꿉니다.</small></div><div class="cs-harmony"></div><small class="cs-explain"></small>
        <details class="df-note"><summary>톤 단계 · 중성색 · RGB와 HSL/HSV 비교</summary><div class="cs-tones"></div>
        <p>HEX는 RGB 채널을 16진수로 적습니다. 위 코드 칸에는 HEX, rgb(), hsl()과 연습용 표기 hsv(210 50% 80%)를 입력할 수 있습니다. HSL의 밝기는 채널 최댓값과 최솟값의 평균이고 HSV의 V는 최댓값입니다. 지각을 고려한 OKLCH의 L과 다릅니다. C는 색도입니다. 색역 밖에서는 L과 H를 유지하며 C를 줄인 다음 8비트 sRGB로 반올림합니다. 무채색의 색상각은 편집용 기준입니다.</p></details>
        <details class="df-note"><summary>색을 어디에 써야 할까요?</summary><p>팔레트의 견본을 누르면 원본 색을 선택한 역할에 연결합니다. 같은 원본을 편집하면 연결된 역할이 함께 바뀝니다. 역할 교환은 두 연결만 맞바꿉니다. 주 버튼과 강조를 바꿔 보세요.</p><p>이 실습에서는 행동을 유도하는 버튼을 Action Accent, 시선을 모으는 표시를 Focal Accent, 내용을 받치는 면을 Surface Color로 설명합니다. 상태에는 독립된 글자색과 기호를 씁니다.</p></details>`:'<div class="cs-checks"></div>'}`;
      }
      paint();
    }
    function eye(){
      const [left,middle,right]=d.perception;
      if(d.variable==='free')return [left,middle,right];
      const one=v=>map({L:65,C:.05,H:40,[d.variable]:v}).value;
      const [a,b]={L:[35,85],H:[40,240],C:[.015,.16]}[d.variable];
      return [one(a),middle,one(b)];
    }
    function specification(){
      const palettes=sets().map((set,i)=>{
        const roles=colorsFor(set);
        return {name:letters[i],primitive:set.pool,aliases:Object.fromEntries(keys.map((k,n)=>[k,'p'+set.assign[n]])),roles,requestedOKLCH:set.requests,failed:checks(roles).filter(p=>p.fail)};
      });
      const css=palettes.map(({name,primitive,aliases})=>`.palette-${name} {\n${primitive.map((v,n)=>`  --p${n}: ${v};`).join('\n')}\n${keys.map(k=>`  --${k}: var(--${aliases[k]});`).join('\n')}\n}`).join('\n');
      const spec={theme:themes[d.theme],editing:letters[d.side],role:keys[d.role],base:base(),oklch:request(),harmony:d.harmony,combination:swatches().map(c=>c.value),share:d.share,perception:eye(),variable:d.variable,palettes};
      const text=`${spec.theme} · 팔레트 ${spec.editing} · ${spec.role} ${spec.base} · ${spec.harmony} · 비중 ${d.share.join('/')}%\n${palettes.map(p=>`${p.name} 대비 미달 · ${p.failed.map(v=>v.name+' '+v.ratio.toFixed(3)+' < '+v.limit).join(', ')||'없음'}`).join('\n')}\n${JSON.stringify(spec,null,2)}`;
      return {spec,css,text};
    }
    function swatches(){
      const x=request();
      return harmonies[d.harmony].slice(1).map((angle,i)=>{
        const H=(x.H+angle+360)%360,L=d.harmony==='mono'&&i?x.L*(i===1?.55:.7)+(i===2?30:0):x.L;
        return {...map({...x,H,L}),H,angle,L};
      });
    }
    const swatch=(v,label)=>`<button data-swatch="${v}" title="${label} · ${v}"><i style="background:${v}"></i>${label}<small>${v}</small></button>`;
    function palette(){
      const x=request(),mapped=map(x),list=swatches();
      const wheel=$('.cs-wheel');
      if(!wheel.style.backgroundImage)wheel.style.backgroundImage='conic-gradient('+Array.from({length:37},(_,i)=>map({L:68,C:.15,H:i*10}).value).join(',')+')';
      $('.cs-wheel').innerHTML=list.map(({H,value},i)=>`<i style="--angle:${H}deg;background:${value};--radius:${d.harmony==='mono'?34-i*10:34}%" title="${H.toFixed(1)}°"></i>`).join('');
      $('.cs-wheel').style.setProperty('--base',base());
      $('.cs-harmony').innerHTML=list.map(({value,angle,mapped,L},i)=>swatch(value,(i?d.harmony==='mono'?'L '+L.toFixed(1):(angle>0?'+':'')+angle+'°':'기준')+(mapped?' *':''))).join('');
      $('.cs-gamut').textContent=mapped.mapped?`색역 제한 · C ${x.C} → ${mapped.c.toFixed(4)} · 표시 ${base()}`:'sRGB 색역 안 · '+base();
      $('.cs-explain').textContent=({mono:'각도를 유지하고 명도를 바꿉니다.',near:'기준색 양옆의 가까운 색입니다.',opposite:'색상환에서 마주 보는 두 색입니다.',split:'정반대 색의 양옆을 사용합니다.',tri:'120°씩 같은 간격으로 배치합니다.',square:'보색 두 쌍을 90° 간격으로 배치합니다.',rectangle:'보색 두 쌍 사이 간격이 60°와 120°로 번갈아 바뀝니다.'})[d.harmony]+(list.some(v=>v.mapped)?' * 표시는 색도를 낮춘 결과입니다.':'');
      const bytes=rgb(base()),{h,s,v}=hsvFromRGB(bytes,0),light=v*(1-s/2),sat=light===0||light===1?0:(v-light)/Math.min(light,1-light);
      const row=C=>[25,42,60,78,94].map(L=>swatch(map({...x,L,C}).value,'L '+L)).join('');
      $('.cs-tones').innerHTML=`<p>RGB ${bytes.join(' ')} · HSL ${h.toFixed(1)}° ${(sat*100).toFixed(1)}% ${(light*100).toFixed(1)}% · HSV ${h.toFixed(1)}° ${(s*100).toFixed(1)}% ${(v*100).toFixed(1)}%</p>톤 단계 · Tonal Palette<div>${row(x.C)}</div>중성색 · Neutral Palette<div>${row(0)}</div>`;
    }
    function boards(){
      sets().forEach((set,i)=>{
        const b=$('.cs-board[data-side="'+i+'"]'),colors=colorsFor(set);
        for(const k of keys)b.style.setProperty('--'+k,colors[k]);
        b.querySelector('select').selectedIndex=period;
        b.querySelector('.cs-value').firstChild.data=(period?86:24)+' ';
        b.querySelector('.cs-primary').textContent=count?'작업 '+count+'개 추가됨':'＋ 새 작업';
        const path=period?'M0 66 Q20 16 60 41 T155 32 T230 43 T300 7':'M0 58 Q35 74 78 46 T144 40 T217 28 T300 11';
        b.querySelector('.cs-fill').setAttribute('d',path+' V90 H0Z');
        b.querySelector('.cs-curve').setAttribute('d',path);
        const failed=checks(colors).filter(p=>p.fail).length;
        const score=$('[data-audit="'+i+'"]');
        score.textContent=`대비 미달 ${failed}건 ↗`;
        score.classList.toggle('is-failed',!!failed);
      });
    }
    function paint(){
      if(step==='eye'){
        const [left,middle,right]=eye();
        root.querySelectorAll('.cs-eye div').forEach((bg,i)=>{
          bg.style.background=i?right:left;bg.firstChild.style.background=middle;
          $('[name=eye'+(i*2)+']').value=i?right:left;
        });
        $('.cs-diff').textContent=({free:'두 배경을 자유롭게 비교합니다.',L:'명도 대비 · Value Contrast — L 35%와 85%, C 0.05, H 40°',C:'채도 대비 · Saturation Contrast — L 65%, H 40°에서 색도 C 0.015와 0.16',H:'한난 대비 · Warm–Cool Contrast — L 65%, C 0.05에서 H 40°와 240°'})[d.variable];
        $('.cs-reading').textContent=`${left}　[ ${middle} = ${middle} ]　${right}`;
      }else if(step==='area'){
        const colors=colorsFor(current());
        $('.cs-cover').style.containerType='inline-size';
        $('.cs-cover').style.gridTemplateColumns=d.share.map(s=>s+'fr').join(' ');
        [...$('.cs-cover').children].forEach((el,i)=>{
          const bg=colors[['background','surface','accent'][i]];
          el.style.fontSize='min(4vw, '+(d.share[i]/(i===0?3.5:1.6))+'cqw)';
          el.style.background=bg;el.style.color=lum(bg)>.179?'#151515':'white';
        });
        $('.cs-remain').textContent=`강조색 ${d.share[2]}%`;
        $('.cs-reading').textContent=`${d.share.join(' + ')} = 100% · ${letters[d.side]} · ${themes[d.theme]}`;
      }else{
        const colors=colorsFor(current());
        $('[name=base]').value=base();$('[name=code]').value=base();
        $('.cs-mini').innerHTML=`<div style="background:${colors.surface};color:${colors.text};border-left:4px solid ${colors.accent}"><b>${letters[d.side]} · 내 작업</b><span style="background:${colors.primary};color:${colors.onPrimary}">＋ 새 작업</span></div><small style="background:var(--s-card);color:var(--s-ink)">대비 미달 ${checks(colors).filter(v=>v.fail).length}건 · ${roles[keys[d.role]]} ${base()}</small>`;
        $('.cs-mini').style.background=colors.background;
        $('.cs-pool').innerHTML=current().pool.map((v,i)=>`<button data-bind="${i}" style="background:${v}" aria-pressed="${i===index()}" title="p${i} · ${v}" aria-label="원본 p${i} ${v} 연결"></button>`).join('');
        $('.cs-message').textContent='p'+index()+' → '+keys.filter((k,i)=>current().assign[i]===index()).map(k=>roles[k]).join(', ');
        $('[data-swap]').disabled=d.role===d.other;
        boards();
        if(step==='roles')palette();
        else $('.cs-checks').innerHTML=`<h3>${letters[d.side]} · 불투명 단색 대비</h3>
          ${checks(colors).map(({name,a,b,limit,ratio,fail})=>`<div class="cs-pair"><span>${name}<small>${a} / ${b}</small></span><code>${colors[a]} / ${colors[b]}</code><b class="${fail?'is-failed':''}">${ratio.toFixed(2)}∶1 · ${fail?'미달':'충족'} (${limit})</b></div>`).join('')}
          <p>상대 휘도로 계산한 반올림 전 값이 기준보다 낮으면 미달입니다. 일반 글자 4.5∶1, 큰 글자(18pt 이상 또는 굵은 14pt 이상과 동등한 크기)와 필수 경계·상태 3∶1입니다. 이 예제의 글자는 일반 기준으로 검사합니다. 장식선과 비활성 요소는 제외합니다.</p><p>색각 시뮬레이션과 다른 검사입니다. 글래스·이미지·그라디언트 합성, 전체 접근성 적합 여부는 판정하지 않습니다.</p>`;
      }
      ctx.state.colorStudio=d;
      const {spec,css,text}=specification();
      if($('pre').parentNode.open)$('pre').textContent=css+'\n'+text;
      ctx.save(ctx.item,spec);
    }
    function assign(value,req){
      current().pool[index()]=value;
      if(req)current().requests[index()]=req;else delete current().requests[index()];
    }
    function rebuild(target){
      const name=target.name,attr=Object.keys(target.dataset)[0];
      build();
      if(name||attr){
        const sel=name?'[name="'+name+'"]':'[data-'+attr.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+'="'+target.dataset[attr]+'"]';
        $(sel)?.focus({preventScroll:true});
      }
    }
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      const t=b.dataset;
      if(t.step)step=t.step;
      else if(t.audit!=null){step='check';d.side=+t.audit}
      else if(t.sideIndex!=null)d.side=+t.sideIndex;
      else if(t.themeIndex!=null)d.theme=+t.themeIndex;
      else if(t.bind!=null)current().assign[d.role]=+t.bind;
      else if(t.swatch)assign(t.swatch);
      else if('swap' in t){const a=current().assign;[a[d.role],a[d.other]]=[a[d.other],a[d.role]]}
      else if('restoreColors' in t&&previous){d=previous;previous=null;skeleton();$('[data-reset-colors]').focus();return}
      else if('resetColors' in t){previous=d;d=initial();count=period=0;skeleton();$('[data-reset-colors]').focus();return}
      else if(b.matches('.cs-primary')){count++;boards();return}
      else if('queue' in t)return ctx.save(ctx.item,specification().spec,b);
      else if('code' in t||'spec' in t)return A.copy('code' in t?specification().css:specification().text);
      else return;
      rebuild(b);
    });
    // The H slider also exposes the wheel's angle to keyboard input.
    function setHue(e){
      const wheel=e.target.closest('.cs-wheel');
      if(!wheel)return;
      if(e.type==='pointerdown')wheel.setPointerCapture(e.pointerId);
      else if(!wheel.hasPointerCapture(e.pointerId))return;
      const rect=wheel.getBoundingClientRect();
      const hue=(Math.atan2(e.clientX-rect.x-rect.width/2,rect.y+rect.height/2-e.clientY)*180/Math.PI+360)%360;
      const input=$('[name=H]');
      input.value=hue.toFixed(1);input.dispatchEvent(new Event('input',{bubbles:true}));
    }
    root.addEventListener('pointerdown',setHue);
    root.addEventListener('pointermove',setHue);
    root.addEventListener('input',({target:t})=>{
      const k=t.name;
      if(['H','L','C'].includes(k)){
        const x={...request(),[k]:+t.value};assign(map(x).value,x);
      }else if(k==='major'||k==='minor'){
        const major=+$('[name=major]').value,minor=$('[name=minor]');
        minor.max=95-major;minor.value=Math.min(+minor.value,95-major);
        minor.previousElementSibling.value=minor.value+'%';d.share=[major,+minor.value,100-major-minor.value];
      }else if(k.startsWith('eye'))d.perception[+k[3]]=t.value.toUpperCase();
      else if(k==='base'){
        assign(t.value.toUpperCase());
        const x=request();
        for(const key of ['L','C','H']){
          const slider=$('[name='+key+']');if(!slider)continue;
          slider.value=x[key];const out=slider.previousElementSibling;out.value=slider.value+out.dataset.unit;
        }
      }
      else return;
      paint();
    });
    root.addEventListener('change',({target:t})=>{
      const k=t.name;
      if(t.closest('.cs-board')){period=t.selectedIndex;boards();return}
      if(k==='code'){
        const hsv=t.value.trim().match(/^hsv\(\s*([0-9.]+)[, ]+([0-9.]+)%[, ]+([0-9.]+)%\s*\)$/i);
        const parsed=hsv&&+hsv[1]<=360&&+hsv[2]<=100&&+hsv[3]<=100?{alpha:1,rgb:rgbFromHSV({h:+hsv[1],s:hsv[2]/100,v:hsv[3]/100})}:parseColor(t.value);
        if(!parsed||parsed.alpha!==1||!valid(hex(parsed.rgb))){
          $('.cs-message').textContent='불투명한 HEX, RGB, HSL 또는 HSV 값을 입력하세요.';t.value=base();return;
        }
        assign(hex(parsed.rgb));
      }else if(k==='other'||k==='role')d[k]=+t.value;
      else if(k==='variable'||k==='harmony')d[k]=t.value;
      else return;
      rebuild(t);
    });
    skeleton();
  };
})();
