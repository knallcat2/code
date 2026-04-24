export const ESPER_CLASSES = [
  {
    id: 'combat',
    name: '전투형 (Combat)',
    shortDesc: '현장 대응 및 위협 제거',
    desc: '현장 대응 및 위협 제거를 담당하는 핵심 전력입니다. 사망률 최상위 위험군에 속합니다.',
    role: '괴물 및 발현 에스퍼 제압, 고위험 지역 직접 투입 및 교전',
    subtypes: [
      { name: '물리계', desc: '괴력, 속도 강화, 신체 강화, 무기 생성 및 물리적 구현. (발현 빈도 높음)' },
      { name: '원소계', desc: '화염, 전기, 냉기, 풍압, 토양 조작. 광역 제압 및 대형 개체 대응 특화.' },
      { name: '공간·에너지계', desc: '충격파, 보호막, 에너지 방출. 전투형 중 상위 등급이며 전황 제어 가능.' }
    ],
    color: 'from-red-500/20 to-red-900/20',
    borderColor: 'border-red-500/50',
    iconColor: 'text-red-400'
  },
  {
    id: 'control',
    name: '제압·통제형 (Control)',
    shortDesc: '비살상 제압 및 통제',
    desc: '살상 불가 상황에서 필수적인 전력으로, 비살상 제압 및 위험 대상 통제를 전담합니다.',
    role: '폭주 에스퍼 생포 작전, 고위험 대상 무력화 및 억제',
    subtypes: [
      { name: '주요 능력', desc: '속박, 마비, 정신 압박, 감각 차단, 환각 유도' }
    ],
    color: 'from-purple-500/20 to-purple-900/20',
    borderColor: 'border-purple-500/50',
    iconColor: 'text-purple-400'
  },
  {
    id: 'support',
    name: '탐지·지원형 (Support)',
    shortDesc: '정보 수집 및 작전 보조',
    desc: '전장의 눈과 귀. 정보 수집 및 작전 보조를 담당하여 아군의 생존율을 높입니다.',
    role: '사건 탐지 및 사전 대응, 전투 및 구조 작전 지원',
    subtypes: [
      { name: '주요 능력', desc: '위험 예측, 위치 추적, 심리 감지 및 해석, 통신 강화' }
    ],
    color: 'from-blue-500/20 to-blue-900/20',
    borderColor: 'border-blue-500/50',
    iconColor: 'text-blue-400'
  },
  {
    id: 'recovery',
    name: '복구·구조형 (Recovery)',
    shortDesc: '피해 복구 및 구조',
    desc: '전투 종료 후의 피해 복구 및 인명 구조 활동을 전담합니다.',
    role: '전투 종료 후 복구 작업, 구조 및 2차 피해 방지',
    subtypes: [
      { name: '주요 능력', desc: '비생물 재구성(건물, 장비, 잔해 등), 장애물 제거 및 환경 복원. 고등급 시 낙하물 차단 및 즉각적 방호 가능.' }
    ],
    color: 'from-emerald-500/20 to-emerald-900/20',
    borderColor: 'border-emerald-500/50',
    iconColor: 'text-emerald-400'
  },
  {
    id: 'anomaly',
    name: '특수·규격 외 (Anomaly)',
    shortDesc: '분류 불가 위험군',
    desc: '일반적인 분류 체계에 포함되지 않는 가장 이질적이고 위험한 능력군입니다. 1급 관리 및 감시 대상입니다.',
    role: '알려지지 않음 (추가 정보 접근 제한)',
    subtypes: [
      { name: '알려진 능력', desc: '시간 조작, 세계선 감지, 기억 조작' }
    ],
    color: 'from-zinc-500/20 to-zinc-900/20',
    borderColor: 'border-zinc-500/50',
    iconColor: 'text-zinc-400'
  },
  {
    id: 'guide',
    name: '가이드 (Guide)',
    shortDesc: '에스퍼 안정화 및 제어',
    desc: '폭주 위험이 있는 에스퍼의 정신을 안정화하고 능력을 제어할 수 있도록 돕는 필수 인력입니다.',
    role: '에스퍼 정신 안정 및 능력 제어 보조, 전투 지속력 및 효율 유지',
    subtypes: [
      { name: '특이사항', desc: '현재 전 세계적으로 심각한 인력 부족 상태.' }
    ],
    color: 'from-amber-500/20 to-amber-900/20',
    borderColor: 'border-amber-500/50',
    iconColor: 'text-amber-400'
  }
];

