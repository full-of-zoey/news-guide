---
name: case-enrichment
description: "기사 수정 가이드에 국내외 실제 편집 사례를 추가 조사하여 보강한다. 사례 추가, 사례 보강, 국내 사례, 해외 사례, 실제 편집 사례."
---

# Case Enrichment — 기사 수정 가이드 사례 보강 오케스트레이터

기존 기사수정_가이드.md에 국내·해외 언론사의 실제 편집 사례를 추가 조사하여 보강하는 에이전트 팀 오케스트레이터.
2명의 전문 조사 에이전트가 국내/해외 사례를 병렬 조사하고, 리더가 기존 가이드에 통합한다.

## 실행 모드: 에이전트 팀

## 에이전트 구성

| 팀원 | 에이전트 타입 | 역할 | 출력 |
|------|-------------|------|------|
| domestic-researcher | general-purpose | 한국 언론사 실제 편집 사례 조사 | `_workspace/02_domestic_cases.md` |
| international-researcher | general-purpose | 해외 언론사 실제 편집 사례 조사 | `_workspace/02_international_cases.md` |
| (리더 = 오케스트레이터) | — | 기존 가이드에 사례 통합 | 기사수정_가이드.md 업데이트 |

## 워크플로우

### Phase 1: 준비

1. 기존 가이드(`기사수정_가이드.md`)를 Read하여 현재 포함된 사례 파악
2. 사례가 부족한 영역 식별:
   - Part 1 각 섹션의 실제 편집 사례 수
   - Part 2의 국내외 편집 문화 비교 사례
3. `_workspace/` 에 `02_` 접두사로 보강 산출물 저장
4. `references/case-targets.md`를 Read하여 조사 대상 확인

### Phase 2: 팀 구성

