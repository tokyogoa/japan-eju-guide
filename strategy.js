// 전략 진단 — SAT·AO·EJU·영어 프로그램·JLPT·도일 전 입학허가·일본어학교 경로 제안
// 근거: 2027年度 공식 요강·JASSO·출입국재류관리청 (확인일 2026-12-28). 적합도는 합격 확률이 아닙니다.
const diag = {
  term:'any', lang:'both', jlpt:'none', toefl:'none', sat:'none', ib:'none',
  grades:'mid', activity:'mid', math:'mid', travel:'yes', langSchool:'maybe'
};

const DIAG_QUESTIONS = [
  {key:'term', q:'입학 시기는?', opts:[['apr','4월 입학'],['sep','9월 입학'],['any','상관없음']]},
  {key:'lang', q:'수업 언어는?', opts:[['ja','일본어 수업'],['en','영어 수업'],['both','둘 다 가능']]},
  {key:'jlpt', q:'일본어 수준 (JLPT)', opts:[['none','없음·N4 이하'],['n3','N3'],['n2','N2'],['n1try','N1 응시'],['n1','N1 합격']]},
  {key:'toefl', q:'영어 수준 (TOEFL 신척도 기준)', opts:[['none','없음·모름'],['3.0','3.0 안팎'],['3.5','3.5 안팎'],['4.0','4.0 안팎'],['4.5','4.5 이상']]},
  {key:'sat', q:'SAT · ACT', opts:[['none','없음'],['plan','준비 중'],['1200','SAT 1200 안팎'],['1350','SAT 1350 안팎'],['1480','SAT 1480 이상']]},
  {key:'ib', q:'IB · A-Level', opts:[['none','없음'],['plan','이수 중'],['32','IB 32 안팎'],['36','IB 36 안팎'],['38','IB 38 이상']]},
  {key:'grades', q:'학교 내신', opts:[['high','상위권'],['midhigh','중상위'],['mid','중간'],['low','낮은 편']]},
  {key:'activity', q:'활동·에세이·면접 자신감', opts:[['high','강함'],['mid','보통'],['low','약함']]},
  {key:'math', q:'수학 실력', opts:[['high','강함'],['mid','보통'],['low','약함']]},
  {key:'travel', q:'시험 보러 일본에 갈 수 있나?', opts:[['yes','갈 수 있음'],['no','국외에서만 가능']]},
  {key:'langSchool', q:'일본어학교 1~2년 경유는?', opts:[['yes','감수 가능'],['maybe','조건부'],['no','바로 대학']]},
];

function buildDiag(){
  $('#diagQuestions').innerHTML = DIAG_QUESTIONS.map(({key,q,opts})=>`
    <div class="diag-q">
      <div class="diag-qt">${q}</div>
      <div class="chips" data-diag="${key}">
        ${opts.map(([v,t])=>`<button class="chip" data-v="${v}" aria-pressed="${diag[key]===v}">${t}</button>`).join('')}
      </div>
    </div>`).join('');
  $$('#diagQuestions [data-diag]').forEach(box=>{
    box.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
      box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));
      btn.setAttribute('aria-pressed','true');
      diag[box.dataset.diag] = btn.dataset.v;
      renderStrategy();
      if (typeof renderFlow==='function') renderFlow();
    }));
  });
}

