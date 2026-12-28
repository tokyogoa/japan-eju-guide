const state = { who:'korea', when:'2028', field:'all', status:'all',
  scores:{ jp:null, general:null, math1:null, math2:null, science:null, toefl:null, toeic:null } };

const SCORE_DEFS = [
  {key:'jp', label:'EJU 일본어', hint:'400점 만점 (기술 50점 별도)', min:0, max:400, step:5, unit:'/400'},
  {key:'general', label:'EJU 종합과목', hint:'문과 기초과목 · 200점 만점', min:0, max:200, step:5, unit:'/200'},
  {key:'math1', label:'EJU 수학 코스1', hint:'문과·일부 이과 · 200점 만점', min:0, max:200, step:5, unit:'/200'},
  {key:'math2', label:'EJU 수학 코스2', hint:'이과 · 200점 만점', min:0, max:200, step:5, unit:'/200'},
  {key:'science', label:'EJU 이과', hint:'물리·화학·생물 중 2과목 합계 · 200점 만점', min:0, max:200, step:5, unit:'/200'},
  {key:'toefl', label:'TOEFL iBT 신척도', hint:'2026-01-21 이후 응시 기준 1.0~6.0', min:1, max:6, step:0.5, unit:'/6.0', dec:1},
  {key:'toeic', label:'TOEIC L&R', hint:'990점 만점 (일부 대학만 인정)', min:10, max:990, step:10, unit:'/990'},
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function buildScores(){
  $('#scores').innerHTML = SCORE_DEFS.map(d=>`
    <div class="score" data-key="${d.key}">
      <label>${d.label}<span class="hint">${d.hint}</span></label>
      <output id="out-${d.key}">—</output>
      <input type="range" id="rng-${d.key}" min="${d.min}" max="${d.max}" step="${d.step}" value="${d.min}" aria-label="${d.label}">
      <button class="mini" id="none-${d.key}" aria-pressed="true">아직 없음</button>
    </div>`).join('');
  SCORE_DEFS.forEach(d=>{
    const rng = $('#rng-'+d.key), none = $('#none-'+d.key), out = $('#out-'+d.key);
    const fmt = v => (d.dec? Number(v).toFixed(d.dec) : v) + ` <small>${d.unit}</small>`;
    rng.addEventListener('input', ()=>{
      state.scores[d.key] = Number(rng.value);
      none.setAttribute('aria-pressed','false');
      out.innerHTML = fmt(rng.value);
      render();
    });
    none.addEventListener('click', ()=>{
      state.scores[d.key] = null;
      none.setAttribute('aria-pressed','true');
      out.textContent = '—';
      render();
    });
  });
}

function bindChoices(containerSel, attr, key){
  $$(containerSel+' [data-'+attr+']').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      $$(containerSel+' [data-'+attr+']').forEach(b=>b.setAttribute('aria-pressed','false'));
      btn.setAttribute('aria-pressed','true');
      state[key] = btn.dataset[attr];
      render();
    });
  });
}

const STATUS_LABEL = { ok:'지원 가능', review:'개별심사·문의 필요', no:'지원 불가' };

function verdictFor(prog){
  const s = state.scores, parts = [];
  if (prog.ejuMin){
    for (const [k,v] of Object.entries(prog.ejuMin)){
      const label = {jp:'일본어',general:'종합',math1:'수학1',math2:'수학2',science:'이과',total:'합계'}[k]||k;
      if (k==='total'){
        const have = ['jp','general','math1'].every(x=>s[x]!=null);
        if (!have) parts.push({cls:'na', txt:`EJU 합계 ${v}점 이상 필요 — 점수 입력 시 판정`});
        else {
          const sum = s.jp+s.general+s.math1;
          parts.push(sum>=v ? {cls:'ok',txt:`EJU 합계 ${sum}점 — 기준 ${v}점 충족`}
                            : {cls:'short',txt:`EJU 합계 ${sum}점 — 기준 ${v}점까지 ${v-sum}점 부족`});
        }
      } else if (s[k]==null){
        parts.push({cls:'na', txt:`EJU ${label} ${v}점 이상 필요`});
      } else {
        parts.push(s[k]>=v ? {cls:'ok',txt:`EJU ${label} ${s[k]}점 — 기준 ${v}점 충족`}
                           : {cls:'short',txt:`EJU ${label} ${s[k]}점 — 기준 ${v}점까지 ${v-s[k]}점 부족`});
      }
    }
  }
  if (prog.engMin){
    const {toefl, toeic, text} = prog.engMin;
    const okToefl = toefl!=null && s.toefl!=null && s.toefl>=toefl;
    const okToeic = toeic!=null && s.toeic!=null && s.toeic>=toeic;
    if (okToefl || okToeic) parts.push({cls:'ok', txt:`영어 기준 충족 (${text})`});
    else if (s.toefl!=null || s.toeic!=null) parts.push({cls:'short', txt:`영어 기준 미달 가능 — ${text} 필요`});
    else parts.push({cls:'na', txt:`영어 ${text} 필요`});
  }
  return parts;
}

