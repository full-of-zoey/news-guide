/**
 * 기자 학습 모듈 (LearningModule)
 * 교정 엔진의 분석 결과를 저장하고, 패턴을 분석하고, 학습 통계를 제공합니다.
 * engine.js의 correction 객체 형식에 맞춰 구현.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'newsEditorData';

  // ─── 가이드 참조 데이터 (기사수정_가이드.md 기반) ───
  var GUIDE_SECTIONS = {
    "1.1": { title: "자주 틀리는 맞춤법", summary: "된/돼 혼동, 안/않 혼동, 들어나다→드러나다, 어떻해→어떡해, 웬지→왠지, 어의없는→어이없는, 알맞는→알맞은, 촛점→초점 등 빈출 오류" },
    "1.2": { title: "띄어쓰기", summary: "관형사+의존명사 띄어쓰기(첫 번째), 별개 명사 띄어쓰기(다음 주), 의존명사 원 띄어쓰기(100만 원), 만 단위 띄어쓰기" },
    "1.3": { title: "이중 피동", summary: "잊혀지다→잊히다, 보여지다→보이다, 불리워졌다→불렸다, 쓰여지다→쓰이다, 소개시키다→소개하다 등 이중 피동·불필요한 사동 수정" },
    "1.4": { title: "번역투 표현", summary: "~에 의해(영어 수동태 직역), ~에 대하여 남용, ~를 가지고 있다(have 직역), ~에 있어서(일본어), 이중부정 번역투 등" },
    "1.5": { title: "외래어 표기법", summary: "컨텐츠→콘텐츠, 까페→카페, 프리젠테이션→프레젠테이션, 스케쥴→스케줄, 네비게이션→내비게이션, 초콜렛→초콜릿, 도너츠→도넛 등" },
    "2.1": { title: "효과적인 리드 작성법", summary: "Duh Lead(뻔한 리드), Buried Lede(핵심 매몰), 귀속 선행 리드, 질문형 리드, 기자 견해 삽입, 너무 긴 리드 등 피해야 할 리드 유형" },
    "2.2": { title: "헤드라인 수정 원칙", summary: "모호한 제목, 본문과 불일치, 미확정 기정사실화, 조사 없는 명사 나열 등 헤드라인 문제 유형과 체크리스트" },
    "2.3": { title: "역피라미드 구조", summary: "가장 중요한 정보를 먼저 배치. 시간순 서술(이사회→보고→CEO 선출) 대신 결과(CEO 선출)를 먼저" },
    "2.4": { title: "인용문 활용법", summary: "출처를 먼저 밝히기, 맥락 먼저 제공, 단순 팩트는 간접 인용, 첫 인용 시 소속 명시" },
    "3.1": { title: "군더더기 표현 제거", summary: "불필요한 전치사(~에 대한), 불필요한 진행형(~하고 있다), 중복 진행형, 우회적 목적 표현(~하기 위해→~하러)" },
    "3.2": { title: "겹말(동어반복) 제거", summary: "과반수 이상→과반수, 거의 대부분→대부분, 기간 동안→~간, 미리 준비→준비, 역전 앞→역 앞" },
    "3.3": { title: "구체적으로 쓰기", summary: "모호한 시간·장소·인물·수치를 구체적 정보로 대체. 두 시쯤→오후 2시 11분, 20대 청년→스물다섯 살 대학 졸업생 김수미 씨" },
    "3.4": { title: "능동태 활용", summary: "수동태에서 행위 주체가 불분명한 경우 능동태로 전환. 출시되었습니다→회사가 출시했습니다, 알려졌다→관계자는 밝혔다" },
    "3.5": { title: "상투적 표현 대체", summary: "대책 마련에 나섰다→대책을 마련한다, 도마에 올랐다→논란이 됐다, 파문이 일고 있다→비판의 목소리를 높이고 있다" },
    "3.6": { title: "문장 길이 조절", summary: "한 문장 50자 이내, 어절 8개 이하가 최적. 긴 복문은 2~3개 단문으로 분리" },
    "3.7": { title: "전문용어 쉽게 풀기", summary: "독자 수준은 중2~고2 기준. 제고→높이기, 도모→추구, 전문 경제용어는 풀어서 설명" },
    "4.1": { title: "사실 확인 체크리스트", summary: "인명·직함·날짜·장소·숫자 이중 확인, 출처 명확성, 통계 인용 시 기관·기간·표본 명시, 부분적 사실 확대 금지" },
    "4.2": { title: "균형 잡힌 보도", summary: "한쪽 입장만 보도하지 않기, 기자 판단을 사실처럼 쓰지 않기. 양측 입장 병기" },
    "4.3": { title: "인권 보호 원칙", summary: "무죄추정 원칙, 차별 표현 대체(장님→시각장애인 등), 자살 보도 준칙(자살예방 보도준칙 4.0), 성범죄 피해자 보호" },
    "4.4": { title: "출처 표기와 인용 원칙", summary: "통신기사 출처 필수 표시, 구체적 매체명 사용, 보도자료 검증 및 출처 명시, 실명 취재원 우선" },
    "4.5": { title: "정정 보도 작성법", summary: "[정정보도] 표시, 정정 박스 배치, 활자 크기 동일, 온라인 원문 유지+정정 추가(조용한 삭제 금지)" },
    "5.1": { title: "틀린 것과 다른 것 구분하기", summary: "반드시 수정(맞춤법, 사실 오류, 이중 피동, 인권 침해)과 존중 가능(문장 길이, 종결 어미, 능동/수동 선택, 리드 유형, 비유) 구분" },
    "5.2": { title: "수정 우선순위 체계", summary: "1순위: 팩트·인권·맞춤법(절대 수정), 2순위: 어법·출처(강력 권고), 3순위: 구조·간결화(권고, 스타일 우선), 4순위: 어휘·표현(선택, 완전 존중)" },
    "5.3": { title: "보편 규칙 vs 개인 스타일 경계", summary: "맞춤법·문법·어법·어휘·톤·구성 각 영역에서 보편 규칙(반드시 수정)과 개인 스타일(존중) 경계 매트릭스" }
  };

  // ─── 뱃지 정의 ───
  var BADGE_DEFS = [
    { id: "first-analysis", name: "첫 분석", description: "첫 기사 분석 완료" },
    { id: "five-articles", name: "5건 달성", description: "5건의 기사 분석" },
    { id: "ten-articles", name: "10건 달성", description: "10건의 기사 분석" },
    { id: "grammar-master", name: "맞춤법 마스터", description: "최근 3건 연속 맞춤법 오류 0건" },
    { id: "improving", name: "성장 중!", description: "최근 5건 평균 교정 수가 이전 5건보다 30%+ 감소" },
    { id: "clean-article", name: "완벽한 기사", description: "교정 사항 0건인 기사 작성" },
    { id: "style-pro", name: "문체 달인", description: "문체 영역 점수 90점 이상" },
    { id: "ethics-aware", name: "윤리 의식", description: "윤리 영역 점수 95점 이상" }
  ];

  // ─── 유틸리티 ───
  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyData();
      return JSON.parse(raw);
    } catch (e) {
      return createEmptyData();
    }
  }

  function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function createEmptyData() {
    return {
      sessions: [],
      patterns: {},
      profile: { totalArticles: 0, totalCorrections: 0 },
      badges: []
    };
  }

  /**
   * ruleId에서 카테고리 추출.
   * engine.js의 ruleId 형식: "grammar-01", "style-05", "structure-03", "ethics-02"
   * correction 객체의 category 필드가 있으면 그것을 우선 사용.
   */
  function classifyCategory(ruleId) {
    if (!ruleId) return "grammar";
    var prefix = ruleId.split("-")[0];
    if (prefix === "grammar" || prefix === "style" || prefix === "structure" || prefix === "ethics") {
      return prefix;
    }
    return "grammar";
  }

  /**
   * guideRef 문자열에서 섹션 번호를 추출.
   * engine.js의 guideRef 형식: "1.1 자주 틀리는 맞춤법 — 된/돼 혼동"
   * → 섹션 번호 "1.1" 추출
   */
  function extractSectionFromGuideRef(guideRef) {
    if (!guideRef) return null;
    var match = guideRef.match(/^(\d+\.\d+)/);
    return match ? match[1] : null;
  }

  // ─── 세션 저장 ───
  // analysisResult는 ArticleEngine.analyzeArticle()의 반환값:
  // { corrections, stats: { total, byPriority, byCategory }, articleStats: { charCount, wordCount, sentenceCount, avgSentenceLength, paragraphCount } }
  function saveSession(analysisResult) {
    var data = loadData();
    var corrections = analysisResult.corrections || [];

    // engine이 제공하는 stats가 있으면 그대로 사용, 없으면 직접 계산
    var stats;
    if (analysisResult.stats) {
      stats = analysisResult.stats;
    } else {
      stats = { total: corrections.length, byPriority: {}, byCategory: {} };
      corrections.forEach(function (c) {
        var pri = c.priority || 3;
        stats.byPriority[pri] = (stats.byPriority[pri] || 0) + 1;
        var cat = c.category || classifyCategory(c.ruleId);
        stats.byCategory[cat] = (stats.byCategory[cat] || 0) + 1;
      });
    }

    // articleStats에서 charCount와 sentenceCount 추출
    var articleStats = analysisResult.articleStats || {};
    var articleLength = articleStats.charCount || 0;
    var sentenceCount = articleStats.sentenceCount || 0;

    var session = {
      id: "session-" + Date.now(),
      date: new Date().toISOString(),
      articleLength: articleLength,
      sentenceCount: sentenceCount,
      corrections: corrections,
      stats: stats
    };

    data.sessions.push(session);

    // 패턴 업데이트 (ruleId 기준으로 집계)
    var today = new Date().toISOString().slice(0, 10);
    corrections.forEach(function (c) {
      var rid = c.ruleId;
      if (!rid) return;
      if (!data.patterns[rid]) {
        data.patterns[rid] = { count: 0, lastSeen: today };
      }
      data.patterns[rid].count++;
      data.patterns[rid].lastSeen = today;
    });

    // 프로필 업데이트
    data.profile.totalArticles++;
    data.profile.totalCorrections += corrections.length;

    // 뱃지 체크
    data.badges = evaluateBadges(data);

    saveData(data);
  }

  // ─── 카테고리별 점수 계산 ───
  // 최근 5건의 기사에서 해당 카테고리 교정 비율 기반
  // 점수 = 100 - (카테고리 교정 수 / 기사당 평균 문장 수 x 100)
  function calcCategoryScores(data) {
    var sessions = data.sessions;
    var recent = sessions.slice(-5);
    var scores = { grammar: 100, structure: 100, style: 100, ethics: 100 };

    if (recent.length === 0) return scores;

    // articleStats.sentenceCount가 있으면 사용, 없으면 charCount/30으로 추정
    var avgSentences = 0;
    recent.forEach(function (s) {
      avgSentences += s.sentenceCount || (s.articleLength || 500) / 30;
    });
    avgSentences = avgSentences / recent.length;
    if (avgSentences < 1) avgSentences = 1;

    var categories = ["grammar", "structure", "style", "ethics"];
    for (var i = 0; i < categories.length; i++) {
      var cat = categories[i];
      var catCorrections = 0;
      recent.forEach(function (s) {
        catCorrections += (s.stats.byCategory[cat] || 0);
      });
      var avgCatCorrections = catCorrections / recent.length;
      var score = 100 - (avgCatCorrections / avgSentences * 100);
      scores[cat] = Math.max(0, Math.min(100, Math.round(score)));
    }

    return scores;
  }

  // ─── 뱃지 평가 ───
  function evaluateBadges(data) {
    var earned = [];
    var sessions = data.sessions;

    if (sessions.length >= 1) earned.push("first-analysis");
    if (sessions.length >= 5) earned.push("five-articles");
    if (sessions.length >= 10) earned.push("ten-articles");

    // grammar-master: 최근 3건 연속 grammar 카테고리 오류 0건
    if (sessions.length >= 3) {
      var last3 = sessions.slice(-3);
      var allZero = last3.every(function (s) {
        return (s.stats.byCategory.grammar || 0) === 0;
      });
      if (allZero) earned.push("grammar-master");
    }

    // improving: 최근 5건 평균 교정 수가 이전 5건보다 30%+ 감소
    if (sessions.length >= 10) {
      var prev5 = sessions.slice(-10, -5);
      var last5 = sessions.slice(-5);
      var prevAvg = prev5.reduce(function (sum, s) { return sum + s.stats.total; }, 0) / 5;
      var lastAvg = last5.reduce(function (sum, s) { return sum + s.stats.total; }, 0) / 5;
      if (prevAvg > 0 && lastAvg <= prevAvg * 0.7) {
        earned.push("improving");
      }
    }

    // clean-article: 교정 사항 0건인 기사가 있으면
    if (sessions.some(function (s) { return s.stats.total === 0; })) {
      earned.push("clean-article");
    }

    // style-pro, ethics-aware: 점수 기반
    var scores = calcCategoryScores(data);
    if (scores.style >= 90) earned.push("style-pro");
    if (scores.ethics >= 95) earned.push("ethics-aware");

    return earned;
  }

  /**
   * 뱃지 상세 정보 (earnedDate 포함).
   * earnedDate는 해당 뱃지 조건을 최초로 만족한 세션 시점을 추정.
   */
  function getBadgeDetails(data) {
    var earnedIds = data.badges || [];
    var sessions = data.sessions;

    return BADGE_DEFS.map(function (def) {
      var isEarned = earnedIds.indexOf(def.id) !== -1;
      var earnedDate = null;

      if (isEarned) {
        // 마일스톤 뱃지는 해당 세션의 날짜를 사용
        if (def.id === "first-analysis" && sessions.length >= 1) earnedDate = sessions[0].date;
        else if (def.id === "five-articles" && sessions.length >= 5) earnedDate = sessions[4].date;
        else if (def.id === "ten-articles" && sessions.length >= 10) earnedDate = sessions[9].date;
        else if (def.id === "clean-article") {
          var clean = sessions.find(function (s) { return s.stats.total === 0; });
          if (clean) earnedDate = clean.date;
        }
        // 나머지 뱃지는 마지막 세션 날짜
        if (!earnedDate && sessions.length > 0) {
          earnedDate = sessions[sessions.length - 1].date;
        }
      }

      return {
        id: def.id,
        name: def.name,
        description: def.description,
        earned: isEarned,
        earnedDate: earnedDate
      };
    });
  }

  // ─── 대시보드 데이터 ───
  function getDashboardData() {
    var data = loadData();
    var sessions = data.sessions;
    var totalArticles = data.profile.totalArticles;
    var totalCorrections = data.profile.totalCorrections;

    // 개선율: 최근 5건 평균 vs 첫 5건 평균
    var improvementRate = 0;
    if (sessions.length >= 10) {
      var first5 = sessions.slice(0, 5);
      var last5 = sessions.slice(-5);
      var firstAvg = first5.reduce(function (sum, s) { return sum + s.stats.total; }, 0) / 5;
      var lastAvg = last5.reduce(function (sum, s) { return sum + s.stats.total; }, 0) / 5;
      if (firstAvg > 0) {
        improvementRate = Math.round((1 - lastAvg / firstAvg) * 100);
      }
    }

    // 상위 5개 이슈: 패턴에서 ruleId별 집계, guideRef로 이름 결정
    var patternArr = [];
    for (var rid in data.patterns) {
      var cat = classifyCategory(rid);
      // ruleId로부터 이름 결정: engine의 RULES에서 description을 가져오거나 guideRef 파싱
      var name = rid;
      // 세션의 corrections에서 해당 ruleId의 description/guideRef를 찾아 이름 결정
      for (var si = sessions.length - 1; si >= 0; si--) {
        var found = sessions[si].corrections.find(function (c) { return c.ruleId === rid; });
        if (found) {
          if (found.guideRef) {
            var sectionKey = extractSectionFromGuideRef(found.guideRef);
            if (sectionKey && GUIDE_SECTIONS[sectionKey]) {
              name = GUIDE_SECTIONS[sectionKey].title;
            } else {
              name = found.guideRef;
            }
          } else if (found.description) {
            name = found.description;
          }
          break;
        }
      }

      patternArr.push({
        ruleId: rid,
        name: name,
        count: data.patterns[rid].count,
        category: cat
      });
    }
    patternArr.sort(function (a, b) { return b.count - a.count; });
    var topIssues = patternArr.slice(0, 5);

    // 카테고리 점수
    var categoryScores = calcCategoryScores(data);

    // 최근 10건 트렌드
    var recentTrend = sessions.slice(-10).map(function (s) {
      return { date: s.date.slice(0, 10), corrections: s.stats.total };
    });

    // 뱃지 상세
    var badges = getBadgeDetails(data);

    return {
      overview: {
        totalArticles: totalArticles,
        totalCorrections: totalCorrections,
        avgCorrectionsPerArticle: totalArticles > 0 ? Math.round(totalCorrections / totalArticles * 10) / 10 : 0,
        improvementRate: improvementRate
      },
      topIssues: topIssues,
      categoryScores: categoryScores,
      recentTrend: recentTrend,
      badges: badges
    };
  }

  // ─── 가이드 참조 ───
  /**
   * ruleId 또는 guideRef 문자열로 가이드 섹션을 조회.
   * engine.js의 correction.guideRef를 직접 전달해도 동작.
   */
  function getGuideReference(ruleIdOrGuideRef) {
    // 먼저 guideRef 형식("1.1 ...")인지 확인
    var sectionKey = extractSectionFromGuideRef(ruleIdOrGuideRef);

    // guideRef에서 못 찾으면, ruleId로 세션 데이터에서 guideRef를 탐색
    if (!sectionKey || !GUIDE_SECTIONS[sectionKey]) {
      var data = loadData();
      var sessions = data.sessions;
      for (var i = sessions.length - 1; i >= 0; i--) {
        var found = sessions[i].corrections.find(function (c) {
          return c.ruleId === ruleIdOrGuideRef;
        });
        if (found && found.guideRef) {
          sectionKey = extractSectionFromGuideRef(found.guideRef);
          break;
        }
      }
    }

    if (sectionKey && GUIDE_SECTIONS[sectionKey]) {
      var guide = GUIDE_SECTIONS[sectionKey];
      return {
        section: sectionKey,
        title: guide.title,
        content: guide.summary
      };
    }

    return {
      section: null,
      title: "해당 가이드 없음",
      content: "이 규칙에 대한 가이드 참조를 찾을 수 없습니다."
    };
  }

  // ─── 데이터 초기화 ───
  function resetData() {
    localStorage.removeItem(STORAGE_KEY);
  }

  // ─── 데이터 내보내기 ───
  function exportData() {
    var data = loadData();
    return JSON.stringify(data, null, 2);
  }

  // ─── 공개 API ───
  window.LearningModule = {
    saveSession: saveSession,
    getDashboardData: getDashboardData,
    getGuideReference: getGuideReference,
    resetData: resetData,
    exportData: exportData,
    GUIDE_SECTIONS: GUIDE_SECTIONS,
    BADGE_DEFS: BADGE_DEFS
  };

})();
