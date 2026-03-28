---
name: article-edit
description: "기자 개인 스타일을 반영한 기사 수정 오케스트레이터. 보편적 교정 + 스타일 보존을 동시에 수행한다. 기사 수정, 기사 교정, 원고 수정, 기사 편집, 기사 다듬기."
---

# Article Edit — 기자 스타일 반영 기사 수정 오케스트레이터

기자의 개인 스타일을 보존하면서 보편적 교정을 적용하는 기사 수정 에이전트 팀 오케스트레이터.
스타일 프로파일링 → 보편 교정 → 데스크 검수의 파이프라인으로 동작한다.

## 실행 모드: 에이전트 팀

## 에이전트 구성

| 팀원 | 에이전트 타입 | 역할 | 출력 |
|------|-------------|------|------|
| profiler | style-profiler (커스텀) | 기자 스타일 프로파일링 | `_workspace/00_style_profile_{기자명}.md` |
| corrector | general-purpose | 보편적 교정 (문법·구조·윤리) | `_workspace/02_corrected_article.md` + `02_correction_log.md` |
| desk | desk-editor (커스텀) | 스타일 보존 검수 + 최종 교정 | `_workspace/03_final_article.md` + `03_edit_report.md` |

## 워크플로우

### Phase 1: 준비

1. 사용자 입력 분석:
   - **수정 대상 기사**: 파일 경로 또는 텍스트 (필수)
   - **기자 샘플 기사**: 과거 기사 파일 경로들 (선택, 3~10편 권장)
   - **기존 스타일 프로필**: 이전에 생성된 프로필 경로 (선택)
   - **수정 강도**: 가벼운 교정 / 표준 / 심층 편집 (기본: 표준)
2. 작업 디렉토리에 `_workspace/` 생성
3. 수정 대상 기사를 `_workspace/01_original_article.md`에 복사
4. 기자 샘플 기사를 `_workspace/00_samples/`에 복사

### Phase 2: 팀 구성 + 스타일 프로파일링

**2-1. 기존 프로필 확인:**
- 사용자가 기존 프로필을 제공한 경우 → profiler 건너뛰고 Phase 3으로
- 기존 프로필이 없으면 → profiler 실행