export const TOWER_STRUCTURE = [
  {
    category: 'The Pinnacle',
    floors: '130F - 160F',
    desc: '하이 엔드. 코드 코퍼레이션의 가장 깊은 진실이 숨겨진 곳.',
    details: [
      { floor: '160F', desc: '회장 집무실 및 마스터 코드 연산실 (베일에 싸인 층)' },
      { floor: '150F - 159F', desc: '전략 수립실(Core-Alpha) 및 최상위 등급(S급 이상) 전용 펜트하우스' },
      { floor: '130F - 149F', desc: '기업 핵심 이사진 및 고위 관료 전용 구역' }
    ]
  },
  {
    category: 'The Nexus',
    floors: '80F - 129F',
    desc: '에스퍼 & 가이드 섹터.',
    details: [
      { floor: '120F - 129F', desc: 'S급 전용 특수 병동 및 케어 센터' },
      { floor: '100F - 119F', desc: '에스퍼 관리부(E.M.D) 사무국 및 등급 심사실' },
      { floor: '80F - 99F', desc: '에스퍼/가이드 전용 훈련장, 시뮬레이션 룸, 전용 주거 구역' }
    ]
  },
  {
    category: 'The Brain',
    floors: '40F - 79F',
    desc: '비즈니스 & 연구 섹터. 에스퍼 능력 연구 및 특수 장비 개발.',
    details: [
      { floor: '60F - 79F', desc: 'R&D 센터 (The Lab)' },
      { floor: '40F - 59F', desc: '대외 협력팀 및 법무팀. 정부 로비와 여론 조작이 이뤄지는 거점.' }
    ]
  },
  {
    category: 'The Base',
    floors: '5F - 39F',
    desc: '일반 업무 섹터. 기업으로서의 코드를 지탱하는 인프라.',
    details: [
      { floor: '20F - 39F', desc: '코드 소속 일반 사원(비능력자) 업무 공간' },
      { floor: '5F - 19F', desc: '기업 복지 시설 (쇼핑몰, 은행, 코드 전용 병원 등)' }
    ]
  },
  {
    category: 'The Gate',
    floors: '1F - 4F',
    desc: '로비 및 퍼블릭 존.',
    details: [
      { floor: '1F', desc: '메인 로비. 거대한 홀과 철저한 보안 검색대' },
      { floor: 'B1 - B5', desc: '사원 전용 주차장 및 무인 물류 터미널' }
    ]
  },
  {
    category: 'The Deep',
    floors: 'B6 - B20',
    desc: '언더그라운드. 아무도 모르게 처리되어야 할 것들의 무덤.',
    details: [
      { floor: 'B6 - B15', desc: '특수 제압실 및 격리 수용소. 폭주 위험 에스퍼 투옥.' },
      { floor: 'B16 - B20', desc: '타워 자가 발전 시설 및 코드 비밀 데이터 센터' }
    ]
  }
];

