// 마인드맵형 흐름 — 고르면 선을 따라 다음 질문으로, 경로는 위에 남습니다.
const FLOW = [
  {id:'who', label:'자격', q:'어디서 학교를 다녔나요?', sub:'자격 판정이 여기서 갈립니다.',
   opts:[['korea','한국 고교','졸업 · 졸업 예정'],['foreignJP','일본 내 외국학교','동경한국학교 등'],['japanHS','일본 일반고','일본 학교 졸업']],
   get:()=>state.who, set:v=>{ state.who=v; syncChoice('who',v); }},
  {id:'term', label:'시기', q:'언제 입학하나요?', sub:'영어 프로그램은 9월 입학이 중심입니다.',
   opts:[['apr','4월 입학',''],['sep','9월 입학',''],['any','상관없음','']],
   get:()=>diag.term, set:v=>diag.term=v},
  {id:'lang', label:'언어', q:'수업 언어는요?', sub:'일본어 수업과 영어 프로그램은 준비가 완전히 다릅니다.',
   opts:[['ja','일본어 수업','EJU 중심'],['en','영어 수업','SAT · AO 중심'],['both','둘 다 가능','']],
   get:()=>diag.lang, set:v=>diag.lang=v},
  {id:'track', label:'계열', q:'어느 계열인가요?', sub:'EJU 과목 조합이 여기서 정해집니다.',
   opts:[['all','아직 미정',''],['law','법 · 정치',''],['biz','상 · 경영 · 경제',''],['intl','국제 · 외국어',''],['human','인문 · 문화 · 사회',''],['sci','이공 · 자연','']],
   get:()=>state.track, set:v=>{ state.track=v; syncChoice('track',v); }},
  {id:'jlpt', label:'일본어', q:'일본어는 어느 정도인가요?', sub:'JLPT 기준으로 골라 주세요.',
   opts:[['none','없음 · N4 이하',''],['n3','N3',''],['n2','N2',''],['n1try','N1 응시',''],['n1','N1 합격','']],
   get:()=>diag.jlpt, set:v=>diag.jlpt=v},
  {id:'toefl', label:'영어', q:'영어는 어느 정도인가요?', sub:'TOEFL 신척도 기준입니다.',
   opts:[['none','없음 · 모름',''],['3.0','3.0 안팎',''],['3.5','3.5 안팎',''],['4.0','4.0 안팎',''],['4.5','4.5 이상','']],
   get:()=>diag.toefl, set:v=>diag.toefl=v},
  {id:'sat', label:'SAT', q:'SAT · ACT는요?', sub:'영어 프로그램 학력시험 요건입니다.',
   opts:[['none','없음',''],['plan','준비 중',''],['1200','1200 안팎',''],['1350','1350 안팎',''],['1480','1480 이상','']],
   get:()=>diag.sat, set:v=>diag.sat=v},
  {id:'ib', label:'IB', q:'IB · A-Level은요?', sub:'없으면 그냥 넘어가세요.',
   opts:[['none','없음',''],['plan','이수 중',''],['32','IB 32 안팎',''],['36','IB 36 안팎',''],['38','IB 38 이상','']],
   get:()=>diag.ib, set:v=>diag.ib=v},
  {id:'grades', label:'내신', q:'학교 내신은요?', sub:'AO · 서류 심사에서 봅니다.',
   opts:[['high','상위권',''],['midhigh','중상위',''],['mid','중간',''],['low','낮은 편','']],
   get:()=>diag.grades, set:v=>diag.grades=v},
  {id:'activity', label:'활동', q:'활동 · 에세이 · 면접은요?', sub:'AO 경로의 강약이 여기서 갈립니다.',
   opts:[['high','강함',''],['mid','보통',''],['low','약함','']],
   get:()=>diag.activity, set:v=>diag.activity=v},
  {id:'math', label:'수학', q:'수학 실력은요?', sub:'본고사형과 과목 선택에 영향을 줍니다.',
   opts:[['high','강함',''],['mid','보통',''],['low','약함','']],
   get:()=>diag.math, set:v=>diag.math=v},
  {id:'travel', label:'도일', q:'시험 보러 일본에 갈 수 있나요?', sub:'국공립 본교 시험은 현지 실시입니다.',
   opts:[['yes','갈 수 있음',''],['no','국외에서만 가능','']],
   get:()=>diag.travel, set:v=>diag.travel=v},
  {id:'langSchool', label:'경유', q:'일본어학교 1~2년 경유는요?', sub:'일본어가 약할 때의 경로입니다.',
   opts:[['yes','감수 가능',''],['maybe','조건부',''],['no','바로 대학','']],
   get:()=>diag.langSchool, set:v=>diag.langSchool=v},
];
let flowStep = 0;
const flowDone = new Set();

