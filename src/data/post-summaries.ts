export const postSummaries: Partial<Record<string, string>> = {
  'ko/bittorrent':
    'BitTorrent v2에서 파일을 조각으로 나누고 피어를 찾는 과정부터 머클 트리를 통한 검증, 마그넷 링크와 NAT 통과까지 설명합니다.',
  'ko/cve-2025-55182':
    'React Server Components 취약점 공지를 받은 뒤 Next.js 프로젝트의 의존성을 업데이트하고 CVE-2025-55182와 CVE-2025-66478의 영향을 확인한 과정입니다.',
  'ko/elysia-best-practices':
    'ElysiaJS 프로젝트에서 폴더를 구성하고 서비스와 모델을 분리하는 방법, 컨텍스트 확장과 Drizzle ORM을 활용한 데이터베이스 접근 패턴을 소개합니다.',
  'ko/email':
    '이메일이 발신자에서 수신자까지 전달되는 과정을 따라 SMTP, POP3, IMAP의 역할과 SPF, DKIM, DMARC가 발신자를 검증하는 방식을 설명합니다.',
  'ko/geek-git':
    '반복하는 Git 명령을 별칭으로 단축하고 SSH 키로 커밋에 서명하는 방법을 실제 .gitconfig 설정과 함께 소개합니다.',
  'ko/homebrew-5':
    'Homebrew 5에서 달라진 패키지 동시 다운로드와 Linux ARM64 지원을 소개하고, 다운로드를 예로 들어 동시성과 병렬성의 차이를 설명합니다.',
  'ko/lean-development-environment':
    'Docker를 홈 서버로 이전하고 WireGuard로 접속을 제한한 뒤 Neovim과 터미널 도구로 로컬 개발 환경의 자원 사용량을 줄인 경험을 공유합니다.',
  'ko/passkeys-go':
    '패스키와 WebAuthn의 공개키 인증 흐름을 설명하고 Go, Gin, 브라우저 WebAuthn API로 패스키 등록과 로그인을 구현합니다.',
  'ko/pgroonga-guide-1':
    'PostgreSQL에서 다국어 전문 검색을 지원하는 PGroonga의 특징과 별도 검색 서버 없이 검색 시스템을 구축하는 방법을 소개합니다.',
  'ko/pgroonga-guide-2':
    'Docker에서 PostgreSQL과 PGroonga를 실행하고 확장 기능을 활성화한 뒤, 인덱스를 생성해 여러 열을 한 번에 검색합니다.',
  'ko/pgroonga-guide-3':
    'PGroonga의 키워드 검색, 쿼리 문법 검색, 유사도 검색 연산자를 SQL 예제로 비교하고 각 연산자에 적합한 검색 조건을 설명합니다.',
  'ko/pgroonga-guide-4':
    'PGroonga 함수로 검색 조건을 세밀하게 지정하고 관련도 점수를 계산하는 방법과 유의어 확장, 검색어 강조 기능을 SQL 예제로 설명합니다.',
  'ko/pgroonga-guide-5':
    'MeCab-ko와 한국어 사전을 포함한 PGroonga Docker 이미지를 빌드하고 띄어쓰기가 없는 한국어 문장의 검색 결과를 비교합니다.',
  'ko/pgroonga-vs-paradedb':
    'PostgreSQL에서 한국어 전문 검색을 구현할 때 PGroonga와 ParadeDB의 토크나이저, 관련도 계산, ORM 연동과 읽기 및 쓰기 성능을 비교합니다.',
  'ko/postgresus':
    'Docker Compose로 Postgresus를 설치하고 PostgreSQL 자동 백업 일정, 저장소, 보관 정책과 알림을 설정하는 과정을 소개합니다.',
  'ko/remote-docker':
    'macOS에서 SSH로 원격 Docker 소켓을 연결한 뒤 lazydocker로 컨테이너를 관리하고 Tori로 서버 상태를 모니터링하는 방법을 설명합니다.',
  'ko/vscode-gitui':
    '키보드로 조작하는 Git 클라이언트 GitUI와 Lazygit을 소개하고 VS Code 편집기에서 실행하는 vscode-gitui 확장 프로그램의 개발 과정을 공유합니다.',
  'ko/wireguard-whitepaper-1':
    'WireGuard의 설계 목표와 커널 네트워크 터널의 동작 방식을 소개하고 IPsec, OpenVPN과의 차이를 비교합니다.',
  'ko/wireguard-whitepaper-2':
    'WireGuard가 피어의 공개키와 허용 IP 주소를 연결해 패킷을 전달할 피어를 선택하는 암호키 라우팅 원리를 설명합니다.',
  'ko/wireguard-whitepaper-3':
    'WireGuard 인터페이스에서 패킷을 송수신하는 과정을 라우팅 테이블 예제로 따라가며 세션 키와 AllowedIPs의 역할을 설명합니다.',
  'ko/wireguard-whitepaper-4':
    'Linux에서 ip와 wg 명령으로 WireGuard 인터페이스를 생성하고 터널 IP 주소, 피어와 라우팅을 설정하는 과정을 설명합니다.',
  'ko/wireguard-whitepaper-5':
    'WireGuard의 개시자와 응답자가 주고받는 핸드셰이크 메시지와 쿠키의 역할, 인증되지 않은 패킷에 응답하지 않는 이유를 설명합니다.',
  'ko/wireguard-whitepaper-6':
    'WireGuard가 세션 상태를 자동으로 관리하는 원리를 타이머, 키 교체, 핸드셰이크 재시도와 연결 유지 동작을 중심으로 설명합니다.',
  'ko/wireguard-whitepaper-7':
    'WireGuard 백서의 결론을 바탕으로 코드 규모와 유지보수, 성능과 플랫폼 지원, 암호키 라우팅의 특징을 정리합니다.',
};
