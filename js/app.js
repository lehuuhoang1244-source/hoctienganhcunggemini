/**
 * TeleLex - Điều phối giao diện chính:
 * - Tra cứu 525+ thuật ngữ Điện tử - Viễn thông theo 10 chuyên ngành, A-Z, có/không dấu
 * - Hiển thị tức thì Mô tả hình ảnh + Sơ đồ SVG + Giải thích ngắn gọn (0 token)
 * - Dịch thuật & quét chú giải đoạn văn kỹ thuật + tích hợp Gemini AI siêu tiết kiệm token
 * - Học nhanh với Flashcard hình ảnh & Quiz trắc nghiệm
 */
(function () {
  var SAVED_KEY = "telelex_saved_terms_v1";
  var MASTERED_KEY = "telelex_mastered_terms_v1";
  var THEME_KEY = "telelex_theme_v1";

  var SAMPLE_SNIPPETS = {
    "5g":
      "A 5G gNodeB base station uses Massive MIMO and digital beamforming with 256-QAM OFDM modulation to boost throughput and SNR while compensating for multipath fading and Doppler shift.",
    "fpga":
      "Before downloading the bitstream via JTAG to the FPGA, simulate the Verilog RTL finite state machine and FIFO buffer in a testbench to achieve timing closure and avoid metastability across the SPI and UART interfaces.",
    "fiber":
      "In a long-haul DWDM optical fiber link, single-mode fiber guides laser pulses via total internal reflection while inline EDFA repeaters compensate for attenuation and an OTDR locates any splice fault in the GPON FTTH network.",
    "pcb":
      "Place a 100nF ceramic decoupling capacitor next to every MCU pin over a continuous ground plane, route high-speed USB as a controlled-impedance differential pair without crosstalk, and inspect the SMD reflow soldering with an oscilloscope.",
    "vi2en":
      "Tín hiệu tương tự đi qua bộ khuếch đại thuật toán và bộ lọc thông thấp để chống chồng phổ trước khi vào bộ chuyển đổi tương tự sang số và biến đổi Fourier nhanh trên vi điều khiển."
  };

  var state = {
    activeView: "dict",
    query: "",
    category: "all",
    letter: "ALL",
    mode: "all",
    pageSize: 48,
    visibleLimit: 48,
    filteredTerms: [],
    selectedTerm: null,
    transSelectedTerm: null,
    savedSet: new Set(),
    masteredSet: new Set(),
    studyMode: "flash", // 'flash' | 'quiz'
    studyCat: "all",
    flashIdx: 0,
    flashFlipped: false,
    quizStreak: 0,
    quizCurrent: null
  };

  var catMap = {};

  function loadSet(key) {
    try {
      var arr = JSON.parse(localStorage.getItem(key) || "[]");
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch (e) {}
  }

  function showToast(msg) {
    var el = document.getElementById("toastMsg");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      el.classList.remove("show");
    }, 2600);
  }

  function speakEnglish(text, rate) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt hiện tại không hỗ trợ đọc giọng nói.");
      return;
    }
    window.speechSynthesis.cancel();
    var clean = String(text || "").replace(/\([^)]*\)/g, "").replace(/\s*&\s*/g, " and ");
    var utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "en-US";
    utter.rate = rate || 0.98;
    window.speechSynthesis.speak(utter);
  }

  function countWords(str) {
    return String(str || "").trim().split(/\s+/).filter(Boolean).length;
  }

  function updateTokenBadges() {
    var stats = window.TeleLexGemini.getStats();
    var savedEl = document.getElementById("savedTokenCount");
    if (savedEl) savedEl.textContent = stats.savedTokens.toLocaleString("vi-VN");

    var mSaved = document.getElementById("modalSavedTokens");
    var mUsed = document.getElementById("modalUsedTokens");
    var mCalls = document.getElementById("modalAiCalls");
    if (mSaved) mSaved.textContent = stats.savedTokens.toLocaleString("vi-VN");
    if (mUsed) mUsed.textContent = stats.usedTokens.toLocaleString("vi-VN");
    if (mCalls) mCalls.textContent = stats.aiCalls;

    var aiBtn = document.getElementById("openAiSettingsBtn");
    if (aiBtn) {
      var hasKey = Boolean(window.TeleLexGemini.getApiKey());
      aiBtn.classList.toggle("has-key", hasKey);
      aiBtn.textContent = hasKey ? "✨ Gemini AI (Đã nối)" : "✨ Gemini AI";
    }
  }

  function updateSavedMasteredCounters() {
    var sBtn = document.getElementById("savedModeBtn");
    var mBtn = document.getElementById("masteredModeBtn");
    if (sBtn) sBtn.textContent = "⭐ Đã lưu (" + state.savedSet.size + ")";
    if (mBtn) mBtn.textContent = "✅ Đã thuộc (" + state.masteredSet.size + ")";
  }

  function renderCategories() {
    var cats = window.TELELEX_CATEGORIES || [];
    var terms = window.TELELEX_TERMS || [];
    var counts = { all: terms.length };
    cats.forEach(function (c) {
      catMap[c.id] = c;
      counts[c.id] = 0;
    });
    terms.forEach(function (t) {
      counts[t.cat] = (counts[t.cat] || 0) + 1;
    });

    var badge = document.getElementById("totalTermsBadge");
    if (badge) {
      badge.textContent = terms.length + " thuật ngữ • " + window.TeleLexTranslator.getIndexedKeywordCount() + "+ từ khóa";
    }

    var strip = document.getElementById("catStrip");
    var esc = window.TeleLexTranslator.escapeHtml;
    var html =
      '<button type="button" class="cat-chip ' +
      (state.category === "all" ? "active" : "") +
      '" data-cat="all">' +
      '<span>🌐 Tất cả chuyên ngành</span><span class="cat-count">(' + counts.all + ")</span></button>";

    cats.forEach(function (c) {
      html +=
        '<button type="button" class="cat-chip ' +
        (state.category === c.id ? "active" : "") +
        '" data-cat="' + esc(c.id) + '" title="' + esc(c.desc) + '">' +
        '<span class="cat-dot" style="background:' + esc(c.color) + '"></span>' +
        '<span>' + esc(c.shortName) + '</span>' +
        '<span class="cat-count">(' + (counts[c.id] || 0) + ")</span>" +
        "</button>";
    });
    strip.innerHTML = html;

    // Populate Study Category Select
    var studySelect = document.getElementById("studyCatSelect");
    if (studySelect && !studySelect.options.length) {
      var optsHtml = '<option value="all">Tất cả 10 chuyên ngành (' + counts.all + ')</option>';
      cats.forEach(function (c) {
        optsHtml += '<option value="' + esc(c.id) + '">' + esc(c.name) + ' (' + (counts[c.id] || 0) + ')</option>';
      });
      studySelect.innerHTML = optsHtml;
    }
  }

  function renderAlphaBar() {
    var bar = document.getElementById("alphaBar");
    var letters = ["ALL"].concat("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""));
    bar.innerHTML = letters
      .map(function (l) {
        return (
          '<button type="button" class="alpha-btn ' +
          (state.letter === l ? "active" : "") +
          '" data-letter="' + l + '">' +
          (l === "ALL" ? "A-Z" : l) +
          "</button>"
        );
      })
      .join("");
  }

  function renderInspector(targetId, term, tokenSourceText) {
    var container = document.getElementById(targetId);
    if (!container) return;
    var esc = window.TeleLexTranslator.escapeHtml;

    if (!term) {
      container.innerHTML =
        '<div class="empty-state">' +
        '<div style="font-size:2rem;margin-bottom:8px;">📡</div>' +
        "<h3>Chọn một thuật ngữ bất kỳ</h3>" +
        '<p style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px;">Hình vẽ kỹ thuật SVG, mô tả hình ảnh nhận diện và giải thích ngắn gọn sẽ hiển thị ngay tại đây.</p>' +
        "</div>";
      return;
    }

    var cat = catMap[term.cat] || { name: "Điện tử - Viễn thông", color: "#38bdf8" };
    var isSaved = state.savedSet.has(term.en);
    var isMastered = state.masteredSet.has(term.en);
    var meaningWords = countWords(term.meaning);

    // Tìm 5 thuật ngữ liên quan thông minh (ưu tiên cùng sơ đồ minh họa & lân cận trong chuyên ngành)
    var allTerms = window.TELELEX_TERMS || [];
    var related = [];
    var startOffset = (term._idx || 0) + 1;
    for (var pass = 0; pass < 2 && related.length < 5; pass++) {
      for (var step = 0; step < allTerms.length && related.length < 5; step++) {
        var cand = allTerms[(startOffset + step) % allTerms.length];
        if (cand.en === term.en || cand.cat !== term.cat || related.indexOf(cand) !== -1) continue;
        if (pass === 0 && cand.visType === term.visType) related.push(cand);
        else if (pass === 1) related.push(cand);
      }
    }

    var srcBadge = tokenSourceText || (term._isCustomAI ? "✨ Đã lưu AI Cache • 0 Token" : "⚡ Kho sẵn có • 0 Token");
    var navRow = targetId === "dictInspector"
      ? '<div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:10px;">' +
          '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:0.76rem;" id="inspPrevBtn">◀ Từ trước</button>' +
          '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:0.76rem;" id="inspNextBtn">Từ tiếp ▶</button>' +
        '</div>'
      : '';

    container.innerHTML =
      navRow +
      '<div class="inspector-badges">' +
        '<span class="cat-badge" style="color:' + esc(cat.color) + '">' + esc(cat.name) + '</span>' +
        '<span class="zero-token-tag">' + esc(srcBadge) + '</span>' +
      '</div>' +

      '<h2 class="inspector-title">' +
        esc(term.en) +
        (term.abbr ? ' <span class="term-abbr-tag" style="vertical-align:middle;max-width:none;">' + esc(term.abbr) + '</span>' : '') +
      '</h2>' +

      '<div class="inspector-phonetic-row">' +
        (term.pos ? '<span class="pos-tag">' + esc(term.pos) + '</span>' : '') +
        (term.ipa ? '<span class="ipa-text">' + esc(term.ipa) + '</span>' : '') +
        '<button type="button" class="audio-btn" data-speak="' + esc(term.en) + '" data-rate="1">🔊 Nghe chuẩn</button>' +
        '<button type="button" class="audio-btn" data-speak="' + esc(term.en) + '" data-rate="0.72">🐢 Nghe chậm</button>' +
      '</div>' +

      '<div class="inspector-vi-box">🇻🇳 ' + esc(term.vi) + '</div>' +

      '<div class="visual-showcase" id="showcase_' + targetId + '">' +
        '<div class="svg-stage">' +
          window.renderTermSVG(term, cat.color, false) +
        '</div>' +
        '<div class="wiki-photo-pane" id="wikipane_' + targetId + '" hidden>' +
          '<div class="wiki-img-frame" data-zoom-src="" data-zoom-title="' + esc(term.en) + '">' +
            '<img id="wikiimg_' + targetId + '" src="" alt="Ảnh thực tế ' + esc(term.en) + '" loading="lazy" />' +
          '</div>' +
          '<div class="wiki-caption">' +
            '<span>📷 Ảnh thực tế / Chuẩn</span>' +
            '<span style="color:var(--accent-cyan);cursor:pointer;" class="zoom-hint">🔍 Phóng to</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="detail-block visual-desc">' +
        '<div class="detail-label">' +
          '<span style="color:var(--accent-amber);">🖼️ Mô tả hình ảnh thực tế &amp; sơ đồ</span>' +
          '<span>Trực quan dễ nhớ</span>' +
        '</div>' +
        '<div class="detail-text">' + esc(term.visual) + '</div>' +
      '</div>' +

      '<div class="detail-block meaning-desc">' +
        '<div class="detail-label">' +
          '<span style="color:var(--accent-cyan);">💡 Giải thích nghĩa ngắn gọn, dễ hiểu</span>' +
          '<span>' + meaningWords + ' từ • Tối ưu Token</span>' +
        '</div>' +
        '<div class="detail-text">' + esc(term.meaning) + '</div>' +
      '</div>' +

      (term.exEn
        ? '<div class="example-box">' +
            '<div class="detail-label" style="margin-bottom:4px;"><span>📝 Ví dụ câu chuyên ngành</span></div>' +
            '<div class="example-en">"' + esc(term.exEn) + '"</div>' +
            '<div class="example-vi">→ ' + esc(term.exVi) + '</div>' +
          '</div>'
        : '') +

      '<div class="inspector-actions">' +
        '<button type="button" class="action-toggle ' + (isSaved ? "saved" : "") + '" data-toggle-save="' + esc(term.en) + '">' +
          (isSaved ? "⭐ Đã lưu yêu thích" : "☆ Lưu từ này") +
        '</button>' +
        '<button type="button" class="action-toggle ' + (isMastered ? "mastered" : "") + '" data-toggle-master="' + esc(term.en) + '">' +
          (isMastered ? "✅ Đã thuộc lòng" : "○ Đánh dấu đã thuộc") +
        '</button>' +
      '</div>' +

      '<div>' +
        '<div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);">🔗 THUẬT NGỮ CÙNG CHUYÊN NGÀNH:</div>' +
        '<div class="related-list">' +
          related.map(function (r) {
            return '<button type="button" class="related-pill" data-jump-idx="' + r._idx + '">' + esc(r.en) + '</button>';
          }).join("") +
        '</div>' +
      '</div>';

    container.setAttribute("data-current-en", term.en);
    if (window.TeleLexWikiImages) {
      window.TeleLexWikiImages.fetchTermRealImage(term).then(function (info) {
        if (!info || container.getAttribute("data-current-en") !== term.en) return;
        var showcase = document.getElementById("showcase_" + targetId);
        var pane = document.getElementById("wikipane_" + targetId);
        var img = document.getElementById("wikiimg_" + targetId);
        if (!showcase || !pane || !img) return;
        img.onload = function () {
          pane.hidden = false;
          showcase.classList.add("has-photo");
        };
        img.onerror = function () {
          pane.hidden = true;
          showcase.classList.remove("has-photo");
        };
        img.src = info.imgUrl;
        pane.querySelector(".wiki-img-frame").setAttribute("data-zoom-src", info.fullUrl || info.imgUrl);
        pane.querySelector(".wiki-img-frame").setAttribute("data-zoom-title", term.en + " — " + term.vi);
      });
    }
  }

  function renderTermGrid() {
    var esc = window.TeleLexTranslator.escapeHtml;
    state.filteredTerms = window.TeleLexTranslator.searchTerms({
      query: state.query,
      category: state.category,
      letter: state.letter,
      mode: state.mode,
      savedSet: state.savedSet,
      masteredSet: state.masteredSet
    });

    var countEl = document.getElementById("resultsCountText");
    if (countEl) {
      countEl.textContent = "Tìm thấy " + state.filteredTerms.length + " thuật ngữ phù hợp";
    }

    var grid = document.getElementById("termGrid");
    var loadMoreWrap = document.getElementById("loadMoreWrap");

    if (!state.filteredTerms.length) {
      var qEsc = esc(state.query);
      grid.innerHTML =
        '<div class="empty-state" style="grid-column: 1 / -1;">' +
          '<div style="font-size:2rem;margin-bottom:8px;">🔎</div>' +
          '<h3>Chưa tìm thấy "' + qEsc + '" trong bộ lọc hiện tại</h3>' +
          '<p style="font-size:0.86rem;color:var(--text-secondary);margin:8px 0 14px;">Bạn có thể xóa bộ lọc chuyên ngành/chữ cái, hoặc dùng Gemini AI giải thích ngắn gọn &amp; tạo hình minh họa ngay cho từ mới này (~90 token).</p>' +
          '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">' +
            '<button type="button" class="btn-secondary" id="resetFiltersBtn">Đặt lại bộ lọc</button>' +
            (state.query
              ? '<button type="button" class="btn-primary" id="emptyAiLookupBtn">✨ Giải thích "' + qEsc + '" bằng Gemini AI</button>'
              : '') +
          '</div>' +
        '</div>';
      loadMoreWrap.hidden = true;
      return;
    }

    if (!state.selectedTerm || state.filteredTerms.indexOf(state.selectedTerm) === -1) {
      state.selectedTerm = state.filteredTerms[0];
      renderInspector("dictInspector", state.selectedTerm);
    }

    var slice = state.filteredTerms.slice(0, state.visibleLimit);
    grid.innerHTML = slice
      .map(function (t) {
        var cat = catMap[t.cat] || { shortName: "ĐTVT", color: "#38bdf8" };
        var isSel = state.selectedTerm && state.selectedTerm.en === t.en;
        var star = state.savedSet.has(t.en) ? "⭐ " : "";
        var check = state.masteredSet.has(t.en) ? "✅ " : "";
        return (
          '<button type="button" class="term-card ' + (isSel ? "selected" : "") + '" data-term-idx="' + t._idx + '">' +
            '<div class="term-card-top">' +
              '<span class="term-en">' + star + check + esc(t.en) + '</span>' +
              (t.abbr ? '<span class="term-abbr-tag">' + esc(t.abbr) + '</span>' : '') +
            '</div>' +
            '<div class="term-vi">' + esc(t.vi) + '</div>' +
            '<div class="term-preview">' + esc(t.meaning) + '</div>' +
            '<div class="term-card-foot">' +
              '<span style="color:' + esc(cat.color) + ';font-weight:600;">● ' + esc(cat.shortName) + '</span>' +
              '<span>Xem hình &amp; nghĩa →</span>' +
            '</div>' +
          '</button>'
        );
      })
      .join("");

    loadMoreWrap.hidden = state.filteredTerms.length <= state.visibleLimit;
  }

  function selectDictionaryTermByIndex(idx, recordSave) {
    var terms = window.TELELEX_TERMS || [];
    var t = terms[idx];
    if (!t) return;
    state.selectedTerm = t;
    if (recordSave !== false) {
      window.TeleLexGemini.recordOfflineSave(95);
      updateTokenBadges();
    }
    renderInspector("dictInspector", t);
    var cards = document.querySelectorAll("#termGrid .term-card");
    cards.forEach(function (c) {
      c.classList.toggle("selected", Number(c.getAttribute("data-term-idx")) === idx);
    });
    if (window.innerWidth <= 1024) {
      document.getElementById("dictInspector").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  // ==================== XỬ LÝ TAB DỊCH THUẬT & QUÉT ĐOẠN VĂN ====================
  function runOfflineScan() {
    var input = document.getElementById("transInput").value;
    var wrap = document.getElementById("annotatedWrap");
    var out = document.getElementById("annotatedOutput");
    var grid = document.getElementById("detectedTermsGrid");
    var badge = document.getElementById("scanSummaryBadge");
    var directBanner = document.getElementById("directMatchBanner");
    var esc = window.TeleLexTranslator.escapeHtml;

    if (!input.trim()) {
      wrap.hidden = true;
      if (directBanner) directBanner.hidden = true;
      badge.textContent = "";
      return;
    }

    var res = window.TeleLexTranslator.analyzeTechnicalText(input);
    wrap.hidden = false;
    out.innerHTML = res.annotatedHtml;

    if (directBanner) {
      if (res.directMatch) {
        var dm = res.directMatch;
        var outPair = res.directDirection === "vi2en"
          ? "🇬🇧 " + dm.en + (dm.abbr ? " (" + dm.abbr + ")" : "")
          : "🇻🇳 " + dm.vi;
        directBanner.hidden = false;
        directBanner.innerHTML =
          '<div><span style="font-size:0.74rem;opacity:0.8;display:block;">Bản dịch thuật ngữ chuẩn (0 Token):</span>' +
          '<strong style="font-size:1.08rem;">' + esc(outPair) + '</strong></div>' +
          '<button type="button" class="audio-btn" data-copy="' + esc(res.directDirection === "vi2en" ? dm.en : dm.vi) + '">📋 Sao chép</button>';
      } else {
        directBanner.hidden = true;
      }
    }

    if (res.matchedTerms.length > 0) {
      window.TeleLexGemini.recordOfflineSave(res.matchedTerms.length * 60);
      updateTokenBadges();
      badge.textContent = "⚡ Phát hiện " + res.matchedTerms.length + " thuật ngữ ĐTVT (0 Token)";
      state.transSelectedTerm = res.directMatch || res.matchedTerms[0];
      renderInspector("transInspector", state.transSelectedTerm);

      grid.innerHTML = res.matchedTerms
        .map(function (t) {
          var cat = catMap[t.cat] || { shortName: "ĐTVT", color: "#38bdf8" };
          return (
            '<button type="button" class="term-card" data-trans-idx="' + t._idx + '">' +
              '<div class="term-card-top">' +
                '<span class="term-en">' + esc(t.en) + '</span>' +
                (t.abbr ? '<span class="term-abbr-tag">' + esc(t.abbr) + '</span>' : '') +
              '</div>' +
              '<div class="term-vi">' + esc(t.vi) + '</div>' +
              '<div class="term-preview">' + esc(t.meaning) + '</div>' +
              '<div class="term-card-foot"><span style="color:' + esc(cat.color) + '">● ' + esc(cat.shortName) + '</span><span>Click xem hình</span></div>' +
            '</button>'
          );
        })
        .join("");
    } else {
      badge.textContent = "Không khớp từ có sẵn — bạn có thể bấm Dịch bằng Gemini AI";
      grid.innerHTML =
        '<div class="empty-state" style="grid-column:1/-1;padding:18px;">Chưa phát hiện thuật ngữ thuộc kho Offline trong câu này. Hãy bấm <strong>✨ Dịch nguyên câu bằng Gemini AI</strong> hoặc tra từ mới.</div>';
    }
  }

  async function handleAiTermLookup(customQuery) {
    var raw = customQuery !== undefined ? customQuery : document.getElementById("searchInput").value.trim();
    if (!raw) {
      raw = window.prompt("Nhập thuật ngữ tiếng Anh hoặc tiếng Việt chuyên ngành ĐTVT bạn muốn AI giải thích & mô tả hình ảnh:");
    }
    if (!raw || !raw.trim()) return;

    // Kiểm tra trước xem đã có khớp trực tiếp trong kho Offline chưa để khỏi tốn token!
    var check = window.TeleLexTranslator.analyzeTechnicalText(raw.trim());
    if (check.directMatch) {
      state.selectedTerm = check.directMatch;
      window.TeleLexGemini.recordOfflineSave(100);
      updateTokenBadges();
      renderInspector("dictInspector", check.directMatch, "⚡ Có sẵn trong kho • Tiết kiệm 100% Token");
      showToast("Từ này đã có sẵn trong kho Offline (0 tốn token)!");
      return;
    }

    if (!window.TeleLexGemini.getApiKey()) {
      openSettingsModal();
      showToast("Nhập Gemini API Key miễn phí để tra từ mới ngoài kho 525+ từ.");
      return;
    }

    try {
      showToast("⏳ Đang tạo giải thích ngắn gọn & mô tả hình ảnh...");
      var res = await window.TeleLexGemini.lookupNewTermWithAI(raw.trim());
      var terms = window.TELELEX_TERMS;
      var existingIdx = terms.findIndex(function (t) {
        return t.en.toLowerCase() === res.term.en.toLowerCase();
      });
      var targetTerm = existingIdx !== -1 ? terms[existingIdx] : res.term;
      if (existingIdx === -1) {
        terms.push(res.term);
        window.TeleLexTranslator.rebuildIndex();
      }
      state.selectedTerm = targetTerm;
      updateTokenBadges();
      renderCategories();
      renderTermGrid();
      renderInspector(
        "dictInspector",
        res.term,
        res.cached ? "✨ Từ bộ đệm Cache • 0 Token" : "✨ Gemini AI • Chỉ " + res.tokens + " token"
      );
      showToast(res.cached ? "Đã tải từ Cache (0 token)!" : "Đã thêm thẻ từ mới (" + res.tokens + " token)!");
    } catch (err) {
      showToast("Lỗi gọi Gemini API: " + err.message);
    }
  }

  async function handleAiPassageTranslate() {
    var input = document.getElementById("transInput").value.trim();
    if (!input) {
      showToast("Vui lòng nhập câu hoặc đoạn văn cần dịch.");
      return;
    }
    runOfflineScan();

    if (!window.TeleLexGemini.getApiKey()) {
      openSettingsModal();
      showToast("Đã quét từ vựng 0-token! Nhập thêm Gemini API Key nếu muốn dịch trôi chảy cả đoạn văn.");
      return;
    }

    var box = document.getElementById("aiPassageBox");
    var txt = document.getElementById("aiPassageText");
    var info = document.getElementById("aiPassageTokenInfo");
    box.hidden = false;
    txt.textContent = "⏳ Đang dịch chuyên ngành tiết kiệm token...";

    try {
      var res = await window.TeleLexGemini.translatePassageWithAI(input);
      txt.textContent = res.translation;
      info.textContent = res.cached ? "0 token (Cache)" : res.tokens + " token";
      updateTokenBadges();
    } catch (err) {
      txt.textContent = "Không thể dịch qua API: " + err.message;
    }
  }

  // ==================== TAB 3: FLASHCARD & QUIZ HÌNH ẢNH ====================
  function getStudyPool() {
    var terms = window.TELELEX_TERMS || [];
    if (state.studyCat === "all") return terms;
    return terms.filter(function (t) { return t.cat === state.studyCat; });
  }

  function renderFlashcard() {
    var pool = getStudyPool();
    var box = document.getElementById("flashcardContainer");
    var esc = window.TeleLexTranslator.escapeHtml;
    if (!pool.length) return;
    if (state.flashIdx >= pool.length) state.flashIdx = 0;
    if (state.flashIdx < 0) state.flashIdx = pool.length - 1;

    var term = pool[state.flashIdx];
    var cat = catMap[term.cat] || { name: "ĐTVT", color: "#38bdf8" };

    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:0.82rem;color:var(--text-secondary);">' +
        '<span style="color:' + esc(cat.color) + ';font-weight:700;">● ' + esc(cat.name) + '</span>' +
        '<span>Thẻ ' + (state.flashIdx + 1) + ' / ' + pool.length + '</span>' +
      '</div>' +
      '<div style="max-width:440px;margin:0 auto 14px;" class="svg-stage">' +
        window.renderTermSVG(term, cat.color) +
      '</div>' +
      '<h2 style="font-size:1.5rem;margin-bottom:4px;">' +
        esc(term.en) + (term.abbr ? ' <span class="term-abbr-tag">' + esc(term.abbr) + '</span>' : '') +
      '</h2>' +
      '<div style="margin-bottom:12px;">' +
        '<span class="ipa-text">' + esc(term.ipa) + '</span> ' +
        '<button type="button" class="audio-btn" data-speak="' + esc(term.en) + '" data-rate="1">🔊 Phát âm</button>' +
      '</div>' +
      '<div class="detail-block visual-desc" style="text-align:left;max-width:640px;margin:0 auto 12px;">' +
        '<div class="detail-label"><span style="color:var(--accent-amber);">🖼️ Gợi ý mô tả hình ảnh</span></div>' +
        '<div class="detail-text">' + esc(term.visual) + '</div>' +
      '</div>' +
      (state.flashFlipped
        ? '<div class="detail-block meaning-desc" style="text-align:left;max-width:640px;margin:0 auto 14px;">' +
            '<div style="font-size:1.1rem;font-weight:800;color:var(--accent-emerald);margin-bottom:6px;">🇻🇳 ' + esc(term.vi) + '</div>' +
            '<div class="detail-text">' + esc(term.meaning) + '</div>' +
          '</div>'
        : '<div style="margin:16px 0;"><button type="button" class="btn-primary" id="flipCardBtn">👁️ Lật xem nghĩa tiếng Việt &amp; giải thích</button></div>') +
      '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:12px;">' +
        '<button type="button" class="btn-secondary" id="prevFlashBtn">⬅️ Từ trước</button>' +
        '<button type="button" class="btn-secondary" data-toggle-master="' + esc(term.en) + '">' +
          (state.masteredSet.has(term.en) ? "✅ Đã thuộc" : "○ Đánh dấu đã thuộc") +
        '</button>' +
        '<button type="button" class="btn-secondary" id="randFlashBtn">🎲 Ngẫu nhiên</button>' +
        '<button type="button" class="btn-primary" id="nextFlashBtn">Từ tiếp theo ➡️</button>' +
      '</div>';
  }

  function nextQuizQuestion() {
    var pool = getStudyPool();
    if (pool.length < 4) pool = window.TELELEX_TERMS;
    var correct = pool[Math.floor(Math.random() * pool.length)];
    var distractors = [];
    var all = window.TELELEX_TERMS;
    while (distractors.length < 3) {
      var cand = all[Math.floor(Math.random() * all.length)];
      if (cand.en !== correct.en && distractors.indexOf(cand) === -1) {
        distractors.push(cand);
      }
    }
    var options = [correct].concat(distractors).sort(function () { return Math.random() - 0.5; });
    state.quizCurrent = { correct: correct, options: options, answered: false };
    renderQuiz();
  }

  function renderQuiz() {
    var box = document.getElementById("quizContainer");
    var esc = window.TeleLexTranslator.escapeHtml;
    if (!state.quizCurrent) return;
    var q = state.quizCurrent;
    var cat = catMap[q.correct.cat] || { name: "ĐTVT", color: "#38bdf8" };

    box.innerHTML =
      '<div style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:10px;">🎯 Quan sát <strong>hình ảnh mô tả &amp; giải thích ngắn gọn</strong> dưới đây và chọn đúng thuật ngữ tiếng Anh:</div>' +
      '<div style="max-width:420px;margin:0 auto 12px;" class="svg-stage">' +
        window.renderTermSVG(q.correct, cat.color, true) +
      '</div>' +
      '<div class="detail-block visual-desc" style="text-align:left;max-width:650px;margin:0 auto 10px;">' +
        '<div class="detail-label"><span style="color:var(--accent-amber);">🖼️ Mô tả hình ảnh</span></div>' +
        '<div class="detail-text">' + esc(q.correct.visual) + '</div>' +
      '</div>' +
      '<div class="detail-block meaning-desc" style="text-align:left;max-width:650px;margin:0 auto;">' +
        '<div class="detail-label"><span style="color:var(--accent-cyan);">💡 Giải thích ý nghĩa</span></div>' +
        '<div class="detail-text">' + esc(q.correct.meaning) + '</div>' +
      '</div>' +
      '<div class="quiz-options" style="max-width:650px;margin:16px auto 0;">' +
        q.options.map(function (opt, idx) {
          return (
            '<button type="button" class="quiz-opt" data-quiz-idx="' + idx + '">' +
              '<div style="font-size:0.96rem;">' + esc(opt.en) + (opt.abbr ? " (" + esc(opt.abbr) + ")" : "") + '</div>' +
            '</button>'
          );
        }).join("") +
      '</div>' +
      '<div id="quizFeedback" style="margin-top:14px;"></div>';
  }

  // ==================== MODAL & THEME ====================
  function openSettingsModal() {
    document.getElementById("apiKeyInput").value = window.TeleLexGemini.getApiKey();
    document.getElementById("modelSelect").value = window.TeleLexGemini.getModel();
    updateTokenBadges();
    document.getElementById("settingsModal").classList.add("open");
  }

  function closeSettingsModal() {
    document.getElementById("settingsModal").classList.remove("open");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = theme === "dark" ? "☀️ Sáng" : "🌙 Tối";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });
    document.querySelectorAll(".view-section").forEach(function (sec) {
      sec.classList.toggle("active", sec.id === "view-" + viewName);
    });
    if (viewName === "trans" && !state.transSelectedTerm) {
      state.transSelectedTerm = state.selectedTerm || window.TELELEX_TERMS[0];
      renderInspector("transInspector", state.transSelectedTerm);
    }
    if (viewName === "study") {
      if (state.studyMode === "flash") renderFlashcard();
      else if (!state.quizCurrent) nextQuizQuestion();
    }
  }

  // ==================== KHỞI TẠO & GẮN SỰ KIỆN ====================
  function init() {
    window.TeleLexGemini.loadCustomTermsIntoCorpus();
    window.TeleLexTranslator.buildIndex();

    state.savedSet = loadSet(SAVED_KEY);
    state.masteredSet = loadSet(MASTERED_KEY);

    var savedTheme = "dark";
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || "dark";
    } catch (e) {}
    applyTheme(savedTheme);

    renderCategories();
    renderAlphaBar();
    updateSavedMasteredCounters();
    updateTokenBadges();

    state.selectedTerm = window.TELELEX_TERMS[0];
    renderTermGrid();
    renderInspector("dictInspector", state.selectedTerm);

    // Chuyển tab
    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchView(btn.getAttribute("data-view"));
      });
    });

    // Tìm kiếm tức thì
    var searchInput = document.getElementById("searchInput");
    var clearBtn = document.getElementById("clearSearchBtn");
    searchInput.addEventListener("input", function () {
      state.query = searchInput.value;
      state.visibleLimit = state.pageSize;
      clearBtn.hidden = !state.query;
      renderTermGrid();
    });

    clearBtn.addEventListener("click", function () {
      searchInput.value = "";
      state.query = "";
      clearBtn.hidden = true;
      renderTermGrid();
      searchInput.focus();
    });

    // Phím tắt '/' để tìm kiếm nhanh
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        switchView("dict");
        searchInput.focus();
      }
    });

    // Chọn ngẫu nhiên 1 từ
    document.getElementById("randomTermBtn").addEventListener("click", function () {
      var list = state.filteredTerms.length ? state.filteredTerms : window.TELELEX_TERMS;
      var pick = list[Math.floor(Math.random() * list.length)];
      selectDictionaryTermByIndex(pick._idx, true);
      showToast("🎲 Đã chọn: " + pick.en + " (" + pick.vi + ")");
    });

    document.getElementById("aiQuickLookupBtn").addEventListener("click", function () {
      handleAiTermLookup();
    });

    // Chọn chuyên ngành
    document.getElementById("catStrip").addEventListener("click", function (e) {
      var chip = e.target.closest(".cat-chip");
      if (!chip) return;
      state.category = chip.getAttribute("data-cat");
      state.visibleLimit = state.pageSize;
      renderCategories();
      renderTermGrid();
    });

    // Chọn chế độ (Tất cả / Đã lưu / Đã thuộc)
    document.getElementById("modePills").addEventListener("click", function (e) {
      var pill = e.target.closest(".mode-pill");
      if (!pill) return;
      state.mode = pill.getAttribute("data-mode");
      document.querySelectorAll("#modePills .mode-pill").forEach(function (p) {
        p.classList.toggle("active", p === pill);
      });
      state.visibleLimit = state.pageSize;
      renderTermGrid();
    });

    // Chọn chữ cái A-Z
    document.getElementById("alphaBar").addEventListener("click", function (e) {
      var btn = e.target.closest(".alpha-btn");
      if (!btn) return;
      state.letter = btn.getAttribute("data-letter");
      state.visibleLimit = state.pageSize;
      renderAlphaBar();
      renderTermGrid();
    });

    // Xem thêm
    document.getElementById("loadMoreBtn").addEventListener("click", function () {
      state.visibleLimit += state.pageSize;
      renderTermGrid();
    });

    // Event delegation toàn cục cho thẻ từ, nút phát âm, lưu từ, từ liên quan
    document.body.addEventListener("click", function (e) {
      var card = e.target.closest("#termGrid .term-card");
      if (card) {
        selectDictionaryTermByIndex(Number(card.getAttribute("data-term-idx")), true);
        return;
      }

      var hl = e.target.closest(".term-highlight, [data-trans-idx]");
      if (hl) {
        var idx = Number(hl.getAttribute("data-term-idx") || hl.getAttribute("data-trans-idx"));
        var t = window.TELELEX_TERMS[idx];
        if (t) {
          state.transSelectedTerm = t;
          window.TeleLexGemini.recordOfflineSave(85);
          updateTokenBadges();
          renderInspector("transInspector", t);
          if (window.innerWidth <= 1024) {
            document.getElementById("transInspector").scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
        return;
      }

      var spk = e.target.closest("[data-speak]");
      if (spk) {
        speakEnglish(spk.getAttribute("data-speak"), parseFloat(spk.getAttribute("data-rate") || "1"));
        return;
      }

      var saveBtn = e.target.closest("[data-toggle-save]");
      if (saveBtn) {
        var enKey = saveBtn.getAttribute("data-toggle-save");
        if (state.savedSet.has(enKey)) state.savedSet.delete(enKey);
        else state.savedSet.add(enKey);
        saveSet(SAVED_KEY, state.savedSet);
        updateSavedMasteredCounters();
        renderTermGrid();
        renderInspector("dictInspector", state.selectedTerm);
        if (state.transSelectedTerm) renderInspector("transInspector", state.transSelectedTerm);
        return;
      }

      var masterBtn = e.target.closest("[data-toggle-master]");
      if (masterBtn) {
        var mKey = masterBtn.getAttribute("data-toggle-master");
        if (state.masteredSet.has(mKey)) state.masteredSet.delete(mKey);
        else state.masteredSet.add(mKey);
        saveSet(MASTERED_KEY, state.masteredSet);
        updateSavedMasteredCounters();
        renderTermGrid();
        renderInspector("dictInspector", state.selectedTerm);
        if (state.activeView === "study" && state.studyMode === "flash") renderFlashcard();
        return;
      }

      var jumpBtn = e.target.closest("[data-jump-idx]");
      if (jumpBtn) {
        var jIdx = Number(jumpBtn.getAttribute("data-jump-idx"));
        if (state.activeView === "trans") {
          state.transSelectedTerm = window.TELELEX_TERMS[jIdx];
          renderInspector("transInspector", state.transSelectedTerm);
        } else {
          selectDictionaryTermByIndex(jIdx, true);
        }
        return;
      }

      var copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        var cpText = copyBtn.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cpText).then(function () {
            showToast("📋 Đã sao chép: " + cpText);
          });
        }
        return;
      }

      if (e.target.id === "inspPrevBtn" || e.target.id === "inspNextBtn") {
        var list = state.filteredTerms.length ? state.filteredTerms : window.TELELEX_TERMS;
        var curPos = list.indexOf(state.selectedTerm);
        if (curPos === -1) curPos = 0;
        var nextPos = e.target.id === "inspPrevBtn"
          ? (curPos - 1 + list.length) % list.length
          : (curPos + 1) % list.length;
        if (nextPos >= state.visibleLimit) state.visibleLimit = nextPos + 12;
        renderTermGrid();
        selectDictionaryTermByIndex(list[nextPos]._idx, true);
        return;
      }

      if (e.target.id === "resetFiltersBtn") {
        state.category = "all";
        state.letter = "ALL";
        state.mode = "all";
        searchInput.value = "";
        state.query = "";
        clearBtn.hidden = true;
        renderCategories();
        renderAlphaBar();
        renderTermGrid();
        return;
      }

      if (e.target.id === "emptyAiLookupBtn") {
        handleAiTermLookup(state.query);
        return;
      }

      // Flashcard buttons
      if (e.target.id === "flipCardBtn") {
        state.flashFlipped = true;
        renderFlashcard();
        return;
      }
      if (e.target.id === "prevFlashBtn") {
        state.flashIdx--;
        state.flashFlipped = false;
        renderFlashcard();
        return;
      }
      if (e.target.id === "nextFlashBtn") {
        state.flashIdx++;
        state.flashFlipped = false;
        renderFlashcard();
        return;
      }
      if (e.target.id === "randFlashBtn") {
        var pool = getStudyPool();
        state.flashIdx = Math.floor(Math.random() * pool.length);
        state.flashFlipped = false;
        renderFlashcard();
        return;
      }

      // Quiz answer click
      var qOpt = e.target.closest("[data-quiz-idx]");
      if (qOpt && state.quizCurrent && !state.quizCurrent.answered) {
        state.quizCurrent.answered = true;
        var chosenIdx = Number(qOpt.getAttribute("data-quiz-idx"));
        var chosen = state.quizCurrent.options[chosenIdx];
        var isRight = chosen.en === state.quizCurrent.correct.en;
        state.quizStreak = isRight ? state.quizStreak + 1 : 0;
        document.getElementById("studyScoreText").textContent = "Chuỗi đúng: " + state.quizStreak + " 🔥";

        document.querySelectorAll("#quizContainer .quiz-opt").forEach(function (btn, bIdx) {
          btn.disabled = true;
          if (state.quizCurrent.options[bIdx].en === state.quizCurrent.correct.en) {
            btn.classList.add("correct");
          } else if (bIdx === chosenIdx) {
            btn.classList.add("wrong");
          }
        });

        var fb = document.getElementById("quizFeedback");
        var esc = window.TeleLexTranslator.escapeHtml;
        fb.innerHTML =
          '<div style="margin-bottom:10px;font-weight:700;color:' +
          (isRight ? "var(--accent-emerald)" : "var(--accent-rose)") +
          ';">' +
          (isRight ? "🎉 Chính xác! " : "💡 Đáp án đúng là: ") +
          esc(state.quizCurrent.correct.en) + " — " + esc(state.quizCurrent.correct.vi) +
          "</div>" +
          '<button type="button" class="btn-primary" id="nextQuizBtn">Câu tiếp theo ➡️</button>';
        return;
      }

      if (e.target.id === "nextQuizBtn") {
        nextQuizQuestion();
      }
    });

    // Tab Dịch thuật events
    document.querySelectorAll(".sample-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var key = chip.getAttribute("data-sample");
        document.getElementById("transInput").value = SAMPLE_SNIPPETS[key] || "";
        document.getElementById("aiPassageBox").hidden = true;
        runOfflineScan();
      });
    });

    var transTimer = null;
    document.getElementById("transInput").addEventListener("input", function () {
      clearTimeout(transTimer);
      transTimer = setTimeout(runOfflineScan, 220);
    });

    document.getElementById("scanOfflineBtn").addEventListener("click", runOfflineScan);
    document.getElementById("translateAiBtn").addEventListener("click", handleAiPassageTranslate);
    document.getElementById("clearTransBtn").addEventListener("click", function () {
      document.getElementById("transInput").value = "";
      document.getElementById("annotatedWrap").hidden = true;
      document.getElementById("directMatchBanner").hidden = true;
      document.getElementById("aiPassageBox").hidden = true;
      document.getElementById("scanSummaryBadge").textContent = "";
    });

    // Tab Study mode switch
    document.getElementById("studyModeFlash").addEventListener("click", function () {
      state.studyMode = "flash";
      document.getElementById("studyModeFlash").classList.add("active");
      document.getElementById("studyModeQuiz").classList.remove("active");
      document.getElementById("flashcardContainer").hidden = false;
      document.getElementById("quizContainer").hidden = true;
      renderFlashcard();
    });

    document.getElementById("studyModeQuiz").addEventListener("click", function () {
      state.studyMode = "quiz";
      document.getElementById("studyModeQuiz").classList.add("active");
      document.getElementById("studyModeFlash").classList.remove("active");
      document.getElementById("flashcardContainer").hidden = true;
      document.getElementById("quizContainer").hidden = false;
      nextQuizQuestion();
    });

    document.getElementById("studyCatSelect").addEventListener("change", function (e) {
      state.studyCat = e.target.value;
      state.flashIdx = 0;
      state.flashFlipped = false;
      if (state.studyMode === "flash") renderFlashcard();
      else nextQuizQuestion();
    });

    // Theme & Settings Modal
    document.getElementById("themeToggleBtn").addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(cur);
    });

    document.getElementById("openAiSettingsBtn").addEventListener("click", openSettingsModal);
    document.getElementById("closeModalBtn").addEventListener("click", closeSettingsModal);
    document.getElementById("settingsModal").addEventListener("click", function (e) {
      if (e.target.id === "settingsModal") closeSettingsModal();
    });

    // Zoom Lightbox cho ảnh chụp thực tế
    var zoomModal = document.getElementById("imgZoomModal");
    document.getElementById("closeZoomBtn").addEventListener("click", function () {
      zoomModal.classList.remove("open");
    });
    zoomModal.addEventListener("click", function (e) {
      if (e.target.id === "imgZoomModal") zoomModal.classList.remove("open");
    });
    document.body.addEventListener("click", function (e) {
      var pane = e.target.closest(".wiki-photo-pane");
      if (pane && !pane.hidden) {
        var frame = pane.querySelector(".wiki-img-frame");
        var src = frame && frame.getAttribute("data-zoom-src");
        if (src) {
          document.getElementById("zoomImgEl").src = src;
          document.getElementById("zoomImgTitle").textContent = frame.getAttribute("data-zoom-title") || "Hình ảnh thực tế";
          zoomModal.classList.add("open");
        }
      }
    });

    document.getElementById("saveKeyBtn").addEventListener("click", function () {
      window.TeleLexGemini.setApiKey(document.getElementById("apiKeyInput").value);
      window.TeleLexGemini.setModel(document.getElementById("modelSelect").value);
      updateTokenBadges();
      closeSettingsModal();
      showToast("Đã lưu cấu hình Gemini AI trên trình duyệt!");
    });

    document.getElementById("clearKeyBtn").addEventListener("click", function () {
      window.TeleLexGemini.setApiKey("");
      document.getElementById("apiKeyInput").value = "";
      updateTokenBadges();
      showToast("Đã xóa Gemini API Key khỏi trình duyệt.");
    });

    // Khởi tạo sẵn 1 đoạn mẫu ở tab Dịch thuật để mở sang thấy ngay sự trực quan
    document.getElementById("transInput").value = SAMPLE_SNIPPETS["5g"];
    runOfflineScan();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