```
TeamCreate(
  team_name: "case-enrichment-team",
  members: [
    {
      name: "domestic-researcher",
      agent_type: "general-purpose",
      prompt: "당신은 한국 언론사의 실제 기사 편집 사례를 전문적으로 조사하는 에이전트입니다.

## 임무
한국 언론사에서 실제로 일어난 기사 편집·수정·교정 사례를 조사하세요.
가이드의 각 영역(문법, 구조, 문체, 윤리, 스타일 개인화)에 해당하는 실제 사례를 수집합니다.

## 조사 대상
### 한국 언론사 편집 사례
1. **언론사별 편집 가이드/스타일북 사례**: 조선일보, 한겨레, 경향신문, 한국일보, 동아일보, 중앙일보 등 주요 일간지의 편집 원칙과 실제 적용 사례
2. **한국기자협회/한국편집기자협회 사례집**: 편집기자 대상 교육 자료, 편집 사례 분석
3. **기자 회고/인터뷰**: 편집 과정에서 겪은 실제 경험담 (데스크와의 갈등, 수정 협의 등)
4. **오보·정정 사례**: 실제 오보와 정정보도 사례 (세월호 외 추가)
5. **수상작 편집 과정**: 한국기자상, 이달의 기자상 등 수상작의 편집 뒷이야기
6. **한국 언론사 신입 교육**: 언론사 수습기자 교육에서 다루는 편집 사례
7. **한국 언론학 연구**: 한국 기사 편집 관행에 대한 학술 연구

### 분야별 초점
- 정치 기사: 양시론/균형보도 편집 사례
- 경제 기사: 전문용어 순화 편집 사례
- 사회 기사: 인권보도 편집 사례
- 문화 기사: 피처 기사의 스타일 존중 편집 사례
- IT/과학 기사: 기술 용어 번역 편집 사례

## 조사 방법
- WebSearch: '한국 신문 편집 사례', '언론사 데스크 교정', '기자 수습 교육 편집', '한국 기사 오보 사례', '편집기자 칼럼', '한국기자상 수상작 편집', '언론사 스타일북', '한국 언론 편집 문화' 등
- WebFetch: 한국기자협회, 한국편집기자협회, 한국언론진흥재단, 관훈클럽, 각 언론사 사보/칼럼
- 기자 출신 작가의 글쓰기 서적 관련 기사·서평

## 출력
- `/Users/kakao2/vivecodings/every_research/news-guide/_workspace/02_domestic_cases.md`
- 형식: 영역별 분류, 각 사례는 [언론사/출처] > [배경] > [수정 전/후 또는 사례 설명] > [교훈/원칙] > [출처 URL]
- 최소 20개 실제 사례 수집
- 가능하면 실명 기자의 회고, 실제 기사 제목, 구체적 날짜 포함

## 팀 통신
- international-researcher에게: 한국 사례와 비교 가능한 해외 사례가 있으면 SendMessage로 공유 요청
- international-researcher로부터: 해외 사례 중 한국과 대비되는 사례를 받으면 비교 분석 추가
- 작업 완료 시 파일 저장 후 리더에게 완료 알림"
    },
    {
      name: "international-researcher",
      agent_type: "general-purpose",
      prompt: "당신은 해외 언론사의 실제 기사 편집 사례를 전문적으로 조사하는 에이전트입니다.

## 임무
NYT, WaPo, Guardian, AP, Reuters 등 해외 주요 언론사에서 실제로 일어난 기사 편집·수정·교정 사례를 조사하세요.
가이드의 각 영역(문법, 구조, 문체, 윤리, 스타일 개인화)에 해당하는 실제 사례를 수집합니다.

## 조사 대상
### 해외 언론사 편집 사례
1. **NYT/WaPo 정정보도 사례**: 실제 정정보도 사례와 그 과정 (Corrections 페이지)
2. **편집자-기자 관계 에피소드**: 유명 편집자(Ben Bradlee, Harold Evans, Tina Brown 등)와 기자의 편집 일화
3. **Pulitzer Prize 수상작 편집 과정**: 수상작의 편집 뒷이야기, 편집자의 역할
4. **AP/Reuters 스타일 변경 사례**: 스타일가이드 변경이 기사 작성에 미친 영향 (예: 'illegal immigrant' → 'undocumented immigrant')
5. **Guardian/BBC 편집 실수와 교훈**: 실제 편집 과정에서 발생한 오류와 개선 사례
6. **New Yorker의 팩트체킹**: 유명한 팩트체킹 부서의 실제 작업 사례
7. **디지털 시대 편집 변화**: 온라인 뉴스에서의 편집 관행 변화 사례
8. **다양성/포용성 편집**: 언어의 포용성을 위한 편집 가이드라인 변경 사례

### 언론 문화 비교
- 미국 vs 영국 편집 문화 차이
- 통신사(AP/Reuters) vs 일간지(NYT/Guardian) 편집 스타일
- 타블로이드 vs 브로드시트 편집 철학 차이
- 일본 언론의 편집 관행 (한국과 가장 가까운 비교 대상)

## 조사 방법
- WebSearch: 'NYT corrections famous', 'newspaper editing case study', 'Pulitzer prize editing process', 'AP style guide changes', 'famous editor journalist relationship', 'New Yorker fact checking examples', 'Guardian corrections policy', 'journalism editing best practices real examples', 'newspaper editing before after', 'copy editing mistakes famous' 등
- WebFetch: Nieman Lab, Columbia Journalism Review, Poynter, American Press Institute, Reuters Institute, Press Gazette
- 편집자 회고록/인터뷰 관련 기사

## 출력
- `/Users/kakao2/vivecodings/every_research/news-guide/_workspace/02_international_cases.md`
- 형식: 영역별 분류, 각 사례는 [언론사/출처] > [배경] > [사례 설명] > [교훈/원칙] > [출처 URL]
- 최소 20개 실제 사례 수집
- 실명 편집자/기자, 실제 기사 제목, 구체적 날짜 포함

## 팀 통신
- domestic-researcher에게: 한국 사례와 대비되는 흥미로운 해외 사례 발견 시 SendMessage로 공유
- domestic-researcher로부터: 한국 사례를 받으면 유사한 해외 사례 검색하여 비교 제공
- 작업 완료 시 파일 저장 후 리더에게 완료 알림"
    }
  ]
)
```

