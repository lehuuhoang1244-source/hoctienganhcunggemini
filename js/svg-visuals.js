/**
 * TeleLex - Bộ điều phối hình minh họa thông minh theo ĐÚNG TỪNG THUẬT NGỮ (Term-Specific SVG Dispatcher v2)
 * Định tuyến chính xác toàn bộ 525 thuật ngữ về hơn 95+ bản vẽ chuyên biệt (svg-hardware, svg-digital-dsp, svg-telecom-pcb, svg-extra)
 * kèm nhãn song ngữ riêng của đúng thuật ngữ đang chọn.
 */
(function () {
  function escXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function shortLabel(term) {
    var raw = term.abbr ? term.abbr.split("/")[0].trim() : term.en;
    if (raw.length > 22) raw = raw.slice(0, 20) + "…";
    return escXml(raw);
  }

  function shortViLabel(term) {
    var v = String(term.vi || "").split(/[(&\/]/)[0].trim();
    if (v.length > 26) v = v.slice(0, 24) + "…";
    return escXml(v);
  }

  var BASE = {
    circuit: function (c) {
      return (
        '<rect x="78" y="46" width="204" height="104" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<circle cx="78" cy="98" r="18" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<text x="78" y="103" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Vs</text>' +
        '<rect x="150" y="36" width="60" height="20" rx="4" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
        '<text x="180" y="50" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">R</text>' +
        '<rect x="272" y="74" width="20" height="48" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>' +
        '<text x="308" y="102" fill="#38bdf8" font-size="11" font-weight="700">Tải</text>' +
        '<text x="180" y="103" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Dòng điện I →</text>'
      );
    },
    power_conv: function (c) {
      return (
        '<rect x="42" y="64" width="76" height="68" rx="10" fill="#0f172a" stroke="#fb923c" stroke-width="2.4"/>' +
        '<text x="80" y="103" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">Nguồn vào</text>' +
        '<line x1="118" y1="98" x2="144" y2="98" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<rect x="144" y="58" width="72" height="80" rx="10" fill="#1e293b" stroke="' + c + '" stroke-width="2.5"/>' +
        '<text x="180" y="96" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">SMPS / Đổi nguồn</text>' +
        '<text x="180" y="114" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Đóng cắt hiệu suất cao</text>' +
        '<line x1="216" y1="98" x2="242" y2="98" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<rect x="242" y="64" width="76" height="68" rx="10" fill="#0f172a" stroke="#4ade80" stroke-width="2.4"/>' +
        '<line x1="256" y1="96" x2="304" y2="96" stroke="#4ade80" stroke-width="3"/>' +
        '<text x="280" y="118" text-anchor="middle" fill="#4ade80" font-size="10">Vout ổn định</text>'
      );
    },
    oscillator: function (c) {
      return (
        '<rect x="52" y="72" width="66" height="54" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<rect x="76" y="83" width="18" height="32" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="70" y1="83" x2="70" y2="115" stroke="#f8fafc" stroke-width="2.5"/>' +
        '<line x1="100" y1="83" x2="100" y2="115" stroke="#f8fafc" stroke-width="2.5"/>' +
        '<line x1="118" y1="99" x2="152" y2="99" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<path d="M152 99 C166 52, 180 52, 194 99 C208 146, 222 146, 236 99 C250 52, 264 52, 278 99 C292 146, 306 146, 320 99" fill="none" stroke="' + c + '" stroke-width="3"/>' +
        '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Tạo dao động chuẩn tần số ổn định</text>'
      );
    },
    pwm_clock: function (c) {
      return (
        '<path d="M44 134 H74 V58 H128 V134 H158 V58 H212 V134 H242 V58 H296 V134 H322" fill="none" stroke="' + c + '" stroke-width="3.2"/>' +
        '<polygon points="74,88 69,98 79,98" fill="#fbbf24"/>' +
        '<polygon points="158,88 153,98 163,98" fill="#fbbf24"/>' +
        '<polygon points="242,88 237,98 247,98" fill="#fbbf24"/>' +
        '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Chuỗi xung số đồng bộ mức 0 / 1</text>'
      );
    },
    sine_wave: function (c) {
      return (
        '<line x1="40" y1="100" x2="324" y2="100" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<path d="M44 100 C68 36, 104 36, 128 100 C152 164, 188 164, 212 100 C236 36, 272 36, 296 100" fill="none" stroke="' + c + '" stroke-width="3.5"/>' +
        '<line x1="86" y1="52" x2="86" y2="100" stroke="#fbbf24" stroke-width="2"/>' +
        '<text x="98" y="76" fill="#fbbf24" font-size="11" font-weight="700">Biên độ A</text>' +
        '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Sóng hình sin tuần hoàn chuẩn theo thời gian</text>'
      );
    },
    attenuation_wave: function (c) {
      return (
        '<line x1="40" y1="100" x2="320" y2="100" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<path d="M46 100 Q62 32 78 100 Q94 164 110 100 Q126 52 142 100 Q158 142 174 100 Q190 70 206 100 Q222 124 238 100 Q254 84 270 100 Q286 110 302 100" fill="none" stroke="' + c + '" stroke-width="3.2"/>' +
        '<path d="M62 40 Q180 74 304 92" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<text x="180" y="166" text-anchor="middle" fill="#f87171" font-size="11">Biên độ sóng suy giảm dần theo cự ly truyền dẫn (-dB)</text>'
      );
    },
    fft_spectrum: function (c) {
      var bars = [[74,118],[98,132],[122,48],[146,128],[170,136],[194,82],[218,134],[242,104],[266,136],[290,130]];
      var s = '<line x1="48" y1="148" x2="318" y2="148" stroke="#64748b" stroke-width="2"/>';
      for (var i = 0; i < bars.length; i++) {
        var hi = i === 2 ? "#fbbf24" : (i === 5 || i === 7 ? c : "#475569");
        s += '<rect x="' + (bars[i][0] - 7) + '" y="' + bars[i][1] + '" width="14" height="' + (148 - bars[i][1]) + '" rx="3" fill="' + hi + '"/>';
      }
      s += '<line x1="52" y1="130" x2="314" y2="130" stroke="#f87171" stroke-width="1.3" stroke-dasharray="3 3"/>';
      s += '<text x="122" y="42" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Đỉnh phổ f0</text>';
      s += '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Phân bố công suất (dBm) trên miền tần số (Hz)</text>';
      return s;
    },
    dsp_block: function (c) {
      return (
        '<text x="38" y="68" fill="#38bdf8" font-size="12" font-weight="700">x[n]</text>' +
        '<line x1="68" y1="64" x2="270" y2="64" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<rect x="116" y="48" width="38" height="32" rx="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>' +
        '<text x="135" y="68" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">z⁻¹</text>' +
        '<rect x="196" y="48" width="38" height="32" rx="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>' +
        '<text x="215" y="68" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">z⁻¹</text>' +
        '<line x1="92" y1="64" x2="180" y2="134" stroke="' + c + '" stroke-width="2"/>' +
        '<line x1="174" y1="64" x2="180" y2="134" stroke="' + c + '" stroke-width="2"/>' +
        '<line x1="256" y1="64" x2="180" y2="134" stroke="' + c + '" stroke-width="2"/>' +
        '<circle cx="180" cy="138" r="16" fill="#0f172a" stroke="#4ade80" stroke-width="2.5"/>' +
        '<text x="180" y="143" text-anchor="middle" fill="#4ade80" font-size="14" font-weight="700">Σ</text>' +
        '<line x1="196" y1="138" x2="290" y2="138" stroke="#4ade80" stroke-width="2.5"/>' +
        '<text x="312" y="142" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">y[n]</text>'
      );
    },
    constellation: function (c) {
      var pts = "";
      var coords = [-42, -14, 14, 42];
      for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 4; j++) {
          pts += '<circle cx="' + (180 + coords[i]) + '" cy="' + (96 + coords[j]) + '" r="4" fill="' + c + '"/>';
        }
      }
      return (
        '<circle cx="180" cy="96" r="60" fill="none" stroke="#334155" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<line x1="104" y1="96" x2="256" y2="96" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="180" y1="34" x2="180" y2="162" stroke="#64748b" stroke-width="2"/>' +
        pts +
        '<line x1="180" y1="96" x2="222" y2="54" stroke="#fbbf24" stroke-width="2"/>' +
        '<circle cx="222" cy="54" r="5.5" fill="#fbbf24"/>' +
        '<text x="266" y="100" fill="#cbd5e1" font-size="12" font-weight="700">I</text>' +
        '<text x="192" y="44" fill="#cbd5e1" font-size="12" font-weight="700">Q</text>'
      );
    },
    ofdm_mux: function (c) {
      var colors = ["#38bdf8", "#4ade80", "#fbbf24", "#f472b6", "#a78bfa"];
      var arcs = '<line x1="46" y1="146" x2="314" y2="146" stroke="#64748b" stroke-width="2"/>';
      for (var i = 0; i < 5; i++) {
        var cx = 104 + i * 38;
        arcs += '<path d="M' + (cx - 46) + ' 146 Q' + cx + ' 32 ' + (cx + 46) + ' 146" fill="none" stroke="' + colors[i] + '" stroke-width="2.8"/>';
      }
      arcs += '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Ghép nhiều sóng mang con trực giao / Phân kênh</text>';
      return arcs;
    },
    coding_ber: function (c) {
      return (
        '<rect x="44" y="64" width="166" height="44" rx="7" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>' +
        '<text x="127" y="91" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">DATA: 1 0 1 1 0 1</text>' +
        '<rect x="214" y="64" width="102" height="44" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>' +
        '<text x="265" y="91" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">FEC / CRC</text>' +
        '<text x="180" y="154" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">✓ Phát hiện &amp; Tự sửa lỗi bit trên đường truyền</text>'
      );
    },
    antenna: function (c) {
      return (
        '<line x1="120" y1="158" x2="120" y2="78" stroke="#cbd5e1" stroke-width="4"/>' +
        '<polygon points="94,54 146,54 120,86" fill="none" stroke="#f8fafc" stroke-width="3"/>' +
        '<path d="M158 58 A36 36 0 0 1 158 110" fill="none" stroke="' + c + '" stroke-width="2.8"/>' +
        '<path d="M182 44 A60 60 0 0 1 182 124" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-opacity="0.8"/>' +
        '<path d="M208 36 A82 82 0 0 1 208 134" fill="none" stroke="#fbbf24" stroke-width="2" stroke-opacity="0.55"/>' +
        '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Bức xạ &amp; Thu nhận sóng vô tuyến cao tần RF</text>'
      );
    },
    beamforming: function (c) {
      return (
        '<rect x="52" y="48" width="18" height="104" rx="4" fill="#1e293b" stroke="#cbd5e1" stroke-width="2"/>' +
        '<circle cx="61" cy="64" r="4" fill="#fbbf24"/><circle cx="61" cy="88" r="4" fill="#fbbf24"/>' +
        '<circle cx="61" cy="112" r="4" fill="#fbbf24"/><circle cx="61" cy="136" r="4" fill="#fbbf24"/>' +
        '<path d="M72 96 C140 52, 236 56, 286 76 C236 96, 140 100, 72 96 Z" fill="' + c + '" fill-opacity="0.28" stroke="' + c + '" stroke-width="2.8"/>' +
        '<path d="M72 106 C132 114, 212 146, 272 138 C218 116, 138 104, 72 106 Z" fill="#4ade80" fill-opacity="0.22" stroke="#4ade80" stroke-width="2.2"/>' +
        '<rect x="288" y="62" width="22" height="34" rx="4" fill="#0f172a" stroke="#f8fafc" stroke-width="2"/>' +
        '<rect x="274" y="124" width="22" height="34" rx="4" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>' +
        '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Tạo búp sóng hướng đích Beamforming &amp; Đa luồng MIMO</text>'
      );
    },
    rf_prop: function (c) {
      return (
        '<polygon points="56,152 70,72 84,152" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<circle cx="70" cy="66" r="6" fill="#fbbf24"/>' +
        '<rect x="164" y="100" width="34" height="52" fill="#1e293b" stroke="#64748b" stroke-width="2"/>' +
        '<rect x="284" y="112" width="24" height="40" rx="4" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>' +
        '<line x1="76" y1="66" x2="284" y2="120" stroke="' + c + '" stroke-width="2.8"/>' +
        '<polyline points="76,70 164,112 284,132" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<line x1="40" y1="152" x2="324" y2="152" stroke="#475569" stroke-width="2"/>' +
        '<text x="184" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Lan truyền sóng vô tuyến: Tia thẳng &amp; Phản xạ đa đường</text>'
      );
    },
    fiber_optic: function (c) {
      return (
        '<rect x="44" y="60" width="272" height="78" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="2"/>' +
        '<rect x="44" y="78" width="272" height="42" fill="#0f172a" stroke="' + c + '" stroke-width="2"/>' +
        '<polyline points="36,110 94,80 158,118 222,80 286,118 326,92" fill="none" stroke="#fbbf24" stroke-width="3.2"/>' +
        '<text x="92" y="72" fill="#94a3b8" font-size="10">Cladding (n2)</text>' +
        '<text x="242" y="103" fill="' + c + '" font-size="11" font-weight="700">Core (n1 &gt; n2)</text>' +
        '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Phản xạ toàn phần xung Laser trong lõi sợi cáp quang</text>'
      );
    },
    wdm_optical: function (c) {
      return (
        '<line x1="46" y1="68" x2="116" y2="98" stroke="#ef4444" stroke-width="3"/>' +
        '<line x1="46" y1="98" x2="116" y2="98" stroke="#4ade80" stroke-width="3"/>' +
        '<line x1="46" y1="128" x2="116" y2="98" stroke="#38bdf8" stroke-width="3"/>' +
        '<polygon points="116,74 142,86 142,110 116,122" fill="#1e293b" stroke="#f8fafc" stroke-width="2"/>' +
        '<line x1="142" y1="98" x2="222" y2="98" stroke="#fbbf24" stroke-width="5"/>' +
        '<polygon points="248,74 222,86 222,110 248,122" fill="#1e293b" stroke="#f8fafc" stroke-width="2"/>' +
        '<line x1="248" y1="98" x2="314" y2="68" stroke="#ef4444" stroke-width="3"/>' +
        '<line x1="248" y1="98" x2="314" y2="98" stroke="#4ade80" stroke-width="3"/>' +
        '<line x1="248" y1="98" x2="314" y2="128" stroke="#38bdf8" stroke-width="3"/>' +
        '<text x="182" y="84" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">λ1 + λ2 + λ3</text>' +
        '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Ghép nhiều bước sóng ánh sáng WDM trên 1 sợi quang</text>'
      );
    },
    cell_tower: function (c) {
      return (
        '<polygon points="115,46 152,67 152,110 115,131 78,110 78,67" fill="' + c + '" fill-opacity="0.14" stroke="' + c + '" stroke-width="2"/>' +
        '<polygon points="189,67 226,88 226,131 189,152 152,131 152,88" fill="#4ade80" fill-opacity="0.14" stroke="#4ade80" stroke-width="2"/>' +
        '<polygon points="263,46 300,67 300,110 263,131 226,110 226,67" fill="#fbbf24" fill-opacity="0.14" stroke="#fbbf24" stroke-width="2"/>' +
        '<polygon points="109,108 115,74 121,108" fill="#f8fafc"/>' +
        '<polygon points="183,128 189,94 195,128" fill="#f8fafc"/>' +
        '<polygon points="257,108 263,74 269,108" fill="#f8fafc"/>' +
        '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Mạng di động tổ ong (BTS / eNodeB / 5G gNodeB)</text>'
      );
    },
    network_osi: function (c) {
      return (
        '<rect x="44" y="78" width="58" height="44" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>' +
        '<text x="73" y="104" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">LAN</text>' +
        '<circle cx="180" cy="100" r="28" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
        '<text x="180" y="104" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">Router</text>' +
        '<rect x="256" y="78" width="62" height="44" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>' +
        '<text x="287" y="104" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Core IP</text>' +
        '<line x1="102" y1="100" x2="152" y2="100" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<line x1="208" y1="100" x2="256" y2="100" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Định tuyến gói tin IP qua hạ tầng mạng viễn thông</text>'
      );
    },
    iot_wireless: function (c) {
      return (
        '<circle cx="72" cy="64" r="16" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>' +
        '<circle cx="72" cy="134" r="16" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>' +
        '<text x="72" y="68" text-anchor="middle" fill="#4ade80" font-size="9">Node</text>' +
        '<text x="72" y="138" text-anchor="middle" fill="#fbbf24" font-size="9">Sensor</text>' +
        '<rect x="154" y="78" width="58" height="44" rx="8" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
        '<text x="183" y="104" text-anchor="middle" fill="' + c + '" font-size="10" font-weight="700">Gateway</text>' +
        '<ellipse cx="284" cy="100" rx="32" ry="22" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>' +
        '<text x="284" y="104" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Cloud</text>' +
        '<line x1="88" y1="70" x2="154" y2="92" stroke="#4ade80" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="88" y1="128" x2="154" y2="108" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="212" y1="100" x2="252" y2="100" stroke="#38bdf8" stroke-width="2.5"/>'
      );
    },
    sat_radar: function (c) {
      return (
        '<rect x="164" y="42" width="32" height="20" rx="4" fill="#1e293b" stroke="#f8fafc" stroke-width="2"/>' +
        '<rect x="128" y="46" width="32" height="12" fill="#38bdf8" fill-opacity="0.5" stroke="#38bdf8"/>' +
        '<rect x="200" y="46" width="32" height="12" fill="#38bdf8" fill-opacity="0.5" stroke="#38bdf8"/>' +
        '<path d="M68 148 Q84 122 106 138" fill="none" stroke="#cbd5e1" stroke-width="3"/>' +
        '<line x1="86" y1="136" x2="86" y2="158" stroke="#cbd5e1" stroke-width="3"/>' +
        '<line x1="92" y1="128" x2="172" y2="64" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5 3"/>' +
        '<line x1="188" y1="64" x2="276" y2="138" stroke="' + c + '" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<circle cx="282" cy="144" r="10" fill="none" stroke="#4ade80" stroke-width="2.2"/>' +
        '<text x="118" y="96" fill="#fbbf24" font-size="10">Uplink ↑</text>' +
        '<text x="246" y="96" fill="' + c + '" font-size="10">Downlink ↓</text>'
      );
    },
    oscilloscope: function (c) {
      return (
        '<rect x="54" y="40" width="252" height="120" rx="12" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<rect x="70" y="54" width="168" height="92" rx="6" fill="#042f2e" stroke="' + c + '" stroke-width="1.8"/>' +
        '<line x1="70" y1="100" x2="238" y2="100" stroke="#115e59" stroke-width="1"/>' +
        '<line x1="154" y1="54" x2="154" y2="146" stroke="#115e59" stroke-width="1"/>' +
        '<path d="M76 100 C94 64, 114 64, 132 100 C150 136, 170 136, 188 100 C206 64, 220 64, 232 100" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
        '<circle cx="268" cy="76" r="11" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>' +
        '<circle cx="268" cy="112" r="11" fill="#1e293b" stroke="#4ade80" stroke-width="2"/>' +
        '<text x="268" y="142" text-anchor="middle" fill="#cbd5e1" font-size="9">CH1 / CH2</text>'
      );
    },
    pcb_layout: function (c) {
      return (
        '<rect x="52" y="42" width="256" height="114" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2.5"/>' +
        '<polyline points="74,68 122,68 144,90 218,90 242,66 286,66" fill="none" stroke="#fbbf24" stroke-width="3.2"/>' +
        '<polyline points="74,130 132,130 154,112 226,112 248,132 286,132" fill="none" stroke="#fbbf24" stroke-width="3.2"/>' +
        '<circle cx="74" cy="68" r="6" fill="#064e3b" stroke="#fbbf24" stroke-width="3"/>' +
        '<circle cx="286" cy="66" r="6" fill="#064e3b" stroke="#fbbf24" stroke-width="3"/>' +
        '<circle cx="184" cy="90" r="5.5" fill="#0f172a" stroke="#f8fafc" stroke-width="2.2"/>' +
        '<rect x="162" y="102" width="38" height="20" rx="3" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.8"/>' +
        '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Mạch in PCB: Đường đồng Trace • Pad • Lỗ xuyên Via</text>'
      );
    }
  };

  function resolveDiagramFn(term) {
    var D = window.TELELEX_DRAWINGS || {};
    var k = (term.en + " " + (term.abbr || "")).toLowerCase();

    // 1. Điện trở
    if (/potentiometer|trimpot|trimmer/.test(k)) return D.potentiometer;
    if (/thermistor|ntc|ptc/.test(k)) return D.thermistor;
    if (/photoresistor|ldr/.test(k)) return D.photoresistor;
    if (/varistor|mov/.test(k)) return D.varistor;
    if (/pull-up|pull-down/.test(k)) return D.pullup_resistor;
    if (/shunt|rsense/.test(k)) return D.shunt_resistor;

    // 2. Tụ điện & Nạp xả
    if (/time constant/.test(k)) return D.rc_time_constant;
    if (/decoupling|bypass cap/.test(k)) return D.decoupling_cap;
    if (/equivalent series resistance|\besr\b/.test(k)) return D.esr_cap;
    if (/charge pump/.test(k)) return D.charge_pump;
    if (/electric charge/.test(k)) return D.electric_charge;

    // 3. Cuộn cảm, Biến áp & Rơ-le
    if (/toroid|choke/.test(k)) return D.toroid_choke;
    if (/ferrite bead/.test(k)) return D.ferrite_bead;
    if (/transformer|induction/.test(k) && !/quarter-wave/.test(k)) return D.transformer;
    if (/\brelay\b|solenoid|reed switch/.test(k)) return D.relay;

    // 4. Đi-ốt & Bán dẫn
    if (/zener|voltage reference|tl431/.test(k)) return D.zener_diode;
    if (/schottky/.test(k)) return D.schottky_diode;
    if (/light-emitting|\bled\b|laser diode/.test(k)) return D.led_diode;
    if (/photodiode|phototransistor|\bapd\b/.test(k)) return D.photodiode;
    if (/varactor|varicap/.test(k)) return D.varactor_diode;
    if (/thyristor|\bscr\b/.test(k)) return D.scr_thyristor;
    if (/triac/.test(k)) return D.triac;
    if (/optocoupler|galvanic isolation/.test(k)) return D.optocoupler;
    if (/p-n junction|depletion|electron & hole|forward bias|reverse bias|breakdown/.test(k)) return D.pn_junction;
    if (/bridge rectifier|^rectifier$/.test(k)) return D.bridge_rectifier;
    if (/clipper|clamper|tvs diode/.test(k)) return D.clipper_clamper;

    // 5. Transistor
    if (/mosfet|drain, gate|threshold voltage|on-resistance|jfet/.test(k)) return D.mosfet_n;
    if (/igbt/.test(k)) return D.igbt;
    if (/cmos|open-drain|push-pull/.test(k)) return D.cmos_inv;
    if (/operating point|load line|biasing|saturation & cutoff/.test(k)) return D.qpoint_loadline;
    if (/current mirror|darlington|cascode/.test(k)) return D.current_mirror;

    // 6. Op-Amp & Khuếch đại
    if (/voltage follower|^buffer/.test(k)) return D.voltage_follower;
    if (/comparator/.test(k)) return D.comparator;
    if (/slew rate/.test(k)) return D.slew_rate;
    if (/low-noise amplifier|\blna\b/.test(k)) return D.lna_pa_rf;

    // 7. Mạch, Định luật & Công suất
    if (/ohm's law/.test(k)) return D.ohms_law;
    if (/kirchhoff|node, branch/.test(k)) return D.kirchhoff_law;
    if (/voltage divider|voltage drop/.test(k)) return D.voltage_divider;
    if (/wheatstone/.test(k)) return D.wheatstone_bridge;
    if (/series vs\. parallel/.test(k)) return D.series_parallel;
    if (/\bfuse\b/.test(k)) return D.fuse;
    if (/short circuit|open circuit/.test(k)) return D.short_open_circuit;
    if (/ammeter|voltmeter/.test(k)) return D.ammeter_voltmeter;
    if (/grounding/.test(k)) return D.grounding_earth;
    if (/thevenin|norton/.test(k)) return D.thevenin_norton;
    if (/low-dropout|linear voltage|7805/.test(k)) return D.ldo_7805_ic;
    if (/buck converter/.test(k)) return D.buck_conv;
    if (/boost converter/.test(k) && !/buck-boost/.test(k)) return D.boost_conv;
    if (/inverter|class-d/.test(k)) return D.inverter_dc_ac;
    if (/h-bridge/.test(k)) return D.h_bridge;
    if (/heat sink/.test(k)) return D.heatsink;
    if (/apparent power|power factor|electric power/.test(k)) return D.pfc_power_triangle;

    // 8. Bộ lọc & Dao động
    if (/high-pass/.test(k)) return D.filter_hpf;
    if (/band-pass|saw \/ baw|cavity filter/.test(k)) return D.filter_bpf;
    if (/band-stop|notch filter/.test(k)) return D.filter_notch;
    if (/low-pass|cutoff frequency|butterworth/.test(k)) return D.filter_lpf;
    if (/resonance|quality factor/.test(k)) return D.resonance_q;
    if (/reactance/.test(k)) return D.reactance_xl_xc;
    if (/bode plot/.test(k)) return D.bode_plot;
    if (/phase-locked loop|\bpll\b/.test(k)) return D.pll_loop;
    if (/mixer|superheterodyne/.test(k)) return D.rf_mixer;

    // 9. Điện tử số, FPGA & Hệ thống nhúng
    if (/look-up table|\blut\b/.test(k)) return D.lut_truth_mux;
    if (/tri-state/.test(k)) return D.tristate_buf;
    if (/ring oscillator/.test(k)) return D.ring_osc;
    if (/level shifter/.test(k)) return D.level_shifter;
    if (/and, or & not|logic gate|boolean|combinational/.test(k)) return D.gates_and_or_not;
    if (/nand, nor & xor|full adder/.test(k)) return D.gates_nand_nor_xor;
    if (/schmitt trigger/.test(k)) return D.schmitt_trigger;
    if (/^multiplexer/.test(k)) return D.mux_4to1;
    if (/demultiplexer|encoder & decoder/.test(k)) return D.demux_1to4;
    if (/arithmetic logic unit|\balu\b/.test(k)) return D.alu_block;
    if (/7-segment|binary-coded decimal/.test(k)) return D.display_7seg;
    if (/karnaugh|truth table/.test(k)) return D.kmap_truth;
    if (/shift register|pipelining|register-transfer/.test(k)) return D.shift_register;
    if (/finite state machine|mealy|moore/.test(k)) return D.fsm_state;
    if (/fifo/.test(k)) return D.fifo_queue;
    if (/ring buffer/.test(k)) return D.ring_buffer;
    if (/fpga|configurable logic|place and route|synthesis|verilog|hdl|bitstream|ip core|asic|soc|wafer|instruction set|dram|pci express/.test(k)) return D.fpga_fabric;
    if (/stepper|servo|bldc/.test(k)) return D.motors_servo;
    if (/sim \/ esim|\bimsi\b/.test(k)) return D.sim_esim_card;
    if (/direct memory access|\bdma\b/.test(k)) return D.dma_direct;
    if (/interrupt/.test(k)) return D.interrupt_flow;
    if (/watchdog/.test(k)) return D.watchdog_reset;
    if (/usb type-c|usb-pd/.test(k)) return D.usbc_connector;
    if (/handshaking/.test(k)) return D.handshake_syn_ack;
    if (/pwm|duty cycle|555 timer/.test(k)) return D.pwm_duty;
    if (/setup and hold|timing closure|critical path|propagation delay|clock skew|dead time/.test(k)) return D.setup_hold;
    if (/uart|baud rate/.test(k)) return D.uart_frame;
    if (/\bspi\b/.test(k)) return D.spi_bus;
    if (/\bi2c\b/.test(k) && !/eeprom/.test(k)) return D.i2c_bus;
    if (/can bus|rs-485|twisted-pair/.test(k)) return D.can_rs485;

    // 10. Tín hiệu, DSP, Điều chế & Mã hóa
    if (/root mean square|\brms\b/.test(k)) return D.rms_vs_peak;
    if (/ripple voltage/.test(k)) return D.ripple_dc;
    if (/standing wave/.test(k)) return D.standing_wave_rf;
    if (/carrier wave/.test(k)) return BASE.sine_wave;
    if (/sine, square, triangle|waveform & pulse|function generator/.test(k)) return D.four_waveforms;
    if (/three-phase/.test(k)) return D.three_phase_ac;
    if (/attenuation|^amplify, attenuate/.test(k)) return BASE.attenuation_wave;
    if (/aliasing/.test(k)) return D.nyquist_aliasing;
    if (/sampling|nyquist|quantization|adc|dac|oversampling|decimation|sample and hold|direct digital synthesis|pulse-code/.test(k)) return D.adc_quantize;
    if (/frequency modulation|\bfm\b|\bfsk\b/.test(k)) return D.mod_fm;
    if (/amplitude modulation|\bam\b|envelope|modulation & demodulation|modem/.test(k)) return D.mod_am;
    if (/phase-shift keying|bpsk|qpsk|costas|phasor/.test(k)) return D.psk_constellation;
    if (/eye diagram/.test(k)) return D.eye_diagram;
    if (/viterbi|trellis|convolutional/.test(k)) return D.viterbi_trellis;
    if (/packet, frame|payload|header/.test(k)) return D.packet_frame;
    if (/bit, nibble|msb & lsb|hexadecimal|bitmask|two's complement|gray code|endianness/.test(k)) return D.bit_byte_msb;

    // 11. Anten, RF & Cáp quang
    if (/horn, helical/.test(k)) return D.horn_helical_ant;
    if (/dipole|monopole|balun/.test(k)) return D.dipole_antenna;
    if (/yagi|log-periodic/.test(k)) return D.yagi_antenna;
    if (/patch antenna|microstrip|stub matching/.test(k)) return D.patch_antenna;
    if (/parabolic|\blnb\b|directivity|azimuth/.test(k)) return D.parabolic_dish;
    if (/omnidirectional|isotropic/.test(k)) return D.omni_antenna;
    if (/electric & magnetic|maxwell|poynting|polarization/.test(k)) return D.em_wave_fields;
    if (/smith chart|impedance matching|vswr|maximum power|characteristic impedance|insertion loss/.test(k)) return D.smith_chart_full;
    if (/coaxial|waveguide|skin effect|conductor & insulator|attenuator|wilkinson/.test(k)) return D.coax_vs_waveguide;
    if (/duplexer|circulator/.test(k)) return D.circulator_3port;
    if (/fresnel|line of sight/.test(k)) return D.fresnel_los;
    if (/doppler/.test(k) && !/radar/.test(k)) return D.doppler_car;
    if (/optical windows/.test(k)) return D.optical_windows_curve;
    if (/single-mode|step-index|graded-index/.test(k)) return D.smf_vs_mmf;
    if (/optical transceiver|\bsfp\b/.test(k)) return D.sfp_module;
    if (/passive optical|gpon|ftth|optical splitter/.test(k)) return D.gpon_ftth_tree;

    // 12. Mạng 5G, Thiết bị đo & PCB
    if (/network slicing/.test(k)) return D.network_slicing_5g;
    if (/vlan, vpn|ipsec/.test(k)) return D.vpn_tunnel_sec;
    if (/19-inch server rack/.test(k)) return D.server_rack_42u;
    if (/osi 7-layer|tcp vs\. udp/.test(k)) return D.osi_7layers;
    if (/embb|4g lte & 5g/.test(k)) return D.triangle_5g;
    if (/handover/.test(k)) return D.handover_car;
    if (/network switch|ethernet/.test(k)) return D.switch_24port;
    if (/firewall|tls \/ ssl/.test(k)) return D.firewall_shield;
    if (/radar/.test(k)) return D.radar_ppi;
    if (/gnss|gps/.test(k)) return D.gnss_trilat;
    if (/lcr meter/.test(k)) return D.lcr_meter_inst;
    if (/optical power meter/.test(k)) return D.opm_optical_meter;
    if (/multimeter/.test(k)) return D.multimeter_dmm;
    if (/bench power supply|uninterruptible/.test(k)) return D.bench_psu;
    if (/otdr|fusion splicing/.test(k)) return D.otdr_trace;
    if (/overshoot|ringing/.test(k)) return D.overshoot_ringing;
    if (/breadboard/.test(k)) return D.breadboard_proto;
    if (/smd \/ smt|through-hole|dip switch|terminal block/.test(k)) return D.smd_vs_tht;
    if (/\bbga\b|qfn/.test(k)) return D.bga_balls;
    if (/differential pair|signal integrity|crosstalk/.test(k)) return D.diff_pair_usb;
    if (/reflow/.test(k)) return D.reflow_temp_curve;
    if (/soldering|rework/.test(k)) return D.soldering_iron;
    if (/thermal relief|copper pour/.test(k)) return D.thermal_relief;
    if (/emc, emi|shielding/.test(k)) return D.emc_shield_esd;

    var fallbackMap = {
      resistor: D.resistor_fixed,
      capacitor: D.capacitor_elec,
      inductor: D.inductor_coil,
      diode: D.diode_pn,
      transistor: D.bjt_npn,
      opamp: D.opamp_inv,
      filter: D.filter_lpf,
      logic_gate: D.gates_and_or_not,
      flipflop: D.d_flipflop,
      fpga_ic: D.fpga_fabric,
      mcu_board: D.mcu_arch,
      serial_bus: D.spi_bus,
      adc_sampling: D.adc_quantize,
      modulation: D.mod_am,
      rf_line: D.smith_chart_full
    };
    return fallbackMap[term.visType] || BASE[term.visType] || BASE.circuit;
  }

  var svgCounter = 0;

  window.renderTermSVG = function (term, categoryColor, maskLabel) {
    var accent = categoryColor || "#38bdf8";
    var fn = resolveDiagramFn(term);
    var badge = maskLabel ? "??? • ĐOÁN TỪ" : shortLabel(term);
    var viTag = maskLabel ? "Quan sát hình &amp; chọn đáp án" : (term.vi ? shortViLabel(term) : "");
    var patId = "gridPat_" + (++svgCounter);
    return (
      '<svg class="term-svg" viewBox="0 0 360 186" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minh họa kỹ thuật">' +
      '<defs>' +
      '<pattern id="' + patId + '" width="18" height="18" patternUnits="userSpaceOnUse">' +
      '<path d="M 18 0 L 0 0 0 18" fill="none" stroke="#1e293b" stroke-width="0.8"/>' +
      '</pattern>' +
      '</defs>' +
      '<rect width="360" height="186" rx="14" fill="#080e1a"/>' +
      '<rect width="360" height="186" rx="14" fill="url(#' + patId + ')" opacity="0.85"/>' +
      '<rect x="8" y="8" width="152" height="21" rx="6" fill="#0f172a" fill-opacity="0.92" stroke="' + accent + '" stroke-opacity="0.45"/>' +
      '<text x="16" y="22" fill="' + accent + '" font-family="monospace" font-size="10" font-weight="700">' + badge + '</text>' +
      (viTag
        ? '<rect x="172" y="8" width="180" height="21" rx="6" fill="#0f172a" fill-opacity="0.85" stroke="#334155"/>' +
          '<text x="262" y="22" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="600">' + viTag + '</text>'
        : '') +
      fn(accent) +
      '</svg>'
    );
  };

  window.resolveTermDiagramName = function (term) {
    var fn = resolveDiagramFn(term);
    var D = window.TELELEX_DRAWINGS || {};
    for (var name in D) {
      if (D[name] === fn) return "D." + name;
    }
    for (var b in BASE) {
      if (BASE[b] === fn) return "BASE." + b;
    }
    return "unknown";
  };
})();