function syncChoice(group, value){
  document.querySelectorAll(`[data-group="${group}"] button`).forEach(b=>{
    b.setAttribute('aria-pressed', String(b.dataset.value===value));
  });
}

function flowPathHTML(){
  return FLOW.map((s,i)=>{
    const sel = s.opts.find(o=>o[0]===s.get());
    const cls = i===flowStep ? 'now' : flowDone.has(s.id) ? 'done' : '';
    return `<button class="node ${cls}" data-flow-node="${i}" aria-label="${s.label}">
      <span class="dot"></span>
      <span class="node-label">${s.label}</span>
      <span class="node-val">${flowDone.has(s.id) && sel ? sel[1] : ''}</span>
    </button>`;
  }).join('<span class="link" aria-hidden="true"></span>');
}



const SHORT={'3.0 안팎':'3.0','3.5 안팎':'3.5','4.0 안팎':'4.0','4.5 이상':'4.5+','1200 안팎':'1200','1350 안팎':'1350','1480 이상':'1480+','IB 32 안팎':'IB 32','IB 36 안팎':'IB 36','IB 38 이상':'IB 38+','N1 응시':'N1 응시','N1 합격':'N1 합격','한국 고교':'한국 고교','일본 내 외국학교':'동경한국학교','일본 일반고':'일본 일반고','4월 입학':'4월','9월 입학':'9월','상관없음':'상관없음','일본어 수업':'일본어','영어 수업':'영어','둘 다 가능':'둘 다','아직 미정':'미정','법 · 정치':'법·정치','상 · 경영 · 경제':'상·경영','국제 · 외국어':'국제','인문 · 문화 · 사회':'인문','이공 · 자연':'이공','없음 · N4 이하':'N4 이하','없음 · 모름':'없음','준비 중':'준비 중','이수 중':'이수 중','감수 가능':'가능','조건부':'조건부','바로 대학':'바로 대학','갈 수 있음':'갈 수 있음','국외에서만 가능':'국외만'};

function flowDiagramHTML(){
  const W=100, H=460, levels=4;
  const start=Math.max(0, Math.min(flowStep-1, FLOW.length-levels));
  const shown=FLOW.slice(start,start+levels);
  const yOf=i=> 52 + i*118;
  const xOf=(step,optIdx)=>{
    const n=step.opts.length;
    return n===1?50: 14 + (72/(n-1))*optIdx;
  };
  let lines='', nodes='';
  shown.forEach((step,li)=>{
    const gi=start+li, y=yOf(li);
    const selIdx=step.opts.findIndex(o=>o[0]===step.get());
    // 이전 단계 선택 노드에서 이 단계 선택지들로 선
    if(li>0){
      const prev=shown[li-1], pSel=prev.opts.findIndex(o=>o[0]===prev.get());
      const px=xOf(prev,Math.max(pSel,0)), py=yOf(li-1);
      step.opts.forEach((o,oi)=>{
        const x=xOf(step,oi);
        const active = flowDone.has(step.id) && oi===selIdx;
        lines+=`<path d="M ${px} ${py} C ${px} ${py+59}, ${x} ${y-59}, ${x} ${y}" fill="none" stroke="${active?'#ff7a59':'#f3d3ae'}" stroke-width="${active?0.9:0.45}"/>`;
      });
    }
    step.opts.forEach((o,oi)=>{
      const x=xOf(step,oi);
      const isSel=flowDone.has(step.id)&&oi===selIdx;
      const isNow=gi===flowStep;
      nodes+=`<button class="dg-node ${isSel?'sel':''} ${isNow?'now':''} ${oi%2?'alt':''}" data-dg-step="${gi}" data-dg-val="${o[0]}" style="left:${x}%;top:${y}px" ${gi>flowStep?'disabled':''}>
        <span class="dg-dot"></span><span class="dg-label">${SHORT[o[1]]||o[1]}</span>
      </button>`;
    });
  });
  return `<div class="diagram">
    <svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
    ${nodes}
  </div>`;
}

