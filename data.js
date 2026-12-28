// EJU GUIDE data — 2027年度 공식 요강 기준, 확인일 2026-12-28
// elig: korea=한국 고교 졸업, foreignJP=일본 내 외국학교(동경한국학교 등 중고 재적), japanHS=일본 일반고 졸업 외국인
// status: ok=지원 가능, review=개별심사·문의 필요, no=지원 불가
const UNIS = [
{
  id:'waseda', nameKo:'와세다대학', nameJa:'早稲田大学', kind:'사립',
  examName:'外国学生のための学部入学試験', apply:'6월 (2027年度: 2026-06-01~06-18, 가장 빠름)',
  selection:'1차 서류 → 2차 면접 (정치경제·인간과학은 필기 추가)',
  validity:'EJU 전년 11월·당해 6월 중 1회, 출제 언어 일본어만. 영어 전년 10월~당해 5월 응시분, ETS 직송(9342)',
  source:'https://www.waseda.jp/inst/admission/assets/uploads/2026/02/01_2027_gaikokugakusei_nyushiyoukou.pdf',
  sourceLabel:'2027年度 외국학생입시 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'ok', japanHS:'no'},
  eligNote:{
    korea:'일본 교육제도 이외 과정의 중등교육기관 수료가 요건. 국적·일본 거주 기간 무관 명시.',
    foreignJP:'중등교육기관 소재국 불문 명시 — 동경한국학교 등 일본 내 외국학교도 지원 가능.',
    japanHS:'최종 학력이 일본 교육제도인 경우 이 전형 대상이 아닙니다. 12년 미만 과정은 지정·개별심사 예외가 있어 출원 전 문의 필요.'},
  programs:[
    {fields:['law','business'], faculty:'정치경제학부', eju:'일본어 (또는 JLPT)', ejuMinText:'최저점 없음 (제출 필수, 서류심사 반영)', eng:'TOEFL iBT 또는 IELTS, 최저점 없음', note:'2028年度부터 JLPT는 N1·1급만, 2029年度부터 EJU 일본어+수학 필수·JLPT 불가로 변경 공지'},
    {fields:['law'], faculty:'법학부', eju:'일본어 + 종합과목', ejuMinText:'최저점 없음', eng:'TOEFL / IELTS / 독일어 / 프랑스어, 최저점 없음'},
    {fields:['business'], faculty:'상학부', eju:'일본어 + 종합과목 + 수학 코스1', ejuMinText:'최저점 없음', eng:'TOEFL iBT만, 최저점 없음'},
    {fields:['human','business'], faculty:'사회과학부 · 스포츠과학부', eju:'일본어 + 종합과목 + 수학 (코스1 또는 2)', ejuMinText:'최저점 없음', eng:'TOEFL iBT만, 최저점 없음'},
    {fields:['human','intl'], faculty:'문화구상학부 · 문학부', eju:'일본어만', ejuMinText:'최저점 없음', eng:'TOEFL iBT만, 최저점 없음', note:'2029年度부터 종합과목 추가 공지'},
    {fields:['human'], faculty:'교육학부', eju:'교육학전수 일본어+수학1 / 평생교육 일본어+종합 / 영어영문 JLPT N1·1급만(EJU 불가)', ejuMinText:'최저점 없음', eng:'TOEFL 또는 IELTS, 최저점 없음'},
    {fields:['human','science'], faculty:'인간과학부', eju:'일본어 (또는 JLPT N1), 수학 임의 제출', ejuMinText:'최저점 없음. 수학 150점 이상이면 1차 필기 면제', eng:'TOEFL 또는 IELTS, 최저점 없음'},
    {fields:['science'], faculty:'이공 3학부 (기간·창조·선진)', eju:'일본어 + 수학 코스2 + 이과 2과목 (학과별 과목 패턴 지정)', ejuMinText:'최저점 없음', eng:'TOEFL / TOEIC L&R / IELTS, 최저점 없음'},
  ]
},
{
  id:'keio', nameKo:'게이오대학', nameJa:'慶應義塾大学', kind:'사립',
  examName:'外国人留学生対象入学試験 (문·경제·법·상·이공)', apply:'10월 (2027年度: Web 2026-10-14~10-28)',
  selection:'문·상 서류→면접, 경제·법·이공 서류만으로 판정',
  validity:'EJU 최대 4회분 제출 가능(전부 심사 채용), 일본어 출제만. 영어 최대 3회분, ETS 직송(0773) 마감 엄수',
  source:'https://www.keio.ac.jp/fixed-files/ryugaku_youkou.pdf',
  sourceLabel:'유학생입시 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'no', japanHS:'no'},
  eligNote:{
    korea:'일본 이외 국가에서 중·고 전 과정(6학학년) 수료 + 해당국 대학입학자격이 요건.',
    foreignJP:'지리적으로 외국에서 중·고 전 과정 수료가 요건이라 일본 내 외국학교 장기 재적자는 불가. 예외: 중학 해외 수료 + 일본 내 외국계 고교 2년 이내(문·경제·법·상만).',
    japanHS:'불가. 교환유학 등 일본 고교 재적 1년 이내 + 해외 고교 졸업인 경우만 예외.'},
  programs:[
    {fields:['human'], faculty:'문학부', eju:'일본어 + 종합과목', ejuMinText:'기준점 없음 명기', eng:'TOEFL iBT 또는 IELTS만, 기준점 없음 명기'},
    {fields:['business'], faculty:'경제학부 · 상학부', eju:'일본어 + 종합과목 + 수학 (코스1 또는 2)', ejuMinText:'기준점 없음 명기', eng:'TOEFL iBT 또는 IELTS만, 기준점 없음 명기'},
    {fields:['law'], faculty:'법학부', eju:'일본어 + 종합과목 + 수학 코스1', ejuMinText:'기준점 없음 명기', eng:'TOEFL iBT 또는 IELTS만, 기준점 없음 명기'},
    {fields:['science'], faculty:'이공학부', eju:'일본어 + 수학 코스2 + 이과 (물리+화학 고정, 생물 불가)', ejuMinText:'기준점 없음 명기', eng:'TOEFL iBT 또는 IELTS만, 기준점 없음 명기'},
  ]
},
{
  id:'sophia', nameKo:'조치대학', nameJa:'上智大学', kind:'사립',
  examName:'外国人入学試験 (국제교양 제외 전 학부, 1개 학과만 출원)', apply:'2027年度 7월, 2028年度부터 8월 하순으로 이동 공지',
  selection:'학과시문(필기)+면접+서류 종합 (2028年度부터 이공 3학과는 면접만)',
  validity:'EJU 전년 6·11월 + 당해 6월 중 1회, 출제 언어 무관, 1회분만 제출',
  source:'https://adm.sophia.ac.jp/jpn/gakubu_tokubetsu_ad/gaikokujin/',
  sourceLabel:'외국인입학시험 공식 페이지 (기준표 링크 포함)',
  elig:{korea:'ok', foreignJP:'review', japanHS:'review'},
  eligNote:{
    korea:'일본 국적이 없는 외국인으로 12년 이상 학교교육 수료, 일본 제도 중·고 재적 합계 4년 미만.',
    foreignJP:'일본 교육제도 학교가 아니므로 4년 상한에 산입되지 않아 원칙 가능. 단 문부과학성 미인가 외국계 고교는 개별 입학자격심사가 필요해 학교 인가 여부 확인 필요.',
    japanHS:'일본 제도 중·고 재적 합계 4년 미만이면 가능(예: 고교 3년만 일본), 중고 6년이면 불가.'},
  programs:[
    {fields:['law','business','human','intl','science'], faculty:'전 학부·학과 (학과별 기준점 상이)',
     eju:'학과별 지정 과목 (공식 기준표 확인 필수)',
     ejuMinText:'학과별 EJU 출원 기준점 있음 — 미달 시 출원 불가. 2027年度 학과별 수치는 공식 기준표가 이미지 파일이라 이 앱에서 미확인으로 둡니다. 반드시 공식 표를 직접 확인하세요',
     eng:'영문·심리·사회·경영·외국어 전 학과·종합글로벌·이공 전 학과는 영어 등 외국어 검정 제출 필요, 그 외 제출 불필요. 학과별 기준 수치는 공식 표 확인 필요',
     note:'2028年度 모집 중단: 문 독일문·프랑스문, 종합인간과학 심리, 경제 경제·경영'},
  ]
},
{
  id:'icu', nameKo:'ICU (국제기독교대학)', nameJa:'国際基督教大学', kind:'사립',
  examName:'EJU 전형은 2027年度가 마지막, 2028年度부터 폐지', apply:'EJU 전형 최종 2026-12 출원 / 이후 영어 전형만',
  selection:'EJU 전형: 서류 → 온라인 면접 (일·영). 영어 전형: Type A 서류만, Type B 서류+면접',
  validity:'EJU 전년·당해 각 6·11월 중 1회. 영어 출원 전년 1월 1일 이후 응시분',
  source:'https://www.icu.ac.jp/admissions/undergraduate/exam/eju/',
  sourceLabel:'EJU 전형 공식 페이지 (폐지 공지 포함)',
  elig:{korea:'review', foreignJP:'review', japanHS:'no'},
  eligNote:{
    korea:'EJU 전형은 외국 제도에서 고교 최종학년 기준 연속 6년 이상 교육이 요건(고교 3년만 한국이면 불가). 2028년 입학부터는 영어 전형만 남습니다.',
    foreignJP:'문부과학대신 지정 외국학교 수료자 포함, 외국 제도 6년 충족 시 가능했으나 EJU 전형 자체가 2028年度부터 폐지됩니다.',
    japanHS:'EJU 전형 불가. 영어 전형 Type A(일본 고교 등)는 별도 요건 확인 필요.'},
  programs:[
    {fields:['human','intl','business','law','science'], faculty:'교양학부 아츠·사이언스학과 (단일 학과)',
     eju:'일본어+종합+수학(코스1·2) 또는 일본어+수학2+이과2 (EJU 전형, 2027年度까지)',
     ejuMinText:'최저점 기재 없음',
     eng:'EJU 전형: TOEFL/IELTS 제출 필수, 최저점 없음. 영어 전형(2028~): TOEFL 신 4.5(구 79) 또는 IELTS 6.5 이상이 출원 자격',
     engMin:{toefl:4.5, text:'TOEFL 신척도 4.5 또는 IELTS 6.5 (영어 전형 기준)'}},
  ]
},
{
  id:'hitotsubashi', nameKo:'히토쓰바시대학', nameJa:'一橋大学', kind:'국립',
  examName:'私費外国人留学生選抜 (상·경제·법·사회)', apply:'11월 (2027年度: 2026-11-09~11-18 필착)',
  selection:'총 2,000점 환산 (EJU 1,000 + TOEFL 420 + 본교 일본어 시험 580), 면접 없음',
  validity:'EJU 전년 제1회~당해 제1회 (당해 11월 회차 사용 불가). TOEFL ETS 직송(0436)',
  source:'https://juken.hit-u.ac.jp/admission/info/guidelines/files/R9ryuugaku_youkou.pdf',
  sourceLabel:'2027年度 유학생선발 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'no', japanHS:'no'},
  eligNote:{
    korea:'외국에서 12년 과정 수료가 요건. 한국 검정고시 합격자도 명시.',
    foreignJP:'요강이 「외국 = 지도상의 외국」으로 명시해 불가. 예외는 일본 초·중·고 재학 통산 4년 이내かつ고교 1년 이내뿐.',
    japanHS:'원칙 불가. 위 예외에 해당할 때만 가능.'},
  programs:[
    {fields:['business','law','human'], faculty:'상 · 경제 · 법 · 사회학부',
     eju:'일본어(기술 제외) + 종합과목 + 수학 코스1',
     ejuMinText:'3과목 합계 680점 이상이 출원 자격 (800점 만점)',
     ejuMin:{total:680},
     eng:'TOEFL iBT만 (대체 불가), 신척도 3.0 이상 (구 48)',
     engMin:{toefl:3.0, text:'TOEFL 신척도 3.0'}},
  ]
},
{
  id:'tufs', nameKo:'도쿄외국어대학', nameJa:'東京外国語大学', kind:'국립',
  examName:'私費外国人留学生選抜 / EJU利用選抜(국제일본)', apply:'10월 (2027年度: 2026-10-08~10-16 Web)',
  selection:'1차 서류 → 2차 소논문+면접 (국제일본은 서류+면접)',
  validity:'EJU 전년 6·11월 또는 당해 6월 중 1회 (당해 11월 사용 불가)',
  source:'https://www.tufs.ac.jp/documents/admission/exam/01_2027_shihiryu_yoko.pdf',
  sourceLabel:'2027年度 사비유학생선발 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'review', japanHS:'review'},
  eligNote:{
    korea:'외국에서 12년 과정 수료 등 표준 자격 충족.',
    foreignJP:'표준 자격은 외국 소재 명시라 불해당. 개별 입학자격심사 루트 있음 (신청 기한 출원 약 1개월 전).',
    japanHS:'표준 자격 불해당, 개별심사 루트 대상 문면.'},
  programs:[
    {fields:['intl','human'], faculty:'언어문화학부 · 국제사회학부 · 국제일본학부',
     eju:'일본어 + 종합과목 (수학·이과 불요)',
     ejuMinText:'최저점 기재 없음',
     eng:'TOEFL/TOEIC(L&R+S&W)/IELTS/英検/GTEC/TEAP/캠브리지 중 1개, 최저점 없음'},
  ]
},
{
  id:'tmu', nameKo:'도쿄도립대학', nameJa:'東京都立大学', kind:'공립',
  examName:'特別選抜（私費外国人留学生入試）', apply:'경제경영 9월 하순 / 그 외 학부 12월 초 (기간 짧음)',
  selection:'1차 EJU 성적 → 2차 학력시험+면접',
  validity:'EJU 전년·당해 실시분 (경제경영은 당해 11월 회차 제외). 영어 자택응시 불가',
  source:'https://www.tmu.ac.jp/assets/files/download/entrance/guide/2026/2027_tsg_bosyuuyoukou.pdf',
  sourceLabel:'2027年度 특별선발 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'review', japanHS:'review'},
  eligNote:{
    korea:'외국에서 정규 12년 과정 수료가 요건.',
    foreignJP:'표준 자격은 외국 소재 전제. 개별 인정 루트 있음 (사전 신청 기한: 경제경영 8월, 그 외 10월 패턴).',
    japanHS:'일본 중·고 재적 통산 3년 이내かつ12년째 외국 수료만 표준 인정, 그 외 개별 인정.'},
  programs:[
    {fields:['business'], faculty:'경제경영학부',
     eju:'일본어(기술 제외) + 종합과목 + 수학 (코스1·2 선택, 배점 상이), 출제 언어 일본어',
     ejuMinText:'최저점 기재 없음 (1차는 EJU 성적으로 선발)',
     eng:'TOEFL 신 3.0(구 42) 또는 IELTS 4.0 이상, 2차에서 환산 반영',
     engMin:{toefl:3.0, text:'TOEFL 신척도 3.0 또는 IELTS 4.0'}},
    {fields:['human','law','science'], faculty:'인문사회 · 법 · 이학 · 도시환경 · 시스템디자인',
     eju:'학과별 지정 과목 — 요강 별표가 이미지 표라 이 앱에서 미확인. 공식 요강 원본 확인 필수',
     ejuMinText:'최저점 기재 없음',
     eng:'학부별 TOEFL 응시 필수 또는 TOEFL/IELTS·TOEIC(L&R+S&W) 중 1개, 최저점 없음'},
  ]
},
{
  id:'tuat', nameKo:'도쿄농공대학', nameJa:'東京農工大学', kind:'국립',
  examName:'特別選抜 私費外国人留学生入試 (농·공)', apply:'1월 중·하순 (2027年度: 2027-01-15~01-25 필착)',
  selection:'EJU 800점 + 면접(구두시문 포함) 200점',
  validity:'EJU 당해 6월 또는 11월 중 1회만. TOEFL ETS 직송만 인정(도착 최대 2개월)',
  source:'https://www.tuat.ac.jp/documents/tuat/admission/nyushi_gakubu/youkou/R9_tokubetu_youkou.pdf',
  sourceLabel:'2027年度 특별선발 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'review', japanHS:'review'},
  eligNote:{
    korea:'외국에서 12년 과정 수료가 요건.',
    foreignJP:'자격이 「지리적·장소적으로 외국」 명시. 개별 입학자격심사 루트 있음 (서류 기한 11월 패턴, 사전 문의 필수).',
    japanHS:'개별심사 루트 문면상 가능.'},
  programs:[
    {fields:['science'], faculty:'농학부 · 공학부 전 학과',
     eju:'일본어 + 수학 코스2 + 이과 2과목 (학과별 이과 지정)',
     ejuMinText:'최저점 기재 없음',
     eng:'TOEIC L&R 500 또는 TOEFL 구 52 상당 중 1개. TOEFL 신척도는 섹션별 대학 환산표로 합산',
     engMin:{toeic:500, text:'TOEIC 500 또는 TOEFL 구 52 상당'}},
  ]
},
{
  id:'uec', nameKo:'전기통신대학', nameJa:'電気通信大学', kind:'국립',
  examName:'私費外国人留学生選抜 (정보이공학역)', apply:'1월 중순 (2027年度: 2027-01-18~01-20 필착)',
  selection:'EJU + 본교 학력검사(수학·이과/정보·일본어) + 면접 종합',
  validity:'EJU 당해연도 실시분. 영어 전년 4월 이후 응시분',
  source:'https://www.uec.ac.jp/education/undergraduate/admission/pdf/2027shihigai.pdf',
  sourceLabel:'2027年度 사비유학생선발 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'review', japanHS:'no'},
  eligNote:{
    korea:'일본 국외에서 12년 과정 수료가 요건.',
    foreignJP:'국제평가단체 인정 시설 12년 과정은 소재지 제한 문면이 없으나 해당 여부는 미확인. 출원 전 입시과 조회 필요.',
    japanHS:'일본 고등학교 졸업자 출원 불가 명문.'},
  programs:[
    {fields:['science'], faculty:'정보이공학역 Ⅰ·Ⅱ·Ⅲ류',
     eju:'일본어 + 이과 (물리+화학 고정) + 수학 코스2',
     ejuMinText:'최저점 기재 없음',
     eng:'TOEFL 신 3.0(구 46) 또는 TOEIC L&R 450 이상',
     engMin:{toefl:3.0, toeic:450, text:'TOEFL 신척도 3.0 또는 TOEIC 450'}},
  ]
},
{
  id:'tus', nameKo:'도쿄이과대학', nameJa:'東京理科大学', kind:'사립',
  examName:'外国人留学生入学試験 Ⅰ期·Ⅱ期 (연 2회)', apply:'Ⅰ期 8월 하순~9월 초 / Ⅱ期 11월 하순~12월 초',
  selection:'Ⅰ期 서류+EJU+면접·구두시문, Ⅱ期 이학부제1부는 서류선고형',
  validity:'Ⅰ期 전년 11월·당해 6월, Ⅱ期 당해 6·11월. EJU 출제 언어 일본어만',
  source:'https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student_v2.pdf',
  sourceLabel:'2027年度 외국인유학생입시 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'review', japanHS:'no'},
  eligNote:{
    korea:'외국에서 12년 과정 수료가 요건.',
    foreignJP:'국제평가단체 인정 시설은 소재지 제한 문면이 없으나, 일본 교육제도 고교 재적·졸업자 자격 없음 명문이 있어 출원 1개월 전 문의 폼으로 자격 확인 필요.',
    japanHS:'일본 교육제도에 따른 고등학교 재적·졸업자는 자격 없음 명문.'},
  programs:[
    {fields:['science'], faculty:'이학·약학·공학·창역이공·창역정보·선진공학부',
     eju:'일본어 + 수학 코스2 (코스1 불가) + 이과 2과목 (학과별 필수 지정)',
     ejuMinText:'자격 최저점 없음. Ⅰ期 취득 목안(자격 아님): 일본어 300 · 수학2 120 · 이과 130',
     eng:'TOEFL iBT 또는 TOEIC L&R 중 1개, 기준점 없음 (Home Edition·ITP·IP 불가)'},
    {fields:['business'], faculty:'경영학부',
     eju:'일본어 + 수학 코스2 (이과 없음)',
     ejuMinText:'자격 최저점 없음',
     eng:'TOEFL iBT 또는 TOEIC L&R 중 1개, 기준점 없음'},
  ]
},
{
  id:'meiji', nameKo:'메이지대학', nameJa:'明治大学', kind:'사립',
  examName:'外国人留学生入学試験 Ⅰ型·Ⅱ型(서류만, 국외 거주 제한)', apply:'전기 8월 하순~9월 초 / 상Ⅱ 후기 10월 하순',
  selection:'Ⅰ형 1차 서류 → 2차 소논문·구두 등 학부별, Ⅱ형 서류만',
  validity:'EJU 전기 전년 제1·2회+당해 제1회 (상Ⅱ는 당해 제2회까지). TOEFL ETS 직송(7713), Test Date만',
  source:'https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf',
  sourceLabel:'2027年度 외국인유학생입시 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'ok', japanHS:'no'},
  eligNote:{
    korea:'외국 12년 과정 수료가 요건.',
    foreignJP:'문부과학대신 지정 국내 외국학교 수료자를 명문으로 포함, 재적 상한 없음 — 지원 가능.',
    japanHS:'원칙 불가. 외국 고교 최종학년 포함 연속 2년 이상 재적·수료, IB 등, 개별심사인 경우만 예외.'},
  programs:[
    {fields:['law'], faculty:'법학부', eju:'일본어 + (종합과목 / 수학 중 1)', ejuMinText:'최저점 없음', eng:'TOEFL 신 3.0(구 45) 이상만 인정', engMin:{toefl:3.0,text:'TOEFL 신척도 3.0'}},
    {fields:['business'], faculty:'상학부', eju:'Ⅰ형 일본어+종합 / Ⅱ형(국외) 일본어+종합+수학1', ejuMinText:'최저점 없음', eng:'TOEFL 신 3.0(구 48) 또는 TOEIC 600 이상', engMin:{toefl:3.0,toeic:600,text:'TOEFL 신척도 3.0 또는 TOEIC 600'}},
    {fields:['business'], faculty:'경영학부', eju:'일본어 + 종합과목', ejuMinText:'최저점 없음', eng:'TOEFL 신 3.0(구 41) 이상만 인정', engMin:{toefl:3.0,text:'TOEFL 신척도 3.0'}},
    {fields:['law','business'], faculty:'정치경제학부', eju:'일본어 + (종합과목 / 수학1 중 1)', ejuMinText:'최저점 없음', eng:'TOEFL/TOEIC/IELTS 중 1개, 기준점 없음'},
    {fields:['human'], faculty:'문학부', eju:'일본어 + 종합과목 + 수학 코스1', ejuMinText:'최저점 없음', eng:'영어 제출 불필요'},
    {fields:['human','intl'], faculty:'정보커뮤니케이션학부', eju:'일본어 + 종합과목', ejuMinText:'최저점 없음', eng:'TOEFL 신 3.0(구 42) 또는 TOEIC 550 이상', engMin:{toefl:3.0,toeic:550,text:'TOEFL 신척도 3.0 또는 TOEIC 550'}},
    {fields:['intl','human'], faculty:'국제일본학부', eju:'일본어 + 종합과목', ejuMinText:'최저점 없음', eng:'Ⅰ형 TOEFL 신 3.0·TOEIC 565·IELTS 4.0 / Ⅱ형 TOEFL 신 3.0·TOEIC 600·IELTS 4.0', engMin:{toefl:3.0,toeic:565,text:'TOEFL 신척도 3.0 또는 TOEIC 565(Ⅰ형) 이상'}, note:'2028年度부터 TOEFL만 인정·Ⅱ형 폐지 예고'},
    {fields:['science'], faculty:'이공학부 · 농학부 · 종합수리과학부', eju:'이공 일본어+이과(물리·화학)+수학2 / 농 학과별 / 종합수리 일본어+수학2+이과1', ejuMinText:'최저점 없음', eng:'이공 TOEFL/TOEIC만(IELTS 불가) 기준점 없음, 농·종합수리 3종 중 1개 기준점 없음'},
  ]
},
{
  id:'aoyama', nameKo:'아오야마가쿠인대학', nameJa:'青山学院大学', kind:'사립',
  examName:'外国人留学生入学者選抜', apply:'9월 초~중순 (서류 필착)',
  selection:'2단계: 1차 요건 성적 → 2차 서류+캠퍼스 시험. 이공은 1단계',
  validity:'EJU 전년 6월 이후, 영어 제출 말일 기준 2년 이내. 재류자격 「유학」 취득 필수',
  source:'https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf',
  sourceLabel:'2027年度 외국인유학생선발 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'no', japanHS:'no'},
  eligNote:{
    korea:'외국 12년 과정 수료가 요건.',
    foreignJP:'국내 외국학교 취학자는 일부 학부 출원 불인정, 나머지도 취학 1년 이내만 인정 — 중고 장기 재적자는 전 학부 불가.',
    japanHS:'원칙 불가. 일본 고교 재적 1년 이내, IB 등 예외만 가능.'},
  programs:[
    {fields:['human'], faculty:'문학부(영미문 제외) · 교육인간과학부', eju:'일본어(기술 제외)만, JLPT N1 응시로 대체 가능', ejuMinText:'최저점 없음', eng:'영어 불필요'},
    {fields:['business'], faculty:'경제학부', eju:'일본어 + 종합과목 (JLPT 대체 없음)', ejuMinText:'최저점 없음', eng:'영어 불필요'},
    {fields:['business'], faculty:'경영학부', eju:'일본어 + 종합과목 + 수학 코스1', ejuMinText:'최저점 없음', eng:'영어 불필요'},
    {fields:['law'], faculty:'법학부', eju:'일본어만 (출제 언어 일본어)', ejuMinText:'일본어 270점 이상 (기술 제외)', ejuMin:{jp:270}, eng:'영어 불필요'},
    {fields:['intl','law','business'], faculty:'국제정치경제학부', eju:'일본어(기술 포함), JLPT N1 합격으로 대체 가능', ejuMinText:'일본어 270점 이상 (기술 포함)', eng:'TOEFL 신 3.5(구 61) 또는 TOEIC 590 또는 IELTS 5.0 이상', engMin:{toefl:3.5,toeic:590,text:'TOEFL 신척도 3.5 또는 TOEIC 590 또는 IELTS 5.0'}},
    {fields:['human','intl'], faculty:'종합문화정책학부', eju:'일본어(기술 포함)만, JLPT N1 응시 대체 가능', ejuMinText:'최저점 없음', eng:'TOEFL 신 3.0(구 44) 또는 TOEIC 550 또는 IELTS 4.0 이상', engMin:{toefl:3.0,toeic:550,text:'TOEFL 신척도 3.0 또는 TOEIC 550'}},
    {fields:['science'], faculty:'이공학부', eju:'일본어만, JLPT N1 합격 대체 가능', ejuMinText:'일본어 270점 이상', ejuMin:{jp:270}, eng:'TOEFL 또는 IELTS 제출, 기준점 없음(합부 판정 사용)', note:'2028年度부터 JLPT 대체 폐지, EJU 일본어 270+이과+수학2 필수 예고'},
    {fields:['human','science'], faculty:'사회정보학부', eju:'자격① 일본어+종합+수학1 / 자격② 일본어+수학2', ejuMinText:'자격① 일본어 270·종합 110·수학1 100 이상 / 자격② 일본어 270·수학2 110 이상', eng:'TOEFL 신 3.0(구 50) 또는 TOEIC 500 또는 IELTS 4.5 이상', engMin:{toefl:3.0,toeic:500,text:'TOEFL 신척도 3.0 또는 TOEIC 500'}},
  ]
},
{
  id:'rikkyo', nameKo:'릿쿄대학', nameJa:'立教大学', kind:'사립',
  examName:'外国人留学生入試 (서류선고 중심, 제도별 별도 요강)', apply:'11학부 11월 초 / 이문화·법 글로벌 9월 하순~10월 초',
  selection:'서류선고는 서류만 종합평가. 이문화 필기·면접 제도는 필기+면접',
  validity:'EJU 직근 4회 (2028부터 3회로 축소, 2027년 11월 회차는 2028 출원 사용 불가 예고). 영어 출원 초일 기준 2년 이내, 4기능만',
  source:'https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf',
  sourceLabel:'2027年度 외국인유학생입시 요강 11학부 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'no', japanHS:'no'},
  eligNote:{
    korea:'7~12학년 중 5년 이상을 외국(일본 이외 국가)에서 수료가 요건.',
    foreignJP:'「외국 = 일본 이외의 나라」 명시라 일본 내 외국학교 재적은 산입되지 않아 불가.',
    japanHS:'원칙 불가. 외국에서 5년 이상 수료 이력이 있을 때만 가능.'},
  programs:[
    {fields:['human'], faculty:'문 · 사회 · 커뮤니티복지 · 스포츠웰니스학부', eju:'일본어 + 종합과목', ejuMinText:'2027年度 최저점 없음. 2028年度부터 일본어 270 이상 신설 예고', eng:'TOEFL 신 3.0(구 42) 등 6종 중 1개 (TOEIC 불가)', engMin:{toefl:3.0,text:'TOEFL 신척도 3.0 등'}},
    {fields:['business'], faculty:'경영학부', eju:'일본어 + 종합과목 + 수학 코스1', ejuMinText:'2027年度 최저점 없음 (2028 일본어 270 신설 예고)', eng:'TOEFL 신 3.5(구 42 병기) 등 6종+TOEIC, TOEIC은 L&R+(S&W×2.5) 1,150 이상', engMin:{toefl:3.5,text:'TOEFL 신척도 3.5 등'}},
    {fields:['business','human','law'], faculty:'경제 · 관광 · 현대심리학부', eju:'경제·심리 일본어+종합+수학1 / 관광·영상신체 일본어+종합', ejuMinText:'2027年度 최저점 없음 (2028 일본어 270 신설 예고)', eng:'6종+TOEIC 중 1개, 기준점 없음(응시·제출만)'},
    {fields:['science','law','human'], faculty:'이학 · 법(글로벌 제외) · 환경학부', eju:'이·환경 일본어+이과2+수학2 / 법 일본어+종합+수학1', ejuMinText:'2027年度 최저점 없음 (2028 일본어 270 신설 예고)', eng:'6종 중 1개, 기준점 없음'},
    {fields:['intl','human'], faculty:'이문화커뮤니케이션학부', eju:'서류선고 EJU 불요·JLPT N3 이상(2028 N2 상향 예고) / 필기·면접 제도 EJU·JLPT 불요', ejuMinText:'EJU 최저점 없음', eng:'서류선고 IELTS 6.0 또는 TOEFL 신 4.5(구 80)만 / 필기·면접 TOEFL 신 3.5 등', engMin:{toefl:4.5,text:'TOEFL 신척도 4.5 또는 IELTS 6.0 (서류선고 기준)'}},
    {fields:['law','intl'], faculty:'법학부 국제비즈니스법 글로벌코스', eju:'EJU·JLPT 불요', ejuMinText:'없음', eng:'TOEFL 신 4.5(구 80) 또는 IELTS 6.0 등 (TOEIC 불가)', engMin:{toefl:4.5,text:'TOEFL 신척도 4.5 또는 IELTS 6.0 등'}},
  ]
},
{
  id:'chuo', nameKo:'주오대학', nameJa:'中央大学', kind:'사립',
  examName:'外国人留学生入学試験 (4월 입학)', apply:'10월 하순~11월 중순 (학부별 상이)',
  selection:'1차 서류 → 2차 면접 (경제·상A·종합정책은 소논문 추가, 국제경영A는 영어 필기+면접)',
  validity:'EJU 당해연도 제1·2회만. 영어 TOEFL/TOEIC/IELTS 3종만, Home Edition 불가',
  source:'https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf',
  sourceLabel:'2027年度 외국인유학생입시 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'ok', japanHS:'no'},
  eligNote:{
    korea:'외국 12년 과정 수료가 요건.',
    foreignJP:'문부과학대신 지정 외국학교 수료자 자격이 있고, 재적 3년 상한에서 지정교는 명시 제외 — 지원 가능.',
    japanHS:'일본 고교만 졸업자는 출원 요건에 해당하지 않음 명문.'},
  programs:[
    {fields:['law'], faculty:'법학부', eju:'일본어만', ejuMinText:'최저점 없음 (합격 기준점 없음 요강 명시)', eng:'TOEFL 신 3.0(구 42) 또는 TOEIC 480 또는 IELTS 4.5 이상', engMin:{toefl:3.0,toeic:480,text:'TOEFL 신척도 3.0 또는 TOEIC 480'}},
    {fields:['business','human','intl'], faculty:'경제 · 상A · 문 · 종합정책학부', eju:'일본어만', ejuMinText:'최저점 없음', eng:'종합정책 TOEFL 신 3.0(구 56)·TOEIC 550·IELTS 4.5 이상, 그 외 기준 없음 제출 필수', engMin:{toefl:3.0,toeic:550,text:'종합정책 기준 TOEFL 신척도 3.0 또는 TOEIC 550'}},
    {fields:['business'], faculty:'상학부 B방식', eju:'일본어 + 종합과목 + 수학 (코스1 또는 2)', ejuMinText:'최저점 없음', eng:'TOEFL 신 2.5(구 39) 또는 TOEIC 470 또는 IELTS 4.5 이상', engMin:{toefl:2.5,toeic:470,text:'TOEFL 신척도 2.5 또는 TOEIC 470'}},
    {fields:['intl','business'], faculty:'국제경영학부 A방식', eju:'일본어만', ejuMinText:'최저점 없음', eng:'TOEFL 신 3.0(구 42) 또는 IELTS 4.0 또는 TOEIC L&R 550+S&W 240 이상', engMin:{toefl:3.0,text:'TOEFL 신척도 3.0 또는 IELTS 4.0 등'}},
    {fields:['science','human'], faculty:'이공 3학부 · 스포츠정보학부', eju:'이공 일본어+수학2+이과2 / 스포츠정보 일본어+수학', ejuMinText:'최저점 없음', eng:'TOEFL/TOEIC/IELTS 중 1개, 기준 없음 제출 필수'},
  ]
},
{
  id:'hosei', nameKo:'호세이대학', nameJa:'法政大学', kind:'사립',
  examName:'外国人留学生入学試験', apply:'9월 초 (2027年度: 2026-09-01~09-11)',
  selection:'1차 서류 종합평가 → 2차 전 학부 온라인 면접, 필기 없음',
  validity:'EJU 전년 6·11월·당해 6월 중 1회 (당해 11월 사용 불가). 영어 전년전년 10월 이후 응시분',
  source:'https://nyushi.hosei.ac.jp/nyushi/international_student/',
  sourceLabel:'외국인유학생입시 공식 페이지 (요강 링크 포함)',
  elig:{korea:'ok', foreignJP:'no', japanHS:'no'},
  eligNote:{
    korea:'일본 이외 학교교육제도 12년 과정 수료가 요건.',
    foreignJP:'지정 외국학교 재학 기간도 중·고 통산 3년 상한에 포함되는 문면이라 장기 재적자는 불가. 개별심사 규정 없음.',
    japanHS:'불가.'},
  programs:[
    {fields:['law','business','human','intl','science'], faculty:'전 학부 (학부별 기준점 상이)',
     eju:'학부별 지정 과목 (일본어 + 종합/수학/이과 조합)',
     ejuMinText:'학부별 EJU 기준점 존재하나 공식 표가 이미지 파일이라 이 앱에서 수치는 미확인으로 둡니다. 공식 요강 표를 직접 확인하세요',
     eng:'학부에 따라 TOEFL/IELTS/TOEIC 제출 필요 또는 불요, 합격기준점 비공개로 알려짐 — 공식 표 확인 필요'},
  ]
},
{
  id:'gakushuin', nameKo:'가쿠슈인대학', nameJa:'学習院大学', kind:'사립',
  examName:'総合型選抜（外国人留学生）경제·문·국제문화교류만', apply:'8월 초~중순 (학부별 상이)',
  selection:'경제 서류→면접, 문 일본어 필기+작문+면접, 국제문화교류 루트별',
  validity:'EJU 전년전년 11월~당해 6월 중 1회. 영어 출원 시 2년 이내',
  source:'https://www.univ.gakushuin.ac.jp/admissions/docs/foreigner_guide2027.pdf',
  sourceLabel:'2027年度 외국인유학생 요강 (공식 PDF)',
  elig:{korea:'ok', foreignJP:'no', japanHS:'no'},
  eligNote:{
    korea:'외국 12년 과정 수료가 요건.',
    foreignJP:'경제·문은 일본 내 외국학교 중·고 상당 기간 통산 2년 초과 시 자격 없음, 국제문화교류는 국내 외국학교 12년 수료 시 자격 없음 — 전 학부 불가.',
    japanHS:'불가.'},
  programs:[
    {fields:['business'], faculty:'경제학부', eju:'일본어 + 종합과목 (출제 언어 일본어)', ejuMinText:'최저점 없음 명시', eng:'영어 불필요'},
    {fields:['human'], faculty:'문학부', eju:'일본어만', ejuMinText:'최저점 없음 명시', eng:'영어 불필요'},
    {fields:['intl','human'], faculty:'국제문화교류학부', eju:'일본어 + 종합과목 (EJU 루트), JLPT N1 요건', ejuMinText:'최저점 없음 명시', eng:'종합과목 일본어 응시 시 TOEFL/IELTS/TOEIC 중 1개 제출, 최저점 없음. 영어 응시 시 제출 불요', note:'2028年度부터 EJU 필수화·서류+면접으로 변경 예고'},
  ]
},
];