function strategyRoutes(){
  const who = state.who, d = diag;
  const toefl = d.toefl==='none' ? 0 : parseFloat(d.toefl);
  const sat = {none:0,plan:1,'1200':1200,'1350':1350,'1480':1480}[d.sat];
  const ib = {none:0,plan:1,'32':32,'36':36,'38':38}[d.ib];
  const jpStrong = ['n2','n1try','n1'].includes(d.jlpt);
  const jpVeryStrong = ['n1try','n1'].includes(d.jlpt);
  const enStrong = toefl >= 4.0;
  const routes = [];

  // 1 EJU
  {
    let s = 50; const why=[], need=[];
    if (d.lang!=='en') { s+=15; why.push('일본어 수업 희망과 맞습니다'); } else { s-=25; why.push('영어 수업 희망이면 EJU 전형은 일본어 수업이 전제입니다'); }
    if (jpStrong) { s+=15; why.push('일본어 수준이 EJU 준비의 출발선에 있습니다'); } else { s-=10; why.push('일본어가 아직 약해 준비 기간이 필요합니다'); }
    if (who==='japanHS') { s-=50; why.push('일본 일반고 졸업자는 유학생 전형이 대부분 닫혀 있습니다'); }
    if (who==='foreignJP') { s+=5; why.push('일본 내 외국학교는 와세다·메이지·주오 등 가능 대학이 정해져 있습니다'); }
    if (d.math==='low') { why.push('수학이 약하면 일본어만·일본어+종합 학부를 고르는 게 유리합니다'); }
    need.push('학과별 EJU 과목 조합 확정 (종합과 이과는 동시 선택 불가)');
    need.push('영어 TOEFL 신 3.0이 많은 학부의 자격선입니다');
    routes.push({name:'EJU 유학생 전형', sub:'일본어 수업 · 도쿄권 16개 대학', score:s, why, need,
      next:'아래 01~04 단계에서 자격·계열·점수를 넣어 대학을 좁히세요.',
      url:'https://www.jasso.go.jp/ryugaku/eju/about/eju_guide/2027.html', urlLabel:'JASSO EJU 실시요항'});
  }
  // 2 English AO
  {
    let s = 35; const why=[], need=[];
    if (d.lang!=='ja') { s+=20; why.push('영어 수업 프로그램(SILS·PEARL·FLA·ICU 등)이 열립니다'); } else { s-=20; }
    if (enStrong) { s+=20; why.push('영어 수준이 영어 프로그램 자격선 근처입니다'); }
    else if (toefl>=3.5) { s+=8; why.push('영어를 한 단계 올리면 영어 프로그램이 현실권이 됩니다'); }
    else { s-=12; why.push('ICU 신 4.5·메이지 구 80 같은 영어 최저점이 있는 곳은 아직 멉니다'); }
    if (sat>=1200 || ib>=32) { s+=15; why.push('SAT/IB 점수가 있어 학력시험 요건을 채울 수 있습니다'); }
    else if (sat===1 || ib===1) { s+=7; why.push('SAT/IB 준비 중이면 출원 시점에 맞출 수 있습니다'); }
    else { why.push('PEARL·FLA·아오야마 영미문은 SAT/IB가 사실상 필수입니다'); }
    if (d.term==='sep' || d.term==='any') { s+=8; why.push('영어 프로그램은 9월 입학이 중심입니다'); } else { s-=8; why.push('4월 입학 영어 프로그램은 SILS·FLA·ICU 등으로 좁아집니다'); }
    if (d.activity==='high') { s+=7; why.push('에세이·활동이 서류 심사에서 강점이 됩니다'); }
    need.push('ICU TOEFL 신 4.5(2028부터 5.0)·메이지 English Track 구 80·아오야마 영미문 신 4.0이 공식 최저점');
    need.push('SILS·PEARL·FLA는 최저점 기재 없음 — 제출 필수, 점수는 심사에 반영');
    routes.push({name:'영어 프로그램 AO', sub:'SILS · PEARL · GIGA · FLA · ICU · 메이지 English Track', score:s, why, need,
      next:'목표 프로그램을 2~3개로 좁히고 SAT/IB와 TOEFL 일정을 역산하세요.',
      url:'https://www.waseda.jp/fire/sils/en/applicants/admission/', urlLabel:'와세다 SILS AO 공식'});
  }
  // 3 SAT/IB route emphasis
  {
    let s = 25; const why=[], need=[];
    if (sat>=1480 || ib>=38) { s+=45; why.push('도쿄대 College of Design 공식 기대 수준(SAT 1480+·IB 38+)에 닿습니다'); }
    else if (sat>=1350 || ib>=36) { s+=32; why.push('상위 영어 프로그램 서류 심사에서 경쟁력 있는 구간입니다'); }
    else if (sat>=1200 || ib>=32) { s+=20; why.push('학력시험 요건 충족용으로는 충분한 출발점입니다'); }
    else if (sat===1 || ib===1) { s+=10; why.push('준비 중이면 목표 점수를 정해 역산하세요'); }
    else { s-=10; why.push('SAT/IB가 없으면 이 경로는 지금은 닫혀 있습니다'); }
    if (d.grades==='high') { s+=8; why.push('내신이 좋아 서류 종합 심사에 유리합니다'); }
    need.push('PEARL은 IB 또는 SAT만(ACT는 2027년 9월 입학부터 인정 종료)');
    need.push('아오야마 영미문은 SAT/ACT 필수, IB 대체 불가');
    routes.push({name:'SAT · IB 학력시험 경로', sub:'PEARL · FLA · ICU Type A · 도쿄대 Design 등', score:s, why, need,
      next:'SAT와 IB 중 하나로 집중하세요. 둘 다 어중간하면 둘 다 약해집니다.',
      url:'https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/', urlLabel:'게이오 PEARL 공식'});
  }
  // 4 AO general
  {
    let s = 30; const why=[], need=[];
    if (who==='japanHS') { s+=30; why.push('일본 일반고 졸업자는 일반 AO·종합형이 본선입니다'); }
    if (who==='foreignJP') { s+=15; why.push('메이지·주오·릿쿄 등 외국학교 자격을 포함하는 종합형이 있습니다'); }
    if (who==='korea') { s+=5; why.push('한국 고교 출신을 받는 종합형(호세이 GIS A기준 등)이 일부 있습니다'); }
    if (d.activity==='high') { s+=15; why.push('활동·에세이·면접이 강한 사람에게 맞는 선발입니다'); }
    if (d.activity==='low') { s-=12; why.push('활동·에세이가 약하면 점수형 전형이 더 맞습니다'); }
    if (d.grades==='high' || d.grades==='midhigh') { s+=8; }
    need.push('학부마다 평정평균·영어 기준이 다릅니다. 목표 학부 요강 확인 필수');
    need.push('가쿠슈인 일반 AO는 일본 국적자·영주자 한정이라 외국인 전용과 구분하세요');
    routes.push({name:'AO · 종합형選抜', sub:'활동·에세이·면접 중심', score:s, why, need,
      next:'가고 싶은 학부 3곳의 종합형 요강에서 자격과 평정 기준부터 확인하세요.',
      url:'https://www.hosei.ac.jp/gis/info/article-20260610185547/', urlLabel:'호세이 GIS 자기추천 공식'});
  }
  // 5 JLPT
  {
    let s = 25; const why=[], need=[];
    if (d.jlpt==='n1') { s+=35; why.push('N1 합격이면 아오야마 일부·가쿠슈인 국제문화교류 등 대체 경로가 열립니다'); }
    else if (d.jlpt==='n1try') { s+=25; why.push('N1 응시만으로 되는 학부(아오야마 문·교육·종합문화정책)가 있습니다'); }
    else if (d.jlpt==='n2') { s+=12; why.push('릿쿄 이문화 서류선발은 N3 이상, 2028부터 N2 이상 예고입니다'); }
    else { s-=8; why.push('JLPT가 아직 약하면 대체 경로는 좁습니다'); }
    if (d.math==='low') { s+=10; why.push('기초과목 부담 없이 일본어만으로 가는 학부와 맞습니다'); }
    why.push('JLPT는 기초과목(종합·수학·이과)을 어느 대학에서도 대체하지 못합니다');
    need.push('와세다 정치경제 JLPT 대체는 2029年度 폐지 예고 — 장기 계획에 넣지 마세요');
    routes.push({name:'JLPT 대체 · 일본어만 학부', sub:'아오야마 일부 · 릿쿄 이문화 · 가쿠슈인 국제문화교류', score:s, why, need,
      next:'N1 합격 시점과 목표 학부의 대체 범위를 대조하세요.',
      url:'https://info.jees-jlpt.jp/what/', urlLabel:'JLPT 공식 안내'});
  }
  // 6 Pre-arrival
  {
    let s = 18; const why=[], need=[];
    if (who==='korea') { s+=25; why.push('한국에서 직접 출원해 도일 없이 합격 판정을 받는 제도입니다'); }
    if (who!=='korea') { s-=20; why.push('일본 국내에서 EJU를 본 경우 이 제도에 해당하지 않습니다'); }
    if (d.travel==='no') { s+=20; why.push('도일이 어려우면 이 경로와 서류선고 전형이 중심이 됩니다'); }
    if (d.travel==='yes') { s+=5; }
    need.push('명단 포함: 와세다·게이오·조치·ICU·메이지·릿쿄·주오·호세이·가쿠슈인 (2026년 12월 JASSO 명단)');
    need.push('국공립 도쿄권은 명단에 없어 본교 시험 도일이 필요합니다');
    routes.push({name:'도일 전 입학허가', sub:'국외에서 직접 출원 · EJU 성적 이용', score:s, why, need,
      next:'JASSO 명단과 대학 요강에서 학부별 선발 방식을 확인하세요.',
      url:'https://www.jasso.go.jp/ryugaku/eju/about/prearrival_admission.html', urlLabel:'JASSO 도일 전 입학허가 안내'});
  }
  // 7 Language school
  {
    let s = 25; const why=[], need=[];
    if (!jpStrong) { s+=25; why.push('일본어가 아직 약하면 일본어학교에서 B2 수준까지 올리는 경로가 현실적입니다'); }
    if (jpVeryStrong) { s-=20; why.push('이미 N1 수준이면 일본어학교 경유는 시간 낭비가 될 수 있습니다'); }
    if (d.langSchool==='yes') { s+=18; }
    if (d.langSchool==='no') { s-=25; why.push('바로 대학 희망이면 직접 지원 경로에 집중하세요'); }
    if (who==='japanHS' || who==='foreignJP') { s-=10; why.push('이미 일본에 있으면 일본어학교보다 전형 준비가 우선입니다'); }
    need.push('재류자격 「유학」으로 일본어교육기관 재적은 통상 최장 2년');
    need.push('대학 수업 이해에는 B2 이상 일본어가 요구됩니다 (출입국재류관리청)');
    routes.push({name:'일본어학교 경유', sub:'1~2년 일본어 집중 후 대학 진학', score:s, why, need,
      next:'입학 시기(4월·10월)와 EJU 응시 회차를 맞춰 학교를 고르세요.',
      url:'https://www.moj.go.jp/isa/applications/resources/nyuukokukanri07_00159.html', urlLabel:'출입국재류관리청 공식 안내'});
  }
  // 8 National university exam type
  {
    let s = 30; const why=[], need=[];
    if (d.math==='high') { s+=15; why.push('수학이 강하면 본교 학력검사가 있는 국공립 전형에서도 버틸 수 있습니다'); }
    if (d.math==='low') { s-=15; why.push('본교 수학 시험이 있는 전형은 부담이 큽니다'); }
    if (who==='korea') { s+=10; why.push('한국 고교 졸업자는 국공립 유학생 전형 자격이 열려 있습니다'); }
    if (who!=='korea') { s-=18; why.push('일본 내 외국학교·일반고는 국공립 유학생 전형 자격이 대부분 닫혀 있습니다'); }
    if (d.travel==='no') { s-=25; why.push('본교 시험은 일본 현지 실시라 도일이 필요합니다'); }
    need.push('히토쓰바시는 EJU 3과목 합계 680점 이상이 출원 자격, 본교 일본어 시험 580점');
    need.push('전기통신대는 본교 수학·이과·일본어 학력검사가 따로 있습니다');
    routes.push({name:'국공립 본고사형', sub:'EJU + 본교 시험 · 히토쓰바시·도립대·전기통신대 등', score:s, why, need,
      next:'EJU 점수와 본교 시험 과목을 함께 준비하는 일정표를 만드세요.',
      url:'https://juken.hit-u.ac.jp/admission/info/guidelines/files/R9ryuugaku_youkou.pdf', urlLabel:'히토쓰바시 공식 요강'});
  }

  routes.forEach(r=> r.score = Math.max(5, Math.min(97, Math.round(r.score))));
  return routes.sort((a,b)=>b.score-a.score);
}