function render(){
  // when note
  const wn = {
    '2027':'2027년 4월 입학은 2027年度 요강이 확정 기준입니다. 출원은 대학에 따라 이미 끝났거나 진행 중일 수 있으니 각 대학 일정을 바로 확인하세요.',
    '2028':'2028년 4월 입학은 2028年度 요강이 대부분 미공표입니다. 아래 기준은 최신 공표본인 2027年度 요강이며, 2027년 여름~가을 요강 공개 시 재확인이 필요합니다.',
    'later':'입학 연도를 정하면 EJU·영어 유효 회차를 역산할 수 있습니다. 기준은 최신 공표본인 2027年度 요강입니다.'
  };
  $('#whenNote').textContent = wn[state.when];

  const unis = UNIS.map(u=>({...u, status: u.elig[state.who]}));
  const counts = {ok:0, review:0, no:0};
  unis.forEach(u=>counts[u.status]++);
  $('#bigCount').innerHTML = `<b>${counts.ok}</b>곳 지원 가능`;
  $('#resultNote').textContent =
    `개별심사·문의 ${counts.review}곳 · 지원 불가 ${counts.no}곳 — 자격 판정 기준입니다. 점수 기준 충족 여부는 각 학과 카드에서 확인하세요.`;

  const order = {ok:0, review:1, no:2};
  const list = unis
    .filter(u=> state.status==='all' || u.status===state.status)
    .sort((a,b)=> order[a.status]-order[b.status] || a.nameKo.localeCompare(b.nameKo,'ko'));

  $('#uniList').innerHTML = list.map(u=>{
    const progs = u.programs.filter(p=> state.field==='all' || p.fields.includes(state.field));
    if (!progs.length) return '';
    return `<article class="uni">
      <div class="uni-top">
        <span class="uni-name">${u.nameKo}</span><span class="uni-ja">${u.nameJa} · ${u.kind}</span>
        <span class="badge ${u.status}">${STATUS_LABEL[u.status]}</span>
      </div>
      <div class="uni-meta">${u.examName} · 출원 ${u.apply} · 선발 ${u.selection}</div>
      <details class="prog"><summary><span class="fac">자격 근거</span></summary><div class="elig-note">${u.eligNote[state.who]}</div></details>
      ${progs.map(p=>{
        const vs = verdictFor(p);
        return `<details class="prog">
          <summary><span class="fac">${p.faculty}</span>${vs.map(v=>`<span class="verdict ${v.cls}">${v.txt}</span>`).join('')}</summary>
          <div class="rows">
            <div class="row"><span class="k">EJU 과목</span><span>${p.eju}</span></div>
            <div class="row"><span class="k">EJU 기준</span><span>${p.ejuMinText}</span></div>
            <div class="row"><span class="k">영어</span><span>${p.eng}</span></div>
            ${p.note?`<div class="row"><span class="k">주의</span><span>${p.note}</span></div>`:''}
          </div>
        </details>`;
      }).join('')}
      <div class="src">EJU·영어 유효: ${u.validity}<br><a class="src-btn" href="${u.source}" target="_blank" rel="noopener">공식 요강 열기 ↗</a></div>
    </article>`;
  }).join('') || '<div class="uni">이 계열에 해당하는 학과군이 없습니다.</div>';

  renderTimeline();
  if (typeof renderStrategy === 'function') renderStrategy();
}

