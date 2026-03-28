/**
 * 기사 교정 엔진 (Article Correction Engine)
 * 기사수정_가이드.md 기반 규칙 50개 이상 구현
 * window.ArticleEngine 네임스페이스
 */
(function () {
  "use strict";

  // ============================================================
  // 1. RULES 배열
  // ============================================================
  const RULES = [
    // ──────────────────────────────────────────────
    // GRAMMAR (문법·맞춤법·어법) — 18개
    // ──────────────────────────────────────────────

    // --- 된/돼 혼동 ---
    {
      id: "grammar-01",
      category: "grammar",
      priority: 1,
      pattern: /돼었/g,
      replacement: "되었",
      description: "'돼었'은 불가능한 표현입니다. '되었'이 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 된/돼 혼동",
    },
    {
      id: "grammar-02",
      category: "grammar",
      priority: 1,
      pattern: /돼고/g,
      replacement: "되고",
      description: "'돼고'는 틀린 표현입니다. '되고'가 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 된/돼 혼동",
    },
    {
      id: "grammar-03",
      category: "grammar",
      priority: 1,
      pattern: /되야/g,
      replacement: "돼야",
      description: "'되야'는 틀린 표현입니다. '돼야(되어야)'가 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 된/돼 혼동",
    },
    {
      id: "grammar-04",
      category: "grammar",
      priority: 1,
      pattern: /돼면/g,
      replacement: "되면",
      description: "'돼면'은 틀린 표현입니다. '되면'이 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 된/돼 혼동",
    },

    // --- 안/않 혼동 ---
    {
      id: "grammar-05",
      category: "grammar",
      priority: 1,
      pattern: /않된/g,
      replacement: "안 된",
      description: "'않된'은 틀린 표현입니다. '안 된'이 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 안/않 혼동",
    },
    {
      id: "grammar-06",
      category: "grammar",
      priority: 1,
      pattern: /않돼/g,
      replacement: "안 돼",
      description: "'않돼'는 틀린 표현입니다. '안 돼'가 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 안/않 혼동",
    },

    // --- 기타 빈출 오류 ---
    {
      id: "grammar-07",
      category: "grammar",
      priority: 1,
      pattern: /들어나/g,
      replacement: "드러나",
      description: "'들어나다'는 없는 표현입니다. '드러나다'가 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 기타 빈출 오류",
    },
    {
      id: "grammar-08",
      category: "grammar",
      priority: 1,
      pattern: /어떻해/g,
      replacement: "어떡해",
      description: "'어떻해'는 없는 표현입니다. '어떡해(어떠하게 해)'가 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 기타 빈출 오류",
    },
    {
      id: "grammar-09",
      category: "grammar",
      priority: 1,
      pattern: /웬지/g,
      replacement: "왠지",
      description: "'웬지'는 틀린 표현입니다. '왠지(왜 그런지)'가 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 기타 빈출 오류",
    },
    {
      id: "grammar-10",
      category: "grammar",
      priority: 1,
      pattern: /어의없/g,
      replacement: "어이없",
      description: "'어의없다'는 틀린 표현입니다. '어이없다'가 올바릅니다. ('어의'는 조선시대 의관)",
      guideRef: "1.1 자주 틀리는 맞춤법 — 기타 빈출 오류",
    },
    {
      id: "grammar-11",
      category: "grammar",
      priority: 1,
      pattern: /알맞는/g,
      replacement: "알맞은",
      description: "형용사 관형사형 어미는 '-은'입니다. '알맞은'이 올바릅니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 기타 빈출 오류",
    },
    {
      id: "grammar-12",
      category: "grammar",
      priority: 1,
      pattern: /촛점/g,
      replacement: "초점",
      description: "'촛점'은 틀린 표현입니다. '초점(焦點)'이 올바른 한자어입니다.",
      guideRef: "1.1 자주 틀리는 맞춤법 — 기타 빈출 오류",
    },

    // --- 이중 피동 ---
    {
      id: "grammar-13",
      category: "grammar",
      priority: 1,
      pattern: /잊혀지/g,
      replacement: "잊히",
      description: "이중 피동입니다. '잊히다'가 이미 피동형이므로 '-어지다'는 불필요합니다.",
      guideRef: "1.3 이중 피동",
    },
    {
      id: "grammar-14",
      category: "grammar",
      priority: 1,
      pattern: /보여지/g,
      replacement: "보이",
      description: "이중 피동입니다. '보이다'가 이미 피동형이므로 '-어지다'는 불필요합니다.",
      guideRef: "1.3 이중 피동",
    },
    {
      id: "grammar-15",
      category: "grammar",
      priority: 1,
      pattern: /쓰여지/g,
      replacement: "쓰이",
      description: "이중 피동입니다. '쓰이다'가 이미 피동형이므로 '-어지다'는 불필요합니다.",
      guideRef: "1.3 이중 피동",
    },
    {
      id: "grammar-16",
      category: "grammar",
      priority: 1,
      pattern: /불리워/g,
      replacement: "불리",
      description: "이중 피동입니다. '불리다'가 이미 피동형이므로 '불리워지다'는 불필요합니다.",
      guideRef: "1.3 이중 피동",
    },
    {
      id: "grammar-17",
      category: "grammar",
      priority: 1,
      pattern: /읽혀지/g,
      replacement: "읽히",
      description: "이중 피동입니다. '읽히다'가 이미 피동형이므로 '-어지다'는 불필요합니다.",
      guideRef: "1.3 이중 피동",
    },
    {
      id: "grammar-18",
      category: "grammar",
      priority: 1,
      pattern: /소개시켜/g,
      replacement: "소개해",
      description: "불필요한 사동 표현입니다. '소개하다'에 이미 사동 의미가 포함되어 있습니다.",
      guideRef: "1.3 이중 피동 — 불필요한 사동",
    },

    // --- 외래어 표기법 ---
    {
      id: "grammar-19",
      category: "grammar",
      priority: 1,
      pattern: /컨텐츠/g,
      replacement: "콘텐츠",
      description: "외래어 표기법에 따라 '콘텐츠'가 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-20",
      category: "grammar",
      priority: 1,
      pattern: /까페/g,
      replacement: "카페",
      description: "외래어 표기법에 따라 된소리 표기는 불가합니다. '카페'가 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-21",
      category: "grammar",
      priority: 1,
      pattern: /네비게이션/g,
      replacement: "내비게이션",
      description: "외래어 표기법에 따라 '내비게이션'이 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-22",
      category: "grammar",
      priority: 1,
      pattern: /프리젠테이션/g,
      replacement: "프레젠테이션",
      description: "외래어 표기법에 따라 '프레젠테이션'이 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-23",
      category: "grammar",
      priority: 1,
      pattern: /초콜렛/g,
      replacement: "초콜릿",
      description: "외래어 표기법에 따라 '초콜릿'이 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-24",
      category: "grammar",
      priority: 1,
      pattern: /도너츠/g,
      replacement: "도넛",
      description: "외래어 표기법에 따라 '도넛'이 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-25",
      category: "grammar",
      priority: 1,
      pattern: /스케쥴/g,
      replacement: "스케줄",
      description: "외래어 표기법에 따라 된소리 표기는 불가합니다. '스케줄'이 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-26",
      category: "grammar",
      priority: 1,
      pattern: /레포트/g,
      replacement: "리포트",
      description: "외래어 표기법에 따라 '리포트'가 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-27",
      category: "grammar",
      priority: 1,
      pattern: /소세지/g,
      replacement: "소시지",
      description: "외래어 표기법에 따라 '소시지'가 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },
    {
      id: "grammar-28",
      category: "grammar",
      priority: 1,
      pattern: /부페(?!이)/g,
      replacement: "뷔페",
      description: "외래어 표기법에 따라 '뷔페'가 올바릅니다.",
      guideRef: "1.5 외래어 표기법",
    },

    // ──────────────────────────────────────────────
    // STYLE (문체·표현) — 22개
    // ──────────────────────────────────────────────

    // --- 겹말 (동어반복) ---
    {
      id: "style-01",
      category: "style",
      priority: 3,
      pattern: /과반수\s*이상/g,
      replacement: "과반수",
      description: "겹말입니다. '과반수(過半數)'에 이미 '넘는 수'라는 뜻이 있어 '이상'은 불필요합니다.",
      guideRef: "3.2 겹말(동어반복) 제거",
    },
    {
      id: "style-02",
      category: "style",
      priority: 3,
      pattern: /거의\s*대부분/g,
      replacement: "대부분",
      description: "겹말입니다. '대부분'에 이미 '거의 전부'라는 뜻이 있습니다.",
      guideRef: "3.2 겹말(동어반복) 제거",
    },
    {
      id: "style-03",
      category: "style",
      priority: 3,
      pattern: /기간\s*동안에?/g,
      replacement: function (match) {
        return "동안";
      },
      description: "겹말입니다. '기간'과 '동안'은 같은 뜻이므로 하나만 사용합니다.",
      guideRef: "3.2 겹말(동어반복) 제거",
    },
    {
      id: "style-04",
      category: "style",
      priority: 3,
      pattern: /미리\s*준비/g,
      replacement: "준비",
      description: "겹말입니다. '준비(準備)'에 이미 '미리 갖추다'라는 뜻이 포함되어 있습니다.",
      guideRef: "3.2 겹말(동어반복) 제거",
    },
    {
      id: "style-05",
      category: "style",
      priority: 3,
      pattern: /역전\s*앞/g,
      replacement: "역 앞",
      description: "겹말입니다. '역전(驛前)'의 '전(前)'이 이미 '앞'이라는 뜻입니다.",
      guideRef: "3.2 겹말(동어반복) 제거",
    },

    // --- 상투적 표현 ---
    {
      id: "style-06",
      category: "style",
      priority: 3,
      pattern: /에\s*나섰다/g,
      replacement: "을 시작했다",
      description: "상투적 표현입니다. '~에 나섰다' 대신 구체적인 행위를 서술하세요.",
      guideRef: "3.5 상투적 표현 대체",
    },
    {
      id: "style-07",
      category: "style",
      priority: 3,
      pattern: /도마에\s*올랐/g,
      replacement: "논란이 됐",
      description: "상투적 표현입니다. '도마에 올랐다' 대신 구체적으로 서술하세요.",
      guideRef: "3.5 상투적 표현 대체",
    },
    {
      id: "style-08",
      category: "style",
      priority: 3,
      pattern: /파문이\s*일고\s*있/g,
      replacement: "비판이 이어지고 있",
      description: "상투적 표현입니다. '파문이 일고 있다' 대신 반응의 주체와 내용을 구체화하세요.",
      guideRef: "3.5 상투적 표현 대체",
    },
    {
      id: "style-09",
      category: "style",
      priority: 3,
      pattern: /것으로\s*보인다/g,
      replacement: function () {
        return "것으로 분석된다";
      },
      description: "상투적 표현입니다. '~것으로 보인다'는 판단 주체가 불분명합니다. 출처를 명시하세요.",
      guideRef: "3.5 상투적 표현 대체",
    },
    {
      id: "style-10",
      category: "style",
      priority: 3,
      pattern: /것으로\s*전해졌다/g,
      replacement: function () {
        return "것으로 알려졌다";
      },
      description:
        "상투적 표현입니다. '~것으로 전해졌다'는 출처가 불분명합니다. 구체적 출처를 명시하세요.",
      guideRef: "3.5 상투적 표현 대체",
    },
    {
      id: "style-11",
      category: "style",
      priority: 3,
      pattern: /것으로\s*알려졌다/g,
      replacement: function () {
        return "것으로 알려졌다";
      },
      description:
        "'~것으로 알려졌다'는 출처를 숨기는 표현입니다. 가능하면 구체적 출처를 밝혀주세요.",
      guideRef: "3.5 상투적 표현 대체",
    },

    // --- 번역투 표현 ---
    {
      id: "style-12",
      category: "style",
      priority: 2,
      pattern: /에\s*의해\b/g,
      replacement: function () {
        return "이/가";
      },
      description:
        "번역투 표현입니다. '~에 의해'는 영어 수동태 'by'의 직역입니다. 능동태로 바꿔보세요.",
      guideRef: "1.4 번역투 표현",
    },
    {
      id: "style-13",
      category: "style",
      priority: 2,
      pattern: /에\s*대하여/g,
      replacement: "에",
      description: "번역투 표현입니다. '~에 대하여'는 대부분 '~에'로 줄일 수 있습니다.",
      guideRef: "1.4 번역투 표현",
    },
    {
      id: "style-14",
      category: "style",
      priority: 2,
      pattern: /에\s*대해\s/g,
      replacement: "에 ",
      description: "번역투 표현입니다. '~에 대해'는 대부분 생략 가능합니다.",
      guideRef: "1.4 번역투 표현",
    },
    {
      id: "style-15",
      category: "style",
      priority: 2,
      pattern: /를\s*가지고\s*있/g,
      replacement: "이 있",
      description:
        "번역투 표현입니다. '~를 가지고 있다'는 영어 'have'의 직역입니다. '~이 있다'로 바꿔보세요.",
      guideRef: "1.4 번역투 표현",
    },
    {
      id: "style-16",
      category: "style",
      priority: 2,
      pattern: /에\s*있어서/g,
      replacement: "에서",
      description:
        "번역투 표현입니다. '~에 있어서'는 일본어 '~において'의 직역입니다. '~에서'로 충분합니다.",
      guideRef: "1.4 번역투 표현",
    },
    {
      id: "style-17",
      category: "style",
      priority: 2,
      pattern: /하지\s*않으면\s*안\s*된다/g,
      replacement: "해야 한다",
      description:
        "번역투 이중부정입니다. '~하지 않으면 안 된다'는 '~해야 한다'로 간결하게 표현하세요.",
      guideRef: "1.4 번역투 표현",
    },

    // --- 군더더기 표현 ---
    {
      id: "style-18",
      category: "style",
      priority: 3,
      pattern: /에\s*대한\s/g,
      replacement: " ",
      description: "군더더기 표현입니다. '~에 대한'은 대부분 생략해도 의미가 통합니다.",
      guideRef: "3.1 군더더기 표현 제거",
    },
    {
      id: "style-19",
      category: "style",
      priority: 3,
      pattern: /기\s*위해\s/g,
      replacement: "러 ",
      description: "군더더기 표현입니다. '~하기 위해'는 '~하러'로 줄일 수 있습니다.",
      guideRef: "3.1 군더더기 표현 제거",
    },
    {
      id: "style-20",
      category: "style",
      priority: 4,
      pattern: /를\s*통해\s/g,
      replacement: "로 ",
      description: "우회적 표현입니다. '~를 통해'는 '~(으)로'로 직접 연결할 수 있습니다.",
      guideRef: "3.1 군더더기 표현 제거",
    },
    {
      id: "style-21",
      category: "style",
      priority: 4,
      pattern: /를\s*대상으로\s/g,
      replacement: "에게 ",
      description: "군더더기 표현입니다. '~를 대상으로'는 '~에게'로 줄일 수 있습니다.",
      guideRef: "3.1 군더더기 표현 제거",
    },
    {
      id: "style-22",
      category: "style",
      priority: 3,
      pattern: /가\s*요구된다/g,
      replacement: "가 필요하다",
      description:
        "번역투 표현입니다. '~가 요구된다'는 영어 'be required'의 직역입니다. '~가 필요하다'가 자연스럽습니다.",
      guideRef: "1.4 번역투 표현",
    },

    // ──────────────────────────────────────────────
    // STRUCTURE (구조) — 10개
    // ──────────────────────────────────────────────
    {
      id: "structure-01",
      category: "structure",
      priority: 3,
      pattern: null, // 커스텀 분석: 문장 길이
      replacement: null,
      description: "문장이 50자를 초과합니다. 짧은 문장으로 나누는 것을 권장합니다.",
      guideRef: "3.6 문장 길이 조절",
    },
    {
      id: "structure-02",
      category: "structure",
      priority: 3,
      pattern: null, // 커스텀 분석: 단락 길이
      replacement: null,
      description: "단락이 6행을 초과합니다. 단락을 분리하는 것을 권장합니다.",
      guideRef: "2.2 구조 — 단락 구성",
    },
    {
      id: "structure-03",
      category: "structure",
      priority: 3,
      pattern: null, // 커스텀 분석: 리드 길이
      replacement: null,
      description:
        "리드(첫 단락)가 너무 깁니다. 30어절 이하가 이상적입니다.",
      guideRef: "2.1 효과적인 리드 작성법",
    },
    {
      id: "structure-04",
      category: "structure",
      priority: 3,
      pattern: /(?:^|\.\s*)그리고\s/gm,
      replacement: function (match) {
        return match.replace(/그리고\s/, "");
      },
      description:
        "접속사 '그리고'는 가급적 쓰지 않습니다. 문장 간 관계가 자연스러우면 접속사 없이도 의미가 통합니다.",
      guideRef: "4.3 불필요한 접속사 남용",
    },
    {
      id: "structure-05",
      category: "structure",
      priority: 3,
      pattern: /(?:^|\.\s*)그러나\s/gm,
      replacement: function (match) {
        return match.replace(/그러나\s/, "");
      },
      description:
        "접속사 '그러나'의 남용입니다. 문장 자체의 논리로 이어지도록 작성하세요.",
      guideRef: "4.3 불필요한 접속사 남용",
    },
    {
      id: "structure-06",
      category: "structure",
      priority: 3,
      pattern: /(?:^|\.\s*)그런데\s/gm,
      replacement: function (match) {
        return match.replace(/그런데\s/, "");
      },
      description:
        "접속사 '그런데'의 남용입니다. 꼭 필요한 경우가 아니면 생략하세요.",
      guideRef: "4.3 불필요한 접속사 남용",
    },
    {
      id: "structure-07",
      category: "structure",
      priority: 3,
      pattern: /(?:^|\.\s*)그래서\s/gm,
      replacement: function (match) {
        return match.replace(/그래서\s/, "");
      },
      description:
        "접속사 '그래서'의 남용입니다. 문장 간 인과 관계를 문장 구조로 표현하세요.",
      guideRef: "4.3 불필요한 접속사 남용",
    },
    {
      id: "structure-08",
      category: "structure",
      priority: 4,
      pattern: null, // 커스텀 분석: 인용문 출처 후치
      replacement: null,
      description:
        "여러 문장에 걸친 인용문에서 출처가 뒤에 나옵니다. 첫 문장 뒤에 출처를 밝혀주세요.",
      guideRef: "2.4 인용문 활용법",
    },
    {
      id: "structure-09",
      category: "structure",
      priority: 3,
      pattern: null, // 커스텀 분석: 어절 수 과다 문장
      replacement: null,
      description:
        "문장의 어절 수가 21개 이상입니다. 어절 8개 이하가 최적입니다.",
      guideRef: "3.6 문장 길이 조절",
    },
    {
      id: "structure-10",
      category: "structure",
      priority: 4,
      pattern: /할\s*방침이다\.\s*또한[^.]*할\s*예정이다/g,
      replacement: null,
      description:
        "'방침이다', '예정이다'가 반복됩니다. 직접적인 현재형 서술이 더 힘이 있습니다.",
      guideRef: "3.5 상투적 표현 — 방침/예정 남발",
    },

    // ──────────────────────────────────────────────
    // ETHICS (윤리) — 10개
    // ──────────────────────────────────────────────
    {
      id: "ethics-01",
      category: "ethics",
      priority: 1,
      pattern: /장님/g,
      replacement: "시각장애인",
      description:
        "차별적 표현입니다. '장님' 대신 '시각장애인'을 사용하세요. (장애인 보도 권고기준 1.0)",
      guideRef: "4.3 인권 보호 원칙 — 차별 표현",
    },
    {
      id: "ethics-02",
      category: "ethics",
      priority: 1,
      pattern: /귀머거리/g,
      replacement: "청각장애인",
      description:
        "차별적 표현입니다. '귀머거리' 대신 '청각장애인'을 사용하세요. (장애인 보도 권고기준 1.0)",
      guideRef: "4.3 인권 보호 원칙 — 차별 표현",
    },
    {
      id: "ethics-03",
      category: "ethics",
      priority: 1,
      pattern: /벙어리/g,
      replacement: "언어장애인",
      description:
        "차별적 표현입니다. '벙어리' 대신 '언어장애인'을 사용하세요. (장애인 보도 권고기준 1.0)",
      guideRef: "4.3 인권 보호 원칙 — 차별 표현",
    },
    {
      id: "ethics-04",
      category: "ethics",
      priority: 1,
      pattern: /외노자/g,
      replacement: "이주노동자",
      description:
        "차별적 표현입니다. '외노자'는 비하적 줄임말입니다. '이주노동자'를 사용하세요. (인권보도준칙)",
      guideRef: "4.3 인권 보호 원칙 — 차별 표현",
    },
    {
      id: "ethics-05",
      category: "ethics",
      priority: 1,
      pattern: /정신지체/g,
      replacement: "지적장애",
      description:
        "차별적 표현입니다. '정신지체' 대신 '지적장애'를 사용하세요. (국가인권위 권고)",
      guideRef: "4.3 인권 보호 원칙 — 차별 표현",
    },
    {
      id: "ethics-06",
      category: "ethics",
      priority: 1,
      pattern: /불법\s*체류자/g,
      replacement: "미등록 체류자",
      description:
        "차별적 표현입니다. '불법 체류자' 대신 '미등록 체류자'를 사용하세요. (인권보도준칙)",
      guideRef: "4.3 인권 보호 원칙 — 차별 표현",
    },
    {
      id: "ethics-07",
      category: "ethics",
      priority: 1,
      pattern: /절름발이/g,
      replacement: "지체장애인",
      description:
        "차별적 표현입니다. '절름발이' 대신 '지체장애인'을 사용하세요. (장애인 보도 권고기준 1.0)",
      guideRef: "4.3 인권 보호 원칙 — 차별 표현",
    },
    {
      id: "ethics-08",
      category: "ethics",
      priority: 1,
      pattern:
        /(?:살인범|사기꾼|강도범|절도범|방화범|횡령범|폭행범|성범죄자)(?=\s*(?:김|이|박|최|정|강|조|윤|장|임|한|오|서|신|권|황|안|송|류|유|홍|전|고|문|양|손|배|백|허|남|심|노|하|곽|성|차|주|우|민|진|나|지|엄|채|원|천|방|공|변|염|석|선|설|마|길|연|위|표|명|기|반|왕|금|옥|육|인|맹|탁|모))/g,
      replacement: function (match) {
        var map = {
          살인범: "살인 혐의를 받고 있는",
          사기꾼: "사기 혐의를 받고 있는",
          강도범: "강도 혐의를 받고 있는",
          절도범: "절도 혐의를 받고 있는",
          방화범: "방화 혐의를 받고 있는",
          횡령범: "횡령 혐의를 받고 있는",
          폭행범: "폭행 혐의를 받고 있는",
          성범죄자: "성범죄 혐의를 받고 있는",
        };
        return map[match] || match;
      },
      description:
        "무죄추정 원칙 위반입니다. 유죄 확정 전까지 '~혐의를 받고 있는'으로 표현하세요.",
      guideRef: "4.3 인권 보호 원칙 — 무죄추정 원칙",
    },
    {
      id: "ethics-09",
      category: "ethics",
      priority: 1,
      pattern: /극단적\s*선택/g,
      replacement: null,
      description:
        "자살예방 보도준칙 4.0에 따라 '극단적 선택'도 사용하지 않습니다. 자살을 '선택'으로 오인하게 합니다.",
      guideRef: "4.3 인권 보호 원칙 — 자살 보도 용어",
    },
    {
      id: "ethics-10",
      category: "ethics",
      priority: 1,
      pattern: /(?:충격!|경악!|소름!|끔찍!|경악의|충격적인|소름 돋는)/g,
      replacement: null,
      description:
        "선정적 표현입니다. '충격!', '경악!' 등 감정 유발 단어를 사건 보도에서 배제하세요.",
      guideRef: "4.3 보도 윤리 — 선정적 표현",
    },
  ];

  // ============================================================
  // 2. 유틸리티 함수
  // ============================================================

  /**
   * 텍스트를 문장 단위로 분리
   */
  function splitSentences(text) {
    // 마침표, 물음표, 느낌표 + 공백 또는 줄끝으로 분리
    var sentences = [];
    var parts = text.split(/(?<=[.?!])\s+/);
    for (var i = 0; i < parts.length; i++) {
      var s = parts[i].trim();
      if (s.length > 0) sentences.push(s);
    }
    return sentences;
  }

  /**
   * 텍스트를 단락 단위로 분리
   */
  function splitParagraphs(text) {
    return text.split(/\n\s*\n/).filter(function (p) {
      return p.trim().length > 0;
    });
  }

  /**
   * 어절 수 계산
   */
  function countWords(text) {
    return text
      .trim()
      .split(/\s+/)
      .filter(function (w) {
        return w.length > 0;
      }).length;
  }

  /**
   * 문자 수 계산 (공백 제외)
   */
  function countChars(text) {
    return text.replace(/\s/g, "").length;
  }

  /**
   * 주어진 텍스트 내에서 position의 paragraph, sentence 인덱스 계산
   */
  function getPosition(text, start, end) {
    var before = text.substring(0, start);
    var paragraphIndex = before.split(/\n\s*\n/).length;
    var lastParaStart = before.lastIndexOf("\n\n");
    var paraText =
      lastParaStart >= 0 ? before.substring(lastParaStart) : before;
    var sentenceIndex = paraText.split(/[.?!]\s+/).length;

    return {
      start: start,
      end: end,
      paragraph: paragraphIndex,
      sentence: sentenceIndex,
    };
  }

  // ============================================================
  // 3. analyzeArticle 함수
  // ============================================================

  function analyzeArticle(text) {
    var corrections = [];
    var correctionCounter = {};

    // --- 3a. 패턴 기반 규칙 적용 ---
    for (var i = 0; i < RULES.length; i++) {
      var rule = RULES[i];
      if (!rule.pattern) continue; // 커스텀 분석 규칙은 별도 처리

      // 패턴을 새로 생성하여 lastIndex 리셋
      var pattern = new RegExp(rule.pattern.source, rule.pattern.flags);
      var match;

      while ((match = pattern.exec(text)) !== null) {
        if (!correctionCounter[rule.id]) correctionCounter[rule.id] = 0;
        correctionCounter[rule.id]++;

        var original = match[0];
        var corrected = null;

        if (rule.replacement !== null) {
          if (typeof rule.replacement === "function") {
            corrected = rule.replacement(match[0], match);
          } else {
            corrected = original.replace(
              new RegExp(rule.pattern.source, rule.pattern.flags.replace("g", "")),
              rule.replacement
            );
          }
        }

        corrections.push({
          id: rule.id + "-" + correctionCounter[rule.id],
          ruleId: rule.id,
          category: rule.category,
          priority: rule.priority,
          position: getPosition(text, match.index, match.index + original.length),
          original: original,
          corrected: corrected,
          description: rule.description,
          guideRef: rule.guideRef,
        });
      }
    }

    // --- 3b. 커스텀 구조 분석 ---

    // structure-01: 문장 길이 50자 초과
    var sentences = splitSentences(text);
    var sentIdx = 0;
    var searchFrom = 0;
    for (var s = 0; s < sentences.length; s++) {
      var sent = sentences[s];
      var charLen = countChars(sent);
      if (charLen > 50) {
        if (!correctionCounter["structure-01"])
          correctionCounter["structure-01"] = 0;
        correctionCounter["structure-01"]++;

        var sStart = text.indexOf(sent, searchFrom);
        var sEnd = sStart + sent.length;
        searchFrom = sEnd;

        corrections.push({
          id: "structure-01-" + correctionCounter["structure-01"],
          ruleId: "structure-01",
          category: "structure",
          priority: 3,
          position: getPosition(text, sStart >= 0 ? sStart : 0, sEnd >= 0 ? sEnd : 0),
          original: sent,
          corrected: null,
          description:
            "문장이 " +
            charLen +
            "자입니다 (권장: 50자 이내). 짧은 문장으로 나누는 것을 권장합니다.",
          guideRef: "3.6 문장 길이 조절",
        });
      }
    }

    // structure-09: 어절 수 21개 이상
    searchFrom = 0;
    for (var s2 = 0; s2 < sentences.length; s2++) {
      var sent2 = sentences[s2];
      var wordCnt = countWords(sent2);
      if (wordCnt >= 21) {
        if (!correctionCounter["structure-09"])
          correctionCounter["structure-09"] = 0;
        correctionCounter["structure-09"]++;

        var s2Start = text.indexOf(sent2, searchFrom);
        var s2End = s2Start + sent2.length;
        searchFrom = s2End;

        corrections.push({
          id: "structure-09-" + correctionCounter["structure-09"],
          ruleId: "structure-09",
          category: "structure",
          priority: 3,
          position: getPosition(text, s2Start >= 0 ? s2Start : 0, s2End >= 0 ? s2End : 0),
          original: sent2,
          corrected: null,
          description:
            "문장의 어절 수가 " +
            wordCnt +
            "개입니다 (최적: 8개 이하, 21개 이상은 어려움). 문장을 나눠보세요.",
          guideRef: "3.6 문장 길이 조절",
        });
      }
    }

    // structure-02: 단락 길이 6행 초과
    var paragraphs = splitParagraphs(text);
    var paraSearchFrom = 0;
    for (var p = 0; p < paragraphs.length; p++) {
      var para = paragraphs[p];
      var lineCount = para.split("\n").length;
      if (lineCount > 6) {
        if (!correctionCounter["structure-02"])
          correctionCounter["structure-02"] = 0;
        correctionCounter["structure-02"]++;

        var pStart = text.indexOf(para, paraSearchFrom);
        var pEnd = pStart + para.length;
        paraSearchFrom = pEnd;

        corrections.push({
          id: "structure-02-" + correctionCounter["structure-02"],
          ruleId: "structure-02",
          category: "structure",
          priority: 3,
          position: getPosition(text, pStart >= 0 ? pStart : 0, pEnd >= 0 ? pEnd : 0),
          original: para.substring(0, 80) + (para.length > 80 ? "..." : ""),
          corrected: null,
          description:
            "단락이 " +
            lineCount +
            "행입니다 (권장: 6행 이내). 단락을 분리하세요.",
          guideRef: "2.2 구조 — 단락 구성",
        });
      }
    }

    // structure-03: 리드(첫 단락) 어절 수 체크
    if (paragraphs.length > 0) {
      var leadWords = countWords(paragraphs[0]);
      if (leadWords > 30) {
        corrections.push({
          id: "structure-03-1",
          ruleId: "structure-03",
          category: "structure",
          priority: 3,
          position: getPosition(text, 0, paragraphs[0].length),
          original:
            paragraphs[0].substring(0, 80) +
            (paragraphs[0].length > 80 ? "..." : ""),
          corrected: null,
          description:
            "리드(첫 단락)가 " +
            leadWords +
            "어절입니다. 30어절 이하가 이상적입니다.",
          guideRef: "2.1 효과적인 리드 작성법",
        });
      }
    }

    // structure-08: 인용문 출처 후치 (여러 문장 인용 후 말했다)
    var quotePattern = /"[^"]*\.\s*[^"]*"\s*(?:라고|이라고|고)\s*(?:말했다|밝혔다|전했다|덧붙였다)/g;
    var qMatch;
    while ((qMatch = quotePattern.exec(text)) !== null) {
      var quoteText = qMatch[0];
      var sentencesInQuote = quoteText.split(/\.\s+/);
      if (sentencesInQuote.length >= 3) {
        if (!correctionCounter["structure-08"])
          correctionCounter["structure-08"] = 0;
        correctionCounter["structure-08"]++;

        corrections.push({
          id: "structure-08-" + correctionCounter["structure-08"],
          ruleId: "structure-08",
          category: "structure",
          priority: 4,
          position: getPosition(
            text,
            qMatch.index,
            qMatch.index + quoteText.length
          ),
          original: quoteText.substring(0, 80) + (quoteText.length > 80 ? "..." : ""),
          corrected: null,
          description:
            "여러 문장에 걸친 인용문에서 출처가 뒤에 나옵니다. 첫 문장 뒤에 출처를 밝혀주세요.",
          guideRef: "2.4 인용문 활용법",
        });
      }
    }

    // --- 3c. 통계 계산 ---
    var stats = {
      total: corrections.length,
      byPriority: { 1: 0, 2: 0, 3: 0, 4: 0 },
      byCategory: { grammar: 0, structure: 0, style: 0, ethics: 0 },
    };

    for (var c = 0; c < corrections.length; c++) {
      var corr = corrections[c];
      stats.byPriority[corr.priority]++;
      stats.byCategory[corr.category]++;
    }

    var allSentences = splitSentences(text);
    var totalWordCount = countWords(text);
    var avgSentenceLen =
      allSentences.length > 0
        ? Math.round(totalWordCount / allSentences.length)
        : 0;

    var articleStats = {
      charCount: countChars(text),
      wordCount: totalWordCount,
      sentenceCount: allSentences.length,
      avgSentenceLength: avgSentenceLen,
      paragraphCount: paragraphs.length,
    };

    // 우선순위 순 정렬
    corrections.sort(function (a, b) {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return a.position.start - b.position.start;
    });

    return {
      corrections: corrections,
      stats: stats,
      articleStats: articleStats,
    };
  }

  // ============================================================
  // 4. window.ArticleEngine 네임스페이스에 등록
  // ============================================================
  window.ArticleEngine = {
    RULES: RULES,
    analyzeArticle: analyzeArticle,
    utils: {
      splitSentences: splitSentences,
      splitParagraphs: splitParagraphs,
      countWords: countWords,
      countChars: countChars,
    },
  };
})();