**2-2. 팀 생성:**
```
TeamCreate(
  team_name: "article-edit-team",
  members: [
    {
      name: "profiler",
      agent_type: "style-profiler",
      prompt: "기자의 과거 기사를 분석하여 스타일 프로필을 생성하세요.

## 입력
- 기자명: {기자명}
- 샘플 기사 경로: _workspace/00_samples/ 디렉토리의 모든 파일
- 프로필 스키마: references/style-profile-schema.md를 Read하여 참조

## 작업
1. _workspace/00_samples/ 의 모든 기사 파일을 Read
2. 스타일 프로필 스키마에 따라 분석 수행
3. _workspace/00_style_profile_{기자명}.md에 프로필 저장
4. 완료 시 리더에게 알림 + desk에게 핵심 특성 3줄 요약 SendMessage

## 주의
- 샘플이 3편 미만이면 '저신뢰도'로 표시하되 진행
- 스트레이트와 피처가 섞여 있으면 유형별 분리 분석"
    },
    {
      name: "corrector",
      agent_type: "general-purpose",
      prompt: "기사의 보편적 교정을 수행하세요. 문법·맞춤법·어법·구조·윤리 영역의 오류를 찾아 수정합니다.

## 입력
- 원본 기사: _workspace/01_original_article.md
- 기자 스타일 프로필: _workspace/00_style_profile_{기자명}.md (profiler 완료 후)

## 작업
1. profiler가 스타일 프로필을 완성할 때까지 대기 (SendMessage 또는 TaskGet으로 확인)
2. 원본 기사와 스타일 프로필을 Read
3. 다음 영역을 순서대로 교정:

### 교정 영역 (우선순위 순)
**1순위 — 절대 수정 (스타일 무관):**
- 사실 관계 오류 (확인 가능한 경우)
- 인권 침해·차별 표현
- 맞춤법 오류 (띄어쓰기, 된/됀, 로서/로써 등)
- 이중 피동, 주어-서술어 불일치

**2순위 — 강력 권고 (스타일 참조):**
- 어법 오류 (번역투, 일본어투) → 대체 표현은 기자 어휘 수준에 맞춤
- 인용 출처 불명확 → 보완 제안
- 리드/헤드라인 핵심 정보 누락 → 기자의 리드 유형 유지하면서 보완

**3순위 — 권고 (스타일 충돌 시 보류):**
- 장황한 표현 → 기자가 서사형이면 보류 가능
- 구조 개선 → 기자의 구조 패턴 존중
- 문장 길이 → 기자의 평균 문장 길이 범위 내면 보류

**4순위 — 선택 (스타일 완전 존중):**
- 어휘 선택 → 기자의 어휘 수준 유지
- 종결 어미 → 기자의 어미 패턴 유지
- 수사적 표현 → 기자의 수사 습관 유지

4. 교정 결과 저장:
   - _workspace/02_corrected_article.md (교정된 기사 전문)
   - _workspace/02_correction_log.md (변경 로그)

### 변경 로그 형식
| # | 위치 | 원문 | 수정 | 우선순위 | 사유 | 스타일 참고 |
|---|------|------|------|---------|------|-----------|
| 1 | 1단락 2문장 | 원문 | 수정문 | 1순위 | 맞춤법 | - |
| 2 | 3단락 1문장 | 원문 | 수정문 | 3순위 | 장황 | 기자 평균 20어절, 해당 문장 45어절 |

5. 완료 시 desk에게 SendMessage로 알림 + 교정 통계 전달

## 주의
- 스타일 프로필을 반드시 참조. 3~4순위 수정은 프로필 근거 명시
- 변경 로그에 우선순위와 스타일 참고를 반드시 기재 (desk가 판단 근거로 사용)"
    },
    {
      name: "desk",
      agent_type: "desk-editor",
      prompt: "편집 데스크로서 보편 교정 결과를 기자 스타일과 대조하여 최종 검수하세요.

## 입력
- 기자 스타일 프로필: _workspace/00_style_profile_{기자명}.md
- 교정된 기사: _workspace/02_corrected_article.md
- 교정 변경 로그: _workspace/02_correction_log.md
- 원본 기사: _workspace/01_original_article.md

## 작업
1. corrector가 완료할 때까지 대기
2. 스타일 프로필, 교정 결과, 변경 로그를 Read
3. 변경 로그의 각 수정 건을 하나씩 판정:
   - **수용**: 스타일과 무관하거나 명확한 개선
   - **거부**: 기자의 의도적 스타일을 훼손
   - **조정**: 수정 방향은 맞지만 표현을 기자 스타일에 맞게 변경
4. 추가 수정: corrector가 놓친 문제나 스타일 관점의 추가 개선
5. 최종 교정본 + 수정 사유서 작성

## 출력
- _workspace/03_final_article.md (최종 교정본)
- _workspace/03_edit_report.md (수정 사유서)

## 주의
- 1순위(절대 수정)는 거부 불가
- 스타일 보존 판단 시 반드시 프로필의 구체적 근거 인용
- 거부/조정 건에는 '수정 사유서'에 스타일 프로필의 어떤 항목을 근거로 했는지 명시
- 완료 시 리더에게 알림 + 수정 통계(수용/거부/조정 건수) 전달"
    }
  ]
)
```

**2-3. 작업 등록:**
```
TaskCreate(tasks: [
  { title: "스타일 프로파일링", description: "기자의 과거 기사를 분석하여 스타일 프로필 생성", assignee: "profiler" },
  { title: "보편 교정", description: "문법·구조·윤리 영역 교정. 스타일 프로필 참조하여 우선순위별 수정", assignee: "corrector", depends_on: ["스타일 프로파일링"] },
  { title: "데스크 검수", description: "보편 교정 결과를 스타일과 대조하여 최종 판정", assignee: "desk", depends_on: ["보편 교정"] }
])
```

### Phase 3: 스타일 프로파일링

**실행:** profiler가 기자의 과거 기사를 분석

1. profiler가 `_workspace/00_samples/`의 기사들을 Read
2. `references/style-profile-schema.md`에 따라 정량·정성 분석 수행
3. `_workspace/00_style_profile_{기자명}.md` 생성
4. desk에게 핵심 특성 3줄 요약 SendMessage
5. 리더에게 완료 알림

**기존 프로필이 있는 경우:** 이 Phase를 건너뛰고 기존 프로필을 `_workspace/`에 복사

### Phase 4: 보편 교정

**실행:** corrector가 스타일 프로필을 참조하며 교정

1. corrector가 스타일 프로필 + 원본 기사를 Read
2. 4단계 우선순위에 따라 교정 수행
3. 교정된 기사 + 변경 로그 저장
4. desk에게 교정 완료 + 통계 SendMessage

