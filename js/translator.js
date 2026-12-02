/**
 * TeleLex - Bộ chỉ mục tìm kiếm không dấu & Dịch thuật / Quét thuật ngữ song ngữ EN ↔ VI (0 Token Offline)
 */
(function () {
  function normalizeVi(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9+#.\-/ ]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var INDEX_READY = false;
  var PHRASE_MAP = new Map();     // lowercase English phrase -> term index
  var VI_MAP = new Map();         // unaccented Vietnamese phrase -> term index
  var VI_ACCENT_MAP = new Map();  // accented lowercase Vietnamese phrase -> term index
  var SORTED_PHRASES = [];
  var SORTED_VI_PHRASES = [];

  function addAlias(map, key, idx) {
    var clean = key.trim().toLowerCase();
    if (!clean || clean.length < 2) return;
    var stop = {
      "in": 1, "on": 1, "at": 1, "to": 1, "or": 1, "of": 1, "vs": 1, "an": 1,
      "is": 1, "it": 1, "by": 1, "as": 1, "up": 1, "no": 1, "so": 1
    };
    if (stop[clean]) return;
    if (!map.has(clean)) {
      map.set(clean, idx);
    }
  }

  function addInflections(phrase, idx) {
    var p = phrase.trim().toLowerCase();
    if (p.length < 3 || /[^a-z -]/.test(p)) return;
    addAlias(PHRASE_MAP, p + "s", idx);
    if (p.endsWith("y") && !/[aeiou]y$/.test(p)) {
      addAlias(PHRASE_MAP, p.slice(0, -1) + "ies", idx);
    }
    if (p.endsWith("e")) {
      addAlias(PHRASE_MAP, p + "d", idx);
      addAlias(PHRASE_MAP, p.slice(0, -1) + "ing", idx);
    }
  }

  function rebuildIndex() {
    PHRASE_MAP.clear();
    VI_MAP.clear();
    VI_ACCENT_MAP.clear();
    INDEX_READY = false;
    buildIndex();
  }

  function buildIndex() {
    if (INDEX_READY) return;
    var terms = window.TELELEX_TERMS || [];
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      t._idx = i;
      t._normEn = t.en.toLowerCase();
      t._normAbbr = (t.abbr || "").toLowerCase();
      t._normVi = normalizeVi(t.vi);
      t._normMeaning = normalizeVi(t.meaning);
      t._normVisual = normalizeVi(t.visual);
      t._firstLetter = (t.en.match(/[A-Za-z]/) || ["#"])[0].toUpperCase();

      var baseEn = t.en.replace(/\([^)]*\)/g, "").trim();
      addAlias(PHRASE_MAP, t.en, i);
      addAlias(PHRASE_MAP, baseEn, i);
      addInflections(baseEn, i);

      var subParts = baseEn.split(/\s*(?:&|\/|,|\bvs\.?\b|:)\s*/i);
      for (var s = 0; s < subParts.length; s++) {
        var sp = subParts[s].trim();
        if (sp.length >= 3) {
          addAlias(PHRASE_MAP, sp, i);
          addInflections(sp, i);
        }
      }

      if (t.abbr) {
        var abbrCleaned = t.abbr.replace(/\([^)]*\)/g, " ");
        var abbrParts = abbrCleaned.split(/\s*(?:\/|,|&|\bvs\.?\b|↔|→)\s*/i);
        for (var a = 0; a < abbrParts.length; a++) {
          var ap = abbrParts[a].trim();
          if (ap.length >= 2 && ap.length <= 18 && !/[=≥]/.test(ap)) {
            addAlias(PHRASE_MAP, ap, i);
          }
        }
      }

      var cleanVi = t.vi.replace(/\([^)]*\)/g, "");
      var viParts = cleanVi.split(/\s*(?:&|\/|,|:)\s*/);
      for (var v = 0; v < viParts.length; v++) {
        var rawViPart = viParts[v].trim().toLowerCase();
        var vp = normalizeVi(rawViPart);
        if (vp.length >= 4 && !VI_MAP.has(vp)) {
          VI_MAP.set(vp, i);
        }
        if (rawViPart.length >= 5 && rawViPart.indexOf(" ") !== -1 && !VI_ACCENT_MAP.has(rawViPart)) {
          VI_ACCENT_MAP.set(rawViPart, i);
        }
      }
    }

    SORTED_PHRASES = Array.from(PHRASE_MAP.keys()).sort(function (a, b) {
      return b.length - a.length;
    });
    SORTED_VI_PHRASES = Array.from(VI_ACCENT_MAP.keys()).sort(function (a, b) {
      return b.length - a.length;
    });
    INDEX_READY = true;
  }

  function searchTerms(opts) {
    buildIndex();
    var terms = window.TELELEX_TERMS || [];
    var rawQ = (opts.query || "").trim();
    var qLow = rawQ.toLowerCase();
    var qNorm = normalizeVi(rawQ);
    var cat = opts.category || "all";
    var letter = opts.letter || "ALL";
    var mode = opts.mode || "all";
    var savedSet = opts.savedSet || new Set();
    var masteredSet = opts.masteredSet || new Set();

    var results = [];
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      if (cat !== "all" && t.cat !== cat) continue;
      if (letter !== "ALL" && t._firstLetter !== letter) continue;
      if (mode === "saved" && !savedSet.has(t.en)) continue;
      if (mode === "mastered" && !masteredSet.has(t.en)) continue;

      if (!rawQ) {
        results.push({ term: t, score: 1 });
        continue;
      }

      var score = 0;
      if (t._normEn === qLow || t._normAbbr === qLow) score = 120;
      else if (t._normAbbr && t._normAbbr.split(/[\/,\s]+/).indexOf(qLow) !== -1) score = 110;
      else if (t._normEn.indexOf(qLow) === 0) score = 95;
      else if (t._normEn.indexOf(qLow) !== -1) score = 80;
      else if (t._normAbbr.indexOf(qLow) !== -1) score = 75;
      else if (qNorm && t._normVi === qNorm) score = 96;
      else if (qNorm && t._normVi.indexOf(qNorm) !== -1) score = 74;
      else if (qNorm && t._normMeaning.indexOf(qNorm) !== -1) score = 45;
      else if (qNorm && t._normVisual.indexOf(qNorm) !== -1) score = 35;

      if (score > 0) {
        results.push({ term: t, score: score });
      }
    }

    if (rawQ) {
      results.sort(function (a, b) {
        return b.score - a.score || a.term.en.localeCompare(b.term.en);
      });
    }
    return results.map(function (r) { return r.term; });
  }

  function isWordChar(ch) {
    if (!ch) return false;
    return /[\p{L}\p{N}]/u.test(ch);
  }

  /**
   * Quét văn bản song ngữ EN ↔ VI, đánh dấu thuật ngữ ĐTVT không chồng lấn
   */
  function analyzeTechnicalText(rawText) {
    buildIndex();
    var text = String(rawText || "");
    if (!text.trim()) {
      return { annotatedHtml: "", matchedTerms: [], directMatch: null, directDirection: "en2vi", totalHits: 0 };
    }

    var terms = window.TELELEX_TERMS || [];
    var cleanTrim = text.trim();
    var directDirection = "en2vi";
    var directIdx = PHRASE_MAP.get(cleanTrim.toLowerCase());
    if (directIdx === undefined) {
      directIdx = VI_MAP.get(normalizeVi(cleanTrim));
      if (directIdx !== undefined) directDirection = "vi2en";
    }
    var directMatch = directIdx !== undefined ? terms[directIdx] : null;

    var lower = text.toLowerCase();
    var occupied = new Uint8Array(text.length);
    var spans = [];

    // 1. Quét cụm tiếng Việt chuyên ngành (dài nhất trước)
    for (var v = 0; v < SORTED_VI_PHRASES.length; v++) {
      var vPhrase = SORTED_VI_PHRASES[v];
      var vPos = 0;
      while (vPos < lower.length) {
        var vFound = lower.indexOf(vPhrase, vPos);
        if (vFound === -1) break;
        var vEnd = vFound + vPhrase.length;
        var vBeforeOk = vFound === 0 || !isWordChar(lower[vFound - 1]);
        var vAfterOk = vEnd === lower.length || !isWordChar(lower[vEnd]);
        if (vBeforeOk && vAfterOk) {
          var vFree = true;
          for (var vk = vFound; vk < vEnd; vk++) {
            if (occupied[vk]) { vFree = false; break; }
          }
          if (vFree) {
            for (var vm = vFound; vm < vEnd; vm++) occupied[vm] = 1;
            spans.push({ start: vFound, end: vEnd, idx: VI_ACCENT_MAP.get(vPhrase), lang: "vi" });
          }
        }
        vPos = vFound + 1;
      }
    }

    // 2. Quét cụm tiếng Anh & từ viết tắt chuyên ngành (dài nhất trước)
    for (var p = 0; p < SORTED_PHRASES.length; p++) {
      var phrase = SORTED_PHRASES[p];
      if (phrase.length < 3 && phrase !== "rf" && phrase !== "ac" && phrase !== "dc" && phrase !== "ic" && phrase !== "ip") {
        continue;
      }
      var startPos = 0;
      while (startPos < lower.length) {
        var foundAt = lower.indexOf(phrase, startPos);
        if (foundAt === -1) break;
        var endAt = foundAt + phrase.length;
        var beforeOk = foundAt === 0 || !isWordChar(lower[foundAt - 1]);
        var afterOk = endAt === lower.length || !isWordChar(lower[endAt]);
        if (beforeOk && afterOk) {
          var free = true;
          for (var k = foundAt; k < endAt; k++) {
            if (occupied[k]) { free = false; break; }
          }
          if (free) {
            for (var m = foundAt; m < endAt; m++) occupied[m] = 1;
            spans.push({ start: foundAt, end: endAt, idx: PHRASE_MAP.get(phrase), lang: "en" });
          }
        }
        startPos = foundAt + 1;
      }
    }

    spans.sort(function (a, b) { return a.start - b.start; });

    var htmlParts = [];
    var cursor = 0;
    var seenIdx = new Set();
    var matchedTerms = [];

    for (var s = 0; s < spans.length; s++) {
      var sp = spans[s];
      if (sp.start > cursor) {
        htmlParts.push(escapeHtml(text.slice(cursor, sp.start)));
      }
      var matchedStr = escapeHtml(text.slice(sp.start, sp.end));
      var termObj = terms[sp.idx];
      var gloss = sp.lang === "vi"
        ? termObj.en
        : termObj.vi.split("(")[0].trim();
      htmlParts.push(
        '<button type="button" class="term-highlight" data-term-idx="' +
          sp.idx +
          '" title="' +
          escapeHtml(termObj.en + " — " + termObj.vi + " (Click xem hình & nghĩa)") +
          '">' +
          matchedStr +
          '<span class="inline-vi">(' + escapeHtml(gloss) + ')</span>' +
        '</button>'
      );
      if (!seenIdx.has(sp.idx)) {
        seenIdx.add(sp.idx);
        matchedTerms.push(termObj);
      }
      cursor = sp.end;
    }
    if (cursor < text.length) {
      htmlParts.push(escapeHtml(text.slice(cursor)));
    }

    if (!matchedTerms.length && directMatch) {
      matchedTerms.push(directMatch);
    }

    return {
      annotatedHtml: htmlParts.join("").replace(/\n/g, "<br>"),
      matchedTerms: matchedTerms,
      directMatch: directMatch,
      directDirection: directDirection,
      totalHits: spans.length
    };
  }

  window.TeleLexTranslator = {
    normalizeVi: normalizeVi,
    escapeHtml: escapeHtml,
    buildIndex: buildIndex,
    rebuildIndex: rebuildIndex,
    searchTerms: searchTerms,
    analyzeTechnicalText: analyzeTechnicalText,
    getIndexedKeywordCount: function () {
      buildIndex();
      return PHRASE_MAP.size + VI_MAP.size;
    }
  };
})();
