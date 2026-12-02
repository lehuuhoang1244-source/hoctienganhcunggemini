/**
 * TeleLex - Dịch vụ Gemini AI Siêu Tiết Kiệm Token (Tuỳ chọn BYOK - Không lưu cứng API Key trên GitHub)
 * - Ưu tiên 1: Kho 525+ thuật ngữ Offline (0 token)
 * - Ưu tiên 2: Bộ đệm LocalStorage Cache (0 token)
 * - Ưu tiên 3: Gemini Flash Lite / Flash với JSON gọn + tắt thinking dư thừa (~80–120 token/từ mới)
 */
(function () {
  var STORAGE_KEY_API = "telelex_gemini_api_key";
  var STORAGE_MODEL = "telelex_gemini_model";
  var STORAGE_CACHE = "telelex_ai_cache_v1";
  var STORAGE_STATS = "telelex_token_stats_v1";
  var STORAGE_CUSTOM_TERMS = "telelex_custom_terms_v1";

  var VALID_VIS_TYPES = [
    "resistor", "capacitor", "inductor", "diode", "transistor", "opamp",
    "circuit", "power_conv", "filter", "oscillator", "logic_gate", "flipflop",
    "fpga_ic", "mcu_board", "serial_bus", "pwm_clock", "sine_wave", "adc_sampling",
    "fft_spectrum", "dsp_block", "modulation", "constellation", "ofdm_mux", "coding_ber",
    "antenna", "beamforming", "rf_line", "rf_prop", "fiber_optic", "wdm_optical",
    "cell_tower", "network_osi", "iot_wireless", "sat_radar", "oscilloscope", "pcb_layout"
  ];

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function getApiKey() {
    try {
      return (localStorage.getItem(STORAGE_KEY_API) || "").trim();
    } catch (e) {
      return "";
    }
  }

  function setApiKey(key) {
    try {
      var clean = String(key || "").trim();
      if (clean) localStorage.setItem(STORAGE_KEY_API, clean);
      else localStorage.removeItem(STORAGE_KEY_API);
    } catch (e) {}
  }

  function getModel() {
    try {
      return localStorage.getItem(STORAGE_MODEL) || "gemini-2.5-flash-lite";
    } catch (e) {
      return "gemini-2.5-flash-lite";
    }
  }

  function setModel(model) {
    try {
      localStorage.setItem(STORAGE_MODEL, model || "gemini-2.5-flash-lite");
    } catch (e) {}
  }

  function getStats() {
    return loadJson(STORAGE_STATS, { usedTokens: 0, savedTokens: 0, aiCalls: 0, offlineHits: 0 });
  }

  function recordOfflineSave(estimatedSaved) {
    var st = getStats();
    st.savedTokens += estimatedSaved || 95;
    st.offlineHits += 1;
    saveJson(STORAGE_STATS, st);
    return st;
  }

  function recordAiUsage(tokens) {
    var st = getStats();
    st.usedTokens += tokens || 90;
    st.aiCalls += 1;
    saveJson(STORAGE_STATS, st);
    return st;
  }

  function loadCustomTermsIntoCorpus() {
    var customs = loadJson(STORAGE_CUSTOM_TERMS, []);
    if (!Array.isArray(customs) || !customs.length) return 0;
    var terms = window.TELELEX_TERMS || [];
    var existing = new Set(terms.map(function (t) { return t.en.toLowerCase(); }));
    var added = 0;
    for (var i = 0; i < customs.length; i++) {
      var c = customs[i];
      if (c && c.en && !existing.has(c.en.toLowerCase())) {
        c._isCustomAI = true;
        terms.push(c);
        existing.add(c.en.toLowerCase());
        added++;
      }
    }
    return added;
  }

  function saveCustomTerm(termObj) {
    var customs = loadJson(STORAGE_CUSTOM_TERMS, []);
    var exists = customs.some(function (t) {
      return t.en.toLowerCase() === termObj.en.toLowerCase();
    });
    if (!exists) {
      customs.unshift(termObj);
      if (customs.length > 150) customs = customs.slice(0, 150);
      saveJson(STORAGE_CUSTOM_TERMS, customs);
    }
  }

  async function callGeminiCompact(promptText, maxTokens, expectJson) {
    var apiKey = getApiKey();
    if (!apiKey) {
      throw new Error("NO_API_KEY");
    }
    var model = getModel();
    var url =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) +
      ":generateContent?key=" +
      encodeURIComponent(apiKey);

    var genConfig = {
      temperature: 0.2,
      maxOutputTokens: maxTokens || 220
    };
    if (expectJson) {
      genConfig.responseMimeType = "application/json";
    }
    if (model.indexOf("2.5") !== -1) {
      genConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    var body = {
      contents: [{ role: "user", parts: [{ text: promptText }] }],
      generationConfig: genConfig
    };

    var res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!res.ok && genConfig.thinkingConfig) {
      delete body.generationConfig.thinkingConfig;
      res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
    }

    if (!res.ok) {
      var errData = await res.json().catch(function () { return {}; });
      var msg = (errData.error && errData.error.message) || ("HTTP " + res.status);
      throw new Error(msg);
    }

    var data = await res.json();
    var text =
      (data.candidates &&
        data.candidates[0] &&
        data.candidates[0].content &&
        data.candidates[0].content.parts &&
        data.candidates[0].content.parts[0] &&
        data.candidates[0].content.parts[0].text) ||
      "";
    var totalTokens =
      (data.usageMetadata && data.usageMetadata.totalTokenCount) ||
      Math.ceil((promptText.length + text.length) / 4);
    recordAiUsage(totalTokens);
    return { text: text.trim(), tokens: totalTokens };
  }

  /**
   * Tra cứu & tạo thẻ từ mới ngoài kho 525 từ bằng prompt siêu ngắn (~80-120 token)
   */
  async function lookupNewTermWithAI(rawTerm) {
    var clean = String(rawTerm || "").trim();
    if (!clean) throw new Error("Vui lòng nhập thuật ngữ cần tra.");

    var cacheKey = "term:" + clean.toLowerCase();
    var cache = loadJson(STORAGE_CACHE, {});
    if (cache[cacheKey]) {
      recordOfflineSave(100);
      return { term: cache[cacheKey], tokens: 0, cached: true };
    }

    var prompt =
      'Giải thích thuật ngữ Điện tử-Viễn thông "' + clean.slice(0, 80) + '" siêu ngắn gọn tiết kiệm token. ' +
      'Trả về JSON: {"en":"từ chuẩn tiếng Anh","abbr":"viết tắt hoặc rỗng","ipa":"/phiên âm/","pos":"n","cat":"components|circuits|digital_fpga|embedded_mcu|dsp_signals|modulation_comm|rf_antenna|optical|telecom_networks|measurement_pcb","vi":"nghĩa tiếng Việt chuẩn","meaning":"giải thích cực dễ hiểu <=24 từ","visual":"mô tả hình dáng thực tế hoặc ký hiệu sơ đồ <=24 từ","visType":"circuit|resistor|capacitor|inductor|diode|transistor|opamp|power_conv|filter|oscillator|logic_gate|flipflop|fpga_ic|mcu_board|serial_bus|pwm_clock|sine_wave|adc_sampling|fft_spectrum|dsp_block|modulation|constellation|ofdm_mux|coding_ber|antenna|beamforming|rf_line|rf_prop|fiber_optic|wdm_optical|cell_tower|network_osi|iot_wireless|sat_radar|oscilloscope|pcb_layout","exEn":"câu ví dụ ngắn","exVi":"dịch câu ví dụ"}';

    var resp = await callGeminiCompact(prompt, 260, true);
    var parsed = JSON.parse(resp.text.replace(/^```json\s*|\s*```$/g, ""));

    var termObj = {
      en: parsed.en || clean,
      abbr: parsed.abbr || "",
      ipa: parsed.ipa || "",
      pos: parsed.pos || "n",
      cat: parsed.cat || "circuits",
      vi: parsed.vi || clean,
      meaning: parsed.meaning || "",
      visual: parsed.visual || "",
      visType: VALID_VIS_TYPES.indexOf(parsed.visType) !== -1 ? parsed.visType : "circuit",
      exEn: parsed.exEn || "",
      exVi: parsed.exVi || "",
      _isCustomAI: true
    };

    cache[cacheKey] = termObj;
    saveJson(STORAGE_CACHE, cache);
    saveCustomTerm(termObj);

    return { term: termObj, tokens: resp.tokens, cached: false };
  }

  /**
   * Dịch gọn đoạn văn kỹ thuật ĐTVT EN <-> VI
   */
  async function translatePassageWithAI(rawText) {
    var clean = String(rawText || "").trim().slice(0, 1200);
    if (!clean) throw new Error("Vui lòng nhập văn bản cần dịch.");

    var cacheKey = "tr:" + clean.toLowerCase();
    var cache = loadJson(STORAGE_CACHE, {});
    if (cache[cacheKey]) {
      recordOfflineSave(120);
      return { translation: cache[cacheKey], tokens: 0, cached: true };
    }

    var prompt =
      "Dịch chuẩn xác chuyên ngành Điện tử - Viễn thông (nếu tiếng Anh dịch sang tiếng Việt tự nhiên ngắn gọn, nếu tiếng Việt dịch sang tiếng Anh kỹ thuật chuẩn). Chỉ trả về bản dịch, không lời dẫn:\n" +
      clean;

    var resp = await callGeminiCompact(prompt, 360, false);
    cache[cacheKey] = resp.text;
    saveJson(STORAGE_CACHE, cache);

    return { translation: resp.text, tokens: resp.tokens, cached: false };
  }

  window.TeleLexGemini = {
    getApiKey: getApiKey,
    setApiKey: setApiKey,
    getModel: getModel,
    setModel: setModel,
    getStats: getStats,
    recordOfflineSave: recordOfflineSave,
    loadCustomTermsIntoCorpus: loadCustomTermsIntoCorpus,
    lookupNewTermWithAI: lookupNewTermWithAI,
    translatePassageWithAI: translatePassageWithAI
  };
})();