**팀 통신:**
- profiler → corrector: 스타일 프로필 완성 시 핵심 주의사항 SendMessage
- corrector → desk: 교정 완료 시 변경 통계 SendMessage

### Phase 5: 데스크 검수

**실행:** desk가 교정 결과를 스타일과 대조

1. desk가 스타일 프로필 + 교정 결과 + 변경 로그 + 원본을 Read
2. 각 수정 건을 수용/거부/조정 판정
3. 최종 교정본 + 수정 사유서 생성
4. 리더에게 완료 알림

**팀 통신:**
- desk → profiler: 스타일 판단이 애매한 경우 확인 요청
- desk → 리더: 심각한 충돌이 있으면 사용자 확인 요청

### Phase 6: 최종 산출물 생성 + 정리

1. desk의 산출물을 Read:
   - `_workspace/03_final_article.md` (최종 교정본)
   - `_workspace/03_edit_report.md` (수정 사유서)
2. 최종 산출물을 사용자 지정 경로에 복사:
   - `{출력 경로}/{기자명}_교정본.md`
   - `{출력 경로}/{기자명}_수정사유서.md`
3. 팀 정리
4. `_workspace/` 보존
5. 사용자에게 결과 보고:
   - 총 수정 건수 (수용/거부/조정 비율)
   - 주요 수정 내용 요약
   - 기자 스타일 보존율
   - 스타일 프로필 요약 (최초 생성 시)

## 데이터 흐름

```
[리더] → TeamCreate
           │
   ┌───────┴────────┐
   ↓                │
[profiler]          │
   │                │
   ↓                │
style_profile ──→ [corrector]
   │                │
   │                ↓
   │         corrected_article
   │         correction_log
   │                │
   └──────→ [desk] ←┘
              │
              ↓
       final_article
       edit_report
              │
              ↓
     [리더: 최종 산출물]
```

## 에러 핸들링

| 상황 | 전략 |
|------|------|
| 샘플 기사 미제공 | profiler 건너뛰고 corrector가 보편 교정만 수행. desk는 스타일 검수 없이 일반 검수. 사유서에 "스타일 프로필 미적용" 명시 |
| 샘플 3편 미만 | profiler가 저신뢰도 프로필 생성. desk의 3~4순위 판단에서 보수적 수용 (스타일 충돌 시 교정 수용 우선) |
| profiler 실패 | corrector가 보편 교정만 수행. desk가 원본과 교정본 비교하여 과도한 수정만 거부 |
| corrector 실패 | 리더가 재시작 시도. 재실패 시 desk가 원본을 직접 교정 (프로필 참조) |
| desk 실패 | 리더가 corrector의 교정 결과를 최종본으로 사용하되, 사용자에게 "데스크 검수 미완료" 알림 |
| profiler ↔ desk 통신 실패 | desk가 프로필 파일을 직접 Read하여 판단 |

## 테스트 시나리오

### 정상 흐름 (샘플 기사 있음)
1. 사용자가 수정 대상 기사 + 기자의 과거 기사 5편 제공
2. Phase 1: 준비, _workspace/ 생성
3. Phase 2: 팀 구성 (profiler + corrector + desk)
4. Phase 3: profiler가 스타일 프로필 생성 (예: "짧은 문장 선호, 서사형 리드, 구어체 경향")
5. Phase 4: corrector가 프로필 참조하며 15건 교정 (1순위 5건, 2순위 4건, 3순위 4건, 4순위 2건)
6. Phase 5: desk가 판정 — 수용 11건, 거부 2건(기자 스타일), 조정 2건
7. Phase 6: 최종 교정본 + 수정 사유서 생성
8. 예상: 스타일 보존율 ~85%, 보편 교정 수용율 ~73%

### 정상 흐름 (샘플 없음, 보편 교정만)
1. 사용자가 수정 대상 기사만 제공
2. profiler 건너뛰기
3. corrector가 보편 교정 수행
4. desk가 일반 검수 (스타일 판단 없이)
5. 최종 교정본 생성, 사유서에 "스타일 프로필 미적용" 명시

### 에러 흐름
1. Phase 3에서 profiler가 샘플 2편만으로 저신뢰도 프로필 생성
2. Phase 4에서 corrector가 저신뢰도 감안하여 3~4순위 수정을 보수적으로 적용
3. Phase 5에서 desk가 3~4순위 교정을 거부하지 않고 대부분 수용 (스타일 근거 약함)
4. 사유서에 "저신뢰도 프로필 — 추가 샘플 제공 시 정밀도 향상 가능" 명시