function renderTimeline(){
  const y = state.when==='2027' ? 2027 : 2028;
  const items = [
    [`${y-2}년~`, '자격 확정', '목표 대학 요강에서 지원 자격부터 확인. 개별심사 대학은 신청 기한이 출원보다 수개월~1년 빠를 수 있습니다.'],
    [`${y-1}년 6월`, 'EJU 제1회', '많은 대학이 이 회차까지를 유효 범위에 넣습니다. 와세다처럼 출원이 6월인 대학은 이 회차가 사실상 마지막입니다.'],
    [`${y-1}년 6~11월`, '출원 집중기', '와세다 6월, 조치·메이지·아오야마·가쿠슈인 8월, 호세이 9월, 게이오·주오 10월, 릿쿄·히토쓰바시 11월 패턴(2027年度 기준).'],
    [`${y-1}년 11월`, 'EJU 제2회', '주오·릿쿄 등 하반기 출원 대학에서 쓸 수 있는 회차. 대학별 유효 회차를 반드시 대조하세요.'],
    [`${y-1}년 가을~겨울`, '필기·면접', '서류만으로 끝나는 대학은 드뭅니다. 소논문·학과시문·면접 준비를 출원과 병행하세요.'],
    [`${y}년 4월`, '입학', '합격 후 재류자격(유학 비자)·주거·학비 송금 절차가 이어집니다.'],
  ];
  $('#tlSub').textContent = state.when==='later' ? '입학 연도 기준 역산' : `${y}년 4월 입학 기준`;
  $('#tlList').innerHTML = items.map(([w,t,d])=>`
    <div class="tl-item"><div class="tl-when">${w}</div>
    <div class="tl-what"><b>${t}</b><span>${d}</span></div></div>`).join('');
}

const CHECKS = [
  ['자격 서면 확인','목표 대학 입시과에 내 학력으로 지원 가능한지 서면(이메일) 답변 받기','개별심사·문의 대학은 특히 필수'],
  ['EJU 과목 확정','학과별 필요 과목(일본어/종합/수학1·2/이과)과 출제 언어 확인','과목 조합이 틀리면 출원 자체가 안 됩니다'],
  ['영어 시험 선택','TOEFL·TOEIC·IELTS 중 인정 시험과 최저점, 직송 절차 확인','대학 코드 직송이 필요한 곳이 많습니다'],
  ['유효 기간 대조','EJU 회차와 영어 응시일이 대학별 유효 범위 안에 드는지 확인','와세다처럼 응시 기간이 좁은 대학 주의'],
  ['서류 준비','졸업(예정)증명, 성적증명, 여권, 사진, 지망이유서 등','한국 서류는 번역·아포스티유 요구 여부 확인'],
  ['출원 일정 등록','대학별 출원 시작·마감, 검정료 납부, 서류 도착 기준 확인','소인 유효인지 도착 필수인지가 갈립니다'],
  ['필기·면접 준비','소논문·학과시문·면접 형식과 과거 문제 확인','서류 통과 후가 본선인 대학이 많습니다'],
];
function buildChecks(){
  const saved = JSON.parse(localStorage.getItem('eju-guide-checks')||'{}');
  $('#checkList').innerHTML = CHECKS.map(([t,d,sub],i)=>`
    <label><input type="checkbox" data-i="${i}" ${saved[i]?'checked':''}>
    <span><b>${t}</b> — ${d}<span class="d">${sub}</span></span></label>`).join('');
  $$('#checkList input').forEach(cb=>cb.addEventListener('change',()=>{
    const s = JSON.parse(localStorage.getItem('eju-guide-checks')||'{}');
    s[cb.dataset.i] = cb.checked;
    localStorage.setItem('eju-guide-checks', JSON.stringify(s));
  }));
}

function buildSources(){
  const seen = new Set();
  $('#srcList').innerHTML = UNIS.filter(u=>!seen.has(u.source)&&seen.add(u.source))
    .map(u=>`<div>${u.nameKo} — <a href="${u.source}" target="_blank" rel="noopener">${u.source}</a></div>`).join('')
    + `<div>JASSO EJU 공식 안내 — <a href="https://www.jasso.go.jp/ryugaku/eju/index.html" target="_blank" rel="noopener">https://www.jasso.go.jp/ryugaku/eju/index.html</a></div>`;
}

buildScores();
if (typeof buildDiag === 'function') buildDiag();
if (typeof renderFlow === 'function') renderFlow();
if (typeof renderStrengths === 'function') renderStrengths();
// 긴 섹션은 접어 둡니다 — 그림 흐름과 결과 먼저
['step1','step2','step3','step4','eju-basics','timeline','checklist','about'].forEach(id=>{
  const sec=document.getElementById(id); if(!sec) return;
  const head=sec.querySelector('.step-head'), body=sec.querySelector('.step-body');
  if(!head||!body) return;
  body.hidden=true;
  const btn=document.createElement('button'); btn.className='fold-btn'; btn.textContent='펼치기';
  btn.addEventListener('click',()=>{ body.hidden=!body.hidden; btn.textContent=body.hidden?'펼치기':'접기'; });
  head.appendChild(btn);
});
bindChoices('#whoChoices','who','who');
bindChoices('#whenChips','when','when');
bindChoices('#fieldChips','field','field');
bindChoices('#statusFilters','status','status');
buildChecks();
buildSources();
render();
