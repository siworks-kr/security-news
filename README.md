# Daily Security Issue

KISA·CISA의 공개 피드를 매일 모아 한국어로 요약하는 게시판입니다.

- 주소: https://siworks-kr.github.io/security-news/
- 갱신: 운영 PC의 작업 스케줄러가 매일 11:30에 실행합니다. PC가 꺼져 있었다면 켜진 뒤 바로 실행합니다.

## 동작

1. `run.ps1`이 `feeds.json`의 피드를 받습니다.
2. 새 글만 모아 Claude Code로 분류태그, 요약형 제목, 핵심 내용 2줄, 시사점을 만듭니다. 새 글이 생긴 날짜는 "금일 보안 동향 종합"(주요 흐름, 자체 점검 항목, ISMS 관점)도 다시 만듭니다.
3. 최근 30일 치를 `data/news.js`에 저장하고 GitHub에 올립니다.

요약에 실패하면 원문 일부를 임시로 싣고 다음 실행 때 다시 요약합니다.

## 피드

| 이름 | 주소 |
|---|---|
| KISA 보안공지 | https://www.boho.or.kr/kr/rss.do?bbsId=B0000133 |
| KISA 취약점 | https://www.boho.or.kr/kr/rss.do?bbsId=B0000302 |
| CISA KEV | https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json |
| CISA 권고 | https://www.cisa.gov/cybersecurity-advisories/all.xml |

피드를 바꾸려면 `feeds.json`을 고칩니다. `type`은 `kisa`, `cisa`, `kev`, `news` 중 하나이며, 새 형식의 피드는 `run.ps1`에 처리 코드를 더해야 합니다.

## 파일

| 파일 | 내용 |
|---|---|
| `run.ps1` | 수집, 요약, 저장, 푸시. `-NoPush`로 올리지 않고 시험 |
| `feeds.json` | 피드 목록, 새 글 수집 기간(7일), 보관 기간(30일), 요약 모델 |
| `summarize-prompt.txt`, `digest-prompt.txt` | 글 요약 규칙, 동향 종합 규칙 |
| `index.html`, `og.png` | 게시판 화면, 공유용 대표 이미지 |
| `data/news.js` | 게시판 데이터 |
| `setup-task.ps1` | 작업 스케줄러 등록 |
| `logs/`, `state/` | 실행 기록, 요약 대기 목록 (저장소에 올리지 않음) |

## 운영

- 지금 실행: 작업 스케줄러에서 "Daily Security Issue"를 오른쪽 클릭하고 **실행**을 누릅니다.
- 시각 변경: `setup-task.ps1 -At 09:00`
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
