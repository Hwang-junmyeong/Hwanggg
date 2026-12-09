/* IT 인프라 포털 샘플 데이터 — 전부 예시 값입니다 (실제 회사·사람·IP 아님).
 * 신청서는 브라우저 localStorage 에 저장돼서, 홈에서 신청하면 관리자 화면 목록에 바로 나타납니다. */
(function () {
  var D = {};
  D.me = { uid: 'gildong.hong', name: '홍길동', dept: 'IT인프라팀', mail: 'gildong.hong@sample.com', admin: true };

  // ── IDC: 랙 3개, 서버·VM ─────────────────────────────
  var owners = ['홍길동', '김샘플', '이예시', '박테스트', '최데모', '정임시', '강가상', '조샘플', '윤예시', '장테스트'];
  var depts = ['AI연구소', '플랫폼개발본부', '솔루션사업본부', '기술지원팀', 'IT인프라팀'];
  var uses = ['검색 엔진', '형태소 분석 API', '챗봇 데모', '고객사 PoC', 'CI 빌드', 'DB (PostgreSQL)', '모니터링', '파일 서버', 'GPU 학습', '사내 위키'];
  var oses = ['Rocky 9.4', 'Ubuntu 22.04', 'Rocky 8.10', 'Ubuntu 24.04', 'Windows Server 2022'];
  D.racks = [];
  D.servers = [];
  var n = 0;
  ['A', 'B', 'C'].forEach(function (r, ri) {
    var rack = { name: 'RACK-' + r, units: 42, items: [] };
    var u = 40;
    for (var i = 0; i < 9 + ri; i++) {
      n++;
      var h = (i % 4 === 0) ? 2 : 1;
      var gpu = (r === 'C' && i < 2);
      var s = {
        host: (gpu ? 'SAMPLE-GPU-0' : 'SAMPLE-SRV-') + String(gpu ? i + 1 : n).padStart(gpu ? 1 : 2, '0'),
        ip: '10.0.10.' + (10 + n), rack: rack.name, u: u, h: gpu ? 4 : h,
        os: oses[n % oses.length], use: gpu ? 'GPU 학습 (A100 x4)' : uses[n % uses.length],
        owner: owners[n % owners.length], dept: depts[n % depts.length],
        cpu: gpu ? 64 : [8, 16, 32][n % 3], mem: gpu ? 512 : [32, 64, 128][n % 3], disk: [1, 2, 4][n % 3] + 'TB',
        status: (n === 7 ? 'warn' : n === 13 ? 'down' : 'ok'), vms: (r !== 'C' && i % 3 === 1) ? 6 + (n % 4) : 0
      };
      s.u = u - s.h + 1; u = s.u - 1 - (i % 3 === 2 ? 1 : 0);
      rack.items.push(s); D.servers.push(s);
    }
    D.racks.push(rack);
  });
  // VM · 100대역
  D.vms = [];
  for (var v = 1; v <= 72; v++) {
    D.vms.push({
      ip: '10.0.100.' + (v + 10), host: 'sample-vm-' + String(v).padStart(3, '0'),
      os: v % 9 === 0 ? 'CentOS 7 (지원 종료)' : oses[v % 4], owner: owners[(v * 3) % owners.length],
      use: uses[(v * 7) % uses.length], parent: 'SAMPLE-SRV-' + String((v % 9) + 2).padStart(2, '0'),
      until: v % 5 === 0 ? '2026-12-31' : '상시'
    });
  }

  // ── 사무실 (샘플빌딩 2차) ───────────────────────────
  D.floors = [
    { name: '3층 301호', seats: 24, rows: 4 },
    { name: '3층 302호', seats: 16, rows: 4 },
    { name: '4층 401호', seats: 20, rows: 4 },
    { name: '10층 1001호', seats: 12, rows: 3 }
  ];
  var people = ['홍길동', '김샘플', '이예시', '박테스트', '최데모', '정임시', '강가상', '조샘플', '윤예시', '장테스트', '임샘플', '한예시', '오테스트', '서데모', '신임시', '권가상', '황샘플', '안예시', '송테스트', '전데모'];
  D.seats = [];
  var pi = 0;
  D.floors.forEach(function (f, fi) {
    for (var s = 1; s <= f.seats; s++) {
      var empty = (s % 7 === 0);
      D.seats.push({ floor: f.name, no: s, name: empty ? '' : people[pi++ % people.length] + (pi > people.length ? (pi % 3 + 1) : ''),
        ip: empty ? '' : '10.20.' + (fi + 1) + '.' + (100 + s), pc: empty ? '' : 'PC-' + (fi + 1) + String(s).padStart(2, '0') });
    }
  });

  // ── 도메인 장부 ─────────────────────────────────
  D.domains = [
    ['portal.sample.com', '10.0.10.11', '사내 포털', 'IT인프라팀', '완료'],
    ['drive.sample.com', '10.0.10.12', '사내 드라이브 (Nextcloud)', 'IT인프라팀', '완료'],
    ['grafana.sample.com', '10.0.10.13', '서버 모니터링', 'IT인프라팀', '완료'],
    ['nexus.sample.com', '10.0.10.14', '빌드 저장소 (Nexus)', '플랫폼개발본부', '완료'],
    ['chatbot-demo.sample.com', '10.0.100.21', '챗봇 데모', 'AI연구소', '완료'],
    ['poc-client-a.sample.com', '10.0.100.35', '고객사 PoC', '솔루션사업본부', '필요'],
    ['wiki.sample.com', '10.0.10.19', '사내 위키', 'IT인프라팀', '완료'],
    ['search-api.sample.com', '10.0.100.44', '검색 API', '플랫폼개발본부', '완료']
  ];

  // ── 장비 장부 (도입 · 반출(회수) · 폐기) ───────────────
  D.assets = [
    { no: 'EQ-261102-01', type: '반출(회수)', date: '2026-11-02', place: '샘플IDC', vendor: '샘플정보통신', who: '김업체', group: '사업 종료 서버', reason: '고객사 프로젝트 종료로 장비 회수', items: [['서버', 'Dell R740', 'SAMPLE-SRV-03 / AS-2019-031', 'SN-7XK2Q1'], ['서버', 'Dell R740', 'SAMPLE-SRV-04 / AS-2019-032', 'SN-7XK2Q2']] },
    { no: 'EQ-261020-01', type: '도입', date: '2026-10-20', place: '샘플IDC', vendor: '샘플시스템', who: '이업체', group: 'GPU 서버', reason: 'AI연구소 학습 서버 증설', items: [['서버', 'Supermicro SYS-420GP', 'SAMPLE-GPU-01 / AS-2026-011', 'SN-SM42001']] },
    { no: 'EQ-261015-02', type: '폐기', date: '2026-10-15', place: '본사 창고', vendor: '샘플리사이클', who: '박업체', group: '노후 PC', reason: '5년 경과 PC 폐기, 디스크 파쇄 증적 보관', items: [['PC', 'LG 데스크톱', 'PC-301 / AS-2020-101', 'SN-LG3011'], ['PC', 'LG 데스크톱', 'PC-302 / AS-2020-102', 'SN-LG3012'], ['모니터', 'LG 27인치', 'MN-301 / AS-2020-201', 'SN-LG2701']] },
    { no: 'EQ-260930-01', type: '반출(회수)', date: '2026-09-30', place: '샘플IDC', vendor: '샘플정보통신', who: '김업체', group: '스토리지', reason: '사내 드라이브 이전 후 구형 NAS 회수', items: [['NAS', 'Synology RS1221+', 'NAS-01 / AS-2021-005', 'SN-SY12210']] }
  ];

  // ── 연말 서버 정리 ───────────────────────────────
  D.cleanup = D.servers.concat(D.vms.slice(0, 40).map(function (v) { return { host: v.host, ip: v.ip, use: v.use, owner: v.owner, dept: '', vm: true }; })).map(function (s, i) {
    var st = i % 6 === 0 ? '반납' : i % 5 === 0 ? '미회신' : i % 11 === 0 ? '담당자 모름' : '계속 사용';
    return { host: s.host, ip: s.ip, use: s.use, owner: s.owner, status: st, by: st === '미회신' ? '' : s.owner, at: st === '미회신' ? '' : '2026-11-' + String(10 + (i % 15)).padStart(2, '0'),
      memo: st === '반납' ? '프로젝트 종료, 회수해도 됨' : st === '담당자 모름' ? '본부장에게 자동 이관' : '' };
  });

  // ── 외부 고객사 VPN ──────────────────────────────
  D.extvpn = [
    ['VPN-261105-02', '샘플고객사A', 'client.a1, client.a2', '2026-11-05 ~ 2027-02-04', '사용 중', '홍길동'],
    ['VPN-261020-01', '샘플고객사B', 'client.b1', '2026-10-20 ~ 2026-12-14', '만료 임박', '김샘플'],
    ['VPN-260901-03', '샘플고객사C', 'client.c1, client.c2, client.c3', '2026-09-01 ~ 2026-11-30', '만료 · 비활성화 필요', '이예시'],
    ['VPN-260715-01', '샘플고객사D', 'client.d1', '2026-07-15 ~ 2026-10-14', '비활성화됨', '박테스트']
  ];

  D.admins = [['gildong.hong', '홍길동', 'IT인프라팀', '2026-10-14', '처음 설정'], ['sample.kim', '김샘플', 'IT인프라팀', '2026-10-21', '홍길동']];

  // ── 로그 (5갈래) ─────────────────────────────────
  D.logs = [
    ['2026-12-09 09:12:04', '로그인·보안', '로그인', '홍길동', '10.20.1.101', 'ok'],
    ['2026-12-09 09:10:51', '로그인·보안', '로그인 실패', 'sample.lee', '10.20.2.115', 'fail'],
    ['2026-12-09 09:10:58', '로그인·보안', '로그인', '이예시', '10.20.2.115', 'ok'],
    ['2026-12-09 08:55:30', '신청서', '신청 접수 · VPN-261209-01', '박테스트', '10.20.3.104', 'ok'],
    ['2026-12-09 08:56:02', '메일', '접수 확인 메일 · VPN-261209-01 → 박테스트', 'system', '-', 'ok'],
    ['2026-12-08 18:20:11', '관리자 작업', '상태 변경 · VM-261208-02 처리중 → 완료', '홍길동', '10.20.1.101', 'ok'],
    ['2026-12-08 18:20:12', '메일', '결과 메일 · VM-261208-02 → 최데모', 'system', '-', 'ok'],
    ['2026-12-08 17:02:45', 'IP', '사무실 IP 신규 배정 · 10.20.1.118 → 정임시', '정임시', '10.20.1.118', 'ok'],
    ['2026-12-08 16:41:09', '로그인·보안', '잠김 (여러 번 실패)', 'guest.test', '203.0.113.24', 'fail'],
    ['2026-12-08 15:30:00', '관리자 작업', '장비 장부 · EQ-261102-01 반출 확인서 작성', '홍길동', '10.20.1.101', 'ok'],
    ['2026-12-08 14:12:33', '관리자 작업', '도메인 추가 · poc-client-a.sample.com', '김샘플', '10.20.1.102', 'ok'],
    ['2026-12-08 11:05:21', '신청서', '신청 접수 · FW-261208-01', '강가상', '10.20.2.109', 'ok'],
    ['2026-12-08 10:47:10', 'IP', '사무실 IP 변경 · 10.20.2.111 → 10.20.2.120 (조샘플)', '조샘플', '10.20.2.120', 'ok'],
    ['2026-12-07 19:22:40', '로그인·보안', '관리자 화면 차단', 'sample.yoon', '10.20.3.108', 'fail'],
    ['2026-12-07 13:03:12', '관리자 작업', '서버 정리 · SAMPLE-SRV-03 반납 확인', '홍길동', '10.20.1.101', 'ok'],
    ['2026-12-06 09:40:00', '메일', '만료 임박 안내 · VPN-261020-01 → 김샘플', 'system', '-', 'ok']
  ];

  // ── 신청서 (기본 샘플 + 이 브라우저에서 새로 낸 신청) ───────
  var KN = { account: '통합계정', firewall: '방화벽', vm: 'VM', vpn: 'VPN' };
  D.KN = KN;
  var base = [
    { no: 'VM-261209-01', kind: 'vm', created: '2026-12-09 09:20', name: '홍길동', dept: 'IT인프라팀', status: '접수', end: '2027-03-31', summary: 'Ubuntu 24.04 · 4C/16G/100G · 포털 테스트',
      rows: [['신청자', '홍길동 (gildong.hong)'], ['OS', 'Ubuntu 24.04 (표준 템플릿)'], ['사양', 'CPU 4 · 메모리 16GB · 디스크 100GB'], ['용도', '포털 기능 테스트 (스테이징)'], ['사용 기간', '2026-12-09 ~ 2027-03-31'], ['도메인', 'portal-stg.sample.com']],
      history: [{ at: '2026-12-09 09:20', status: '접수', by: '홍길동' }] },
    { no: 'FW-261205-01', kind: 'firewall', created: '2026-12-05 15:02', name: '홍길동', dept: 'IT인프라팀', status: '완료', handler: '김샘플', end: '2026-12-12', summary: '사무실 → IDC 10.0.10.13 3000 (Grafana)',
      rows: [['신청자', '홍길동 (gildong.hong)'], ['출발지', '사무실 10.20.0.0/16'], ['목적지', '10.0.10.13 (grafana)'], ['포트', 'TCP 3000'], ['기간', '2026-12-05 ~ 2026-12-12'], ['사유', '모니터링 대시보드 이전 점검']],
      history: [{ at: '2026-12-05 15:02', status: '접수', by: '홍길동' }, { at: '2026-12-05 16:30', status: '완료', by: '김샘플', memo: '기간 한정 오픈 (12/12 자동 회수)' }] },
    { no: 'VPN-261201-01', kind: 'vpn', created: '2026-12-01 10:11', name: '홍길동', dept: 'IT인프라팀', status: '처리중', handler: '김샘플', end: '2027-11-30', summary: '야간 장애 대응용 개인 VPN',
      rows: [['신청자', '홍길동 (gildong.hong)'], ['구분', '직원 개인 계정'], ['접속 대상', 'IDC 10.0.10.0/24 · 10.0.100.0/24'], ['사용 기간', '2026-12-01 ~ 2027-11-30'], ['사유', '야간·주말 장애 대응']],
      history: [{ at: '2026-12-01 10:11', status: '접수', by: '홍길동' }, { at: '2026-12-01 11:00', status: '처리중', by: '김샘플', memo: 'OTP 등록 안내 메일 발송' }] },    { no: 'VPN-261209-01', kind: 'vpn', created: '2026-12-09 08:55', name: '박테스트', dept: '솔루션사업본부', status: '접수', end: '2027-03-08', summary: '고객사 PoC 원격 점검용 개인 VPN',
      rows: [['신청자', '박테스트 (test.park)'], ['부서', '솔루션사업본부'], ['구분', '직원 개인 계정'], ['접속 대상', 'IDC 10.0.100.0/24'], ['사용 기간', '2026-12-09 ~ 2027-03-08'], ['사유', '고객사 PoC 서버 원격 점검']],
      history: [{ at: '2026-12-09 08:55', status: '접수', by: '박테스트' }] },
    { no: 'FW-261208-01', kind: 'firewall', created: '2026-12-08 11:05', name: '강가상', dept: '플랫폼개발본부', status: '처리중', handler: '홍길동', end: '2026-12-31', summary: '10.0.100.44 → 외부 API 443 오픈',
      rows: [['신청자', '강가상 (gasang.kang)'], ['출발지', '10.0.100.44 (search-api)'], ['목적지', 'api.partner-sample.com'], ['포트', 'TCP 443'], ['기간', '2026-12-08 ~ 2026-12-31'], ['사유', '외부 사전 API 연동 테스트']],
      history: [{ at: '2026-12-08 11:05', status: '접수', by: '강가상' }, { at: '2026-12-08 13:20', status: '처리중', by: '홍길동', memo: '보안 검토 후 기간 한정 오픈 예정' }] },
    { no: 'VM-261208-02', kind: 'vm', created: '2026-12-08 09:31', name: '최데모', dept: 'AI연구소', status: '완료', handler: '홍길동', end: '2026-12-15', summary: 'Rocky 9 · 8C/32G/200G · 챗봇 데모',
      rows: [['신청자', '최데모 (demo.choi)'], ['OS', 'Rocky 9.4 (표준 템플릿)'], ['사양', 'CPU 8 · 메모리 32GB · 디스크 200GB'], ['용도', '챗봇 데모 시연'], ['사용 기간', '2026-12-08 ~ 2026-12-15'], ['도메인', 'chatbot-demo.sample.com']],
      history: [{ at: '2026-12-08 09:31', status: '접수', by: '최데모' }, { at: '2026-12-08 10:02', status: '처리중', by: '홍길동' }, { at: '2026-12-08 18:20', status: '완료', by: '홍길동', memo: 'VM 10.0.100.21 할당 / 계정 정보는 포털에서 확인' }] },
    { no: 'ACC-261207-01', kind: 'account', created: '2026-12-07 14:10', name: '신입샘플', dept: '기술지원팀', status: '완료', handler: '김샘플', end: '', summary: '12/8 입사자 통합계정 · 직원',
      rows: [['이름', '신입샘플'], ['구분', '직원'], ['부서', '기술지원팀'], ['입사일', '2026-12-08'], ['회사 메일', 'new.sample@sample.com']],
      history: [{ at: '2026-12-07 14:10', status: '접수', by: '윤예시 (팀장)' }, { at: '2026-12-07 16:00', status: '완료', by: '김샘플', memo: '통합계정 안내 메일 발송' }] },
    { no: 'VPN-261020-01', kind: 'vpn', created: '2026-10-20 10:00', name: '김샘플', dept: '솔루션사업본부', status: '완료', handler: '홍길동', end: '2026-12-14', summary: '샘플고객사B 외부 접속 (1명)',
      rows: [['구분', '외부 고객사 접속'], ['고객사', '샘플고객사B'], ['접속자', 'client.b1'], ['사용 기간', '2026-10-20 ~ 2026-12-14'], ['책임 직원', '김샘플']],
      history: [{ at: '2026-10-20 10:00', status: '접수', by: '김샘플' }, { at: '2026-10-20 15:40', status: '완료', by: '홍길동', memo: '계정 안내 링크 발급 (열람 코드 별도 전달)' }] },
    { no: 'VM-261102-01', kind: 'vm', created: '2026-11-02 16:22', name: '이예시', dept: '플랫폼개발본부', status: '반려', handler: '홍길동', end: '', summary: 'CentOS 7 VM 요청',
      rows: [['신청자', '이예시 (yesi.lee)'], ['OS', 'CentOS 7'], ['사양', 'CPU 4 · 메모리 16GB'], ['용도', '구버전 빌드 테스트']],
      history: [{ at: '2026-11-02 16:22', status: '접수', by: '이예시' }, { at: '2026-11-03 09:10', status: '반려', by: '홍길동', memo: '지원 종료 OS는 신규 발급하지 않아요. Rocky 8 표준 템플릿으로 다시 신청해 주세요.' }] },
    { no: 'FW-261028-02', kind: 'firewall', created: '2026-10-28 11:40', name: '조샘플', dept: '솔루션사업본부', status: '회수', handler: '홍길동', end: '2026-11-30', summary: '고객사 시연 기간 외부 접근 허용',
      rows: [['출발지', '고객사 공인 IP (예시 198.51.100.7)'], ['목적지', '10.0.100.35:8080'], ['기간', '2026-10-28 ~ 2026-11-30']],
      history: [{ at: '2026-10-28 11:40', status: '접수', by: '조샘플' }, { at: '2026-10-28 14:00', status: '완료', by: '홍길동' }, { at: '2026-12-01 09:00', status: '회수', by: '홍길동', memo: '기간 만료로 규칙 삭제' }] }
  ];
  D.loadRequests = function () {
    var mine = [];
    try { mine = JSON.parse(localStorage.getItem('ps_requests') || '[]'); } catch (e) {}
    var over = {};
    try { over = JSON.parse(localStorage.getItem('ps_over') || '{}'); } catch (e) {}
    return mine.concat(base).map(function (x) { return over[x.no] ? Object.assign({}, x, over[x.no]) : x; });
  };
  D.addRequest = function (x) {
    var mine = []; try { mine = JSON.parse(localStorage.getItem('ps_requests') || '[]'); } catch (e) {}
    mine.unshift(x); localStorage.setItem('ps_requests', JSON.stringify(mine));
  };
  D.saveOver = function (no, patch) {
    var over = {}; try { over = JSON.parse(localStorage.getItem('ps_over') || '{}'); } catch (e) {}
    over[no] = Object.assign(over[no] || {}, patch); localStorage.setItem('ps_over', JSON.stringify(over));
  };
  D.nextNo = function (kind) {
    var p = { account: 'ACC', firewall: 'FW', vm: 'VM', vpn: 'VPN' }[kind];
    var d = new Date(), ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    var c = D.loadRequests().filter(function (x) { return x.no.indexOf(p + '-' + ymd) === 0; }).length + 1;
    return p + '-' + ymd + '-' + String(c).padStart(2, '0');
  };
  D.esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  window.PS = D;
})();
