window.NEWS = {
    "updated":  "2026-12-26 16:46",
    "failedFeeds":  [

                    ],
    "digests":  {
                    "2026-12-15":  {
                                       "trends":  [
                                                      "지멘스 S7 PLC 웹서버와 S7-1500, SCALANCE LPE, 슈나이더 PLC 등 산업제어 환경의 취약점 권고가 집중됐다. 서비스 거부, 정보 노출, PLC 변수 쓰기, 코드 실행까지 영향이 다양해 자산 식별과 네트워크 접근 제한이 요구된다.",
                                                      "CodeMeter Runtime, CODESYS Control, Brotli, OpenJDK 등 제품에 포함된 공통 구성요소의 취약점이 지멘스와 슈나이더 제품에 영향을 미쳤다. debsbom의 무결성 검증 결함도 공개돼 제품 내부 구성요소와 소스 패키지까지 확인할 필요가 있다.",
                                                      "VMware vCenter와 ONLYOFFICE Workspace의 인증 관련 취약점이 KEV에 실려 우선 조치가 필요하다. IP 간호사 호출 시스템, 슈나이더 PLC 등에서도 인증 없이 설정 변경이나 코드 실행이 가능한 결함이 확인됐다."
                                                  ],
                                       "checks":  [
                                                      "VMware vCenter의 CVE-2026-123903 패치 적용, 관리망 접근 제한, 승인되지 않은 관리자 계정 생성 여부",
                                                      "Linux에 배포한 ONLYOFFICE Workspace의 CVE-2026-142119 패치 적용과 외부 노출 여부",
                                                      "지멘스·슈나이더 PLC와 산업용 장비의 보유 현황, 펌웨어 버전, 업데이트 또는 완화 조치 적용 여부",
                                                      "PLC 웹서버와 IP 간호사 호출 시스템 관리화면의 외부 노출 차단 및 접근 허용 범위",
                                                      "CodeMeter Runtime, CODESYS Control, Brotli, OpenJDK를 포함한 제품 식별과 버전별 조치 여부",
                                                      "수정본이 없는 IP 간호사 호출 시스템과 SICAM FCM Configurator의 접근 제한 등 대체 대책 적용 여부",
                                                      "debsbom의 0.11.0 이상 업데이트와 기존에 받은 소스 패키지의 무결성 재확인"
                                                  ],
                                       "isms":  [
                                                    "패치관리",
                                                    "네트워크 접근"
                                                ],
                                       "count":  17
                                   },
                    "2026-12-16":  {
                                       "trends":  [
                                                      "네트워크 경계와 관리용 시스템의 결함이 두드러진다. FortiWeb, Zyxel 방화벽, Cisco ASA·FTD, F5 BIG-IP, Veeam Service Provider Console 글에서 관리자 권한 획득, 코드·명령 실행, 파일 쓰기 같은 위험이 다뤄졌다.",
                                                      "인증과 접근통제를 우회하는 취약점이 여러 제품에 걸쳐 나타났다. SAP NetWeaver, Veeam, FortiWeb, Zyxel의 인증 우회와 Next.js, FileMaker Server의 접근 제한 우회, Argo CD의 미인증 설정 노출이 해당한다.",
                                                      "신규 번호뿐 아니라 2022~2025년 번호의 취약점도 CISA KEV 글로 다수 실렸다. Apple 기기, Zyxel, Apache Tomcat, Liferay, Grafana 글이 이에 해당해 구버전 자산까지 점검할 필요가 있다."
                                                  ],
                                       "checks":  [
                                                      "FortiWeb, Zyxel, Cisco ASA·FTD, F5 BIG-IP의 영향 버전과 패치 적용 여부, 침해 흔적 확인",
                                                      "보안 장비의 관리 화면과 iControl REST의 외부 노출 여부, 접근 허용 범위, 관리자 계정·작업 이력 점검",
                                                      "Veeam Service Provider Console 패치 적용, 관리 서버의 의심 파일 확인, 에이전트 자격 증명 교체 필요성 검토",
                                                      "SAP NetWeaver AS ABAP, Next.js, FileMaker Server, Argo CD의 패치 상태와 인증·권한 설정, 비인가 접근 기록 점검",
                                                      "Apache HTTP Server, Tomcat, Windows HTTP.sys 등 외부 요청을 받는 웹 서버의 보안 업데이트와 rewrite·리버스 프록시 구성 확인",
                                                      "Liferay, Grafana, Adobe Experience Manager, ADOdb 사용 시스템을 식별해 버전, 플러그인, 취약 기능 사용 여부 점검",
                                                      "업무용 Apple 기기의 OS와 Chromium 기반 브라우저가 취약점 수정 버전인지 확인"
                                                  ],
                                       "isms":  [
                                                    "패치관리",
                                                    "취약점 점검 및 조치"
                                                ],
                                       "count":  22
                                   },
                    "2026-12-17":  {
                                       "trends":  [
                                                      "라우터, 메일 보안 게이트웨이, 방화벽 등 네트워크·경계 장비의 취약점이 두드러진다. Netis MW5360과 Barracuda ESG는 인증 없는 명령 실행이 가능하고, Tozed ZLT X300 라우터는 명령 주입, Cisco ASA·FTD는 힙 버퍼 오버플로 등의 취약점이 확인됐다.",
                                                      "인증과 접근통제의 결함이 여러 제품에서 반복됐다. Tycon TPDIN-SC48-20과 Lantronix EDS5000의 인증 누락, Tenda HG15의 하드코딩 계정, Crebri ERP의 비밀번호 재설정 결함, Ignition Gateway와 Drupal Core의 권한 검증 미흡, PingAM의 권한 상승이 해당한다.",
                                                      "수정본을 바로 적용할 수 없는 제품이 있어 접근 차단이나 교체 같은 대체 조치가 필요하다. Tenda HG15, Netis MW5360, LPD-503은 제공된 수정본이 없고, Crebri ERP는 수정 계획이 없는 것으로 안내됐으며, Imaris Viewer는 수정본이 개발 중이다."
                                                  ],
                                       "checks":  [
                                                      "Barracuda ESG, Cisco ASA·FTD, Apache Tomcat(내장형 포함), Drupal의 사용 버전 확인과 보안 업데이트 적용 여부",
                                                      "라우터·장비의 웹 관리 화면, Telnet, TCP 8887 포트 등 관리 서비스의 외부 노출 여부와 접근 제한 설정",
                                                      "Tenda HG15, Netis MW5360, LPD-503, Crebri ERP 등 수정본이 없는 제품의 사용 여부와 차단·분리·교체 계획",
                                                      "Tycon TPDIN-SC48-20, Lantronix EDS5000, Ignition 등 산업제어 장비·시스템의 펌웨어 및 버전 업데이트 여부",
                                                      "PingAM의 셀프 가입 노출, 예약 계정명 등록 이력과 Crebri ERP의 계정 변경 이력",
                                                      "Barracuda ESG의 침해 흔적과 LPD-503의 네트워크·Modbus 설정 무단 변경 여부",
                                                      "Ignition 등의 DB 연결 계정에 최소 권한만 부여했는지 여부"
                                                  ],
                                       "isms":  [
                                                    "패치관리",
                                                    "네트워크 접근"
                                                ],
                                       "count":  16
                                   },
                    "2026-12-18":  {
                                       "trends":  [
                                                      "CISA KEV에 Mitel MiCollab 관련 취약점 8건(MiVB 포함 1건)이 올랐다. 무인증 명령 실행과 하드코딩 계정부터 SQL 삽입, 파일 업로드, 권한 상승까지 유형이 다양해 패치와 함께 침해 흔적 확인이 필요하다.",
                                                      "원격접속·보안·관리 제품에서도 취약점이 이어졌다. SonicWall SMA1000과 Trellix HX Console의 인증 우회, FortiWeb의 경로 탐색, MobileKeeper의 입력값 검증 미흡이 공지돼 보안 장비와 솔루션 자체도 패치 대상으로 관리해야 한다.",
                                                      "서버와 개발 환경의 기반 구성요소도 점검 대상이다. PHP 취약점 6건, Node.js 26의 CVE-2026-143945, cPanel \u0026 WHM용 Acronis Backup 플러그인의 권한 상승 취약점 2건에 대해 사용 현황과 버전을 확인해야 한다."
                                                  ],
                                       "checks":  [
                                                      "Mitel MiCollab과 MiVB의 외부 노출 여부를 확인하고 MiCollab 관련 CVE와 CVE-2026-146868의 패치 적용 여부 점검",
                                                      "MiCollab의 비정상 업로드·악성 파일, 승인되지 않은 회의 생성, 관리자 계정 사용, 명령 실행 로그와 DB 이상 질의 확인",
                                                      "SonicWall SMA1000(6210·7210·8200v)의 12.4.3-04052 이상 핫픽스 적용 여부와 원격접속 로그 이상 확인",
                                                      "Trellix HX Primary와 HX-DMZ의 보안 콘텐츠 버전, FortiWeb의 해결 버전(7.2.13·7.4.14·7.6.10·8.0.6 이상) 적용 여부 점검",
                                                      "MobileKeeper 4.0·4.1·5.0.2 이하 사용 여부를 확인하고 제조사 패치 요청 및 적용 전 서비스 일시 중단 검토",
                                                      "웹서버의 PHP 계열별 해결 버전(8.2.37·8.3.38·8.4.29·8.5.14·8.6.1 이상)과 서비스·빌드 환경의 Node.js 26.15.1 이상 적용 여부 전수 확인",
                                                      "cPanel 서버의 Acronis Backup 플러그인 사용·패치 여부와 로컬 계정 활동 및 권한 상승 흔적 점검"
                                                  ],
                                       "isms":  [
                                                    "패치관리",
                                                    "취약점 점검 및 조치"
                                                ],
                                       "count":  16
                                   },
                    "2026-12-21":  {
                                       "trends":  [
                                                      "업무 인프라와 협업 도구에서 패치가 필요한 취약점이 확인됐다. KISA 보안공지의 F5 BIG-IP와 ONLYOFFICE Workspace 글 모두 사용 버전 확인과 업데이트를 요구한다.",
                                                      "권한 사용과 관련된 결함이 공통으로 나타났다. F5 BIG-IP는 특권 API 오용 취약점(CVE-2026-41225)이, ONLYOFFICE Workspace는 불필요한 권한 실행 취약점 등 3건이 확인됐다."
                                                  ],
                                       "checks":  [
                                                      "BIG-IP 장비의 보유 현황과 모듈별 사용 버전 확인",
                                                      "CVE-2026-41225 해결 버전(17.1.3.2, 17.5.1.6, 21.0.0.2) 적용 여부 점검",
                                                      "수정 버전이 제공되지 않은 BIG-IP 16.1.x 사용 장비를 식별하고 대응 방안 수립",
                                                      "BIG-IP 특권 API를 사용할 수 있는 계정과 권한의 적정성 점검",
                                                      "조직 내 ONLYOFFICE Workspace 사용 여부 확인",
                                                      "ONLYOFFICE Workspace의 12.9.0 이상 업데이트 여부 점검(CVE-2026-142118, CVE-2026-142119, CVE-2026-142121)"
                                                  ],
                                       "isms":  [
                                                    "패치관리",
                                                    "취약점 점검 및 조치"
                                                ],
                                       "count":  2
                                   },
                    "2026-12-22":  {
                                       "trends":  [
                                                      "VMware 제품군과 Keycloak에서 보안 업데이트가 동시에 나왔다. VMware에서는 vCenter 등의 OS 명령어 삽입과 SSRF가, Keycloak에서는 인증 관련 취약점 2건이 확인되어 가상화 관리 및 인증 기반 시스템의 신속한 패치가 필요하다.",
                                                      "CISA KEV에 등재된 ServiceNow AI Platform(CVE-2026-138442)과 Apple iOS·iPadOS(CVE-2026-145459) 취약점은 실제 악용이 확인됐다. 인증 없는 원격 코드 실행과 조작된 백업 데이터 처리를 통한 코드 실행이 가능해 업무 플랫폼과 모바일 단말 모두 즉시 점검이 필요하다.",
                                                      "이날 글들은 공통적으로 영향받는 제품과 버전을 먼저 파악하고 해결 버전으로 올리라고 권고한다. 자산 목록과 버전 현황의 정확성이 대응 속도를 좌우한다."
                                                  ],
                                       "checks":  [
                                                      "VMware ESX, Workstation, vCenter 사용 현황과 버전을 파악하고 Broadcom 보안 업데이트 적용 여부 확인",
                                                      "vCenter 관리 인터페이스의 외부 노출 여부와 접근 통제 상태 확인(CVE-2026-149565, CVE-2026-149566, CVE-2026-149567 대응)",
                                                      "Keycloak 및 Red Hat SSO 사용 여부를 확인하고 Keycloak 26.8.3 이상 등 해결 버전으로 업데이트했는지 점검",
                                                      "ServiceNow 인스턴스의 CVE-2026-138442 패치 적용 여부와 외부 노출 상태 확인",
                                                      "업무용 iOS·iPadOS 기기의 최신 업데이트 적용 여부를 MDM 등으로 점검(CVE-2026-145459 대응)",
                                                      "CISA KEV 등재 취약점이 자사 자산에 해당하는지 대조하고 우선 조치 대상으로 분류",
                                                      "인증 시스템과 가상화 관리 시스템의 접근 로그에서 비정상 인증 시도 및 명령 실행 흔적 확인"
                                                  ],
                                       "isms":  [
                                                    "취약점 점검 및 조치",
                                                    "패치관리"
                                                ],
                                       "count":  4
                                   },
                    "2026-12-23":  {
                                       "trends":  [
                                                      "CISA KEV 등재 취약점 4건이 모두 Quantum CatDV Server와 Movable Type 두 제품에 집중됐다. 두 제품을 운영하는 조직은 패치 적용과 함께 관련 취약점을 묶어 점검할 필요가 있다.",
                                                      "인증 없이 원격에서 악용할 수 있는 취약점이 두드러진다. CatDV Server의 계정 생성(CVE-2026-156441), Movable Type의 OS 명령 실행(CVE-2026-125615)과 정보 노출(CVE-2026-144980)이 해당하므로 외부 노출 차단이 중요하다.",
                                                      "패치에 더해 침해 여부 확인도 요구된다. CatDV Server의 미인가 계정과 고권한 계정 사용 이력, Movable Type의 침해 흔적과 Data API 요청 로그를 살펴봐야 한다."
                                                  ],
                                       "checks":  [
                                                      "Quantum CatDV Server와 Movable Type의 사용 여부, 버전, 패치 적용 상태",
                                                      "Quantum CatDV Server의 외부 네트워크 노출 여부와 접근 제한 설정",
                                                      "CatDV Server에 미인가로 생성된 관리자 계정이나 일반 계정이 있는지 여부",
                                                      "CatDV Server의 고권한 계정 목록과 사용 이력의 이상 여부",
                                                      "Movable Type의 mt-wizard.cgi 외부 접근 차단 여부",
                                                      "Movable Type 서버의 임의 OS 명령 실행 등 침해 흔적 유무",
                                                      "Movable Type Data API의 외부 접근 범위와 목록 엔드포인트 요청 로그의 이상 여부"
                                                  ],
                                       "isms":  [
                                                    "패치관리",
                                                    "사용자 계정 관리"
                                                ],
                                       "count":  4
                                   },
                    "2026-12-24":  {
                                       "trends":  [
                                                      "KISA의 연말연시·설 연휴 대비 당부에 따르면, 연휴 기간에는 계정·인증키 탈취와 랜섬웨어 증가가 우려되어 사전 점검이 필요하다.",
                                                      "ServiceNow AI Platform의 XSS 취약점 CVE-2026-129922와 Unsafe Reflection 취약점 CVE-2026-138442를 해결한 업데이트가 나와, 사용 기업은 버전과 패치 수준을 확인해야 한다."
                                                  ],
                                       "checks":  [
                                                      "외부 노출 시스템 현황과 불필요하게 열린 접속 경로 여부",
                                                      "원격접속 계정의 MFA 적용 여부와 미사용 계정 정리 상태",
                                                      "인증키의 보관 위치, 접근 권한, 노출 여부 및 폐기·교체 관리 상태",
                                                      "협력사 접속 권한이 업무에 필요한 최소 범위로 제한되어 있는지 여부",
                                                      "백업이 운영망과 분리되어 있는지와 실제 복구 가능 여부",
                                                      "ServiceNow AI Platform의 사용 버전 확인 및 CVE-2026-129922, CVE-2026-138442 해결 업데이트 적용 여부"
                                                  ],
                                       "isms":  [
                                                    "사용자 인증",
                                                    "백업 및 복구관리"
                                                ],
                                       "count":  2
                                   }
                },
    "items":  [
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73344",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "ServiceNow AI Platform 취약점 2건 보안 업데이트",
                      "titleOrig":  "ServiceNow 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73344",
                      "date":  "2026-12-24",
                      "points":  [
                                     "XSS 취약점 CVE-2026-129922를 해결한 업데이트가 나왔다.",
                                     "Unsafe Reflection 취약점 CVE-2026-138442도 함께 해결됐다."
                                 ],
                      "implication":  "사용 중인 ServiceNow AI Platform의 버전과 패치 수준을 확인해 업데이트해야 한다.",
                      "summary":  "XSS 취약점 CVE-2026-129922를 해결한 업데이트가 나왔다. Unsafe Reflection 취약점 CVE-2026-138442도 함께 해결됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73345",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "보안 운영",
                      "title":  "연말연시·설 연휴 노린 계정 탈취·랜섬웨어 대비 당부",
                      "titleOrig":  "연말연시·설 연휴 기간 사이버공격 대비 주의사항",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73345",
                      "date":  "2026-12-24",
                      "points":  [
                                     "KISA가 연휴 기간 계정·인증키 탈취와 랜섬웨어 증가를 우려해 대비를 요청했다.",
                                     "MFA 적용, 인증키 관리, 백업 분리, 협력사 접속 권한 최소화를 권고했다."
                                 ],
                      "implication":  "연휴 전에 외부 노출 시스템, 원격접속 계정, 인증키, 백업 복구 가능 여부를 점검해야 한다.",
                      "summary":  "KISA가 연휴 기간 계정·인증키 탈취와 랜섬웨어 증가를 우려해 대비를 요청했다. MFA 적용, 인증키 관리, 백업 분리, 협력사 접속 권한 최소화를 권고했다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-156442",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Quantum CatDV Server SQL 삽입 취약점, KEV 등재",
                      "titleOrig":  "CVE-2026-156442: Quantum CatDV Server Improper Neutralization of Special Elements used in an SQL Command Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-156442",
                      "date":  "2026-12-23",
                      "points":  [
                                     "CVE-2026-156442는 SQL 명령의 특수 요소를 제대로 처리하지 않아 발생한다.",
                                     "높은 권한의 인증 사용자가 네트워크로 기밀성과 무결성에 영향을 줄 수 있다."
                                 ],
                      "implication":  "Quantum CatDV Server의 패치 적용 여부와 고권한 계정 사용 이력을 점검해야 한다.",
                      "summary":  "CVE-2026-156442는 SQL 명령의 특수 요소를 제대로 처리하지 않아 발생한다. 높은 권한의 인증 사용자가 네트워크로 기밀성과 무결성에 영향을 줄 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-26",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-144980",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Movable Type Data API 정보 노출 취약점, KEV 등재",
                      "titleOrig":  "CVE-2026-144980: Six Apart Movable Type Observable Discrepancy Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-144980",
                      "date":  "2026-12-23",
                      "points":  [
                                     "CVE-2026-144980은 Data API의 응답 차이를 이용하는 취약점이다.",
                                     "인증 없는 원격 공격자가 목록 엔드포인트로 민감 정보를 얻을 수 있다."
                                 ],
                      "implication":  "Movable Type Data API의 업데이트 적용 여부와 외부 접근 및 요청 로그를 점검해야 한다.",
                      "summary":  "CVE-2026-144980은 Data API의 응답 차이를 이용하는 취약점이다. 인증 없는 원격 공격자가 목록 엔드포인트로 민감 정보를 얻을 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-26",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-125615",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Movable Type 원격 OS 명령 실행 취약점, KEV 등재",
                      "titleOrig":  "CVE-2026-125615: Six Apart Movable Type OS Command Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-125615",
                      "date":  "2026-12-23",
                      "points":  [
                                     "CVE-2026-125615는 mt-wizard.cgi에서 발생하는 OS 명령 삽입 취약점이다.",
                                     "인증 없는 원격 공격자가 조작한 요청으로 임의의 OS 명령을 실행할 수 있다."
                                 ],
                      "implication":  "Movable Type의 패치 적용, mt-wizard.cgi 외부 접근 차단, 침해 흔적을 점검해야 한다.",
                      "summary":  "CVE-2026-125615는 mt-wizard.cgi에서 발생하는 OS 명령 삽입 취약점이다. 인증 없는 원격 공격자가 조작한 요청으로 임의의 OS 명령을 실행할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-26",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-156441",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "인증",
                      "title":  "Quantum CatDV Server, 인증 없이 관리자 계정 생성 가능",
                      "titleOrig":  "CVE-2026-156441: Quantum CatDV Server Missing Authentication for Critical Function Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-156441",
                      "date":  "2026-12-23",
                      "points":  [
                                     "CVE-2026-156441은 중요 기능에 인증이 빠져 있는 취약점으로 KEV에 올랐다.",
                                     "원격 공격자가 관리자 계정을 포함한 계정을 만들어 접속할 수 있다."
                                 ],
                      "implication":  "CatDV Server의 외부 노출을 제한하고 미인가 계정 생성 여부를 점검해야 한다.",
                      "summary":  "CVE-2026-156441은 중요 기능에 인증이 빠져 있는 취약점으로 KEV에 올랐다. 원격 공격자가 관리자 계정을 포함한 계정을 만들어 접속할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-26",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-138442",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "ServiceNow AI Platform 원격 코드 실행 취약점 악용 확인",
                      "titleOrig":  "CVE-2026-138442: ServiceNow AI Platform Unsafe Reflection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-138442",
                      "date":  "2026-12-22",
                      "points":  [
                                     "CVE-2026-138442는 외부 입력으로 클래스를 선택하는 unsafe reflection 취약점이다.",
                                     "인증 없는 공격자가 스크립트 샌드박스를 우회해 임의 코드를 실행할 수 있다."
                                 ],
                      "implication":  "ServiceNow 인스턴스의 패치 적용 여부와 외부 노출 상태를 점검해야 한다.",
                      "summary":  "CVE-2026-138442는 외부 입력으로 클래스를 선택하는 unsafe reflection 취약점이다. 인증 없는 공격자가 스크립트 샌드박스를 우회해 임의 코드를 실행할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-25",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-145459",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Apple iOS·iPadOS 백업 기능 SQL 인젝션 취약점 악용 확인",
                      "titleOrig":  "CVE-2026-145459: Apple iOS and iPadOS SQL Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-145459",
                      "date":  "2026-12-22",
                      "points":  [
                                     "CVE-2026-145459는 MobileBackup의 SQL 인젝션 취약점이다.",
                                     "조작된 SQLite 데이터베이스를 백업 중 처리하면 임의 코드가 실행될 수 있다."
                                 ],
                      "implication":  "업무용 iOS·iPadOS 기기의 최신 업데이트 적용 여부를 점검해야 한다.",
                      "summary":  "CVE-2026-145459는 MobileBackup의 SQL 인젝션 취약점이다. 조작된 SQLite 데이터베이스를 백업 중 처리하면 임의 코드가 실행될 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-25",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73343",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "VMware ESX·Workstation·vCenter 등 다수 취약점 보안 업데이트",
                      "titleOrig":  "VMware 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73343",
                      "date":  "2026-12-22",
                      "points":  [
                                     "Broadcom이 VMware 제품의 메모리 오류, 권한 관리 등 취약점을 고쳤다.",
                                     "vCenter 등에서 OS 명령어 삽입(CVE-2026-149565, CVE-2026-149566)과 SSRF(CVE-2026-149567)가 확인됐다."
                                 ],
                      "implication":  "영향받는 VMware 제품과 버전을 파악해 최신 버전으로 업데이트했는지 점검해야 한다.",
                      "summary":  "Broadcom이 VMware 제품의 메모리 오류, 권한 관리 등 취약점을 고쳤다. vCenter 등에서 OS 명령어 삽입(CVE-2026-149565, CVE-2026-149566)과 SSRF(CVE-2026-149567)가 확인됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73342",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "인증",
                      "title":  "Keycloak 인증 관련 취약점 2건 보안 업데이트 권고",
                      "titleOrig":  "Keycloak 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73342",
                      "date":  "2026-12-22",
                      "points":  [
                                     "Keycloak에서 워크플로 강제 미흡(CVE-2026-127227)과 부적절한 인증(CVE-2026-114461) 취약점이 나왔다.",
                                     "Keycloak 26.8.3 미만 등 영향 버전은 26.8.3 이상 등 해결 버전으로 올려야 한다."
                                 ],
                      "implication":  "Keycloak과 Red Hat SSO 사용 여부와 버전을 확인해 패치 적용을 점검해야 한다.",
                      "summary":  "Keycloak에서 워크플로 강제 미흡(CVE-2026-127227)과 부적절한 인증(CVE-2026-114461) 취약점이 나왔다. Keycloak 26.8.3 미만 등 영향 버전은 26.8.3 이상 등 해결 버전으로 올려야 한다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73340",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "F5 BIG-IP 특권 API 오용 취약점 패치 권고",
                      "titleOrig":  "F5 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73340",
                      "date":  "2026-12-21",
                      "points":  [
                                     "BIG-IP 전 모듈에 특권 API를 잘못 사용하는 CVE-2026-41225 취약점이 있다.",
                                     "17.1.3.2, 17.5.1.6, 21.0.0.2에서 해결됐고 16.1.x 수정 버전은 미제공이다."
                                 ],
                      "implication":  "BIG-IP 버전을 확인해 업데이트하고, 16.1.x 사용 시 대응 방안을 점검해야 한다.",
                      "summary":  "BIG-IP 전 모듈에 특권 API를 잘못 사용하는 CVE-2026-41225 취약점이 있다. 17.1.3.2, 17.5.1.6, 21.0.0.2에서 해결됐고 16.1.x 수정 버전은 미제공이다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73339",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "ONLYOFFICE Workspace 취약점 3건 패치",
                      "titleOrig":  "Ascensio System 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73339",
                      "date":  "2026-12-21",
                      "points":  [
                                     "하드코딩 암호키, 데이터 진위 검증 미흡, 불필요한 권한 실행 취약점이 확인됐다.",
                                     "CVE-2026-142118·142119·142121은 12.9.0 이상에서 해결됐다."
                                 ],
                      "implication":  "ONLYOFFICE Workspace 사용 여부를 확인하고 12.9.0 이상으로 올렸는지 점검해야 한다.",
                      "summary":  "하드코딩 암호키, 데이터 진위 검증 미흡, 불필요한 권한 실행 취약점이 확인됐다. CVE-2026-142118·142119·142121은 12.9.0 이상에서 해결됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-155111",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Mitel MiCollab 안전하지 않은 기본 설정 취약점",
                      "titleOrig":  "CVE-2026-155111: Mitel MiCollab Initialization of a Resource with an Insecure Default Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-155111",
                      "date":  "2026-12-18",
                      "points":  [
                                     "AWV의 웹서버 설정 문제로 미리 심어 둔 악성 콘텐츠를 무인증 실행할 수 있다.",
                                     "CVE-2026-155111은 임의 코드 실행으로 이어질 수 있으며 CISA KEV에 등재됐다."
                                 ],
                      "implication":  "패치를 적용하고 웹서버 설정과 비정상 파일 존재 여부를 점검해야 한다.",
                      "summary":  "AWV의 웹서버 설정 문제로 미리 심어 둔 악성 콘텐츠를 무인증 실행할 수 있다. CVE-2026-155111은 임의 코드 실행으로 이어질 수 있으며 CISA KEV에 등재됐다.",
                      "status":  "ok",
                      "due":  "2026-12-21",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146857",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Mitel MiCollab SQL 삽입 취약점, OS 명령 가능",
                      "titleOrig":  "CVE-2026-146857: Mitel MiCollab SQL Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146857",
                      "date":  "2026-12-18",
                      "points":  [
                                     "AWV의 입력값 검증 부족으로 관리자 권한 공격자가 SQL 삽입을 할 수 있다.",
                                     "CVE-2026-146857은 OS 명령 실행까지 가능하며 CISA KEV에 등재됐다."
                                 ],
                      "implication":  "패치 적용과 함께 관리자 계정 사용 내역 및 DB 이상 질의를 점검해야 한다.",
                      "summary":  "AWV의 입력값 검증 부족으로 관리자 권한 공격자가 SQL 삽입을 할 수 있다. CVE-2026-146857은 OS 명령 실행까지 가능하며 CISA KEV에 등재됐다.",
                      "status":  "ok",
                      "due":  "2026-12-21",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146879",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "인증",
                      "title":  "Mitel MiCollab 하드코딩 계정 정보 취약점",
                      "titleOrig":  "CVE-2026-146879: Mitel MiCollab Use of Hard-coded Credentials Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146879",
                      "date":  "2026-12-18",
                      "points":  [
                                     "AWV 구성요소의 내장 계정으로 인증 없이 회의 기능에 접근할 수 있다.",
                                     "CVE-2026-146879 악용 시 회의 생성과 메타데이터 열람이 가능하다."
                                 ],
                      "implication":  "MiCollab 패치를 적용하고 승인되지 않은 회의 생성 내역이 있는지 점검해야 한다.",
                      "summary":  "AWV 구성요소의 내장 계정으로 인증 없이 회의 기능에 접근할 수 있다. CVE-2026-146879 악용 시 회의 생성과 메타데이터 열람이 가능하다.",
                      "status":  "ok",
                      "due":  "2026-12-21",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-152070",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "접근통제",
                      "title":  "Acronis Backup 플러그인 권한 상승 취약점",
                      "titleOrig":  "CVE-2026-152070: Acronis Backup Improper Authorization Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-152070",
                      "date":  "2026-12-18",
                      "points":  [
                                     "cPanel \u0026 WHM용 플러그인의 로그 수집 기능에 권한 부여 오류가 있다.",
                                     "CVE-2026-152070은 로컬 권한 상승이 가능하며 CISA KEV에 등재됐다."
                                 ],
                      "implication":  "cPanel 서버의 Acronis 플러그인 사용 여부와 패치, 권한 상승 흔적을 점검해야 한다.",
                      "summary":  "cPanel \u0026 WHM용 플러그인의 로그 수집 기능에 권한 부여 오류가 있다. CVE-2026-152070은 로컬 권한 상승이 가능하며 CISA KEV에 등재됐다.",
                      "status":  "ok",
                      "due":  "2027-01-01",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-152079",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Acronis Backup 플러그인 명령어 삽입 취약점",
                      "titleOrig":  "CVE-2026-152079: Acronis Backup OS Command Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-152079",
                      "date":  "2026-12-18",
                      "points":  [
                                     "cPanel \u0026 WHM용 Acronis Backup 플러그인에 OS 명령어 삽입 취약점이 있다.",
                                     "CVE-2026-152079는 로컬 권한 상승이 가능하며 CISA KEV에 등재됐다."
                                 ],
                      "implication":  "플러그인 패치 여부를 확인하고 호스팅 서버의 로컬 계정 활동을 점검해야 한다.",
                      "summary":  "cPanel \u0026 WHM용 Acronis Backup 플러그인에 OS 명령어 삽입 취약점이 있다. CVE-2026-152079는 로컬 권한 상승이 가능하며 CISA KEV에 등재됐다.",
                      "status":  "ok",
                      "due":  "2027-01-01",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-155117",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "접근통제",
                      "title":  "Mitel MiCollab 로컬 권한 상승 취약점",
                      "titleOrig":  "CVE-2026-155117: Mitel MiCollab Untrusted Search Path Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-155117",
                      "date":  "2026-12-18",
                      "points":  [
                                     "NPM 구성요소가 외부에서 제공된 설정 파일을 제대로 검증하지 않는다.",
                                     "CVE-2026-155117로 인증된 로컬 공격자가 높은 권한의 명령을 실행할 수 있다."
                                 ],
                      "implication":  "패치를 적용하고 서버의 로컬 계정 권한과 설정 파일 변경 내역을 점검해야 한다.",
                      "summary":  "NPM 구성요소가 외부에서 제공된 설정 파일을 제대로 검증하지 않는다. CVE-2026-155117로 인증된 로컬 공격자가 높은 권한의 명령을 실행할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-21",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146868",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Mitel MiCollab·MiVB SVI 파일 업로드 취약점",
                      "titleOrig":  "CVE-2026-146868: Mitel MiCollab and MiVoice Unrestricted Upload of File with Dangerous Type Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146868",
                      "date":  "2026-12-18",
                      "points":  [
                                     "인증된 원격 공격자가 조작한 파일을 올려 임의 코드를 실행할 수 있다.",
                                     "CVE-2026-146868은 CISA KEV에 등재됐다."
                                 ],
                      "implication":  "패치를 적용하고 서버에 의심스러운 업로드 파일이 있는지 점검해야 한다.",
                      "summary":  "인증된 원격 공격자가 조작한 파일을 올려 임의 코드를 실행할 수 있다. CVE-2026-146868은 CISA KEV에 등재됐다.",
                      "status":  "ok",
                      "due":  "2026-12-21",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146888",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Mitel MiCollab 무인증 원격 명령 실행 취약점",
                      "titleOrig":  "CVE-2026-146888: Mitel MiCollab OS Command Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146888",
                      "date":  "2026-12-18",
                      "points":  [
                                     "입력값 검증 부족으로 인증 없이 원격에서 임의 명령을 실행할 수 있다.",
                                     "CVE-2026-146888은 CISA KEV에 등재됐다."
                                 ],
                      "implication":  "MiCollab의 외부 노출과 패치 적용 여부를 우선 확인하고 침해 흔적을 점검해야 한다.",
                      "summary":  "입력값 검증 부족으로 인증 없이 원격에서 임의 명령을 실행할 수 있다. CVE-2026-146888은 CISA KEV에 등재됐다.",
                      "status":  "ok",
                      "due":  "2026-12-21",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-155112",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Mitel MiCollab AWV 원격 코드 실행 취약점",
                      "titleOrig":  "CVE-2026-155112: Mitel MiCollab OS Command Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-155112",
                      "date":  "2026-12-18",
                      "points":  [
                                     "매개변수 정제 부족으로 인증된 공격자가 임의 명령을 실행할 수 있다.",
                                     "CVE-2026-155112는 원격 코드 실행이 가능하며 CISA KEV에 등재됐다."
                                 ],
                      "implication":  "MiCollab 패치를 적용하고 계정 접근통제와 명령 실행 로그를 점검해야 한다.",
                      "summary":  "매개변수 정제 부족으로 인증된 공격자가 임의 명령을 실행할 수 있다. CVE-2026-155112는 원격 코드 실행이 가능하며 CISA KEV에 등재됐다.",
                      "status":  "ok",
                      "due":  "2026-12-21",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146859",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Mitel MiCollab 관리자 권한 명령 삽입 취약점",
                      "titleOrig":  "CVE-2026-146859: Mitel MiCollab OS Command Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-146859",
                      "date":  "2026-12-18",
                      "points":  [
                                     "관리자 권한의 인증된 공격자가 AWV를 통해 원격 명령을 실행할 수 있다.",
                                     "CVE-2026-146859는 CISA KEV에 등재됐다."
                                 ],
                      "implication":  "패치를 적용하고 MiCollab 관리자 계정과 관리 화면 접근통제를 점검해야 한다.",
                      "summary":  "관리자 권한의 인증된 공격자가 AWV를 통해 원격 명령을 실행할 수 있다. CVE-2026-146859는 CISA KEV에 등재됐다.",
                      "status":  "ok",
                      "due":  "2026-12-21",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73334",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "PHP 취약점 6건 수정, SQL·명령어 삽입 포함",
                      "titleOrig":  "PHP 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73334",
                      "date":  "2026-12-18",
                      "points":  [
                                     "SQL 삽입, OS 명령어 삽입, Use After Free 등 취약점 6건이 확인됐다.",
                                     "PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1 이상으로 업데이트가 권고됐다."
                                 ],
                      "implication":  "웹서버의 PHP 버전을 전수 확인하고 계열별 해결 버전 적용 여부를 점검해야 한다.",
                      "summary":  "SQL 삽입, OS 명령어 삽입, Use After Free 등 취약점 6건이 확인됐다. PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1 이상으로 업데이트가 권고됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73337",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "Node.js 26 Use After Free 취약점 업데이트",
                      "titleOrig":  "Node.js 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73337",
                      "date":  "2026-12-18",
                      "points":  [
                                     "Node.js에서 해제된 메모리를 다시 사용하는 CVE-2026-143945가 확인됐다.",
                                     "26.0.0 이상 26.15.1 미만이 영향을 받으며 26.15.1에서 해결됐다."
                                 ],
                      "implication":  "서비스와 빌드 환경의 Node.js 26 사용 여부를 확인해 26.15.1 이상 적용을 점검해야 한다.",
                      "summary":  "Node.js에서 해제된 메모리를 다시 사용하는 CVE-2026-143945가 확인됐다. 26.0.0 이상 26.15.1 미만이 영향을 받으며 26.15.1에서 해결됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73336",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "인증",
                      "title":  "SonicWall SMA1000 인증 우회 취약점 패치",
                      "titleOrig":  "SonicWall 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73336",
                      "date":  "2026-12-18",
                      "points":  [
                                     "대체 경로를 통해 인증을 우회할 수 있는 CVE-2026-152654가 확인됐다.",
                                     "6210·7210·8200v는 12.4.3-04052 이상 핫픽스를 적용해야 한다."
                                 ],
                      "implication":  "SMA1000 장비의 핫픽스 버전을 확인하고 원격접속 로그의 이상 여부를 점검해야 한다.",
                      "summary":  "대체 경로를 통해 인증을 우회할 수 있는 CVE-2026-152654가 확인됐다. 6210·7210·8200v는 12.4.3-04052 이상 핫픽스를 적용해야 한다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73333",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "지란지교 MobileKeeper 입력값 검증 취약점",
                      "titleOrig":  "지란지교시큐리티 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73333",
                      "date":  "2026-12-18",
                      "points":  [
                                     "MobileKeeper 4.0, 4.1, 5.0.2 이하에 입력값 검증 미흡 취약점이 있다.",
                                     "제조사가 고객사별로 패치 중이며 적용 전까지 서비스 일시 중단이 권고됐다."
                                 ],
                      "implication":  "MobileKeeper 사용 시 제조사에 패치를 요청하고 적용 전 서비스 중단을 점검해야 한다.",
                      "summary":  "MobileKeeper 4.0, 4.1, 5.0.2 이하에 입력값 검증 미흡 취약점이 있다. 제조사가 고객사별로 패치 중이며 적용 전까지 서비스 일시 중단이 권고됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73332",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "인증",
                      "title":  "Trellix HX Console 인증 우회·SSRF 취약점",
                      "titleOrig":  "Trellix 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73332",
                      "date":  "2026-12-18",
                      "points":  [
                                     "SSRF 1건(CVE-2026-13403)과 인증 우회 2건(CVE-2026-107101·107105)이 확인됐다.",
                                     "HX 버전과 구성에 맞는 보안 콘텐츠 업데이트를 적용해야 한다."
                                 ],
                      "implication":  "HX Primary와 HX-DMZ의 보안 콘텐츠 버전이 해결 기준 이상인지 점검해야 한다.",
                      "summary":  "SSRF 1건(CVE-2026-13403)과 인증 우회 2건(CVE-2026-107101·107105)이 확인됐다. HX 버전과 구성에 맞는 보안 콘텐츠 업데이트를 적용해야 한다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73335",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "FortiWeb 경로 탐색 취약점 보안 업데이트",
                      "titleOrig":  "Fortinet 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73335",
                      "date":  "2026-12-18",
                      "points":  [
                                     "FortiWeb에서 경로 탐색 취약점 CVE-2026-142383이 확인됐다.",
                                     "7.2.13, 7.4.14, 7.6.10, 8.0.6 이상에서 해결됐다."
                                 ],
                      "implication":  "FortiWeb 운영 버전이 영향 범위인지 확인하고 해결 버전 적용을 점검해야 한다.",
                      "summary":  "FortiWeb에서 경로 탐색 취약점 CVE-2026-142383이 확인됐다. 7.2.13, 7.4.14, 7.6.10, 8.0.6 이상에서 해결됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-06",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "취약점",
                      "title":  "Netis MW5360 라우터 숨겨진 기능으로 장악 가능",
                      "titleOrig":  "Netis Systems MW5360",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-06",
                      "date":  "2026-12-17",
                      "points":  [
                                     "CVE-2026-144285는 웹 관리 화면의 문서화되지 않은 숨겨진 기능이다.",
                                     "인증 없이 장비 장악과 명령 실행이 가능하며 제공된 수정본은 없다."
                                 ],
                      "implication":  "V1.0.1.7563 이하 장비를 식별해 외부 관리 접근 차단이나 교체를 점검해야 한다.",
                      "summary":  "CVE-2026-144285는 웹 관리 화면의 문서화되지 않은 숨겨진 기능이다. 인증 없이 장비 장악과 명령 실행이 가능하며 제공된 수정본은 없다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-09",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "Tycon TPDIN-SC48-20, 인증 없이 릴레이 제어 가능",
                      "titleOrig":  "Tycon Systems TPDIN-SC48-20",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-09",
                      "date":  "2026-12-17",
                      "points":  [
                                     "3.2.0 미만 펌웨어에 인증 누락, 하드코딩 자격증명 등 여러 취약점이 있다.",
                                     "릴레이 무단 조작, 저장 자격증명 노출, 임의 코드 실행이 가능할 수 있다."
                                 ],
                      "implication":  "펌웨어를 3.2.0 이상으로 갱신하고 장비가 외부망에 노출됐는지 점검해야 한다.",
                      "summary":  "3.2.0 미만 펌웨어에 인증 누락, 하드코딩 자격증명 등 여러 취약점이 있다. 릴레이 무단 조작, 저장 자격증명 노출, 임의 코드 실행이 가능할 수 있다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-01",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "인증",
                      "title":  "Crebri ERP 비밀번호 재설정 결함, 계정 탈취 가능",
                      "titleOrig":  "Crebri Technologies ERP",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-01",
                      "date":  "2026-12-17",
                      "points":  [
                                     "CVE-2026-147536은 인증 없이 모든 사용자의 재설정 토큰에 접근할 수 있는 결함이다.",
                                     "전 버전이 영향을 받으며 수정 계획이 없는 것으로 안내됐다."
                                 ],
                      "implication":  "Crebri ERP 사용 여부를 확인하고 외부 접근 차단과 계정 변경 이력을 점검해야 한다.",
                      "summary":  "CVE-2026-147536은 인증 없이 모든 사용자의 재설정 토큰에 접근할 수 있는 결함이다. 전 버전이 영향을 받으며 수정 계획이 없는 것으로 안내됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-08",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "취약점",
                      "title":  "Tozed ZLT X300 5G 라우터 명령 주입 취약점",
                      "titleOrig":  "Tozed Kangwei ZLT X300 5G CPE Router",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-08",
                      "date":  "2026-12-17",
                      "points":  [
                                     "CVE-2026-147761은 TR-069 클라이언트의 매개변수 미검증으로 생긴다.",
                                     "가짜 기지국으로 통신사 설정 서버를 사칭해 셸 명령을 주입할 수 있다."
                                 ],
                      "implication":  "V7.0.0.0 이하 장비의 사용 여부를 확인하고 제조사 문의나 대체 방안을 점검해야 한다.",
                      "summary":  "CVE-2026-147761은 TR-069 클라이언트의 매개변수 미검증으로 생긴다. 가짜 기지국으로 통신사 설정 서버를 사칭해 셸 명령을 주입할 수 있다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-03",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "Ignition Gateway 권한 검사 미흡으로 DB 변조 가능",
                      "titleOrig":  "Inductive Automation Ignition",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-03",
                      "date":  "2026-12-17",
                      "points":  [
                                     "CVE-2026-146833은 권한 없는 Vision 클라이언트 사용자의 DB 쓰기를 허용할 수 있다.",
                                     "8.1과 8.3.0~8.3.10이 영향 대상으로 안내됐고, 8.3 계열은 8.3.11에서 수정됐다."
                                 ],
                      "implication":  "Ignition 버전을 확인해 업그레이드하고 DB 연결 계정의 권한을 최소화했는지 점검해야 한다.",
                      "summary":  "CVE-2026-146833은 권한 없는 Vision 클라이언트 사용자의 DB 쓰기를 허용할 수 있다. 8.1과 8.3.0~8.3.10이 영향 대상으로 안내됐고, 8.3 계열은 8.3.11에서 수정됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-04",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "LPD-503, 인증 없이 Modbus 설정 변경 가능",
                      "titleOrig":  "LPD-MAX LPD-503",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-04",
                      "date":  "2026-12-17",
                      "points":  [
                                     "CVE-2026-123793은 보호되지 않은 웹 인터페이스가 노출된 취약점이다.",
                                     "네트워크와 Modbus 설정을 조회·변경할 수 있으며 제공된 수정본은 없다."
                                 ],
                      "implication":  "LPD-503을 외부망에서 분리하고 웹 접근 통제와 설정 변경 여부를 점검해야 한다.",
                      "summary":  "CVE-2026-123793은 보호되지 않은 웹 인터페이스가 노출된 취약점이다. 네트워크와 Modbus 설정을 조회·변경할 수 있으며 제공된 수정본은 없다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-01",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "취약점",
                      "title":  "의료영상 도구 DCMTK의 서비스 거부 취약점",
                      "titleOrig":  "OFFIS DCMTK",
                      "link":  "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-01",
                      "date":  "2026-12-17",
                      "points":  [
                                     "DCMTK에 범위 밖 읽기와 자원 할당 제한 미비 취약점이 있다.",
                                     "원격에서 메모리 누수나 서비스 거부를 유발할 수 있으며 최신 커밋에 수정됐다."
                                 ],
                      "implication":  "의료영상 시스템의 DCMTK 사용 여부와 버전, 수정 코드 반영 여부를 점검해야 한다.",
                      "summary":  "DCMTK에 범위 밖 읽기와 자원 할당 제한 미비 취약점이 있다. 원격에서 메모리 누수나 서비스 거부를 유발할 수 있으며 최신 커밋에 수정됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-07",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "취약점",
                      "title":  "Tenda HG15, 하드코딩 계정으로 관리자 권한 탈취",
                      "titleOrig":  "Tenda Technology Co. HG15",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-07",
                      "date":  "2026-12-17",
                      "points":  [
                                     "HG15 4.0.0-260302 이하에 하드코딩 계정과 숨겨진 기능 취약점이 있다.",
                                     "관리자 권한 획득과 방화벽 규칙 변경이 가능하며 제공된 수정본은 없다."
                                 ],
                      "implication":  "해당 장비의 사용 여부를 확인하고 Telnet·웹 관리 접근 차단이나 교체를 점검해야 한다.",
                      "summary":  "HG15 4.0.0-260302 이하에 하드코딩 계정과 숨겨진 기능 취약점이 있다. 관리자 권한 획득과 방화벽 규칙 변경이 가능하며 제공된 수정본은 없다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-05",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "Lantronix EDS5000, 인증 없는 루트 파일 쓰기 취약점",
                      "titleOrig":  "Lantronix Inc. EDS5000",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-05",
                      "date":  "2026-12-17",
                      "points":  [
                                     "CVE-2026-147700은 TCP 8887 포트 서비스가 인증 없이 파일을 생성하는 결함이다.",
                                     "기존 심볼릭 링크를 악용해 루트 권한으로 파일을 덮어쓸 수 있다."
                                 ],
                      "implication":  "EDS5000 펌웨어를 2.3.0.1R1 이상으로 올리고 TCP 8887 접근 제한을 점검해야 한다.",
                      "summary":  "CVE-2026-147700은 TCP 8887 포트 서비스가 인증 없이 파일을 생성하는 결함이다. 기존 심볼릭 링크를 악용해 루트 권한으로 파일을 덮어쓸 수 있다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-02",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "취약점",
                      "title":  "Imaris Viewer, 악성 파일로 코드 실행 가능",
                      "titleOrig":  "Oxford Instruments Imaris Viewer",
                      "link":  "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-02",
                      "date":  "2026-12-17",
                      "points":  [
                                     "11.01 이하에 초기화되지 않은 포인터와 범위 밖 읽기 취약점이 있다.",
                                     "조작된 파일을 열면 정보 노출이나 코드 실행이 가능하며 수정본은 개발 중이다."
                                 ],
                      "implication":  "Imaris Viewer 사용 현황을 확인하고 출처가 불분명한 파일 열람 제한을 점검해야 한다.",
                      "summary":  "11.01 이하에 초기화되지 않은 포인터와 범위 밖 읽기 취약점이 있다. 조작된 파일을 열면 정보 노출이나 코드 실행이 가능하며 수정본은 개발 중이다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-02",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "NetGuardian832-G5에서 장비 장악 가능한 다수 취약점",
                      "titleOrig":  "DPS Telecom NetGuardian832-G5",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-02",
                      "date":  "2026-12-17",
                      "points":  [
                                     "v5.0B~v5.6I.0093에 버퍼 오버플로, 인증 우회 등 여러 취약점이 있다.",
                                     "악용되면 공격자가 장비를 완전히 장악할 수 있으며 CVSS v3 점수는 9.8이다."
                                 ],
                      "implication":  "해당 장비의 버전과 외부 접근 경로를 확인하고 제조사 조치 방안을 점검해야 한다.",
                      "summary":  "v5.0B~v5.6I.0093에 버퍼 오버플로, 인증 우회 등 여러 취약점이 있다. 악용되면 공격자가 장비를 완전히 장악할 수 있으며 CVSS v3 점수는 9.8이다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-154269",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "접근통제",
                      "title":  "Drupal Core JSON:API 권한 검증 누락으로 정보 노출",
                      "titleOrig":  "CVE-2026-154269: Drupal Core Missing Authorization Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-154269",
                      "date":  "2026-12-17",
                      "points":  [
                                     "JSON:API 구성요소가 일부 데이터와 값의 접근 제한을 충분히 적용하지 않는다.",
                                     "미인증 원격 공격자가 제한된 정보를 열람할 수 있다. (CVE-2026-154269)"
                                 ],
                      "implication":  "Drupal 업데이트 적용 여부와 JSON:API 노출 범위를 점검해야 한다.",
                      "summary":  "JSON:API 구성요소가 일부 데이터와 값의 접근 제한을 충분히 적용하지 않는다. 미인증 원격 공격자가 제한된 정보를 열람할 수 있다. (CVE-2026-154269)",
                      "status":  "ok",
                      "due":  "2026-12-20",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-133146",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "인증",
                      "title":  "PingAM, 예약 계정명 등록을 통한 임시 권한 상승 취약점",
                      "titleOrig":  "CVE-2026-133146: Ping Identity PingAM Incomplete List of Disallowed Inputs Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-133146",
                      "date":  "2026-12-17",
                      "points":  [
                                     "예약된 신원과 일치하는 사용자명을 등록해 임시로 상승된 권한을 얻을 수 있다.",
                                     "최상위 realm에 셀프 가입을 연 비강화 기본 자체 호스팅 환경이 영향받는다."
                                 ],
                      "implication":  "PingAM의 셀프 가입 노출 여부와 보안 강화 설정, 예약 계정명 등록 이력을 점검해야 한다.",
                      "summary":  "예약된 신원과 일치하는 사용자명을 등록해 임시로 상승된 권한을 얻을 수 있다. 최상위 realm에 셀프 가입을 연 비강화 기본 자체 호스팅 환경이 영향받는다.",
                      "status":  "ok",
                      "due":  "2026-12-20",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-151754",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Barracuda ESG, 인증 없이 루트 권한 탈취 가능한 명령 주입",
                      "titleOrig":  "CVE-2026-151754: Barracuda Email Security Gateway OS Command Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-151754",
                      "date":  "2026-12-17",
                      "points":  [
                                     "웹 인터페이스에 접근한 미인증 원격 공격자가 OS 명령을 실행할 수 있다.",
                                     "공격에 성공하면 장비의 루트 권한이 넘어갈 수 있다. (CVE-2026-151754)"
                                 ],
                      "implication":  "Barracuda Email Security Gateway의 패치와 웹 인터페이스 노출, 침해 흔적을 점검해야 한다.",
                      "summary":  "웹 인터페이스에 접근한 미인증 원격 공격자가 OS 명령을 실행할 수 있다. 공격에 성공하면 장비의 루트 권한이 넘어갈 수 있다. (CVE-2026-151754)",
                      "status":  "ok",
                      "due":  "2026-12-20",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73330",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "Apache Tomcat 다수 취약점 보안 업데이트",
                      "titleOrig":  "Apache 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73330",
                      "date":  "2026-12-17",
                      "points":  [
                                     "요청 스머글링, 인증 우회, 자원 고갈 등 Tomcat 취약점 여러 건이 공개됐다.",
                                     "영향받는 버전을 사용하는 경우 최신 버전 업데이트가 권고됐다."
                                 ],
                      "implication":  "내장형을 포함한 Tomcat 사용 현황을 파악하고 권고 버전 적용 여부를 점검해야 한다.",
                      "summary":  "요청 스머글링, 인증 우회, 자원 고갈 등 Tomcat 취약점 여러 건이 공개됐다. 영향받는 버전을 사용하는 경우 최신 버전 업데이트가 권고됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73331",
                      "src":  "kisa-notice",
                      "srcName":  "KISA 보안공지",
                      "tag":  "취약점",
                      "title":  "Cisco ASA·FTD 방화벽 취약점 패치 권고",
                      "titleOrig":  "Cisco 제품 보안 업데이트 권고",
                      "link":  "https://www.boho.or.kr/kr/bbs/view.do?searchCnd=\u0026bbsId=B0000133\u0026searchWrd=\u0026menuNo=205020\u0026pageIndex=1\u0026categoryCode=\u0026nttId=73331",
                      "date":  "2026-12-17",
                      "points":  [
                                     "ASA·FTD에 힙 버퍼 오버플로(CVE-2026-131524) 취약점이 있다.",
                                     "보안 토큰 할당 제한 미흡(CVE-2026-131525)도 확인돼 업데이트가 권고됐다."
                                 ],
                      "implication":  "방화벽 버전별 해결 버전을 확인하고, 지원 구버전은 마이그레이션을 점검해야 한다.",
                      "summary":  "ASA·FTD에 힙 버퍼 오버플로(CVE-2026-131524) 취약점이 있다. 보안 토큰 할당 제한 미흡(CVE-2026-131525)도 확인돼 업데이트가 권고됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2022-26771",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Apple 기기에서 커널 권한 코드 실행 가능한 취약점",
                      "titleOrig":  "CVE-2022-26771: Apple Multiple Products Out-of-Bounds Write Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2022-26771",
                      "date":  "2026-12-16",
                      "points":  [
                                     "iOS, iPadOS, watchOS, tvOS의 IOSurfaceAccelerator에 메모리 손상 결함이 있다.",
                                     "악성 앱이 커널 권한으로 임의 코드를 실행할 수 있다. (CVE-2022-26771)"
                                 ],
                      "implication":  "구버전 OS를 쓰는 Apple 기기를 식별해 업데이트 여부를 점검해야 한다.",
                      "summary":  "iOS, iPadOS, watchOS, tvOS의 IOSurfaceAccelerator에 메모리 손상 결함이 있다. 악성 앱이 커널 권한으로 임의 코드를 실행할 수 있다. (CVE-2022-26771)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-46337",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "ADOdb PostgreSQL 연동 환경의 SQL 주입 취약점",
                      "titleOrig":  "CVE-2025-46337: ADOdb SQL Injection Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-46337",
                      "date":  "2026-12-16",
                      "points":  [
                                     "PostgreSQL 연결에서 pg_insert_id()에 사용자 입력을 넘길 때 발생한다.",
                                     "공격자가 임의의 SQL 문을 실행할 수 있다. (CVE-2025-46337)"
                                 ],
                      "implication":  "ADOdb를 포함한 애플리케이션을 식별하고 버전과 pg_insert_id() 호출부를 점검해야 한다.",
                      "summary":  "PostgreSQL 연결에서 pg_insert_id()에 사용자 입력을 넘길 때 발생한다. 공격자가 임의의 SQL 문을 실행할 수 있다. (CVE-2025-46337)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-142383",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Fortinet FortiWeb 인증 우회 취약점, KEV 등재",
                      "titleOrig":  "CVE-2026-142383: Fortinet FortiWeb Path Traversal Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-142383",
                      "date":  "2026-12-16",
                      "points":  [
                                     "CVE-2026-142383은 FortiWeb GUI에서 발생하는 경로 탐색 취약점이다.",
                                     "원격 공격자가 인증을 우회해 관리자 권한으로 요청을 실행할 수 있다."
                                 ],
                      "implication":  "FortiWeb 패치 적용 여부와 GUI 접근 허용 범위, 관리자 작업 이력을 점검해야 한다.",
                      "summary":  "CVE-2026-142383은 FortiWeb GUI에서 발생하는 경로 탐색 취약점이다. 원격 공격자가 인증을 우회해 관리자 권한으로 요청을 실행할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-120017",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "인증",
                      "title":  "SAP NetWeaver 서명 검증 결함으로 인증 우회 가능",
                      "titleOrig":  "CVE-2026-120017: SAP NetWeaver AS ABAP and ABAP Platform Improper Verification of Cryptographic Signature Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-120017",
                      "date":  "2026-12-16",
                      "points":  [
                                     "특정 설정에서 미인증 공격자가 특권 계정을 포함한 사용자를 사칭할 수 있다.",
                                     "악용 시 시스템 전체가 장악되고 연결 시스템까지 영향받을 수 있다."
                                 ],
                      "implication":  "SAP NetWeaver AS ABAP의 CVE-2026-120017 패치와 관련 설정, 연결 시스템을 점검해야 한다.",
                      "summary":  "특정 설정에서 미인증 공격자가 특권 계정을 포함한 사용자를 사칭할 수 있다. 악용 시 시스템 전체가 장악되고 연결 시스템까지 영향받을 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2024-25608",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "피싱",
                      "title":  "Liferay 오픈 리다이렉트로 외부 사이트 유도 가능",
                      "titleOrig":  "CVE-2024-25608: Liferay Portal and DXP Open Redirect Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2024-25608",
                      "date":  "2026-12-16",
                      "points":  [
                                     "원격 공격자가 리다이렉트 검증을 우회할 수 있다.",
                                     "사용자를 임의의 외부 URL로 보낼 수 있다. (CVE-2024-25608)"
                                 ],
                      "implication":  "Liferay Portal·DXP 패치 적용과 외부로 향하는 리다이렉트 로그를 점검해야 한다.",
                      "summary":  "원격 공격자가 리다이렉트 검증을 우회할 수 있다. 사용자를 임의의 외부 URL로 보낼 수 있다. (CVE-2024-25608)",
                      "status":  "ok",
                      "due":  "2026-12-30",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-86934",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "접근통제",
                      "title":  "FileMaker Server, 비활성화한 XML 웹 게시 우회 접근",
                      "titleOrig":  "CVE-2026-86934: Claris FileMaker Server Authorization Bypass Through User-Controlled Key Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-86934",
                      "date":  "2026-12-16",
                      "points":  [
                                     "확장 권한 헤더를 담은 요청이 XML 맞춤 웹 게시 비활성화 설정을 우회할 수 있다.",
                                     "이를 통해 XML Web Publishing 인터페이스에 접근할 수 있다. (CVE-2026-86934)"
                                 ],
                      "implication":  "Claris FileMaker Server의 패치 적용 여부와 XML 게시 인터페이스 접근 기록을 점검해야 한다.",
                      "summary":  "확장 권한 헤더를 담은 요청이 XML 맞춤 웹 게시 비활성화 설정을 우회할 수 있다. 이를 통해 XML Web Publishing 인터페이스에 접근할 수 있다. (CVE-2026-86934)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-29927",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "접근통제",
                      "title":  "Next.js 미들웨어 권한 검사 우회 취약점",
                      "titleOrig":  "CVE-2025-29927: Vercel Next.js Improper Authorization Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-29927",
                      "date":  "2026-12-16",
                      "points":  [
                                     "미들웨어로 권한을 검사하는 애플리케이션에서 검사가 우회될 수 있다.",
                                     "보호된 리소스에 비인가 접근이 가능해질 수 있다. (CVE-2025-29927)"
                                 ],
                      "implication":  "Next.js 버전을 확인하고 미들웨어에만 의존하는 권한 검사 구조를 점검해야 한다.",
                      "summary":  "미들웨어로 권한을 검사하는 애플리케이션에서 검사가 우회될 수 있다. 보호된 리소스에 비인가 접근이 가능해질 수 있다. (CVE-2025-29927)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2024-38474",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Apache mod_rewrite 결함, 스크립트 실행·소스 노출",
                      "titleOrig":  "CVE-2024-38474: Apache HTTP Server Improper Encoding or Escaping of Output Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2024-38474",
                      "date":  "2026-12-16",
                      "points":  [
                                     "URL로 직접 접근할 수 없는 허용 디렉터리의 스크립트가 실행될 수 있다.",
                                     "CGI 스크립트 소스가 노출될 수 있으며, 악용 여부는 rewrite 설정에 달려 있다."
                                 ],
                      "implication":  "Apache HTTP Server 버전과 mod_rewrite 규칙 구성을 점검해야 한다.",
                      "summary":  "URL로 직접 접근할 수 없는 허용 디렉터리의 스크립트가 실행될 수 있다. CGI 스크립트 소스가 노출될 수 있으며, 악용 여부는 rewrite 설정에 달려 있다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-145705",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Windows HTTP.sys 메모리 정보 노출 취약점, KEV 등재",
                      "titleOrig":  "CVE-2026-145705: Microsoft Windows Out-of-bounds Read Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-145705",
                      "date":  "2026-12-16",
                      "points":  [
                                     "CVE-2026-145705는 Windows HTTP.sys의 범위 밖 읽기 취약점이다.",
                                     "조작한 HTTP 요청으로 인증 없이 민감한 메모리 내용을 빼낼 수 있다."
                                 ],
                      "implication":  "HTTP 요청을 받는 Windows 서버, 특히 외부 노출 서버의 보안 업데이트를 점검해야 한다.",
                      "summary":  "CVE-2026-145705는 Windows HTTP.sys의 범위 밖 읽기 취약점이다. 조작한 HTTP 요청으로 인증 없이 민감한 메모리 내용을 빼낼 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-4388",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Liferay 마켓플레이스 앱 관리자의 반사형 XSS",
                      "titleOrig":  "CVE-2025-4388: Liferay Portal and DXP Cross-Site Scripting Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-4388",
                      "date":  "2026-12-16",
                      "points":  [
                                     "Marketplace App Manager 구성요소에서 발생하는 취약점이다.",
                                     "미인증 원격 공격자가 사용자 브라우저에서 JavaScript를 실행시킬 수 있다."
                                 ],
                      "implication":  "Liferay Portal·DXP의 CVE-2025-4388 패치 적용 여부를 점검해야 한다.",
                      "summary":  "Marketplace App Manager 구성요소에서 발생하는 취약점이다. 미인증 원격 공격자가 사용자 브라우저에서 JavaScript를 실행시킬 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2022-0342",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "인증",
                      "title":  "Zyxel 방화벽 웹 인증 우회 취약점, KEV 등재",
                      "titleOrig":  "CVE-2022-0342: Zyxel Multiple Firewalls Improper Authentication Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2022-0342",
                      "date":  "2026-12-16",
                      "points":  [
                                     "CVE-2022-0342는 CGI 프로그램의 접근통제 미흡으로 생긴 인증 취약점이다.",
                                     "USG, ATP, VPN 등에서 원격 공격자가 인증 없이 관리자 권한을 얻을 수 있다."
                                 ],
                      "implication":  "Zyxel 방화벽의 패치 적용과 관리 화면의 외부 노출 여부를 점검해야 한다.",
                      "summary":  "CVE-2022-0342는 CGI 프로그램의 접근통제 미흡으로 생긴 인증 취약점이다. USG, ATP, VPN 등에서 원격 공격자가 인증 없이 관리자 권한을 얻을 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-58073",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "인증",
                      "title":  "Veeam 콘솔 인증 우회로 관리 에이전트 사칭 가능",
                      "titleOrig":  "CVE-2026-58073: Veeam Service Provider Console Authentication Bypass Using an Alternate Path or Channel Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-58073",
                      "date":  "2026-12-16",
                      "points":  [
                                     "미인증 공격자가 대체 경로를 이용해 관리 대상 에이전트를 사칭할 수 있다.",
                                     "사칭한 에이전트의 자격 증명까지 획득할 수 있다. (CVE-2026-58073)"
                                 ],
                      "implication":  "Veeam Service Provider Console 패치 후 에이전트 자격 증명 교체 필요성을 점검해야 한다.",
                      "summary":  "미인증 공격자가 대체 경로를 이용해 관리 대상 에이전트를 사칭할 수 있다. 사칭한 에이전트의 자격 증명까지 획득할 수 있다. (CVE-2026-58073)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-41225",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "F5 BIG-IP iControl REST, 임의 명령 실행 취약점",
                      "titleOrig":  "CVE-2026-41225: F5 BIG-IP Incorrect Use of Privileged APIs Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-41225",
                      "date":  "2026-12-16",
                      "points":  [
                                     "Manager 이상 권한의 인증된 공격자가 악용할 수 있다.",
                                     "임의 명령을 실행하는 설정 객체를 만들 수 있다. (CVE-2026-41225)"
                                 ],
                      "implication":  "BIG-IP 패치와 Manager 이상 계정, iControl REST 접근 범위를 점검해야 한다.",
                      "summary":  "Manager 이상 권한의 인증된 공격자가 악용할 수 있다. 임의 명령을 실행하는 설정 객체를 만들 수 있다. (CVE-2026-41225)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-58072",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Veeam 서비스 제공자 콘솔, 임의 파일 쓰기 취약점",
                      "titleOrig":  "CVE-2026-58072: Veeam Service Provider Console Path Traversal Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-58072",
                      "date":  "2026-12-16",
                      "points":  [
                                     "경로 탐색 결함으로 관리 서버에 임의 파일을 쓸 수 있다.",
                                     "원격 코드 실행으로 이어질 수 있다. (CVE-2026-58072)"
                                 ],
                      "implication":  "Veeam Service Provider Console의 패치와 관리 서버의 의심 파일을 점검해야 한다.",
                      "summary":  "경로 탐색 결함으로 관리 서버에 임의 파일을 쓸 수 있다. 원격 코드 실행으로 이어질 수 있다. (CVE-2026-58072)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-54249",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Adobe Experience Manager SSRF로 비인가 읽기 가능",
                      "titleOrig":  "CVE-2025-54249: Adobe Experience Manager Server-Side Request Forgery Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-54249",
                      "date":  "2026-12-16",
                      "points":  [
                                     "낮은 권한의 공격자가 서버 측 요청을 조작할 수 있다.",
                                     "보안 통제를 우회해 비인가 읽기 권한을 얻을 수 있다. (CVE-2025-54249)"
                                 ],
                      "implication":  "Adobe Experience Manager 패치 적용과 저권한 계정, 서버의 외부 요청 통제를 점검해야 한다.",
                      "summary":  "낮은 권한의 공격자가 서버 측 요청을 조작할 수 있다. 보안 통제를 우회해 비인가 읽기 권한을 얻을 수 있다. (CVE-2025-54249)",
                      "status":  "ok",
                      "due":  "2026-12-30",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-4576",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Liferay 블로그 구성요소의 반사형 XSS 취약점",
                      "titleOrig":  "CVE-2025-4576: Liferay Portal and DXP Cross-Site Scripting Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-4576",
                      "date":  "2026-12-16",
                      "points":  [
                                     "미인증 원격 공격자가 블로그 표지 이미지 설명에 JavaScript를 주입할 수 있다.",
                                     "주입된 스크립트는 사용자 브라우저에서 실행될 수 있다. (CVE-2025-4576)"
                                 ],
                      "implication":  "Liferay Portal·DXP의 블로그 기능 사용 여부와 패치 적용 상태를 점검해야 한다.",
                      "summary":  "미인증 원격 공격자가 블로그 표지 이미지 설명에 JavaScript를 주입할 수 있다. 주입된 스크립트는 사용자 브라우저에서 실행될 수 있다. (CVE-2025-4576)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2023-45648",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Apache Tomcat 요청 스머글링 취약점, KEV 등재",
                      "titleOrig":  "CVE-2023-45648: Apache Tomcat Improper Input Validation Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2023-45648",
                      "date":  "2026-12-16",
                      "points":  [
                                     "CVE-2023-45648은 HTTP 트레일러 헤더 파싱 시 입력 검증이 미흡한 취약점이다.",
                                     "리버스 프록시 뒤에 배치된 경우 인증 없이 요청 스머글링이 가능할 수 있다."
                                 ],
                      "implication":  "리버스 프록시와 연동한 Tomcat의 버전과 보안 패치 적용 여부를 점검해야 한다.",
                      "summary":  "CVE-2023-45648은 HTTP 트레일러 헤더 파싱 시 입력 검증이 미흡한 취약점이다. 리버스 프록시 뒤에 배치된 경우 인증 없이 요청 스머글링이 가능할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-131524",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Cisco ASA·FTD 원격 코드 실행 취약점, KEV 등재",
                      "titleOrig":  "CVE-2026-131524: Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Secure Firewall Threat Defense (FTD) Software Heap-based Buffer Overflow Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-131524",
                      "date":  "2026-12-16",
                      "points":  [
                                     "CVE-2026-131524는 ASA 및 FTD 소프트웨어의 힙 기반 버퍼 오버플로다.",
                                     "인증되지 않은 원격 공격자가 장비에서 임의 코드를 실행할 수 있다."
                                 ],
                      "implication":  "Cisco ASA·FTD 장비의 영향 버전을 확인하고 패치 적용과 침해 흔적을 점검해야 한다.",
                      "summary":  "CVE-2026-131524는 ASA 및 FTD 소프트웨어의 힙 기반 버퍼 오버플로다. 인증되지 않은 원격 공격자가 장비에서 임의 코드를 실행할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-4123",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Grafana XSS·오픈 리다이렉트로 악성 스크립트 실행",
                      "titleOrig":  "CVE-2025-4123: Grafana Cross-Site Scripting and Open Redirect Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2025-4123",
                      "date":  "2026-12-16",
                      "points":  [
                                     "악성 프런트엔드 플러그인 사이트로 유도해 브라우저에서 JavaScript를 실행한다.",
                                     "Image Renderer 플러그인이 있으면 SSRF와 비인가 리소스 읽기도 가능하다."
                                 ],
                      "implication":  "Grafana의 CVE-2025-4123 패치 여부와 Image Renderer 플러그인 설치 현황을 점검해야 한다.",
                      "summary":  "악성 프런트엔드 플러그인 사이트로 유도해 브라우저에서 JavaScript를 실행한다. Image Renderer 플러그인이 있으면 SSRF와 비인가 리소스 읽기도 가능하다.",
                      "status":  "ok",
                      "due":  "2026-12-30",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2024-3157",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Chromium 범위 밖 쓰기 취약점, 샌드박스 탈출 가능성",
                      "titleOrig":  "CVE-2024-3157: Google Chromium Out-of-Bounds Write Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2024-3157",
                      "date":  "2026-12-16",
                      "points":  [
                                     "GPU 프로세스를 장악한 원격 공격자가 특정 UI 동작으로 샌드박스를 벗어날 수 있다.",
                                     "Chrome, Edge, Opera 등 Chromium 기반 브라우저가 영향받을 수 있다."
                                 ],
                      "implication":  "사내 Chromium 기반 브라우저가 CVE-2024-3157 수정 버전인지 점검해야 한다.",
                      "summary":  "GPU 프로세스를 장악한 원격 공격자가 특정 UI 동작으로 샌드박스를 벗어날 수 있다. Chrome, Edge, Opera 등 Chromium 기반 브라우저가 영향받을 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-30",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2022-32793",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "Apple GPU 드라이버 취약점, 커널 메모리 노출 가능",
                      "titleOrig":  "CVE-2022-32793: Apple Multiple Products Out-of-Bounds Write Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2022-32793",
                      "date":  "2026-12-16",
                      "points":  [
                                     "iOS, iPadOS, macOS, tvOS, watchOS의 범위 밖 쓰기 취약점이다.",
                                     "앱이 커널 메모리를 노출시킬 수 있다. (CVE-2022-32793)"
                                 ],
                      "implication":  "업무용 Apple 기기의 OS가 해당 취약점이 수정된 버전인지 점검해야 한다.",
                      "summary":  "iOS, iPadOS, macOS, tvOS, watchOS의 범위 밖 쓰기 취약점이다. 앱이 커널 메모리를 노출시킬 수 있다. (CVE-2022-32793)",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2024-37152",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "인증",
                      "title":  "Argo CD 설정 API, 인증 없이 일부 설정 노출",
                      "titleOrig":  "CVE-2024-37152: Argo Project Argo CD Improper Authentication Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2024-37152",
                      "date":  "2026-12-16",
                      "points":  [
                                     "미인증 공격자가 /api/v1/settings 엔드포인트로 설정에 접근할 수 있다.",
                                     "다른 민감 설정은 숨겨지지만 passwordPattern 설정은 노출된다."
                                 ],
                      "implication":  "Argo CD의 CVE-2024-37152 패치 여부와 API의 외부 노출을 점검해야 한다.",
                      "summary":  "미인증 공격자가 /api/v1/settings 엔드포인트로 설정에 접근할 수 있다. 다른 민감 설정은 숨겨지지만 passwordPattern 설정은 노출된다.",
                      "status":  "ok",
                      "due":  "2026-12-19",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-09",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "취약점",
                      "title":  "지멘스 Private Mendix Platform, Java4Shell 영향",
                      "titleOrig":  "Siemens Private Mendix Platform",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-09",
                      "date":  "2026-12-15",
                      "points":  [
                                     "OpenJDK의 CVE-2026-114938은 인증 없이 메모리 손상, 코드 실행을 유발할 수 있다.",
                                     "Private Mendix Platform 2.8.2 미만 버전이 영향을 받는다."
                                 ],
                      "implication":  "Mendix 플랫폼 버전과 사내 OpenJDK 사용 현황을 파악해 보안 업데이트 적용을 점검해야 한다.",
                      "summary":  "OpenJDK의 CVE-2026-114938은 인증 없이 메모리 손상, 코드 실행을 유발할 수 있다. Private Mendix Platform 2.8.2 미만 버전이 영향을 받는다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-18",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "공급망 보안",
                      "title":  "지멘스 debsbom, 다운로드 파일 무결성 검증 결함",
                      "titleOrig":  "Siemens debsbom",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-18",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-137897로 변조된 소스 파일이 검증 성공으로 보고될 수 있다.",
                                     "debsbom 0.11.0 미만이 영향을 받으며 0.11.0에서 수정됐다."
                                 ],
                      "implication":  "debsbom을 0.11.0 이상으로 올리고 기존에 받은 소스 패키지의 무결성을 점검해야 한다.",
                      "summary":  "CVE-2026-137897로 변조된 소스 파일이 검증 성공으로 보고될 수 있다. debsbom 0.11.0 미만이 영향을 받으며 0.11.0에서 수정됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-15",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "지멘스 S7-1500, 메모리 노출·서비스 거부 취약점",
                      "titleOrig":  "Siemens SIMATIC S7-1500",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-15",
                      "date":  "2026-12-15",
                      "points":  [
                                     "PUT/GET·BRCV SFB의 CVE-2026-136161, 136162로 인증 없는 원격 공격이 가능하다.",
                                     "일부 제품은 새 펌웨어가 나왔고, 나머지는 수정 준비 중이거나 완화 조치를 안내한다."
                                 ],
                      "implication":  "S7-1500 보유 현황과 펌웨어 버전을 확인하고 업데이트나 완화 조치 적용을 점검해야 한다.",
                      "summary":  "PUT/GET·BRCV SFB의 CVE-2026-136161, 136162로 인증 없는 원격 공격이 가능하다. 일부 제품은 새 펌웨어가 나왔고, 나머지는 수정 준비 중이거나 완화 조치를 안내한다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-03",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "취약점",
                      "title":  "슈나이더 다수 제품, Brotli 라이브러리 취약점 영향",
                      "titleOrig":  "Schneider Electric Google Brotli Decoder",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-03",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-111497은 Node.js, .NET 등 Brotli를 쓰는 구성요소에 영향을 준다.",
                                     "서비스 거부, 정보 노출, 임의 코드 실행으로 이어질 가능성이 있다."
                                 ],
                      "implication":  "영향받는 슈나이더 제품과 Brotli 포함 구성요소를 파악해 조치 적용을 점검해야 한다.",
                      "summary":  "CVE-2026-111497은 Node.js, .NET 등 Brotli를 쓰는 구성요소에 영향을 준다. 서비스 거부, 정보 노출, 임의 코드 실행으로 이어질 가능성이 있다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-06",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "인증",
                      "title":  "지멘스 Building X Access 앱, OAuth 취약점",
                      "titleOrig":  "Siemens Building X Access for Android/iOS",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-06",
                      "date":  "2026-12-15",
                      "points":  [
                                     "OAuth 인가 처리 결함으로 접근 토큰 탈취와 무단 접근이 발생할 수 있다.",
                                     "CVE-2026-101194, 101199이며 안드로이드·iOS 앱 2.3.2에서 해결됐다."
                                 ],
                      "implication":  "업무용 단말의 Building X Access 앱이 2.3.2 이상인지 점검해야 한다.",
                      "summary":  "OAuth 인가 처리 결함으로 접근 토큰 탈취와 무단 접근이 발생할 수 있다. CVE-2026-101194, 101199이며 안드로이드·iOS 앱 2.3.2에서 해결됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-349-01",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "접근통제",
                      "title":  "IP 간호사 호출 시스템, 인증 없이 설정 변경 가능",
                      "titleOrig":  "Advance Care IP Nurse Call System",
                      "link":  "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-349-01",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-146700은 웹 관리화면의 일부 설정 기능에 인증이 없는 취약점이다.",
                                     "현재 제공되는 패치가 없으며, 제조사는 CISA의 협력 요청에 응답하지 않았다."
                                 ],
                      "implication":  "해당 호출 시스템의 관리화면 접근을 제한하고 제조사 고객지원을 통해 대응책을 점검해야 한다.",
                      "summary":  "CVE-2026-146700은 웹 관리화면의 일부 설정 기능에 인증이 없는 취약점이다. 현재 제공되는 패치가 없으며, 제조사는 CISA의 협력 요청에 응답하지 않았다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-08",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "Siemens Polarion 다수 취약점, 업데이트 권고",
                      "titleOrig":  "Siemens Polarion",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-08",
                      "date":  "2026-12-15",
                      "points":  [
                                     "V2512 이전 Polarion에 SSRF, 경로 탐색, 서비스 거부 등의 취약점이 있다.",
                                     "데이터 추출이나 임의 코드 실행이 가능해 Siemens가 최신 버전 적용을 권고했다."
                                 ],
                      "implication":  "Polarion 버전을 확인하고 V2506.2610 등 최신 버전으로의 업데이트를 점검해야 한다.",
                      "summary":  "V2512 이전 Polarion에 SSRF, 경로 탐색, 서비스 거부 등의 취약점이 있다. 데이터 추출이나 임의 코드 실행이 가능해 Siemens가 최신 버전 적용을 권고했다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-05",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "인증",
                      "title":  "슈나이더 PLES, DB 자격증명 탈취 취약점",
                      "titleOrig":  "Schneider Electric PowerLogic Engineering Suite",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-05",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-132613으로 낮은 권한의 로컬 사용자가 DB 자격증명을 복구할 수 있다.",
                                     "PowerLogic Engineering Suite 2.36.3 버전에서 수정됐다."
                                 ],
                      "implication":  "PLES를 2.36.3으로 업데이트하고 설치 PC의 로컬 계정 접근 권한을 점검해야 한다.",
                      "summary":  "CVE-2026-132613으로 낮은 권한의 로컬 사용자가 DB 자격증명을 복구할 수 있다. PowerLogic Engineering Suite 2.36.3 버전에서 수정됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-12",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "Siemens SICAM FCM Configurator 경로 탐색 결함",
                      "titleOrig":  "Siemens SICAM FCM Configurator",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-12",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-121879로 로컬 파일을 덮어써 임의 코드 실행까지 이어질 수 있다.",
                                     "전 버전이 영향을 받으며 현재 수정본이 없어 완화 조치가 권고됐다."
                                 ],
                      "implication":  "해당 도구를 쓰는 PC의 네트워크 접근 제한과 Siemens 완화 조치 적용을 점검해야 한다.",
                      "summary":  "CVE-2026-121879로 로컬 파일을 덮어써 임의 코드 실행까지 이어질 수 있다. 전 버전이 영향을 받으며 현재 수정본이 없어 완화 조치가 권고됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-14",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "지멘스 S7 PLC 웹서버에 HTTP 요청 스머글링 취약점",
                      "titleOrig":  "Siemens SIMATIC S7 PLCs Web Server",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-14",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-64978, 64979로 기밀성과 무결성이 침해될 수 있다.",
                                     "중간 HTTP 프록시 뒤에 배치한 경우에만 영향이 있으며 직접 접속 환경은 해당 없다."
                                 ],
                      "implication":  "PLC 웹서버 앞단의 프록시 사용 여부를 확인하고 최신 버전 적용과 완화 조치를 점검해야 한다.",
                      "summary":  "CVE-2026-64978, 64979로 기밀성과 무결성이 침해될 수 있다. 중간 HTTP 프록시 뒤에 배치한 경우에만 영향이 있으며 직접 접속 환경은 해당 없다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-16",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "취약점",
                      "title":  "지멘스 Plant Simulation, 악성 파일 코드 실행 위험",
                      "titleOrig":  "Siemens Tecnomatix Plant Simulation",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-16",
                      "date":  "2026-12-15",
                      "points":  [
                                     "조작된 SPP 파일을 열면 프로그램 중단이나 임의 코드 실행이 발생할 수 있다.",
                                     "CVE-2026-121004, 121005이며 2504.0021, 2606.0008에서 해결됐다."
                                 ],
                      "implication":  "Plant Simulation 버전을 업데이트하고 출처가 불분명한 SPP 파일의 반입·실행을 점검해야 한다.",
                      "summary":  "조작된 SPP 파일을 열면 프로그램 중단이나 임의 코드 실행이 발생할 수 있다. CVE-2026-121004, 121005이며 2504.0021, 2606.0008에서 해결됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-13",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "지멘스 S7 PLC 웹서버, 세션 유지·CSRF 취약점",
                      "titleOrig":  "Siemens SIMATIC S7 PLCs Web Server",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-13",
                      "date":  "2026-12-15",
                      "points":  [
                                     "활성 세션을 통한 무단 접근 유지나 CSRF를 통한 PLC 변수 쓰기가 가능하다.",
                                     "CVE-2026-133110, 135681, 136204이며 일부 제품은 새 버전이 나왔다."
                                 ],
                      "implication":  "PLC 웹서버의 사용 필요성과 접근 범위를 확인하고 업데이트 및 완화 조치를 점검해야 한다.",
                      "summary":  "활성 세션을 통한 무단 접근 유지나 CSRF를 통한 PLC 변수 쓰기가 가능하다. CVE-2026-133110, 135681, 136204이며 일부 제품은 새 버전이 나왔다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "지멘스 산업용 제품, CodeMeter Runtime 취약점 영향",
                      "titleOrig":  "Siemens WIBU CodeMeter Runtime",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-81572~81576이 PCS neo, WinCC OA, SIMIT 등에 영향을 준다.",
                                     "지멘스는 일부 영향 제품의 새 버전을 내고 최신 버전 업데이트를 권고했다."
                                 ],
                      "implication":  "CodeMeter Runtime을 포함한 지멘스 제품을 식별하고 버전별 업데이트 적용 여부를 점검해야 한다.",
                      "summary":  "CVE-2026-81572~81576이 PCS neo, WinCC OA, SIMIT 등에 영향을 준다. 지멘스는 일부 영향 제품의 새 버전을 내고 최신 버전 업데이트를 권고했다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-04",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "슈나이더 PLC 등에 원격 코드 실행 치명적 취약점",
                      "titleOrig":  "Schneider Electric Modicon, PacDrive, EcoStruxure Microgrid, Battery Energy Storage System",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-04",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CODESYS Control 런타임의 CVE-2026-127148로 인증 없는 코드 실행 위험이 있다.",
                                     "Modicon, PacDrive, BESS 등이 영향 대상이며 CVSS 점수는 9.8이다."
                                 ],
                      "implication":  "영향 제품을 식별해 외부 노출을 차단하고 제조사의 완화 조치 적용을 점검해야 한다.",
                      "summary":  "CODESYS Control 런타임의 CVE-2026-127148로 인증 없는 코드 실행 위험이 있다. Modicon, PacDrive, BESS 등이 영향 대상이며 CVSS 점수는 9.8이다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-10",
                      "src":  "cisa-adv",
                      "srcName":  "CISA 권고",
                      "tag":  "산업제어시스템",
                      "title":  "지멘스 SCALANCE LPE, 메모리 손상 취약점",
                      "titleOrig":  "Siemens SCALANCE LPE9403 and LPE9423",
                      "link":  "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-10",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-101197, 101198로 인접망의 비인증 공격자가 서비스 거부를 일으킬 수 있다.",
                                     "LPE9403·LPE9423이 대상이며 DCP 읽기 전용 설정 등 완화책이 안내됐다."
                                 ],
                      "implication":  "SCALANCE LPE 장비의 DCP 읽기 전용 설정과 인접 네트워크 접근통제를 점검해야 한다.",
                      "summary":  "CVE-2026-101197, 101198로 인접망의 비인증 공격자가 서비스 거부를 일으킬 수 있다. LPE9403·LPE9423이 대상이며 DCP 읽기 전용 설정 등 완화책이 안내됐다.",
                      "status":  "ok",
                      "due":  "",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-123903",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "인증",
                      "title":  "VMware vCenter 인증 우회 취약점, KEV 등재",
                      "titleOrig":  "CVE-2026-123903: Broadcom VMware vCenter Server Improper Authentication Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-123903",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-123903은 vCenter의 디렉터리 서비스 vmdir의 부적절한 인증 취약점이다.",
                                     "관리자 계정 생성과 vCenter SSO 민감 정보 접근이 가능할 수 있다."
                                 ],
                      "implication":  "vCenter 패치와 관리망 접근 제한, 승인되지 않은 관리자 계정 생성 여부를 점검해야 한다.",
                      "summary":  "CVE-2026-123903은 vCenter의 디렉터리 서비스 vmdir의 부적절한 인증 취약점이다. 관리자 계정 생성과 vCenter SSO 민감 정보 접근이 가능할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-18",
                      "ransomware":  false
                  },
                  {
                      "id":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-142119",
                      "src":  "cisa-kev",
                      "srcName":  "CISA KEV",
                      "tag":  "취약점",
                      "title":  "ONLYOFFICE Workspace 원격 명령 실행 취약점",
                      "titleOrig":  "CVE-2026-142119: ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability",
                      "link":  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-142119",
                      "date":  "2026-12-15",
                      "points":  [
                                     "CVE-2026-142119는 Mono 기반 Linux 배포에서 ViewState 무결성 검증이 없는 결함이다.",
                                     "인증 없이 ONLYOFFICE 서비스 계정 권한으로 임의 명령을 실행할 수 있다."
                                 ],
                      "implication":  "Linux에 배포한 ONLYOFFICE Workspace의 패치 여부와 외부 노출을 점검해야 한다.",
                      "summary":  "CVE-2026-142119는 Mono 기반 Linux 배포에서 ViewState 무결성 검증이 없는 결함이다. 인증 없이 ONLYOFFICE 서비스 계정 권한으로 임의 명령을 실행할 수 있다.",
                      "status":  "ok",
                      "due":  "2026-12-18",
                      "ransomware":  false
                  }
              ]
};