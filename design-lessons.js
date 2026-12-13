'use strict';
(() => {
  const A=window.Atlas,F=A.foundations,{range,options,external}=F;
  const select=(key,name,list,chosen)=>`<label>${name}<select name="${key}">${options(list,chosen)}</select></label>`;
  const tick=(key,name)=>`<label><input type="checkbox" name="${key}" checked> ${name}</label>`;
  const panels=(a,b,content)=>`<div class="df-grid">${[a,b].map((name,i)=>`<div class="df-panel df-stack"><h3>${name}</h3>${content(i)}</div>`).join('')}</div>`;
  F.views.type=root=>{
    const fonts=['system-ui, sans-serif','Georgia, "AppleMyungjo", serif','ui-monospace, monospace'];
    const defaults=[[32,700,1.25,-.03,1],[16,400,1.65,0,0],[13,500,1.5,.02,0]];
    const state=defaults.map(v=>v.slice());
    let target=0,n=0;
    root.innerHTML=`<div class="df-controls df-panel">${select('target','수정할 역할',['제목','본문','캡션'].map((l,i)=>[i,l]),0)}<div class="df-controls df-type-tools"></div></div>
      ${panels('기본 조판','변경한 조판',()=>`<article class="df-proof"><div>ISSUE 04　/　DESIGN</div><strong>여백의 힘<br>Room to Think</strong><p>문장 사이에 작은 쉼표를 남겨 보세요. A little space makes the next line easier to find.</p><small>그림 1 · A study in rhythm</small><label>소식지 받기 <input type="checkbox"></label></article>`)}
      <p>타입 스케일은 역할마다 크기 단계를 두는 방법입니다. 제목과 본문의 글꼴 조합(Font Pairing)을 바꿔 보세요. 같은 px이라도 한글과 라틴 글자의 보이는 높이는 다릅니다. 설치된 글꼴에 따라 대체 서체가 적용됩니다.</p>
      <div class="df-panel df-stack"><div class="df-line"><h3>베이스라인 · Baseline</h3>${tick('baseline','기준선 맞추기')}</div><div class="df-baseline"><span>Ag</span><span>한글</span><span>0123</span></div>
      <p>기준선은 글자가 놓이는 가상의 선입니다. 글자 상자의 중앙 정렬과 비교해 보세요.</p></div>
      <div class="df-panel df-stack"><div class="df-line"><h3>숫자 폭 · Numeric spacing</h3><button class="u-action" data-next>수치 바꾸기</button></div>
      <div class="df-numbers">${['비례 폭 요청 · Proportional','고정 폭 요청 · Tabular'].map((s,i)=>`<div>${s}<div><span class="df-num" style="font-variant-numeric:${i?'tabular-nums':'proportional-nums'}"></span> 건</div><small></small></div>`).join('')}</div>
      <p>0~9의 렌더링 폭을 비교합니다. 두 줄이 같으면 글꼴의 기본 폭이나 기능 지원 여부를 확인하세요. 고정 폭이어도 자릿수와 쉼표가 늘어날 공간은 따로 필요합니다.</p></div>
      <a href="#studio/CMP-0029">버튼의 글자 속성 살펴보기 →</a>`;
    const $=s=>root.querySelector(s);
    function controls(){
      const [size,w,line,track,font]=state[target];
      $('.df-type-tools').innerHTML=select('font','글꼴',[[0,'시스템 산세리프'],[1,'세리프'],[2,'고정 폭']],font)+range('size','크기',11,50,size,1,'px')+range('w','굵기',300,900,w,100)+range('line','행간',1.1,2.3,line,.05)+range('track','자간',-.05,.15,track,.01,'em');
    }
    function apply(){
      root.querySelectorAll('.df-proof').forEach((p,i)=>['strong','p','small'].forEach((tag,j)=>{
        const [size,w,line,track,font]=(i?state:defaults)[j];
        Object.assign(p.querySelector(tag).style,{fontSize:size+'px',fontWeight:w,lineHeight:line,letterSpacing:track+'em',fontFamily:fonts[font]});
      }));
      $('.df-baseline').style.alignItems=$('[name=baseline]').checked?'baseline':'center';
    }
    function sample(){
      root.querySelectorAll('.df-num').forEach(el=>{
        const widths=Array.from({length:10},(_,i)=>{el.textContent=String(i).repeat(4);return el.getBoundingClientRect().width});
        el.textContent=['1,111','8,888','10,000','99,999'][n%4];
        el.parentNode.nextElementSibling.textContent=`${Math.max(...widths)-Math.min(...widths)<.1?'같은 폭':'서로 다른 폭'} · 현재 ${el.getBoundingClientRect().width.toFixed(1)}px`;
      });
    }
    root.addEventListener('input',e=>{
      const t=e.target,i=['size','w','line','track','font'].indexOf(t.name);
      if(t.name==='target'){target=+t.value;controls()}
      if(i>=0)state[target][i]=+t.value;
      apply();
    });
    $('[data-next]').onclick=()=>{n++;sample()};
    controls();apply();sample();
  };
  F.views.space=root=>{
    root.innerHTML=`<div class="df-panel df-stack"><div class="df-line"><h3>광학 정렬 · Optical Alignment</h3>${range('offset','시각 보정',-10,12,5,1,'px')}</div>
      <div class="df-grid">${['기하학 중심','보정한 중심'].map((label,i)=>`<div class="df-opt"><div class="df-disc"><svg width="60" height="68" viewBox="0 0 60 68" aria-hidden="true"><path fill="currentColor" d="M0 0L60 34L0 68Z"/><circle cx="20" cy="34" r="3" fill="orange"/></svg></div>${label}</div>`).join('')}</div>
      <p>점선은 삼각형의 경계, 십자선은 버튼 중심입니다. 주황점은 삼각형의 면적 중심입니다. 실제 시각적 중심은 모양과 주변 요소에 따라 달라지므로 눈으로 조정하세요.</p><a href="#studio/CMP-0030">아이콘 버튼 구조 보기 →</a></div>
      <div class="df-panel df-stack"><h3>여백과 균형 · Space & Balance</h3><div class="df-controls">${range('pad','안쪽 여백',4,40,16,4,'px')}${range('gap','항목 간격',4,32,12,4,'px')}${range('weight','첫 항목 비중',1,3,2)}${tick('align','시작선 정렬')}</div>
      <div class="df-layout">${['시각적 무게','반복','근접성','정렬','밀도','대비'].map((s,i)=>`<div><b>0${i+1}</b>${s}</div>`).join('')}</div>
      <p>4px 단위의 간격 체계(Spacing System)입니다. 격자(Grid)에서 간격을 줄이면 정보 밀도가 높아집니다. 같은 모양을 반복해도 면적이 넓고 대비가 큰 요소는 무거워 보일 수 있습니다. 빈 공간(Negative Space)과 무게의 균형을 살펴보세요.</p><a href="#studio/CMP-0006">세그먼트의 Padding과 Gap 측정 →</a></div>`;
    const $=s=>root.querySelector(s),v=k=>$('[name='+k+']').value+'px';
    function paint(){
      $('.df-opt:last-child svg').style.transform='translateX('+v('offset')+')';
      const layout=$('.df-layout');
      layout.style.padding=v('pad');layout.style.gap=v('gap');
      layout.firstChild.style.gridColumn='span '+$('[name=weight]').value;
      layout.classList.toggle('uneven',!$('[name=align]').checked);
    }
    root.addEventListener('input',paint);paint();
  };
  F.views.choice=root=>{
    root.innerHTML=`<div class="df-controls df-panel">${tick('priority','주 행동 강조')}${tick('disclose','고급 옵션 접기')}${tick('empty','빈 상태 안내')}${tick('group','관련 정보 묶기')}</div>
      ${panels('모두 같은 강도','위계와 점진적 공개',i=>`<div class="df-task">
      <h3>편집팀에 초대</h3><label>받는 사람 (필수)<input value="지민" required></label>
      <label>권한<select><option>보기</option><option>편집</option></select></label>
      <details open><summary>고급 옵션</summary><label><input type="checkbox"> 알림 보내기</label><label><input type="checkbox"> 일주일 후 만료</label></details>
      <div class="df-controls"><button class="u-action">초대하기</button><button class="u-action">임시 저장</button><button class="u-action">초안 삭제</button></div>
      <output role="status"></output></div>
      <div class="df-empty"><b>초대 내역이 없습니다.</b><div><button class="u-action" disabled>정렬</button> <button class="u-action" disabled>내보내기</button></div><button class="u-action" hidden>첫 초대 작성</button></div>`)}
      <p>수신자와 권한은 항상 보입니다. 초대와 삭제를 구분하고 고급 옵션도 찾을 수 있는지 살펴보세요. 힉–하이먼 법칙은 선택지의 정보량과 반응 시간의 관계를 다룹니다. 버튼 수만으로 이탈률을 예측할 수 없습니다.</p>
      <div class="df-note"><b>게슈탈트 · Gestalt</b><p>가까운 레이블과 입력란은 한 묶음으로 보입니다(근접성). 같은 버튼 모양은 동등한 행동으로 읽히기 쉽습니다(유사성). 왼쪽 시작선을 따라 시선이 이어지고(연속성), 강조된 전경이 배경에서 분리됩니다. 관련 정보 묶기를 꺼서 비교하세요.</p></div>`;
    const tasks=root.querySelectorAll('.df-task'),on=k=>root.querySelector('[name='+k+']').checked;
    tasks.forEach(task=>{
      const field=task.querySelector('input'),out=task.querySelector('output'),empty=task.nextElementSibling;
      empty.lastElementChild.onclick=()=>field.focus();
      task.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
        if(!i&&!field.reportValidity())return;
        if(i===2){field.value='';field.focus()}
        if(!i){empty.firstChild.textContent=field.value+' · 초대 완료';empty.querySelector('div').hidden=true;empty.lastElementChild.hidden=true;empty.dataset.sent='true'}
        out.textContent=['초대를 보냈습니다.','임시 저장했습니다.','초안을 지웠습니다.'][i]+' (연습용)';
      });
    });
    function change(e){
      const task=tasks[1],empty=task.nextElementSibling;
      task.classList.toggle('df-group',on('group'));
      task.querySelector('button').classList.toggle('primary',on('priority'));
      task.querySelector('button:last-child').classList.toggle('is-failed',on('priority'));
      if(!e||e.target.name==='disclose')task.querySelector('details').open=!on('disclose');
      if(!empty.dataset.sent){empty.querySelector('div').hidden=on('empty');empty.lastElementChild.hidden=!on('empty')}
    }
    root.addEventListener('change',change);change();
  };
  const looks=[
    ['편집 디자인','Editorial Design','제목·칼럼·캡션으로 읽는 순서를 만듭니다. 좁은 지면에서는 한 열로 흐르게 합니다.','type'],
    ['고급 타이포그래피','Luxury Typography','획 대비가 큰 디스플레이 서체와 넓은 자간의 조합입니다. 작은 본문에서 가는 획이 사라지지 않는지 확인하세요.','type'],
    ['개념 스케치','Conceptual Sketch','설계 초기의 가설을 윤곽선과 주석으로 전달합니다. 확정된 치수와 아이디어를 구분합니다.','space'],
    ['클레이모피즘','Claymorphism','둥근 외곽과 안쪽 그림자로 개별 물체가 도톰하게 부푼 느낌을 줍니다.','STY-0006'],
    ['뉴모피즘','Neumorphism','배경과 비슷한 재질에 밝고 어두운 그림자를 짝지어 양각·음각을 구분합니다.','STY-0003'],
    ['네오브루탈리즘','Neo-Brutalism','뚜렷한 경계와 단단한 그림자로 요소를 분리합니다.','STY-0009'],
    ['글래스모피즘','Glassmorphism','뒤의 색과 형태가 비치는 흐린 표면입니다. 본문 뒤의 대비에 주의하세요.','STY-0002'],
    ['벤토 그리드','Bento Grid','다른 크기의 카드가 맞물리는 배치입니다. 표면 재질과 독립적입니다.','LAY-0002'],
    ['스위스 디자인','Swiss Design','격자에 맞춘 정렬과 타이포그래피로 읽는 순서를 잡습니다.','STY-0010'],
    ['미니멀리즘','Minimalism','핵심 정보에 집중하도록 요소를 선별합니다. 필수 조작 단서는 남겨 두세요.','STY-0007'],
    ['픽셀 아트','Pixel Art','작은 격자 단위로 형태를 만듭니다. 작은 글자의 가독성을 우선하세요.','STY-0012'],
    ['와이투케이','Y2K','밀레니엄 전후의 기술 이미지를 반사광과 금속성 표면으로 인용합니다.','STY-0013']
  ];
  const tags=[
    ['사이버코어','Cybercore','Y2K 기술 이미지를 차용하는 패션·온라인 검색어입니다. SF 사조와 구분하세요.','www.nylon.com/fashion/y2k-cybercore-aesthetic-fashion-trend'],
    ['스크랩북','Scrapbook','오려 붙인 자료와 기록을 모은 책에서 온 표현입니다. 겹침과 출처 캡션을 살펴보세요.','guides.loc.gov/preserving-scrapbooks'],
    ['초현실주의','Surrealism','꿈과 무의식의 탐구를 배경으로 한 예술 운동입니다. 낯선 병치를 찾아보세요.','www.moma.org/collection/terms/surrealism'],
    ['신스웨이브','Synthwave','1980년대 신시사이저 음악의 재해석입니다. 음반 시각물에서 배색을 참고하세요.','blog.native-instruments.com/synthwave/'],
    ['맥시멀리즘','Maximalism','색·질감·패턴을 풍부하게 겹칩니다. 정보의 우선순위도 설계하세요.','www.architecturaldigest.com/shopping/maximalism'],
    ['몽환적','Ethereal','가볍고 비현실적인 인상을 말합니다. 밝은 면에서도 글자가 읽혀야 합니다.','dictionary.cambridge.org/us/dictionary/english/ethereal'],
    ['보헤미안','Bohemian','관습에 얽매이지 않는 예술적 삶과 연결된 표현입니다. 특정 집단을 장식 양식으로 단정하지 마세요.','dictionary.cambridge.org/dictionary/english/bohemian'],
    ['빅토리아 시대','Victorian','영국 빅토리아 시대라는 역사적 범위입니다. 도자기 문양 같은 구체적 자료를 확인하세요.','www.vam.ac.uk/articles/majolica-masterpieces-10-weird-and-wonderful-designs'],
    ['사이버펑크','Cyberpunk','기술과 사회의 긴장을 다룬 SF 흐름입니다. 네온색만으로 규정하기 어렵습니다.','sf-encyclopedia.com/entry/cyberpunk'],
    ['와비사비','Wabi-Sabi','일본 미학에서 소박함과 시간의 흔적을 살펴보세요. 와비와 사비는 각각 맥락이 있습니다.','plato.stanford.edu/entries/japanese-aesthetics/']
  ];
  F.items[4].aliases.push(...[...looks,...tags].flatMap(v=>v.slice(0,2)));
  F.lookFor=query=>{
    const clean=value=>value.toLowerCase().replace(/[^a-z가-힣0-9]/g,'');
    const q=clean(query);
    const i=q.length>1?[...looks,...tags].findIndex(row=>row.slice(0,2).some(s=>clean(s).includes(q)||q.includes(clean(s)))):-1;
    return i<0?'':String(i);
  };
  F.views.style=(root,sub)=>{
    const chosen=Number(sub)||0;
    const opts=looks.map(([ko,en],i)=>[i,ko+' · '+en]);
    root.innerHTML=panels('A · 첫 번째 표현','B · 두 번째 표현',i=>select('look'+i,'표현 선택',opts,i?(chosen===3?4:chosen===1?0:1):(looks[chosen]?chosen:0))+`<div class="df-edition"><div>FORM　/　06</div><strong>Objects</strong><i aria-hidden="true"></i><p>도시의 형태를 기록합니다. 같은 거리에서도 시선을 옮기면 다른 구조가 보입니다. 매일 지나던 길에서 새로운 선을 찾아보세요.</p><small>그림 06 · 빛과 표면</small></div><p></p><div class="df-links"></div>`)+
    `<p>두 견본은 학습용 해석입니다. 상단의 여섯 앱 스타일과 별개로 바뀝니다. 클레이모피즘과 뉴모피즘을 선택해 부피와 표면의 차이를 비교해 보세요.</p>
      <div class="df-panel df-stack"><h3>시각 자료를 찾을 때 쓰는 표현</h3><p>사조·장르·시대·분위기가 섞인 검색어입니다. 이름을 눌러 용례를 확인하세요.</p>
      ${tags.map(([ko,en,summary,path])=>`<div class="df-tag">${external(ko+' · '+en,'https://'+path)}<p>${summary}</p></div>`).join('')}</div>`;
    const match=root.querySelectorAll('.df-tag')[chosen-looks.length];
    if(match){
      match.classList.add('df-match');
      requestAnimationFrame(()=>{if(match.isConnected)match.scrollIntoView({block:'center'})});
    }
    root.querySelectorAll('select').forEach(el=>{
      el.onchange=()=>{
        const card=el.closest('.df-panel'),[,,description,key]=looks[el.value],record=A.byId.get(key);
        card.querySelector('.df-edition').dataset.look=el.value;
        card.querySelector('p:not(.df-edition p)').textContent=description;
        card.querySelector('.df-links').innerHTML=record?`<a href="#item/${key}">${record.ko} · ${key} ↗</a>`:`<a href="#foundations/${key}">직접 조절하기 →</a>`;
      };el.onchange();
    });
  };
})();