작업 등록:
```
TaskCreate(tasks: [
  { title: "한국 언론사 실제 편집 사례 조사", description: "한국 주요 언론사의 실제 편집·수정·교정 사례를 조사하여 _workspace/02_domestic_cases.md에 저장", assignee: "domestic-researcher" },
  { title: "해외 언론사 실제 편집 사례 조사", description: "NYT, WaPo, Guardian, AP 등 해외 주요 언론사의 실제 편집 사례를 조사하여 _workspace/02_international_cases.md에 저장", assignee: "international-researcher" }
])
```

### Phase 3: 조사 수행

**팀원 간 통신 규칙:**
- domestic ↔ international: 비교 가능한 사례를 발견하면 SendMessage로 공유 (예: "한국의 세월호 오보와 비교할 수 있는 해외 오보 사례가 있는지?")
- 동일 주제의 국내/해외 사례를 쌍으로 수집하면 가이드에 '비교 박스'로 삽입 가능

**산출물 저장:**

| 팀원 | 출력 경로 |
|------|----------|
| domestic-researcher | `_workspace/02_domestic_cases.md` |
| international-researcher | `_workspace/02_international_cases.md` |

### Phase 4: 가이드 보강

1. 2개 산출물을 Read로 수집
2. 기존 `기사수정_가이드.md`를 Read
3. 보강 전략:
   - **인라인 삽입**: 기존 가이드의 각 섹션에 "실제 사례" 박스 추가
   - **비교 박스**: 동일 주제의 국내/해외 사례를 나란히 배치
   - **새 부록 추가**: 부록 D "국내외 편집 사례 모음" 추가
4. 가이드 형식:

각 사례 박스:
```markdown
> **실제 사례 — [언론사명], [날짜]**
> [사례 설명]
> **교훈**: [핵심 교훈 한 줄]
```

국내/해외 비교 박스:
```markdown
> **국내 vs 해외 비교**
> | 한국 사례 | 해외 사례 |
> |----------|----------|
> | [사례] | [사례] |
> | **공통 교훈**: [교훈] |
```

5. 업데이트된 `기사수정_가이드.md` 저장

### Phase 5: 정리

1. 팀원 종료
2. `_workspace/` 보존
3. 사용자에게 보강 결과 보고:
   - 추가된 국내 사례 수
   - 추가된 해외 사례 수
   - 국내/해외 비교 사례 수
   - 보강된 가이드 섹션 목록

## 데이터 흐름

```
기사수정_가이드.md (기존)
        │
[리더] → TeamCreate
        ├─→ [domestic-researcher] ←SendMessage→ [international-researcher]
        │           │                                    │
        │           ↓                                    ↓
        │   02_domestic_cases.md              02_international_cases.md
        │           │                                    │
        │           └──────────── Read ──────────────────┘
        │                          ↓
        │                  [리더: 가이드 보강]
        │                          ↓
        └──────────→ 기사수정_가이드.md (업데이트)
```

## 에러 핸들링

| 상황 | 전략 |
|------|------|
| 팀원 1명 실패 | 1개 영역(국내 또는 해외)만으로 보강 진행, 누락 영역 명시 |
| 사례 수 부족 | 검색 키워드 변경 제안. 최소 10개 이상이면 진행 |
| 국내/해외 비교 쌍 부족 | 비교 박스 대신 단독 사례로 삽입 |

## 테스트 시나리오

### 정상 흐름
1. 사용자가 "사례를 더 추가해줘" 요청
2. 기존 가이드 분석 → 사례 부족 영역 식별
3. 2명 팀원이 국내/해외 사례 병렬 조사 (각 20개+)
4. 국내/해외 비교 쌍 5개 이상 생성
5. 기존 가이드에 사례 박스 삽입 + 부록 D 추가
6. 예상: 40개+ 실제 사례 추가

### 에러 흐름
1. international-researcher가 특정 언론사 사례 접근 실패
2. 다른 언론사로 대체 검색
3. 부분 결과로 보강 진행
4. 가이드에 "추가 사례 보충 가능" 표시