function renderStrategy(){
  const routes = strategyRoutes();
  const top = routes[0];
  $('#strategyResult').innerHTML = `
    <div class="strat-top">
      <div class="kicker">STRATEGY</div>
      <div class="big-count" style="font-size:clamp(28px,7vw,44px)">1순위는 <b>${top.name}</b></div>
      <p class="note">적합도는 입력한 실력·조건과 경로 요건의 맞음 정도입니다. <b>합격 확률이 아닙니다.</b> 최저점이 없는 전형은 점수가 심사에 반영됩니다.</p>
    </div>
    ${routes.map((r,i)=>`
      <article class="uni">
        <div class="uni-top">
          <span class="uni-name">${i+1}. ${r.name}</span><span class="uni-ja">${r.sub}</span>
          <span class="badge ${r.score>=65?'ok':r.score>=45?'review':'no'}">적합도 ${r.score}</span>
        </div>
        <div class="fitbar"><i style="width:${r.score}%"></i></div>
        <div class="rows" style="margin-top:12px">
          ${r.why.map(w=>`<div class="row"><span class="k">이유</span><span>${w}</span></div>`).join('')}
          ${r.need.map(n=>`<div class="row"><span class="k">필요</span><span>${n}</span></div>`).join('')}
          <div class="row"><span class="k">다음</span><span><b>${r.next}</b></span></div>
        </div>
        <div class="src">근거: <a href="${r.url}" target="_blank" rel="noopener">${r.urlLabel}</a></div>
      </article>`).join('')}`;
}
