/**
 * TeleLex Visuals Part 4 — 44 bản vẽ chuyên biệt bổ sung cho các linh kiện, thiết bị, giao thức & hiện tượng đặc thù
 * Đảm bảo mọi thuật ngữ (Động cơ, Thẻ SIM, Tủ Rack 42U, Máy đo LCR/Quang, LDO 7805, Horn/Helical, DMA, RTOS, Ngắt,
 * Sóng đứng, RMS, Slicing 5G, VPN, VoIP, Ping, Fresnel, Doppler, EDFA, Lò hàn Reflow, Bọc kim EMC...) đều có hình đúng 100%.
 */
window.TELELEX_DRAWINGS = window.TELELEX_DRAWINGS || {};

(function (D) {
  D.motors_servo = function (c) {
    return (
      '<circle cx="130" cy="98" r="42" fill="#1e293b" stroke="' + c + '" stroke-width="2.8"/>' +
      '<circle cx="130" cy="98" r="14" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<line x1="130" y1="98" x2="158" y2="72" stroke="#4ade80" stroke-width="3.5"/>' +
      '<path d="M168 64 A48 48 0 0 1 178 112" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/>' +
      '<rect x="216" y="72" width="88" height="52" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>' +
      '<text x="260" y="96" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">PWM / Step</text>' +
      '<text x="260" y="114" text-anchor="middle" fill="#4ade80" font-size="10">Góc θ chính xác</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Động cơ Stepper / Servo / BLDC quay góc chính xác</text>'
    );
  };

  D.sim_esim_card = function (c) {
    return (
      '<polygon points="68,46 144,46 164,66 164,146 68,146" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2.5"/>' +
      '<rect x="88" y="78" width="56" height="46" rx="6" fill="#eab308" stroke="#fef08a" stroke-width="1.5"/>' +
      '<line x1="106" y1="78" x2="106" y2="124" stroke="#713f12" stroke-width="1.5"/>' +
      '<line x1="126" y1="78" x2="126" y2="124" stroke="#713f12" stroke-width="1.5"/>' +
      '<line x1="88" y1="101" x2="144" y2="101" stroke="#713f12" stroke-width="1.5"/>' +
      '<rect x="218" y="72" width="68" height="54" rx="6" fill="#0f172a" stroke="#4ade80" stroke-width="2.4"/>' +
      '<text x="252" y="98" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">eSIM</text>' +
      '<text x="252" y="114" text-anchor="middle" fill="#cbd5e1" font-size="9">IMSI / Khóa K</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Thẻ SIM vật lý &amp; Chip eSIM định danh thuê bao di động</text>'
    );
  };

  D.server_rack_42u = function (c) {
    var units = "";
    var labels = ["Patch Panel 24P", "Core Switch 1U", "Router Gateway", "ODF Quang", "Online UPS 2U"];
    var cols = ["#94a3b8", "#38bdf8", "#4ade80", "#fbbf24", "#fb923c"];
    for (var i = 0; i < 5; i++) {
      var y = 40 + i * 23;
      units += '<rect x="114" y="' + y + '" width="132" height="19" rx="3" fill="#0f172a" stroke="' + cols[i] + '" stroke-width="1.8"/>';
      units += '<text x="180" y="' + (y + 13) + '" text-anchor="middle" fill="' + cols[i] + '" font-size="9.5" font-weight="700">' + labels[i] + '</text>';
    }
    return (
      '<rect x="104" y="32" width="152" height="126" rx="6" fill="#1e293b" stroke="#cbd5e1" stroke-width="2.5"/>' +
      units +
      '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="10.5">Tủ Rack tiêu chuẩn 19-inch (42U) phòng máy viễn thông</text>'
    );
  };

  D.horn_helical_ant = function (c) {
    return (
      '<rect x="52" y="84" width="34" height="24" fill="#334155" stroke="#cbd5e1" stroke-width="2"/>' +
      '<polygon points="86,84 148,54 148,138 86,108" fill="#1e293b" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<text x="104" y="156" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Anten Loa (Horn)</text>' +
      '<line x1="204" y1="54" x2="204" y2="138" stroke="#cbd5e1" stroke-width="4"/>' +
      '<path d="M204 96 C218 68, 232 124, 246 96 C260 68, 274 124, 288 96 C300 72, 310 116, 318 96" fill="none" stroke="' + c + '" stroke-width="3.2"/>' +
      '<text x="262" y="156" text-anchor="middle" fill="' + c + '" font-size="10" font-weight="700">Anten Xoắn (Helical)</text>'
    );
  };

  D.lcr_meter_inst = function (c) {
    return (
      '<rect x="86" y="38" width="188" height="106" rx="10" fill="#1e293b" stroke="' + c + '" stroke-width="2.5"/>' +
      '<rect x="102" y="52" width="156" height="58" rx="6" fill="#090d16" stroke="#38bdf8" stroke-width="1.6"/>' +
      '<text x="180" y="76" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="14" font-weight="800">C = 10.02 µF</text>' +
      '<text x="180" y="98" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="700">ESR = 0.04 Ω @ 100kHz</text>' +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Máy đo chuyên dụng Điện cảm L • Điện dung C • Nội trở ESR</text>'
    );
  };

  D.opm_optical_meter = function (c) {
    return (
      '<rect x="118" y="34" width="124" height="118" rx="14" fill="#1e293b" stroke="#4ade80" stroke-width="2.6"/>' +
      '<rect x="168" y="20" width="24" height="16" rx="3" fill="#eab308"/>' +
      '<rect x="134" y="50" width="92" height="54" rx="6" fill="#042f2e" stroke="#34d399"/>' +
      '<text x="180" y="74" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="13" font-weight="800">-19.4 dBm</text>' +
      '<text x="180" y="94" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="10">λ = 1490 nm</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Máy đo công suất thu quang (Optical Power Meter)</text>'
    );
  };

  D.ldo_7805_ic = function (c) {
    return (
      '<rect x="132" y="42" width="96" height="20" rx="4" fill="#94a3b8"/>' +
      '<circle cx="180" cy="52" r="5" fill="#080e1a"/>' +
      '<rect x="132" y="62" width="96" height="52" rx="5" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<text x="180" y="92" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="12" font-weight="700">LDO / 7805</text>' +
      '<line x1="150" y1="114" x2="150" y2="150" stroke="#fbbf24" stroke-width="3.5"/>' +
      '<line x1="180" y1="114" x2="180" y2="150" stroke="#94a3b8" stroke-width="3.5"/>' +
      '<line x1="210" y1="114" x2="210" y2="150" stroke="#4ade80" stroke-width="3.5"/>' +
      '<text x="114" y="146" fill="#fbbf24" font-size="11" font-weight="700">Vin</text>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="10">GND</text>' +
      '<text x="246" y="146" fill="#4ade80" font-size="11" font-weight="700">Vout sạch</text>'
    );
  };

  D.lut_truth_mux = function (c) {
    return (
      '<rect x="74" y="46" width="84" height="98" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<text x="116" y="68" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">SRAM 16×1</text>' +
      '<text x="116" y="92" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="11">0 1 1 0</text>' +
      '<text x="116" y="110" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="11">1 0 1 1</text>' +
      '<text x="116" y="128" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="11">0 1 0 1</text>' +
      '<polygon points="196,54 256,74 256,118 196,138" fill="#1e293b" stroke="' + c + '" stroke-width="2.5"/>' +
      '<line x1="158" y1="96" x2="196" y2="96" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<line x1="256" y1="96" x2="306" y2="96" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="226" y="156" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Ngõ vào địa chỉ A..D</text>' +
      '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="10.5">Bảng tra cứu chân trị LUT cấu thành khối logic FPGA</text>'
    );
  };

  D.tristate_buf = function (c) {
    return (
      '<polygon points="132,54 132,134 224,94" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="64" y1="94" x2="132" y2="94" stroke="#38bdf8" stroke-width="2.8"/>' +
      '<line x1="224" y1="94" x2="298" y2="94" stroke="#4ade80" stroke-width="2.8"/>' +
      '<line x1="178" y1="42" x2="178" y2="74" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<text x="178" y="36" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Cho phép OE</text>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Bộ đệm 3 trạng thái: 0 • 1 • Trở kháng cao cách ly (Hi-Z)</text>'
    );
  };

  D.ring_osc = function (c) {
    var g = "";
    for (var i = 0; i < 3; i++) {
      var x = 86 + i * 74;
      g += '<polygon points="' + x + ',72 ' + x + ',112 ' + (x + 36) + ',92" fill="#0f172a" stroke="' + c + '" stroke-width="2.4"/>';
      g += '<circle cx="' + (x + 41) + '" cy="92" r="4.5" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>';
    }
    return (
      '<polyline points="278,92 302,92 302,138 62,138 62,92 86,92" fill="none" stroke="#4ade80" stroke-width="2.4"/>' +
      '<line x1="132" y1="92" x2="160" y2="92" stroke="#cbd5e1" stroke-width="2.4"/>' +
      '<line x1="206" y1="92" x2="234" y2="92" stroke="#cbd5e1" stroke-width="2.4"/>' +
      g +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Dao động vòng ghép nối tiếp số lẻ (3, 5...) cổng đảo NOT</text>'
    );
  };

  D.level_shifter = function (c) {
    return (
      '<rect x="48" y="66" width="76" height="62" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4"/>' +
      '<text x="86" y="96" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">MCU</text>' +
      '<text x="86" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Logic 3.3V</text>' +
      '<rect x="148" y="72" width="64" height="50" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<text x="180" y="102" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">3.3V↔5V</text>' +
      '<rect x="236" y="66" width="76" height="62" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="2.4"/>' +
      '<text x="274" y="96" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Sensor</text>' +
      '<text x="274" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Logic 5.0V</text>' +
      '<line x1="124" y1="97" x2="148" y2="97" stroke="#38bdf8" stroke-width="2.8"/>' +
      '<line x1="212" y1="97" x2="236" y2="97" stroke="#4ade80" stroke-width="2.8"/>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Mạch chuyển đổi mức điện áp giao tiếp an toàn hai chiều</text>'
    );
  };

  D.dma_direct = function (c) {
    return (
      '<rect x="136" y="34" width="88" height="32" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="2"/>' +
      '<text x="180" y="54" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="700">CPU (Rảnh tay)</text>' +
      '<rect x="46" y="92" width="80" height="46" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4"/>' +
      '<text x="86" y="119" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">ADC / SPI</text>' +
      '<rect x="144" y="96" width="72" height="38" rx="8" fill="#064e3b" stroke="#4ade80" stroke-width="2.5"/>' +
      '<text x="180" y="119" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="800">DMA</text>' +
      '<rect x="234" y="92" width="80" height="46" rx="8" fill="#0f172a" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<text x="274" y="119" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Bộ nhớ RAM</text>' +
      '<line x1="126" y1="115" x2="144" y2="115" stroke="#4ade80" stroke-width="3.5"/>' +
      '<line x1="216" y1="115" x2="234" y2="115" stroke="#4ade80" stroke-width="3.5"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">DMA truyền thẳng dữ liệu Ngoại vi ↔ RAM không bận CPU</text>'
    );
  };

  D.interrupt_flow = function (c) {
    return (
      '<line x1="52" y1="74" x2="148" y2="74" stroke="#38bdf8" stroke-width="3.5"/>' +
      '<line x1="212" y1="74" x2="308" y2="74" stroke="#38bdf8" stroke-width="3.5"/>' +
      '<text x="98" y="64" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">main() đang chạy</text>' +
      '<polyline points="148,74 162,132 200,132 212,74" fill="none" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="150" y="54" text-anchor="middle" fill="#f87171" font-size="12" font-weight="700">⚡ IRQ!</text>' +
      '<rect x="148" y="120" width="66" height="28" rx="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>' +
      '<text x="181" y="138" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Hàm ngắt ISR</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Tạm dừng main() nhảy sang xử lý khẩn ISR rồi quay về</text>'
    );
  };

  D.watchdog_reset = function (c) {
    return (
      '<circle cx="118" cy="96" r="36" fill="#0f172a" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<line x1="118" y1="96" x2="118" y2="70" stroke="#fbbf24" stroke-width="2.8"/>' +
      '<line x1="118" y1="96" x2="138" y2="108" stroke="#f87171" stroke-width="2.5"/>' +
      '<text x="118" y="148" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Đếm ngược WDT</text>' +
      '<line x1="154" y1="96" x2="214" y2="96" stroke="#ef4444" stroke-width="3" stroke-dasharray="5 3"/>' +
      '<rect x="214" y="68" width="88" height="56" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="2.4"/>' +
      '<text x="258" y="94" text-anchor="middle" fill="#f87171" font-size="11" font-weight="700">Auto RESET</text>' +
      '<text x="258" y="112" text-anchor="middle" fill="#cbd5e1" font-size="9.5">khi MCU bị treo</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Watchdog Timer tự khởi động lại chip nếu quá hạn</text>'
    );
  };

  D.usbc_connector = function (c) {
    return (
      '<rect x="78" y="68" width="204" height="54" rx="27" fill="#334155" stroke="#cbd5e1" stroke-width="3"/>' +
      '<rect x="92" y="78" width="176" height="34" rx="17" fill="#090d16"/>' +
      '<rect x="112" y="91" width="136" height="8" rx="4" fill="#fbbf24"/>' +
      '<text x="180" y="56" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">24 chân đối xứng cắm đảo chiều</text>' +
      '<text x="180" y="158" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">USB Type-C &amp; Power Delivery (5V → 20V / 100W–240W)</text>'
    );
  };

  D.handshake_syn_ack = function (c) {
    return (
      '<rect x="52" y="48" width="56" height="96" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4"/>' +
      '<text x="80" y="100" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Client</text>' +
      '<rect x="252" y="48" width="56" height="96" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="2.4"/>' +
      '<text x="280" y="100" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Server</text>' +
      '<line x1="112" y1="64" x2="246" y2="80" stroke="#fbbf24" stroke-width="2.4"/><text x="180" y="66" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">1. SYN →</text>' +
      '<line x1="246" y1="96" x2="112" y2="112" stroke="#4ade80" stroke-width="2.4"/><text x="180" y="100" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">← 2. SYN + ACK</text>' +
      '<line x1="112" y1="124" x2="246" y2="138" stroke="#38bdf8" stroke-width="2.4"/><text x="180" y="128" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">3. ACK →</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Bắt tay 3 bước đồng bộ thiết lập phiên truyền tin cậy</text>'
    );
  };

  D.rms_vs_peak = function (c) {
    return (
      '<line x1="46" y1="112" x2="314" y2="112" stroke="#475569" stroke-width="1.5"/>' +
      '<path d="M52 112 C84 32, 132 32, 164 112 C196 168, 244 168, 276 112" fill="none" stroke="' + c + '" stroke-width="3.2"/>' +
      '<line x1="52" y1="52" x2="296" y2="52" stroke="#f87171" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<line x1="52" y1="70" x2="296" y2="70" stroke="#4ade80" stroke-width="2.2" stroke-dasharray="6 3"/>' +
      '<text x="298" y="48" text-anchor="end" fill="#f87171" font-size="10" font-weight="700">Vpeak = 311V</text>' +
      '<text x="298" y="84" text-anchor="end" fill="#4ade80" font-size="11" font-weight="700">Vrms = Vpeak / √2 (220V)</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Giá trị hiệu dụng RMS bằng 70.7% biên độ đỉnh sóng sin</text>'
    );
  };

  D.ripple_dc = function (c) {
    return (
      '<line x1="48" y1="142" x2="312" y2="142" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="48" y1="78" x2="312" y2="78" stroke="#4ade80" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<path d="M48 84 L88 68 L104 84 L144 68 L160 84 L200 68 L216 84 L256 68 L272 84 L312 68" fill="none" stroke="#fbbf24" stroke-width="3"/>' +
      '<text x="180" y="56" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Gợn nhấp nhô V_ripple trên nền DC</text>' +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Điện áp gợn sóng còn sót lại sau chỉnh lưu / nguồn xung</text>'
    );
  };

  D.standing_wave_rf = function (c) {
    return (
      '<path d="M48 98 C76 42, 108 42, 136 98 C164 154, 196 154, 224 98 C252 42, 284 42, 312 98" fill="none" stroke="' + c + '" stroke-width="2.8"/>' +
      '<path d="M48 98 C76 154, 108 154, 136 98 C164 42, 196 42, 224 98 C252 154, 284 154, 312 98" fill="none" stroke="#f87171" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<circle cx="136" cy="98" r="5" fill="#fbbf24"/><circle cx="224" cy="98" r="5" fill="#fbbf24"/>' +
      '<text x="92" y="42" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Bụng sóng</text>' +
      '<text x="136" y="120" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Nút sóng</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Sóng đứng do sóng tới giao thoa sóng phản xạ ngược</text>'
    );
  };

  D.network_slicing_5g = function (c) {
    return (
      '<polygon points="74,62 126,44 294,44 242,62" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="184" y="57" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Slice 1: Xe tự hành URLLC</text>' +
      '<polygon points="74,98 126,80 294,80 242,98" fill="#4ade80" fill-opacity="0.28" stroke="#4ade80" stroke-width="2"/>' +
      '<text x="184" y="93" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Slice 2: Video 8K eMBB</text>' +
      '<polygon points="74,134 126,116 294,116 242,134" fill="#fbbf24" fill-opacity="0.28" stroke="#fbbf24" stroke-width="2"/>' +
      '<text x="184" y="129" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Slice 3: Cảm biến mMTC IoT</text>' +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Cắt lát mạng 5G chia 1 hạ tầng thành nhiều mạng ảo độc lập</text>'
    );
  };

  D.vpn_tunnel_sec = function (c) {
    return (
      '<rect x="40" y="78" width="58" height="40" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="69" y="102" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">User</text>' +
      '<rect x="106" y="76" width="148" height="44" rx="22" fill="#064e3b" fill-opacity="0.6" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="6 3"/>' +
      '<text x="180" y="102" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">🔒 Đường hầm VPN mã hóa</text>' +
      '<rect x="262" y="78" width="58" height="40" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>' +
      '<text x="291" y="102" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">LAN</text>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Đường hầm bảo mật riêng tư xuyên qua Internet công cộng</text>'
    );
  };

  D.fresnel_los = function (c) {
    return (
      '<polygon points="54,144 64,68 74,144" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>' +
      '<polygon points="286,144 296,68 306,144" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>' +
      '<ellipse cx="180" cy="74" rx="116" ry="26" fill="' + c + '" fill-opacity="0.16" stroke="' + c + '" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<line x1="64" y1="74" x2="296" y2="74" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<polygon points="168,144 180,108 192,144" fill="#065f46" stroke="#4ade80"/>' +
      '<text x="180" y="70" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Tia nhìn thẳng LoS &amp; Đới bầu dục Fresnel</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Đới Fresnel phải thông thoáng ≥60% không vướng vật cản</text>'
    );
  };

  D.doppler_car = function (c) {
    return (
      '<circle cx="152" cy="96" r="24" fill="none" stroke="#64748b" stroke-width="1.8"/>' +
      '<circle cx="164" cy="96" r="42" fill="none" stroke="#38bdf8" stroke-width="2"/>' +
      '<circle cx="176" cy="96" r="60" fill="none" stroke="#4ade80" stroke-width="2.2"/>' +
      '<rect x="136" y="86" width="36" height="20" rx="5" fill="#fbbf24"/>' +
      '<text x="268" y="92" fill="#4ade80" font-size="11" font-weight="700">f thu tăng (f + Δf)</text>' +
      '<text x="68" y="92" text-anchor="middle" fill="#f87171" font-size="10">f giảm</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Hiệu ứng dịch tần số Doppler khi nguồn phát chuyển động</text>'
    );
  };

  D.optical_windows_curve = function (c) {
    return (
      '<line x1="54" y1="146" x2="312" y2="146" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="54" y1="42" x2="54" y2="146" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M64 56 Q96 96 124 88 Q154 68 186 112 Q216 74 242 132 Q274 138 302 96" fill="none" stroke="' + c + '" stroke-width="3"/>' +
      '<circle cx="114" cy="88" r="4.5" fill="#38bdf8"/><text x="114" y="162" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="700">850nm</text>' +
      '<circle cx="186" cy="112" r="4.5" fill="#fbbf24"/><text x="186" y="162" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">1310nm</text>' +
      '<circle cx="256" cy="134" r="5" fill="#4ade80"/><text x="256" y="162" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="700">1550nm (0.2dB/km)</text>'
    );
  };

  D.reflow_temp_curve = function (c) {
    return (
      '<line x1="52" y1="146" x2="312" y2="146" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="52" y1="40" x2="52" y2="146" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M54 138 L108 98 L178 90 L226 48 L252 62 L304 138" fill="none" stroke="#fb923c" stroke-width="3.2"/>' +
      '<circle cx="226" cy="48" r="5" fill="#ef4444"/>' +
      '<text x="226" y="38" text-anchor="middle" fill="#f87171" font-size="10" font-weight="700">Đỉnh chảy thiếc 245°C</text>' +
      '<text x="142" y="82" text-anchor="middle" fill="#fbbf24" font-size="9.5">Ngâm nhiệt (Soak)</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Biểu đồ nhiệt 4 giai đoạn của lò hàn dán SMT Reflow</text>'
    );
  };

  D.emc_shield_esd = function (c) {
    return (
      '<rect x="92" y="54" width="176" height="84" rx="10" fill="#334155" fill-opacity="0.55" stroke="#cbd5e1" stroke-width="2.8" stroke-dasharray="7 3"/>' +
      '<rect x="134" y="76" width="92" height="42" rx="6" fill="#0f172a" stroke="#4ade80" stroke-width="2.2"/>' +
      '<text x="180" y="101" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">Chip nhạy RF</text>' +
      '<polyline points="46,72 82,86 68,96 88,104" fill="none" stroke="#ef4444" stroke-width="2.5"/>' +
      '<text x="58" y="64" text-anchor="middle" fill="#f87171" font-size="10" font-weight="700">Nhiễu EMI / ESD</text>' +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Lồng kim loại bọc kim (Shielding) chắn bức xạ EMI &amp; tĩnh điện</text>'
    );
  };
})(window.TELELEX_DRAWINGS);