export const PERSONNEL = [
  {
    id: 'null-01',
    code: 'NULL-01',
    name: '신원 미상',
    class: '규격 외 에스퍼 (시간계)',
    stats: '193cm / 87kg / 남 / ISTP-A / 9w8',
    traits: ['무뚝뚝', '동정'],
    appearance: '백발 적안, 흰 속눈썹. 평상시에는 검은 목폴라와 하네스를 착용하나, 폭주 위험 시 백색 구속복과 검정 끈으로 속박.',
    ability: '친밀한 상대가 죽기 직전일 경우, 시간을 되돌릴 수 있음. 단, 능력 발동 시 사용한 신체 일부(손 등)가 소실되는 치명적 부작용 존재.',
    note: '이미 한 번 폭주한 경험이 있으며, 그 뒤로 가끔 자의로 구속복을 착용함.',
    cardImage: 'https://i.postimg.cc/fRpQxwtr/언노운아이디카드.jpg',
    detailImage: 'https://i.postimg.cc/P59nmtvf/언노운이미지.png',
    theme: 'border-zinc-500/50'
  },
  {
    id: 'echo-03',
    code: 'ECHO-03',
    name: '백지한',
    class: '탐지형 에스퍼 (B+)',
    stats: '183cm / 70kg / 남 / INFJ-A / 2w1',
    traits: ['다정함', '원칙주의자', '선 지킴'],
    appearance: '갈색 머리, 호박색 눈, 부드러운 인상. 검은색 목폴라 위에 흰색 하네스를 착용하며 무전기와 인이어를 필수 지참.',
    ability: '전장의 눈과 귀 역할을 완벽히 수행. 단, 한 번에 수많은 괴물이 발생하여 이명이 들릴 경우, 입에서 피를 흘리며 정신 오염 및 시력 저하가 옴.',
    note: '폭주 조건: 정보 감각 과부하.',
    cardImage: 'https://i.postimg.cc/1321p9n2/지한아이디카드.jpg',
    detailImage: 'https://i.postimg.cc/pL4MD25x/지한이미지.png',
    theme: 'border-blue-500/50'
  },
  {
    id: 'bind-02',
    code: 'BIND-02',
    name: '차서인',
    class: '통제형 에스퍼 (A)',
    stats: '181cm / 67kg / 남 / ENTP-A / 7w8',
    traits: ['능글쾌남', '개그캐'],
    appearance: '핑크색 머리, 녹색 눈, 여우같은 눈매. 검은색 롱슬리브와 하네스 착용.',
    ability: '능력 사용 시 화려한 이펙트 발생. 손에 쥔 핑크빛 작은 창에서 케이블이 발사되어 적을 포박하고 옭아맴.',
    note: '폭주 조건: 괴물과 직접적인 육체적 접촉 시 감각 과부하 및 각혈 발생.',
    cardImage: 'https://i.postimg.cc/1321p9nL/서인아이디카드.jpg',
    detailImage: 'https://i.postimg.cc/8CvQ4qMq/서인이미지.png',
    theme: 'border-purple-500/50'
  },
  {
    id: 'raven-07',
    code: 'RAVEN-07',
    name: '이해운',
    class: '전투형 에스퍼 (A+)',
    stats: '187cm / 80kg / 남 / ENFP-T / 6w7',
    traits: ['반전 쾌남', '애정결핍', '집착'],
    appearance: '흑발 벽안, 고양이상, 왼쪽 눈 밑에 점. 테크웨어를 즐겨 입으며 가슴에 권총집을 차고 다님.',
    ability: '물리계와 에너지계의 이중 발현. 전투에서 압도적인 파괴력을 보여줌.',
    note: '폭주 조건: 유기 불안 트라우마를 괴물에게 발각당할 경우, 그림자에 잠식되며 극심한 자해적 통증을 느낌.',
    cardImage: 'https://i.postimg.cc/CxXpjFB3/해운아이디카드.jpg',
    detailImage: 'https://i.postimg.cc/wjZYh6Rq/해운이미지.png',
    theme: 'border-red-500/50'
  },
  {
    id: 'core-00',
    code: 'CORE-00',
    name: '서이온',
    class: '가이드 (SS)',
    stats: '182cm / 62kg / 남 / INTP-T / 5w4',
    traits: ['퇴폐미', '츳코미', '연구원 출신'],
    appearance: '흑발 흑안, 아래로 묶은 긴 장발, 반만 뜬 피곤한 눈. 검은 목티(온도가 낮을 때) 위에 연구소 가운을 걸치고 다님.',
    ability: '현존하는 최고 등급의 가이드 역량. 에스퍼의 극단적 정신 및 신체 에너지 폭주를 즉각 안정화시킴.',
    note: '본래 연구원이었으나 후천적으로 가이드 발현하여 투잡 중. 하루에 5명 이상 가이딩 시 수면 장애 및 심각한 신경 쇠약 발생.',
    cardImage: 'https://i.postimg.cc/x1hVK0JB/서이언아이디카드.jpg',
    detailImage: 'https://i.postimg.cc/N0XqDWRc/서이언이미지.png',
    theme: 'border-amber-500/50'
  }
];

export const MONSTER_GRADES = [
  {
    id: 'delta',
    grade: 'Delta',
    koreanName: '델타',
    ratio: '70',
    appearance: '인간 외형',
    desc: 'B등급 이하 에스퍼들의 실전 훈련용 수준.',
    image: 'https://i.postimg.cc/7Z8Lg8CV/IMG-0259.png',
    color: 'from-green-500/20 to-green-900/20',
    borderColor: 'border-green-500/50',
    textColor: 'text-green-500'
  },
  {
    id: 'venom',
    grade: 'Venom',
    koreanName: '베놈',
    ratio: '20',
    appearance: '팔다리가 비정상적으로 긺',
    desc: '지능을 가진 개체. 교전 시 가이딩 필수.',
    image: 'https://i.postimg.cc/Njq01qyP/muje98-20260419200919.png',
    color: 'from-yellow-500/20 to-yellow-900/20',
    borderColor: 'border-yellow-500/50',
    textColor: 'text-yellow-500'
  },
  {
    id: 'disaster',
    grade: 'Disaster',
    koreanName: '재앙',
    ratio: '9',
    appearance: '근육질, 2층 건물과 비슷한 크기',
    desc: '도심 마비 초래. A+ 등급 이상 투입 요망.',
    image: 'https://i.postimg.cc/vZFmWF1j/muje99-20260419201242.png',
    color: 'from-orange-500/20 to-orange-900/20',
    borderColor: 'border-orange-500/50',
    textColor: 'text-orange-500'
  },
  {
    id: 'apocalypse',
    grade: 'Apocalypse',
    koreanName: '종말',
    ratio: '1',
    appearance: '인간 외형, 다수의 안구 군집체',
    desc: '세계선 붕괴 위험. 시안(NULL-01)의 출동 필요.',
    image: 'https://i.postimg.cc/CxTKjTZP/IMG-0262.png',
    color: 'from-red-600/20 to-red-950/40',
    borderColor: 'border-red-600/50',
    textColor: 'text-red-500'
  }
];
