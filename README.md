# Daily Security Issue

KISA·CISA의 보안 공지를 매일 모아 요약하는 보안 소식 게시판입니다.

- 주소: https://siworks-kr.github.io/security-news/
- 갱신: 운영 PC의 작업 스케줄러가 정한 시각(기본 매일 11:30)에 실행합니다. PC가 꺼져 있었다면 켜진 뒤 바로 실행합니다.

## 동작

1. `run.ps1`이 `feeds.json`의 피드를 받습니다.
2. 새 글만 모아 Claude Code로 분류태그, 요약형 제목, 핵심 내용 2줄, 시사점을 만듭니다. 새 글이 생긴 날짜는 "금일 보안 동향"(주요 흐름, 자체 점검 항목, ISMS 관점)도 다시 만듭니다.
3. 최근 30일 치를 `data/news.js`에 저장하고 GitHub에 올립니다.

요약에 실패하면 원문 일부를 임시로 싣고 다음 실행 때 다시 요약합니다.

## 피드

| 이름 | 주소 |
|---|---|
| KISA 보안공지 | https://www.boho.or.kr/kr/rss.do?bbsId=B0000133 |
| KISA 취약점 | https://www.boho.or.kr/kr/rss.do?bbsId=B0000302 |
| CISA KEV | https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json |
| CISA 권고 | https://www.cisa.gov/cybersecurity-advisories/all.xml |

피드는 관리 프로그램의 "3. 수집 항목"에서 바꿉니다(`feeds.json`에 저장됨). `type`은 `kisa`, `cisa`, `kev`, `news` 중 하나이며, 새 형식의 피드는 `run.ps1`에 처리 코드를 더해야 합니다.

## 파일

| 파일 | 내용 |
|---|---|
| `run.ps1` | 수집, 요약, 저장, 푸시. `-NoPush`로 올리지 않고 시험 |
| `feeds.json` | 피드 목록과 사용 여부, 새 글 수집 기간(7일), 보관 기간(30일), 요약 모델, 금일 보안 동향 사용 여부 |
| `summarize-prompt.txt`, `digest-prompt.txt` | 글 요약 규칙, 동향 종합 규칙 |
| `index.html`, `og.png` | 게시판 화면, 공유용 대표 이미지 |
| `data/news.js` | 게시판 데이터 |
| `manager.ps1`, `관리프로그램.bat` | 관리 프로그램과 실행 파일 |
| `setup-task.ps1`, `run-hidden.vbs` | 작업 스케줄러 등록(`-At 09:00 -Days Monday,Friday` 등), 창 없이 실행 |
| `logs/`, `state/`, `backup/` | 실행 기록, 요약 대기 목록·마지막 실행 결과, 설정 백업 (저장소에 올리지 않음) |

## 관리 프로그램

`관리프로그램.bat`을 더블클릭하면 관리 창이 열립니다. "5. 기타" 탭의 **바탕화면 바로가기**로 바탕화면에서 열 수도 있습니다.

| 탭 | 하는 일 |
|---|---|
| 1. 자동 실행 | 반복(매일 / 평일만 / 요일 선택)과 시각을 정해 작업 스케줄러에 등록, 끄기·켜기·삭제, 다음 실행과 마지막 실행 결과 확인 |
| 2. 수동 실행 | **지금 수집하고 게시**. 진행 로그가 창에 실시간으로 표시됨 |
| 3. 수집 항목 | 피드 사용 여부, 추가(주소 확인 포함)·삭제, "금일 보안 동향" 켜기·끄기, 수집 기간, 보관 기간, 요약 모델 |
| 4. GitHub 게시 | 저장소·사이트 주소, 마지막 게시 시각, 연결 확인, 올리지 않은 커밋 게시 |
| 5. 기타 | 날짜별 실행 기록(실패 줄은 빨간색), 이 PC에서 미리보기, 설정 백업·복원(`backup/`), 바탕화면 바로가기 |

자동 실행과 수동 실행이 겹치면 뒤에 시작한 쪽은 로그를 남기고 건너뜁니다(`state/run.lock`).

## 운영

- 관리 프로그램 없이 할 때: 작업 스케줄러에서 "Daily Security Issue"를 오른쪽 클릭하고 **실행**을 누릅니다.
- 시각·요일 변경: `setup-task.ps1 -At 09:00 -Days Monday,Tuesday,Wednesday,Thursday,Friday`
- 잠시 중지: `Disable-ScheduledTask -TaskName 'Daily Security Issue'`, 다시 켜기는 `Enable-ScheduledTask`
- 삭제: `Unregister-ScheduledTask -TaskName 'Daily Security Issue'`

## 시험 운영 점검 (1~2주)

- [ ] `logs/`에 매일 실행 기록이 있고 "푸시 완료" 또는 "바뀐 내용 없음"으로 끝나는지
- [ ] 수집 실패한 피드가 없는지 (게시판 상단에도 표시됨)
- [ ] 요약이 원문과 다르지 않은지 하루 몇 건씩 대조
- [ ] 휴대폰에서 읽기 편한지

## 주의

- 언론사 기사는 저작권 때문에 싣지 않습니다(2026-12-21 결정). 언론사 피드를 다시 넣으려면 먼저 해당 언론사의 이용 허락을 받습니다.
- KISA·CISA 자료는 사실 위주로 새로 쓴 요약과 원문 링크만 싣습니다. CISA 자료는 미국 연방정부 저작물이라 저작권 보호 대상이 아닙니다.
- 운영 PC는 저장소 전용 배포 키(SSH)로 올립니다. 키는 저장소 밖(`%USERPROFILE%\.ssh`)에 있습니다.
