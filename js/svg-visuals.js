/**
 * TeleLex - Bộ dựng 36 sơ đồ minh họa kỹ thuật SVG động (0 Token, sắc nét mọi độ phân giải)
 * Tự động vẽ ký hiệu nguyên lý, hình dáng linh kiện, dạng sóng hoặc sơ đồ mạng theo từng visType.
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

  var DRAWINGS = {
    resistor: function (c) {
      return (
        '<line x1="35" y1="72" x2="95" y2="72" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="265" y1="72" x2="325" y2="72" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="95" y="50" width="170" height="44" rx="14" fill="#d6b88d" stroke="#f8fafc" stroke-width="1.5"/>' +
        '<rect x="122" y="50" width="14" height="44" fill="#ef4444"/>' +
        '<rect x="152" y="50" width="14" height="44" fill="#a855f7"/>' +
        '<rect x="182" y="50" width="14" height="44" fill="#f97316"/>' +
        '<rect x="228" y="50" width="11" height="44" fill="#eab308"/>' +
        '<path d="M55 148 H108 L120 130 L138 166 L156 130 L174 166 L192 130 L210 166 L228 130 L240 148 H305" fill="none" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<text x="180" y="122" text-anchor="middle" fill="#94a3b8" font-size="11">Ký hiệu mạch R (Ω)</text>'
      );
    },
    capacitor: function (c) {
      return (
        '<rect x="65" y="42" width="66" height="86" rx="10" fill="#1e3a8a" stroke="' + c + '" stroke-width="2"/>' +
        '<rect x="115" y="42" width="16" height="86" rx="4" fill="#cbd5e1"/>' +
        '<text x="123" y="90" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="14">−</text>' +
        '<line x1="84" y1="128" x2="84" y2="168" stroke="#94a3b8" stroke-width="3.5"/>' +
        '<line x1="112" y1="128" x2="112" y2="156" stroke="#94a3b8" stroke-width="3.5"/>' +
        '<line x1="190" y1="100" x2="236" y2="100" stroke="#e2e8f0" stroke-width="2.5"/>' +
        '<line x1="236" y1="64" x2="236" y2="136" stroke="' + c + '" stroke-width="4"/>' +
        '<line x1="254" y1="64" x2="254" y2="136" stroke="' + c + '" stroke-width="4"/>' +
        '<line x1="254" y1="100" x2="305" y2="100" stroke="#e2e8f0" stroke-width="2.5"/>' +
        '<text x="223" y="75" fill="#38bdf8" font-size="14" font-weight="700">+</text>' +
        '<text x="264" y="75" fill="#f87171" font-size="14" font-weight="700">−</text>' +
        '<text x="245" y="160" text-anchor="middle" fill="#94a3b8" font-size="11">Điện trường Q = C·V</text>'
      );
    },
    inductor: function (c) {
      return (
        '<ellipse cx="180" cy="78" rx="95" ry="34" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<ellipse cx="180" cy="118" rx="95" ry="34" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<path d="M42 98 H88 C88 62, 124 62, 124 98 C124 62, 160 62, 160 98 C160 62, 196 62, 196 98 C196 62, 232 62, 232 98 C232 62, 268 62, 268 98 H318" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="92" y1="56" x2="268" y2="56" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Từ trường cuộn dây L (Henry) • V = L·di/dt</text>'
      );
    },
    diode: function (c) {
      return (
        '<line x1="50" y1="98" x2="148" y2="98" stroke="#cbd5e1" stroke-width="3"/>' +
        '<polygon points="148,64 148,132 214,98" fill="' + c + '" fill-opacity="0.28" stroke="' + c + '" stroke-width="3"/>' +
        '<line x1="216" y1="62" x2="216" y2="134" stroke="#f8fafc" stroke-width="4.5"/>' +
        '<line x1="216" y1="98" x2="310" y2="98" stroke="#cbd5e1" stroke-width="3"/>' +
        '<path d="M188 56 L212 36 M204 36 H212 V44" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
        '<path d="M206 62 L230 42 M222 42 H230 V50" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
        '<text x="95" y="86" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="600">Anode (+)</text>' +
        '<text x="268" y="86" text-anchor="middle" fill="#f87171" font-size="12" font-weight="600">Cathode (−)</text>' +
        '<text x="180" y="165" text-anchor="middle" fill="#94a3b8" font-size="11">Dẫn dòng 1 chiều P → N</text>'
      );
    },
    transistor: function (c) {
      return (
        '<circle cx="186" cy="98" r="48" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
        '<line x1="78" y1="98" x2="162" y2="98" stroke="#fbbf24" stroke-width="3"/>' +
        '<line x1="162" y1="68" x2="162" y2="128" stroke="#f8fafc" stroke-width="4"/>' +
        '<line x1="162" y1="82" x2="212" y2="54" stroke="' + c + '" stroke-width="3"/>' +
        '<line x1="212" y1="54" x2="212" y2="28" stroke="' + c + '" stroke-width="3"/>' +
        '<line x1="162" y1="114" x2="212" y2="142" stroke="' + c + '" stroke-width="3"/>' +
        '<line x1="212" y1="142" x2="212" y2="168" stroke="' + c + '" stroke-width="3"/>' +
        '<polygon points="208,140 194,138 201,127" fill="' + c + '"/>' +
        '<text x="98" y="86" fill="#fbbf24" font-size="12" font-weight="600">Gate / Base</text>' +
        '<text x="224" y="42" fill="#e2e8f0" font-size="12">Drain / Collector</text>' +
        '<text x="224" y="164" fill="#e2e8f0" font-size="12">Source / Emitter</text>'
      );
    },
    opamp: function (c) {
      return (
        '<polygon points="118,44 118,152 242,98" fill="#0f172a" stroke="' + c + '" stroke-width="3"/>' +
        '<line x1="52" y1="74" x2="118" y2="74" stroke="#38bdf8" stroke-width="2.5"/>' +
        '<line x1="52" y1="122" x2="118" y2="122" stroke="#f87171" stroke-width="2.5"/>' +
        '<line x1="242" y1="98" x2="318" y2="98" stroke="#4ade80" stroke-width="3"/>' +
        '<path d="M88 122 V168 H162 L168 158 L178 176 L188 158 L198 176 L204 168 H274 V98" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
        '<text x="132" y="79" fill="#38bdf8" font-size="16" font-weight="700">+</text>' +
        '<text x="132" y="127" fill="#f87171" font-size="16" font-weight="700">−</text>' +
        '<text x="292" y="84" fill="#4ade80" font-size="12" font-weight="700">Vout</text>'
      );
    },
    circuit: function (c) {
      return (
        '<rect x="78" y="46" width="204" height="106" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<circle cx="78" cy="99" r="18" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<text x="78" y="104" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Vs</text>' +
        '<rect x="150" y="36" width="60" height="20" rx="4" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
        '<text x="180" y="50" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">R1</text>' +
        '<rect x="272" y="74" width="20" height="50" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>' +
        '<text x="308" y="103" fill="#38bdf8" font-size="11" font-weight="700">RL</text>' +
        '<line x1="180" y1="152" x2="180" y2="166" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<line x1="164" y1="166" x2="196" y2="166" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<line x1="170" y1="172" x2="190" y2="172" stroke="#94a3b8" stroke-width="2"/>' +
        '<text x="180" y="104" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="600">I = V / R →</text>'
      );
    },
    power_conv: function (c) {
      return (
        '<rect x="40" y="64" width="76" height="72" rx="10" fill="#0f172a" stroke="#fb923c" stroke-width="2.5"/>' +
        '<path d="M52 100 Q64 78 76 100 T100 100" fill="none" stroke="#fb923c" stroke-width="2.5"/>' +
        '<text x="78" y="126" text-anchor="middle" fill="#cbd5e1" font-size="10">AC / Vin</text>' +
        '<polygon points="142,56 218,56 218,144 142,144" fill="#1e293b" stroke="' + c + '" stroke-width="2.5"/>' +
        '<line x1="148" y1="138" x2="212" y2="62" stroke="#94a3b8" stroke-width="2"/>' +
        '<text x="162" y="84" fill="#fbbf24" font-size="11" font-weight="700">PWM</text>' +
        '<text x="196" y="130" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">DC</text>' +
        '<line x1="116" y1="100" x2="142" y2="100" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<line x1="218" y1="100" x2="244" y2="100" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<rect x="244" y="64" width="76" height="72" rx="10" fill="#0f172a" stroke="#4ade80" stroke-width="2.5"/>' +
        '<line x1="258" y1="94" x2="306" y2="94" stroke="#4ade80" stroke-width="3"/>' +
        '<line x1="258" y1="104" x2="306" y2="104" stroke="#4ade80" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="282" y="126" text-anchor="middle" fill="#cbd5e1" font-size="10">Ổn áp Vout</text>'
      );
    },
    filter: function (c) {
      return (
        '<line x1="52" y1="154" x2="318" y2="154" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="52" y1="38" x2="52" y2="154" stroke="#64748b" stroke-width="2"/>' +
        '<path d="M52 64 H172 Q204 64 224 102 L276 150 H314" fill="none" stroke="' + c + '" stroke-width="3.5"/>' +
        '<line x1="52" y1="88" x2="205" y2="88" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<line x1="205" y1="88" x2="205" y2="154" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<circle cx="205" cy="88" r="4.5" fill="#fbbf24"/>' +
        '<text x="205" y="170" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">fc (-3 dB)</text>' +
        '<text x="115" y="56" text-anchor="middle" fill="#4ade80" font-size="11">Passband</text>' +
        '<text x="278" y="132" text-anchor="middle" fill="#f87171" font-size="11">Stopband</text>'
      );
    },
    oscillator: function (c) {
      return (
        '<rect x="52" y="72" width="66" height="56" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<rect x="76" y="84" width="18" height="32" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="70" y1="84" x2="70" y2="116" stroke="#f8fafc" stroke-width="2.5"/>' +
        '<line x1="100" y1="84" x2="100" y2="116" stroke="#f8fafc" stroke-width="2.5"/>' +
        '<text x="85" y="64" text-anchor="middle" fill="#fbbf24" font-size="10">XTAL / PLL</text>' +
        '<line x1="118" y1="100" x2="152" y2="100" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<path d="M152 100 C166 52, 180 52, 194 100 C208 148, 222 148, 236 100 C250 52, 264 52, 278 100 C292 148, 306 148, 320 100" fill="none" stroke="' + c + '" stroke-width="3"/>' +
        '<text x="236" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Dao động tần số chuẩn f0</text>'
      );
    },
    logic_gate: function (c) {
      return (
        '<line x1="56" y1="78" x2="128" y2="78" stroke="#38bdf8" stroke-width="3"/>' +
        '<line x1="56" y1="120" x2="128" y2="120" stroke="#38bdf8" stroke-width="3"/>' +
        '<path d="M128 56 H178 A44 44 0 0 1 178 142 H128 Z" fill="#0f172a" stroke="' + c + '" stroke-width="3"/>' +
        '<circle cx="229" cy="99" r="6" fill="#0f172a" stroke="' + c + '" stroke-width="3"/>' +
        '<line x1="236" y1="99" x2="306" y2="99" stroke="#4ade80" stroke-width="3"/>' +
        '<text x="44" y="82" fill="#38bdf8" font-size="13" font-weight="700">1</text>' +
        '<text x="44" y="124" fill="#38bdf8" font-size="13" font-weight="700">0</text>' +
        '<text x="314" y="104" fill="#4ade80" font-size="13" font-weight="700">1</text>' +
        '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Mạch Logic Boole (0 / 1)</text>'
      );
    },
    flipflop: function (c) {
      return (
        '<rect x="118" y="42" width="124" height="114" rx="8" fill="#0f172a" stroke="' + c + '" stroke-width="3"/>' +
        '<line x1="60" y1="72" x2="118" y2="72" stroke="#38bdf8" stroke-width="2.5"/>' +
        '<line x1="60" y1="126" x2="118" y2="126" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<polygon points="118,118 132,126 118,134" fill="none" stroke="#fbbf24" stroke-width="2.2"/>' +
        '<line x1="242" y1="72" x2="302" y2="72" stroke="#4ade80" stroke-width="2.5"/>' +
        '<line x1="242" y1="126" x2="302" y2="126" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<text x="132" y="76" fill="#38bdf8" font-size="13" font-weight="700">D</text>' +
        '<text x="138" y="130" fill="#fbbf24" font-size="11" font-weight="700">CLK</text>' +
        '<text x="220" y="76" fill="#4ade80" font-size="13" font-weight="700">Q</text>' +
        '<text x="218" y="130" fill="#94a3b8" font-size="13">Q̅</text>'
      );
    },
    fpga_ic: function (c) {
      var pins = "";
      for (var i = 0; i < 6; i++) {
        var o = 128 + i * 20;
        pins += '<line x1="' + o + '" y1="32" x2="' + o + '" y2="48" stroke="#94a3b8" stroke-width="3"/>';
        pins += '<line x1="' + o + '" y1="152" x2="' + o + '" y2="168" stroke="#94a3b8" stroke-width="3"/>';
        var v = 54 + i * 18;
        pins += '<line x1="94" y1="' + v + '" x2="110" y2="' + v + '" stroke="#94a3b8" stroke-width="3"/>';
        pins += '<line x1="250" y1="' + v + '" x2="266" y2="' + v + '" stroke="#94a3b8" stroke-width="3"/>';
      }
      return (
        pins +
        '<rect x="110" y="46" width="140" height="108" rx="8" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
        '<circle cx="124" cy="60" r="4" fill="#fbbf24"/>' +
        '<rect x="132" y="66" width="26" height="26" rx="3" fill="' + c + '" fill-opacity="0.25" stroke="' + c + '"/>' +
        '<rect x="167" y="66" width="26" height="26" rx="3" fill="#38bdf8" fill-opacity="0.22" stroke="#38bdf8"/>' +
        '<rect x="202" y="66" width="26" height="26" rx="3" fill="' + c + '" fill-opacity="0.25" stroke="' + c + '"/>' +
        '<rect x="132" y="102" width="26" height="26" rx="3" fill="#4ade80" fill-opacity="0.22" stroke="#4ade80"/>' +
        '<rect x="167" y="102" width="26" height="26" rx="3" fill="' + c + '" fill-opacity="0.25" stroke="' + c + '"/>' +
        '<rect x="202" y="102" width="26" height="26" rx="3" fill="#fbbf24" fill-opacity="0.22" stroke="#fbbf24"/>'
      );
    },
    mcu_board: function (c) {
      return (
        '<rect x="52" y="42" width="256" height="116" rx="12" fill="#064e3b" fill-opacity="0.45" stroke="' + c + '" stroke-width="2.5"/>' +
        '<rect x="132" y="64" width="96" height="72" rx="6" fill="#0f172a" stroke="#f8fafc" stroke-width="2"/>' +
        '<text x="180" y="96" text-anchor="middle" fill="' + c + '" font-size="13" font-weight="700">MCU / CPU</text>' +
        '<text x="180" y="114" text-anchor="middle" fill="#94a3b8" font-size="10">Flash • RAM • I/O</text>' +
        '<rect x="52" y="82" width="24" height="36" rx="3" fill="#cbd5e1"/>' +
        '<circle cx="96" cy="72" r="5" fill="#4ade80"/>' +
        '<circle cx="96" cy="92" r="5" fill="#fbbf24"/>' +
        '<line x1="228" y1="80" x2="290" y2="80" stroke="#38bdf8" stroke-width="2"/>' +
        '<line x1="228" y1="100" x2="290" y2="100" stroke="#fbbf24" stroke-width="2"/>' +
        '<line x1="228" y1="120" x2="290" y2="120" stroke="#4ade80" stroke-width="2"/>'
      );
    },
    serial_bus: function (c) {
      return (
        '<text x="36" y="76" fill="#fbbf24" font-size="11" font-weight="700">CLK</text>' +
        '<path d="M72 80 H92 V56 H112 V80 H132 V56 H152 V80 H172 V56 H192 V80 H212 V56 H232 V80 H252 V56 H272 V80 H312" fill="none" stroke="#fbbf24" stroke-width="2.2"/>' +
        '<text x="36" y="128" fill="' + c + '" font-size="11" font-weight="700">DATA</text>' +
        '<path d="M72 132 H96 L104 104 H144 L152 132 H188 L196 104 H268 L276 132 H312" fill="none" stroke="' + c + '" stroke-width="2.8"/>' +
        '<text x="124" y="122" text-anchor="middle" fill="#f8fafc" font-size="10">1</text>' +
        '<text x="170" y="122" text-anchor="middle" fill="#94a3b8" font-size="10">0</text>' +
        '<text x="232" y="122" text-anchor="middle" fill="#f8fafc" font-size="10">1 1</text>' +
        '<text x="190" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Khung truyền nối tiếp UART / SPI / I2C / CAN</text>'
      );
    },
    pwm_clock: function (c) {
      return (
        '<path d="M44 134 H74 V58 H128 V134 H158 V58 H212 V134 H242 V58 H296 V134 H322" fill="none" stroke="' + c + '" stroke-width="3.2"/>' +
        '<polygon points="74,88 69,98 79,98" fill="#fbbf24"/>' +
        '<polygon points="158,88 153,98 163,98" fill="#fbbf24"/>' +
        '<polygon points="242,88 237,98 247,98" fill="#fbbf24"/>' +
        '<line x1="74" y1="148" x2="158" y2="148" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<text x="116" y="166" text-anchor="middle" fill="#cbd5e1" font-size="11">Chu kỳ T • Ton / Toff</text>'
      );
    },
    sine_wave: function (c) {
      return (
        '<line x1="40" y1="100" x2="324" y2="100" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<path d="M44 100 C68 34, 104 34, 128 100 C152 166, 188 166, 212 100 C236 34, 272 34, 296 100" fill="none" stroke="' + c + '" stroke-width="3.5"/>' +
        '<line x1="86" y1="50" x2="86" y2="100" stroke="#fbbf24" stroke-width="2"/>' +
        '<text x="96" y="76" fill="#fbbf24" font-size="11" font-weight="700">A</text>' +
        '<line x1="86" y1="38" x2="254" y2="38" stroke="#38bdf8" stroke-width="1.8"/>' +
        '<text x="170" y="32" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Bước sóng λ / Chu kỳ T</text>'
      );
    },
    adc_sampling: function (c) {
      var stems = "";
      var pts = [[54,108],[82,66],[110,54],[138,78],[166,120],[194,142],[222,126],[250,82],[278,56],[306,74]];
      for (var i = 0; i < pts.length; i++) {
        stems += '<line x1="' + pts[i][0] + '" y1="148" x2="' + pts[i][0] + '" y2="' + pts[i][1] + '" stroke="#38bdf8" stroke-width="2"/>';
        stems += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="4.5" fill="#fbbf24"/>';
      }
      return (
        '<line x1="42" y1="148" x2="320" y2="148" stroke="#64748b" stroke-width="2"/>' +
        '<path d="M48 116 C82 36, 122 42, 156 108 C188 162, 224 148, 256 76 C276 42, 298 52, 314 84" fill="none" stroke="' + c + '" stroke-width="2" stroke-dasharray="4 3"/>' +
        stems +
        '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Lấy mẫu fs ≥ 2·fmax &amp; Lượng tử hóa số</text>'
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
      s += '<text x="122" y="40" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">f0 (SNR)</text>';
      s += '<text x="282" y="124" text-anchor="end" fill="#f87171" font-size="10">Noise Floor</text>';
      s += '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Phổ tần số FFT • Công suất (dBm) theo Hz</text>';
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
    modulation: function (c) {
      return (
        '<path d="M46 54 C96 28, 146 80, 196 54 C246 28, 286 76, 316 54" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/>' +
        '<path d="M46 146 C96 172, 146 120, 196 146 C246 172, 286 124, 316 146" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/>' +
        '<path d="M48 100 L58 58 L68 142 L78 52 L88 148 L98 62 L108 138 L118 72 L128 128 L138 80 L148 120 L158 76 L168 124 L178 64 L188 136 L198 54 L208 146 L218 50 L228 150 L238 60 L248 140 L258 74 L268 126 L278 80 L288 120 L298 68 L308 132 L316 100" fill="none" stroke="' + c + '" stroke-width="2.2"/>' +
        '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Sóng mang cao tần điều chế tin tức</text>'
      );
    },
    constellation: function (c) {
      var pts = "";
      var coords = [-42, -14, 14, 42];
      for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 4; j++) {
          pts += '<circle cx="' + (180 + coords[i]) + '" cy="' + (98 + coords[j]) + '" r="4" fill="' + c + '"/>';
        }
      }
      return (
        '<circle cx="180" cy="98" r="64" fill="none" stroke="#334155" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<line x1="102" y1="98" x2="258" y2="98" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="180" y1="28" x2="180" y2="168" stroke="#64748b" stroke-width="2"/>' +
        pts +
        '<line x1="180" y1="98" x2="222" y2="56" stroke="#fbbf24" stroke-width="2"/>' +
        '<circle cx="222" cy="56" r="5.5" fill="#fbbf24"/>' +
        '<text x="268" y="102" fill="#cbd5e1" font-size="12" font-weight="700">I</text>' +
        '<text x="186" y="36" fill="#cbd5e1" font-size="12" font-weight="700">Q</text>'
      );
    },
    ofdm_mux: function (c) {
      var colors = ["#38bdf8", "#4ade80", "#fbbf24", "#f472b6", "#a78bfa"];
      var arcs = '<line x1="46" y1="146" x2="314" y2="146" stroke="#64748b" stroke-width="2"/>';
      for (var i = 0; i < 5; i++) {
        var cx = 104 + i * 38;
        arcs += '<path d="M' + (cx - 46) + ' 146 Q' + cx + ' 24 ' + (cx + 46) + ' 146" fill="none" stroke="' + colors[i] + '" stroke-width="2.8"/>';
      }
      arcs += '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Các sóng mang con trực giao OFDM / Ghép kênh</text>';
      return arcs;
    },
    coding_ber: function (c) {
      return (
        '<rect x="44" y="64" width="166" height="44" rx="7" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>' +
        '<text x="127" y="91" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">DATA: 1 0 1 1 0 1</text>' +
        '<rect x="214" y="64" width="102" height="44" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>' +
        '<text x="265" y="91" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">FEC / CRC</text>' +
        '<path d="M84 142 Q180 112 276 142 Q180 172 84 142 Z" fill="none" stroke="' + c + '" stroke-width="2.5"/>' +
        '<text x="180" y="146" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">✓ Sửa lỗi bit</text>'
      );
    },
    antenna: function (c) {
      return (
        '<line x1="120" y1="162" x2="120" y2="78" stroke="#cbd5e1" stroke-width="4"/>' +
        '<polygon points="94,54 146,54 120,86" fill="none" stroke="#f8fafc" stroke-width="3"/>' +
        '<path d="M158 58 A36 36 0 0 1 158 110" fill="none" stroke="' + c + '" stroke-width="2.8"/>' +
        '<path d="M182 44 A60 60 0 0 1 182 124" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-opacity="0.8"/>' +
        '<path d="M208 32 A86 86 0 0 1 208 136" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-opacity="0.55"/>' +
        '<path d="M236 22 A112 112 0 0 1 236 146" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-opacity="0.4"/>' +
        '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Bức xạ sóng điện từ cao tần RF</text>'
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
        '<rect x="274" y="124" width="22" height="34" rx="4" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>'
      );
    },
    rf_line: function (c) {
      return (
        '<rect x="44" y="74" width="114" height="52" rx="26" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<line x1="32" y1="100" x2="174" y2="100" stroke="#fbbf24" stroke-width="4.5"/>' +
        '<text x="101" y="146" text-anchor="middle" fill="#94a3b8" font-size="10">Coax 50Ω</text>' +
        '<circle cx="256" cy="98" r="54" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
        '<circle cx="274" cy="98" r="36" fill="none" stroke="#475569" stroke-width="1.4"/>' +
        '<circle cx="290" cy="98" r="20" fill="none" stroke="#475569" stroke-width="1.4"/>' +
        '<line x1="202" y1="98" x2="310" y2="98" stroke="#64748b" stroke-width="1.4"/>' +
        '<circle cx="256" cy="98" r="5" fill="#4ade80"/>' +
        '<text x="256" y="168" text-anchor="middle" fill="#4ade80" font-size="10">Smith Chart Z0</text>'
      );
    },
    rf_prop: function (c) {
      return (
        '<polygon points="56,154 70,74 84,154" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<circle cx="70" cy="68" r="6" fill="#fbbf24"/>' +
        '<rect x="164" y="102" width="34" height="52" fill="#1e293b" stroke="#64748b" stroke-width="2"/>' +
        '<rect x="284" y="114" width="24" height="40" rx="4" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>' +
        '<line x1="76" y1="68" x2="284" y2="122" stroke="' + c + '" stroke-width="2.8"/>' +
        '<polyline points="76,72 164,114 284,134" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<line x1="40" y1="154" x2="324" y2="154" stroke="#475569" stroke-width="2"/>' +
        '<text x="184" y="76" text-anchor="middle" fill="' + c + '" font-size="11">LoS &amp; Phản xạ đa đường</text>'
      );
    },
    fiber_optic: function (c) {
      return (
        '<rect x="44" y="60" width="272" height="80" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="2"/>' +
        '<rect x="44" y="78" width="272" height="44" fill="#0f172a" stroke="' + c + '" stroke-width="2"/>' +
        '<polyline points="36,112 94,80 158,120 222,80 286,120 326,94" fill="none" stroke="#fbbf24" stroke-width="3.2"/>' +
        '<text x="92" y="72" fill="#94a3b8" font-size="10">Cladding (n2)</text>' +
        '<text x="242" y="104" fill="' + c + '" font-size="11" font-weight="700">Core (n1 &gt; n2)</text>' +
        '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Phản xạ toàn phần tia Laser trong sợi quang</text>'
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
        '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Ghép bước sóng WDM / Chia quang GPON</text>'
      );
    },
    cell_tower: function (c) {
      return (
        '<polygon points="115,44 152,65 152,108 115,129 78,108 78,65" fill="' + c + '" fill-opacity="0.14" stroke="' + c + '" stroke-width="2"/>' +
        '<polygon points="189,65 226,86 226,129 189,150 152,129 152,86" fill="#4ade80" fill-opacity="0.14" stroke="#4ade80" stroke-width="2"/>' +
        '<polygon points="263,44 300,65 300,108 263,129 226,108 226,65" fill="#fbbf24" fill-opacity="0.14" stroke="#fbbf24" stroke-width="2"/>' +
        '<polygon points="109,106 115,72 121,106" fill="#f8fafc"/>' +
        '<polygon points="183,126 189,92 195,126" fill="#f8fafc"/>' +
        '<polygon points="257,106 263,72 269,106" fill="#f8fafc"/>' +
        '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Mạng di động tổ ong 4G/5G (BTS / gNodeB)</text>'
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
        '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Định tuyến gói tin TCP/IP &amp; Hạ tầng mạng</text>'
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
        '<rect x="164" y="36" width="32" height="20" rx="4" fill="#1e293b" stroke="#f8fafc" stroke-width="2"/>' +
        '<rect x="128" y="40" width="32" height="12" fill="#38bdf8" fill-opacity="0.5" stroke="#38bdf8"/>' +
        '<rect x="200" y="40" width="32" height="12" fill="#38bdf8" fill-opacity="0.5" stroke="#38bdf8"/>' +
        '<path d="M68 148 Q84 122 106 138" fill="none" stroke="#cbd5e1" stroke-width="3"/>' +
        '<line x1="86" y1="136" x2="86" y2="158" stroke="#cbd5e1" stroke-width="3"/>' +
        '<line x1="92" y1="128" x2="172" y2="58" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5 3"/>' +
        '<line x1="188" y1="58" x2="276" y2="138" stroke="' + c + '" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<circle cx="282" cy="144" r="10" fill="none" stroke="#4ade80" stroke-width="2.2"/>' +
        '<text x="120" y="92" fill="#fbbf24" font-size="10">Uplink</text>' +
        '<text x="248" y="92" fill="' + c + '" font-size="10">Downlink</text>'
      );
    },
    oscilloscope: function (c) {
      return (
        '<rect x="54" y="38" width="252" height="124" rx="12" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/>' +
        '<rect x="70" y="52" width="168" height="96" rx="6" fill="#042f2e" stroke="' + c + '" stroke-width="1.8"/>' +
        '<line x1="70" y1="100" x2="238" y2="100" stroke="#115e59" stroke-width="1"/>' +
        '<line x1="154" y1="52" x2="154" y2="148" stroke="#115e59" stroke-width="1"/>' +
        '<path d="M76 100 C94 62, 114 62, 132 100 C150 138, 170 138, 188 100 C206 62, 220 62, 232 100" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
        '<circle cx="268" cy="74" r="11" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>' +
        '<circle cx="268" cy="110" r="11" fill="#1e293b" stroke="#4ade80" stroke-width="2"/>' +
        '<text x="268" y="142" text-anchor="middle" fill="#cbd5e1" font-size="9">CH1 / CH2</text>'
      );
    },
    pcb_layout: function (c) {
      return (
        '<rect x="52" y="42" width="256" height="116" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2.5"/>' +
        '<polyline points="74,68 122,68 144,90 218,90 242,66 286,66" fill="none" stroke="#fbbf24" stroke-width="3.2"/>' +
        '<polyline points="74,130 132,130 154,112 226,112 248,132 286,132" fill="none" stroke="' + c + '" stroke-width="3.2"/>' +
        '<circle cx="74" cy="68" r="6" fill="#064e3b" stroke="#fbbf24" stroke-width="3"/>' +
        '<circle cx="286" cy="66" r="6" fill="#064e3b" stroke="#fbbf24" stroke-width="3"/>' +
        '<circle cx="184" cy="90" r="5.5" fill="#0f172a" stroke="#f8fafc" stroke-width="2.2"/>' +
        '<rect x="162" y="102" width="38" height="20" rx="3" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.8"/>' +
        '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Mạch in PCB: Trace đồng • Pad • Lỗ xuyên Via</text>'
      );
    }
  };

  var svgCounter = 0;

  window.renderTermSVG = function (term, categoryColor) {
    var accent = categoryColor || "#38bdf8";
    var fn = DRAWINGS[term.visType] || DRAWINGS.circuit;
    var badge = shortLabel(term);
    var patId = "gridPat_" + (++svgCounter);
    return (
      '<svg class="term-svg" viewBox="0 0 360 186" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minh họa kỹ thuật ' + escXml(term.en) + '">' +
      '<defs>' +
      '<pattern id="' + patId + '" width="18" height="18" patternUnits="userSpaceOnUse">' +
      '<path d="M 18 0 L 0 0 0 18" fill="none" stroke="#1e293b" stroke-width="0.8"/>' +
      '</pattern>' +
      '</defs>' +
      '<rect width="360" height="186" rx="14" fill="#080e1a"/>' +
      '<rect width="360" height="186" rx="14" fill="url(#' + patId + ')" opacity="0.85"/>' +
      '<rect x="10" y="10" width="140" height="22" rx="6" fill="#0f172a" fill-opacity="0.9" stroke="' + accent + '" stroke-opacity="0.45"/>' +
      '<text x="20" y="25" fill="' + accent + '" font-family="monospace" font-size="11" font-weight="700">' + badge + '</text>' +
      fn(accent) +
      '</svg>'
    );
  };
})();