function renderFlow(){
  const s = FLOW[flowStep];
  $('#flowPath').innerHTML = flowPathHTML();
  document.querySelectorAll('[data-flow-node]').forEach(n=>n.addEventListener('click',()=>{
    flowStep = Number(n.dataset.flowNode); renderFlow();
  }));
  $('#flowQ').innerHTML = `
    <div class="flow-now">지금 단계 · ${s.label} &nbsp;${flowStep+1} / ${FLOW.length}</div>
    <h2 class="flow-title">${s.q}</h2>
    <p class="flow-sub">${s.sub} 그림에서 골라 주세요.</p>
    ${flowDiagramHTML()}
    <div class="flow-nav">
      <button class="flow-back" ${flowStep===0?'disabled':''}>← 이전</button>
      <span class="flow-hint">굵은 선이 내 경로입니다</span>
    </div>`;
  document.querySelectorAll('.dg-node:not([disabled])').forEach(btn=>btn.addEventListener('click',()=>{
    const stepIdx=Number(btn.dataset.dgStep);
    if(stepIdx!==flowStep){ flowStep=stepIdx; renderFlow(); return; }
    s.set(btn.dataset.dgVal);
    flowDone.add(s.id);
    render();
    if (flowStep < FLOW.length-1){
      flowStep++;
      renderFlow();
    } else {
      renderFlow();
      const top = strategyRoutes()[0];
      $('#flowDone').innerHTML = `
        <div class="flow-result">
          <span class="kicker">YOUR PATH</span>
          <div class="flow-result-t">1순위는 <b>${top.name}</b></div>
          <p>${top.next}</p>
          <div class="flow-actions">
            <a class="primary-btn" href="#strategy">전략 전체 보기</a>
            <a class="ghost-btn" href="#result">지원 가능 대학 보기</a>
          </div>
        </div>`;
      $('#flowDone').scrollIntoView({behavior:'smooth', block:'center'});
    }
  }));
  const back = document.querySelector('.flow-back');
  if (back) back.addEventListener('click',()=>{ if(flowStep>0){ flowStep--; renderFlow(); } });
}

// 잘하는 것 멀티 선택 — 고르면 바로 결과
const STRENGTHS=[
  ['jp','일본어 잘해요',()=>{diag.jlpt='n2';},()=>{diag.jlpt='none';}],
  ['eju','EJU 점수 좋아요',()=>{diag.jlpt='n1try'; state.scores.jp=320; state.scores.general=160;},()=>{diag.jlpt='none'; state.scores.jp=null; state.scores.general=null;}],
  ['eng','TOEIC · TOEFL 강해요',()=>{diag.toefl='4.5';},()=>{diag.toefl='none';}],
  ['sat','SAT · IB 있어요',()=>{diag.sat='1350';},()=>{diag.sat='none';}],
  ['grades','내신 좋아요',()=>{diag.grades='high';},()=>{diag.grades='mid';}],
  ['act','활동 · 에세이 강해요',()=>{diag.activity='high';},()=>{diag.activity='mid';}],
  ['math','수학 강해요',()=>{diag.math='high';},()=>{diag.math='mid';}],
  ['talk','면접 자신 있어요',()=>{diag.activity='high';},()=>{diag.activity='mid';}],
];
const strengthOn=new Set();
function renderStrengths(){
  const box=document.getElementById('strengthChips'); if(!box) return;
  box.innerHTML=STRENGTHS.map(([id,label])=>`<button class="strength-chip" data-strength="${id}" aria-pressed="${strengthOn.has(id)}">${label}</button>`).join('');
  box.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
    const item=STRENGTHS.find(x=>x[0]===btn.dataset.strength);
    if(strengthOn.has(item[0])){ strengthOn.delete(item[0]); item[3](); }
    else { strengthOn.add(item[0]); item[2](); }
    render(); renderFlow(); renderStrengths();
  }));
  const out=document.getElementById('strengthResult');
  if(!strengthOn.size){ out.innerHTML=''; return; }
  const routes=strategyRoutes().slice(0,3);
  out.innerHTML=`<div class="strength-top">
    <span class="kicker">YOUR PATH</span>
    <h3>1순위는 ${routes[0].name}</h3>
    <div>${routes[0].next}</div>
    <div class="strength-rank">
      ${routes.map((r,i)=>`<a href="#strategy"><span class="n">${i+1}</span>${r.name}<span class="fit">적합도 ${r.score}</span></a>`).join('')}
    </div>
    <div class="flow-actions" style="margin-top:14px">
      <a class="primary-btn" href="#strategy">전략 전체 보기</a>
      <a class="ghost-btn" href="#result">지원 가능 대학</a>
    </div>
  </div>`;
}
