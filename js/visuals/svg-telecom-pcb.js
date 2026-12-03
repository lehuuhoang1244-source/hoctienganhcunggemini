/**
 * TeleLex Visuals Part 3 — Anten & RF, Cáp quang, Mạng 5G/OSI/IoT/Vệ tinh/Radar, Máy đo & Mạch in PCB
 */
window.TELELEX_DRAWINGS = window.TELELEX_DRAWINGS || {};

(function (D) {
  // ==================== ANTEN, SIÊU CAO TẦN & TRUYỀN SÓNG ====================
  D.dipole_antenna = function (c) {
    return (
      '<line x1="180" y1="36" x2="180" y2="88" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>' +
      '<line x1="180" y1="104" x2="180" y2="156" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="180" cy="96" r="6" fill="#0f172a" stroke="#f8fafc" stroke-width="2"/>' +
      '<ellipse cx="132" cy="96" rx="46" ry="36" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<ellipse cx="228" cy="96" rx="46" ry="36" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Anten lưỡng cực Dipole dài λ/2 • Bức xạ hình số 8</text>'
    );
  };

  D.yagi_antenna = function (c) {
    return (
      '<line x1="62" y1="98" x2="276" y2="98" stroke="#94a3b8" stroke-width="4"/>' +
      '<line x1="82" y1="44" x2="82" y2="152" stroke="#cbd5e1" stroke-width="3.5"/>' +
      '<line x1="122" y1="52" x2="122" y2="144" stroke="#fbbf24" stroke-width="4"/>' +
      '<line x1="162" y1="60" x2="162" y2="136" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="202" y1="64" x2="202" y2="132" stroke="' + c + '" stroke-width="3"/>' +
      '<line x1="242" y1="68" x2="242" y2="128" stroke="' + c + '" stroke-width="3"/>' +
      '<path d="M266 98 C294 68, 326 78, 326 98 C326 118, 294 128, 266 98 Z" fill="#4ade80" fill-opacity="0.25" stroke="#4ade80" stroke-width="2.4"/>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Anten xương cá Yagi-Uda hướng sóng mạnh về phía trước</text>'
    );
  };

  D.patch_antenna = function (c) {
    return (
      '<polygon points="74,116 142,68 286,68 218,116" fill="#064e3b" stroke="#10b981" stroke-width="2.4"/>' +
      '<polygon points="122,104 162,76 244,76 204,104" fill="#eab308" fill-opacity="0.82" stroke="#fef08a" stroke-width="1.8"/>' +
      '<line x1="112" y1="110" x2="142" y2="90" stroke="#eab308" stroke-width="4"/>' +
      '<path d="M150 64 Q184 32 218 64 M136 52 Q184 14 232 52" fill="none" stroke="' + c + '" stroke-width="2.2"/>' +
      '<text x="180" y="156" text-anchor="middle" fill="#94a3b8" font-size="11">Anten vi dải phẳng (Microstrip Patch) khắc trên mặt PCB</text>'
    );
  };

  D.parabolic_dish = function (c) {
    return (
      '<path d="M108 44 Q64 98 108 152" fill="none" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="86" y1="98" x2="162" y2="98" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<circle cx="166" cy="98" r="8" fill="#fbbf24"/>' +
      '<line x1="306" y1="62" x2="96" y2="62" stroke="' + c + '" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<line x1="96" y1="62" x2="162" y2="96" stroke="#4ade80" stroke-width="2.4"/>' +
      '<line x1="306" y1="134" x2="96" y2="134" stroke="' + c + '" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<line x1="96" y1="134" x2="162" y2="100" stroke="#4ade80" stroke-width="2.4"/>' +
      '<text x="196" y="90" fill="#fbbf24" font-size="10" font-weight="700">Tiêu điểm LNB</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Chảo phản xạ Parabol hội tụ sóng vi ba vệ tinh</text>'
    );
  };

  D.omni_antenna = function (c) {
    return (
      '<circle cx="180" cy="98" r="18" fill="none" stroke="' + c + '" stroke-width="2.2"/>' +
      '<circle cx="180" cy="98" r="38" fill="none" stroke="' + c + '" stroke-width="2" stroke-opacity="0.75"/>' +
      '<circle cx="180" cy="98" r="58" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5 4"/>' +
      '<circle cx="180" cy="98" r="6" fill="#4ade80"/>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Anten đẳng hướng (Omnidirectional) phủ tròn đều 360°</text>'
    );
  };

  D.em_wave_fields = function (c) {
    return (
      '<line x1="44" y1="102" x2="318" y2="102" stroke="#cbd5e1" stroke-width="2"/>' +
      '<path d="M52 102 C76 44, 108 44, 132 102 C156 160, 188 160, 212 102 C236 44, 268 44, 292 102" fill="none" stroke="#38bdf8" stroke-width="3"/>' +
      '<path d="M52 102 C82 126, 104 126, 132 102 C160 78, 184 78, 212 102 C240 126, 264 126, 292 102" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-dasharray="5 2"/>' +
      '<text x="102" y="50" fill="#38bdf8" font-size="11" font-weight="700">Điện trường E ↕</text>' +
      '<text x="242" y="138" fill="#fb923c" font-size="11" font-weight="700">Từ trường B ↔</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Sóng điện từ: E ⊥ B ⊥ Phương truyền sóng (Poynting S)</text>'
    );
  };

  D.smith_chart_full = function (c) {
    return (
      '<circle cx="180" cy="96" r="56" fill="#0f172a" stroke="' + c + '" stroke-width="2.6"/>' +
      '<circle cx="198" cy="96" r="38" fill="none" stroke="#475569" stroke-width="1.5"/>' +
      '<circle cx="214" cy="96" r="22" fill="none" stroke="#475569" stroke-width="1.5"/>' +
      '<path d="M236 96 A42 42 0 0 0 180 40 M236 96 A42 42 0 0 1 180 152" fill="none" stroke="#334155" stroke-width="1.5"/>' +
      '<line x1="124" y1="96" x2="236" y2="96" stroke="#64748b" stroke-width="1.5"/>' +
      '<circle cx="180" cy="96" r="6" fill="#4ade80"/>' +
      '<text x="180" y="84" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">50Ω (VSWR=1)</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Đồ thị Smith phối hợp trở kháng cao tần RF</text>'
    );
  };

  D.coax_vs_waveguide = function (c) {
    return (
      '<circle cx="106" cy="96" r="42" fill="#1e293b" stroke="#64748b" stroke-width="3"/>' +
      '<circle cx="106" cy="96" r="30" fill="#cbd5e1" fill-opacity="0.2" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 2"/>' +
      '<circle cx="106" cy="96" r="9" fill="#fbbf24"/>' +
      '<text x="106" y="156" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Cáp đồng trục Coax</text>' +
      '<rect x="206" y="64" width="96" height="62" rx="4" fill="#0f172a" stroke="' + c + '" stroke-width="3.5"/>' +
      '<rect x="218" y="76" width="72" height="38" fill="#080e1a" stroke="#fbbf24" stroke-width="1.8"/>' +
      '<text x="254" y="156" text-anchor="middle" fill="' + c + '" font-size="10" font-weight="700">Ống dẫn sóng rỗng</text>'
    );
  };

  D.circulator_3port = function (c) {
    return (
      '<circle cx="180" cy="98" r="40" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
      '<path d="M164 86 A22 22 0 1 1 162 110" fill="none" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<polygon points="162,110 154,100 168,100" fill="#fbbf24"/>' +
      '<line x1="88" y1="98" x2="140" y2="98" stroke="#fb923c" stroke-width="3"/>' +
      '<line x1="180" y1="58" x2="180" y2="30" stroke="#4ade80" stroke-width="3"/>' +
      '<line x1="220" y1="98" x2="274" y2="98" stroke="#38bdf8" stroke-width="3"/>' +
      '<text x="64" y="102" fill="#fb923c" font-size="11" font-weight="700">1: TX</text>' +
      '<text x="204" y="42" fill="#4ade80" font-size="11" font-weight="700">2: Anten</text>' +
      '<text x="282" y="102" fill="#38bdf8" font-size="11" font-weight="700">3: RX</text>' +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Circulator / Duplexer dùng chung 1 anten cho cả Phát &amp; Thu</text>'
    );
  };

  // ==================== THÔNG TIN QUANG & CÁP QUANG ====================
  D.smf_vs_mmf = function (c) {
    return (
      '<rect x="52" y="46" width="256" height="36" rx="6" fill="#1e293b" stroke="#64748b"/>' +
      '<line x1="52" y1="64" x2="308" y2="64" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="180" y="58" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Single-Mode (SMF 9µm): 1 tia đi thẳng truyền xa</text>' +
      '<rect x="52" y="98" width="256" height="48" rx="6" fill="#1e293b" stroke="#64748b"/>' +
      '<rect x="52" y="108" width="256" height="28" fill="#0f172a"/>' +
      '<polyline points="54,122 102,109 154,135 206,109 258,135 306,118" fill="none" stroke="#38bdf8" stroke-width="2.2"/>' +
      '<polyline points="54,122 128,135 204,109 280,135 306,124" fill="none" stroke="#4ade80" stroke-width="2"/>' +
      '<text x="180" y="166" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Multi-Mode (MMF 50µm): Nhiều tia phản xạ cự ly ngắn</text>'
    );
  };

  D.sfp_module = function (c) {
    return (
      '<rect x="74" y="62" width="196" height="68" rx="8" fill="#334155" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="60" y="74" width="18" height="44" rx="4" fill="#2563eb"/>' +
      '<rect x="92" y="74" width="32" height="18" rx="3" fill="#090d16" stroke="#fbbf24" stroke-width="1.8"/>' +
      '<rect x="92" y="100" width="32" height="18" rx="3" fill="#090d16" stroke="#4ade80" stroke-width="1.8"/>' +
      '<text x="192" y="94" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="13" font-weight="700">10G SFP+ LR</text>' +
      '<text x="192" y="112" text-anchor="middle" fill="' + c + '" font-size="10">1310nm • 10 km</text>' +
      '<text x="180" y="162" text-anchor="middle" fill="#94a3b8" font-size="11">Module thu phát quang SFP cắm nóng (2 cổng quang TX/RX)</text>'
    );
  };

  D.gpon_ftth_tree = function (c) {
    return (
      '<rect x="42" y="78" width="62" height="44" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4"/>' +
      '<text x="73" y="104" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">OLT</text>' +
      '<line x1="104" y1="100" x2="162" y2="100" stroke="#fbbf24" stroke-width="3.5"/>' +
      '<polygon points="162,76 206,62 206,138 162,124" fill="#1e293b" stroke="' + c + '" stroke-width="2.4"/>' +
      '<text x="184" y="104" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="700">1:32</text>' +
      '<line x1="206" y1="74" x2="266" y2="56" stroke="#4ade80" stroke-width="2.2"/>' +
      '<line x1="206" y1="100" x2="266" y2="100" stroke="#4ade80" stroke-width="2.2"/>' +
      '<line x1="206" y1="126" x2="266" y2="144" stroke="#4ade80" stroke-width="2.2"/>' +
      '<rect x="266" y="42" width="54" height="26" rx="4" fill="#0f172a" stroke="#4ade80" stroke-width="2"/><text x="293" y="59" text-anchor="middle" fill="#4ade80" font-size="9">ONT 1</text>' +
      '<rect x="266" y="87" width="54" height="26" rx="4" fill="#0f172a" stroke="#4ade80" stroke-width="2"/><text x="293" y="104" text-anchor="middle" fill="#4ade80" font-size="9">ONT 2</text>' +
      '<rect x="266" y="132" width="54" height="26" rx="4" fill="#0f172a" stroke="#4ade80" stroke-width="2"/><text x="293" y="149" text-anchor="middle" fill="#4ade80" font-size="9">ONT N</text>'
    );
  };

  // ==================== MẠNG 5G, OSI, ROUTER/SWITCH, VỆ TINH & RADAR ====================
  D.osi_7layers = function (c) {
    var layers = [
      ["7. Application (HTTP/MQTT)", "#f472b6"],
      ["6–5. Presentation / Session", "#a78bfa"],
      ["4. Transport (TCP / UDP)", "#38bdf8"],
      ["3. Network (IP / Router)", "#4ade80"],
      ["2. Data Link (MAC / Switch)", "#fbbf24"],
      ["1. Physical (Cáp / Sóng RF)", "#fb923c"]
    ];
    var s = "";
    for (var i = 0; i < layers.length; i++) {
      var y = 36 + i * 21;
      s += '<rect x="86" y="' + y + '" width="188" height="18" rx="4" fill="#0f172a" stroke="' + layers[i][1] + '" stroke-width="1.6"/>';
      s += '<text x="180" y="' + (y + 13) + '" text-anchor="middle" fill="' + layers[i][1] + '" font-size="9.5" font-weight="700">' + layers[i][0] + '</text>';
    }
    return s + '<text x="180" y="175" text-anchor="middle" fill="#94a3b8" font-size="10">Chồng giao thức chuẩn 7 tầng OSI &amp; TCP/IP</text>';
  };

  D.triangle_5g = function (c) {
    return (
      '<polygon points="180,40 278,144 82,144" fill="' + c + '" fill-opacity="0.14" stroke="' + c + '" stroke-width="2.6"/>' +
      '<circle cx="180" cy="40" r="7" fill="#38bdf8"/>' +
      '<circle cx="82" cy="144" r="7" fill="#4ade80"/>' +
      '<circle cx="278" cy="144" r="7" fill="#fbbf24"/>' +
      '<text x="180" y="30" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">eMBB (Gbps)</text>' +
      '<text x="82" y="164" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">URLLC (~1ms)</text>' +
      '<text x="278" y="164" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">mMTC (IoT)</text>' +
      '<text x="180" y="114" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="800">5G NR</text>'
    );
  };

  D.handover_car = function (c) {
    return (
      '<polygon points="74,136 86,62 98,136" fill="none" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<polygon points="262,136 274,62 286,136" fill="none" stroke="#4ade80" stroke-width="2.5"/>' +
      '<rect x="156" y="116" width="48" height="22" rx="6" fill="#fbbf24"/>' +
      '<circle cx="168" cy="140" r="5" fill="#f8fafc"/><circle cx="192" cy="140" r="5" fill="#f8fafc"/>' +
      '<line x1="92" y1="68" x2="168" y2="116" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>' +
      '<line x1="268" y1="68" x2="192" y2="116" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="86" y="54" text-anchor="middle" fill="#38bdf8" font-size="10">Trạm A</text>' +
      '<text x="274" y="54" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Trạm B (Mới)</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Chuyển giao trạm sóng mượt mà (Handover) khi di chuyển</text>'
    );
  };

  D.switch_24port = function (c) {
    var ports = "";
    for (var i = 0; i < 10; i++) {
      var x = 68 + i * 22;
      ports += '<rect x="' + x + '" y="84" width="15" height="13" rx="2" fill="#090d16" stroke="#4ade80" stroke-width="1.5"/>';
      ports += '<rect x="' + x + '" y="103" width="15" height="13" rx="2" fill="#090d16" stroke="#38bdf8" stroke-width="1.5"/>';
    }
    return (
      '<rect x="48" y="72" width="264" height="56" rx="7" fill="#1e293b" stroke="' + c + '" stroke-width="2.5"/>' +
      ports +
      '<rect x="292" y="84" width="12" height="32" rx="2" fill="#fbbf24"/>' +
      '<text x="180" y="158" text-anchor="middle" fill="#94a3b8" font-size="11">Switch tầng 2 nhiều cổng RJ45 + Uplink SFP học địa chỉ MAC</text>'
    );
  };

  D.firewall_shield = function (c) {
    return (
      '<rect x="158" y="44" width="44" height="104" rx="4" fill="#7f1d1d" stroke="#f87171" stroke-width="2.5"/>' +
      '<line x1="158" y1="70" x2="202" y2="70" stroke="#fca5a5"/><line x1="158" y1="96" x2="202" y2="96" stroke="#fca5a5"/><line x1="158" y1="122" x2="202" y2="122" stroke="#fca5a5"/>' +
      '<line x1="56" y1="76" x2="150" y2="76" stroke="#ef4444" stroke-width="3"/>' +
      '<text x="144" y="70" text-anchor="end" fill="#f87171" font-size="11" font-weight="700">✕ Chặn tấn công</text>' +
      '<line x1="56" y1="114" x2="304" y2="114" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="256" y="106" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">✓ Hợp lệ cho qua</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Tường lửa (Firewall) kiểm soát an ninh luồng gói tin</text>'
    );
  };

  D.radar_ppi = function (c) {
    return (
      '<circle cx="180" cy="96" r="56" fill="#022c22" stroke="#10b981" stroke-width="2.5"/>' +
      '<circle cx="180" cy="96" r="36" fill="none" stroke="#059669" stroke-width="1.3"/>' +
      '<circle cx="180" cy="96" r="18" fill="none" stroke="#059669" stroke-width="1.3"/>' +
      '<line x1="124" y1="96" x2="236" y2="96" stroke="#065f46"/><line x1="180" y1="40" x2="180" y2="152" stroke="#065f46"/>' +
      '<path d="M180 96 L220 56 A56 56 0 0 1 234 82 Z" fill="#34d399" fill-opacity="0.38"/>' +
      '<line x1="180" y1="96" x2="220" y2="56" stroke="#4ade80" stroke-width="2.5"/>' +
      '<circle cx="212" cy="72" r="5" fill="#fbbf24"/>' +
      '<text x="268" y="72" fill="#fbbf24" font-size="10" font-weight="700">Echo mục tiêu</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Màn hình quét Radar đo cự ly &amp; vận tốc Doppler</text>'
    );
  };

  D.gnss_trilat = function (c) {
    return (
      '<circle cx="84" cy="52" r="9" fill="#38bdf8"/><circle cx="180" cy="38" r="9" fill="#38bdf8"/><circle cx="276" cy="52" r="9" fill="#38bdf8"/>' +
      '<line x1="84" y1="61" x2="180" y2="136" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="47" x2="180" y2="136" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="276" y1="61" x2="180" y2="136" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="180" cy="140" r="8" fill="#4ade80"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Định vị vệ tinh GNSS / GPS giao hội khoảng cách</text>'
    );
  };

  // ==================== MÁY ĐO LƯỜNG & MẠCH IN PCB ====================
  D.multimeter_dmm = function (c) {
    return (
      '<rect x="122" y="28" width="116" height="138" rx="14" fill="#1e293b" stroke="#fbbf24" stroke-width="3"/>' +
      '<rect x="136" y="40" width="88" height="34" rx="5" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>' +
      '<text x="180" y="63" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="15" font-weight="800">3.30 V</text>' +
      '<circle cx="180" cy="108" r="22" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>' +
      '<line x1="180" y1="108" x2="194" y2="94" stroke="#fbbf24" stroke-width="3"/>' +
      '<circle cx="154" cy="148" r="6" fill="#090d16" stroke="#94a3b8" stroke-width="2"/>' +
      '<circle cx="180" cy="148" r="6" fill="#090d16" stroke="#ef4444" stroke-width="2"/>' +
      '<circle cx="206" cy="148" r="6" fill="#090d16" stroke="#ef4444" stroke-width="2"/>' +
      '<text x="72" y="102" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">V / A / Ω</text>'
    );
  };

  D.bench_psu = function (c) {
    return (
      '<rect x="68" y="46" width="224" height="100" rx="10" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<rect x="84" y="60" width="112" height="56" rx="6" fill="#090d16" stroke="' + c + '" stroke-width="1.8"/>' +
      '<text x="140" y="84" text-anchor="middle" fill="#f87171" font-family="monospace" font-size="15" font-weight="800">05.00 V</text>' +
      '<text x="140" y="106" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="15" font-weight="800">0.250 A</text>' +
      '<circle cx="232" cy="76" r="11" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>' +
      '<circle cx="266" cy="76" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>' +
      '<circle cx="234" cy="114" r="6" fill="#ef4444"/><circle cx="264" cy="114" r="6" fill="#090d16" stroke="#cbd5e1"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Bộ nguồn phòng thí nghiệm chỉnh áp &amp; giới hạn dòng CC/CV</text>'
    );
  };

  D.otdr_trace = function (c) {
    return (
      '<rect x="54" y="42" width="252" height="108" rx="8" fill="#090d16" stroke="#64748b" stroke-width="2"/>' +
      '<polyline points="68,62 152,86 152,98 228,120 234,66 240,140 292,140" fill="none" stroke="#4ade80" stroke-width="2.6"/>' +
      '<circle cx="152" cy="92" r="4" fill="#fbbf24"/>' +
      '<circle cx="234" cy="66" r="5" fill="#ef4444"/>' +
      '<text x="152" y="76" text-anchor="middle" fill="#fbbf24" font-size="9">Mối hàn</text>' +
      '<text x="242" y="58" fill="#f87171" font-size="10" font-weight="700">Đứt cáp @ 4.2km</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Giản đồ máy đo cáp quang OTDR định vị điểm suy hao/đứt</text>'
    );
  };

  D.overshoot_ringing = function (c) {
    return (
      '<line x1="48" y1="84" x2="312" y2="84" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<path d="M52 142 H108 L122 42 Q134 110 148 70 Q160 96 174 80 Q186 88 200 84 H308" fill="none" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="148" y="46" fill="#f87171" font-size="10" font-weight="700">Overshoot ↑</text>' +
      '<text x="218" y="72" fill="#38bdf8" font-size="10">Ringing dao động tắt dần</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Vọt lố đỉnh xung &amp; Dao động rung đuôi xung tốc độ cao</text>'
    );
  };

  D.breadboard_proto = function (c) {
    var holes = "";
    for (var r = 0; r < 4; r++) {
      for (var col = 0; col < 11; col++) {
        holes += '<rect x="' + (74 + col * 20) + '" y="' + (68 + r * 18) + '" width="6" height="6" rx="1" fill="#0f172a"/>';
      }
    }
    return (
      '<rect x="54" y="42" width="252" height="110" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
      '<line x1="64" y1="52" x2="296" y2="52" stroke="#ef4444" stroke-width="2"/>' +
      '<line x1="64" y1="142" x2="296" y2="142" stroke="#2563eb" stroke-width="2"/>' +
      holes +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Bảng cắm thử mạch Breadboard không cần hàn thiếc</text>'
    );
  };

  D.smd_vs_tht = function (c) {
    return (
      '<rect x="46" y="106" width="268" height="22" rx="3" fill="#065f46" stroke="#10b981" stroke-width="2"/>' +
      '<rect x="78" y="98" width="16" height="8" fill="#fbbf24"/><rect x="126" y="98" width="16" height="8" fill="#fbbf24"/>' +
      '<rect x="90" y="82" width="40" height="18" rx="2" fill="#0f172a" stroke="#f8fafc" stroke-width="1.8"/>' +
      '<text x="110" y="74" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Dán bề mặt (SMT)</text>' +
      '<rect x="216" y="68" width="52" height="24" rx="6" fill="#d6b88d" stroke="#f8fafc"/>' +
      '<polyline points="216,80 202,80 202,146" fill="none" stroke="#cbd5e1" stroke-width="3"/>' +
      '<polyline points="268,80 282,80 282,146" fill="none" stroke="#cbd5e1" stroke-width="3"/>' +
      '<text x="242" y="58" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Xuyên lỗ (THT)</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">So sánh linh kiện dán SMD nằm trên mặt &amp; cắm xuyên lỗ THT</text>'
    );
  };

  D.bga_balls = function (c) {
    var balls = "";
    for (var r = 0; r < 5; r++) {
      for (var col = 0; col < 5; col++) {
        balls += '<circle cx="' + (132 + col * 24) + '" cy="' + (52 + r * 22) + '" r="6" fill="#cbd5e1" stroke="#64748b"/>';
      }
    }
    return (
      '<rect x="112" y="34" width="136" height="122" rx="10" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      balls +
      '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Đóng gói ma trận bi thiếc gầm BGA của chip CPU / FPGA</text>'
    );
  };

  D.diff_pair_usb = function (c) {
    return (
      '<rect x="48" y="46" width="264" height="104" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2.2"/>' +
      '<path d="M68 86 H134 L148 72 H172 L186 86 H292" fill="none" stroke="#fbbf24" stroke-width="3"/>' +
      '<path d="M68 106 H140 L154 92 H166 L180 106 H292" fill="none" stroke="#38bdf8" stroke-width="3"/>' +
      '<text x="86" y="76" fill="#fbbf24" font-size="11" font-weight="700">D+ (90Ω)</text>' +
      '<text x="86" y="124" fill="#38bdf8" font-size="11" font-weight="700">D−</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Đi dây cặp vi sai cân bằng chiều dài chống nhiễu xuyên âm</text>'
    );
  };

  D.soldering_iron = function (c) {
    return (
      '<rect x="64" y="124" width="232" height="18" rx="3" fill="#065f46" stroke="#10b981" stroke-width="2"/>' +
      '<rect x="152" y="118" width="56" height="6" fill="#fbbf24"/>' +
      '<path d="M162 118 Q180 94 198 118 Z" fill="#e2e8f0"/>' +
      '<line x1="180" y1="62" x2="180" y2="148" stroke="#cbd5e1" stroke-width="4"/>' +
      '<polygon points="246,42 262,54 192,110 184,104" fill="#64748b" stroke="#f8fafc" stroke-width="1.5"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Mũi hàn thiếc 350°C tạo chóp mối hàn bóng ôm chân linh kiện</text>'
    );
  };

  D.thermal_relief = function (c) {
    return (
      '<rect x="88" y="42" width="184" height="108" rx="8" fill="#b45309" fill-opacity="0.45" stroke="#fbbf24" stroke-width="2"/>' +
      '<circle cx="180" cy="96" r="34" fill="#080e1a"/>' +
      '<rect x="175" y="56" width="10" height="80" fill="#fbbf24"/>' +
      '<rect x="140" y="91" width="80" height="10" fill="#fbbf24"/>' +
      '<circle cx="180" cy="96" r="18" fill="#fbbf24"/>' +
      '<circle cx="180" cy="96" r="8" fill="#080e1a"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Điểm hàn Thermal Relief 4 nan hoa cách nhiệt trên mảng phủ đồng</text>'
    );
  };
})(window.TELELEX_DRAWINGS);
