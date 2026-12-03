/**
 * TeleLex Visuals Part 2 — Điện tử Số, Vi mạch FPGA, Hệ thống Nhúng, Giao tiếp Bus, DSP & Điều chế số
 * Từng cổng logic, thanh ghi, chuẩn bus và biểu đồ tín hiệu được vẽ đúng chuẩn kỹ thuật riêng biệt.
 */
window.TELELEX_DRAWINGS = window.TELELEX_DRAWINGS || {};

(function (D) {
  // ==================== CỔNG LOGIC & MẠCH TỔ HỢP ====================
  D.gates_and_or_not = function (c) {
    return (
      '<path d="M52 54 H78 A22 22 0 0 1 78 98 H52 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="2.6"/>' +
      '<text x="74" y="118" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">AND</text>' +
      '<path d="M148 54 Q162 76 148 98 H174 Q202 98 214 76 Q202 54 174 54 Z" fill="#0f172a" stroke="#4ade80" stroke-width="2.6"/>' +
      '<text x="180" y="118" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">OR</text>' +
      '<polygon points="256,54 256,98 296,76" fill="#0f172a" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<circle cx="302" cy="76" r="5" fill="#0f172a" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<text x="280" y="118" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">NOT</text>' +
      '<text x="180" y="160" text-anchor="middle" fill="#94a3b8" font-size="11">Ba cổng logic nền tảng: VÀ (A·B) • HOẶC (A+B) • ĐẢO (A̅)</text>'
    );
  };

  D.gates_nand_nor_xor = function (c) {
    return (
      '<path d="M46 54 H72 A22 22 0 0 1 72 98 H46 Z" fill="#0f172a" stroke="#a78bfa" stroke-width="2.5"/>' +
      '<circle cx="100" cy="76" r="5" fill="#0f172a" stroke="#a78bfa" stroke-width="2.3"/>' +
      '<text x="74" y="118" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">NAND</text>' +
      '<path d="M142 54 Q156 76 142 98 H166 Q194 98 204 76 Q194 54 166 54 Z" fill="#0f172a" stroke="#f472b6" stroke-width="2.5"/>' +
      '<circle cx="210" cy="76" r="5" fill="#0f172a" stroke="#f472b6" stroke-width="2.3"/>' +
      '<text x="176" y="118" text-anchor="middle" fill="#f472b6" font-size="11" font-weight="700">NOR</text>' +
      '<path d="M248 54 Q262 76 248 98" fill="none" stroke="' + c + '" stroke-width="2.5"/>' +
      '<path d="M256 54 Q270 76 256 98 H278 Q304 98 314 76 Q304 54 278 54 Z" fill="#0f172a" stroke="' + c + '" stroke-width="2.5"/>' +
      '<text x="284" y="118" text-anchor="middle" fill="' + c + '" font-size="11" font-weight="700">XOR (⊕)</text>' +
      '<text x="180" y="160" text-anchor="middle" fill="#94a3b8" font-size="11">Cổng vạn năng NAND/NOR &amp; Cổng so sánh khác bit XOR</text>'
    );
  };

  D.schmitt_trigger = function (c) {
    return (
      '<polygon points="122,46 122,148 238,97" fill="#0f172a" stroke="' + c + '" stroke-width="3"/>' +
      '<polyline points="142,110 162,110 170,84 192,84 M182,84 174,110" fill="none" stroke="#fbbf24" stroke-width="2.4"/>' +
      '<line x1="54" y1="97" x2="122" y2="97" stroke="#f87171" stroke-width="2.5"/>' +
      '<line x1="238" y1="97" x2="310" y2="97" stroke="#4ade80" stroke-width="3"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Ký hiệu vòng trễ Hysteresis chống rung nhiễu Schmitt Trigger</text>'
    );
  };

  D.mux_4to1 = function (c) {
    return (
      '<polygon points="136,42 224,64 224,132 136,154" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="68" y1="58" x2="136" y2="58" stroke="#38bdf8" stroke-width="2.3"/>' +
      '<line x1="68" y1="84" x2="136" y2="84" stroke="#4ade80" stroke-width="2.8"/>' +
      '<line x1="68" y1="110" x2="136" y2="110" stroke="#38bdf8" stroke-width="2.3"/>' +
      '<line x1="68" y1="136" x2="136" y2="136" stroke="#38bdf8" stroke-width="2.3"/>' +
      '<line x1="224" y1="98" x2="302" y2="98" stroke="#4ade80" stroke-width="3.2"/>' +
      '<line x1="180" y1="143" x2="180" y2="170" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<text x="180" y="102" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">MUX 4:1</text>' +
      '<text x="236" y="168" fill="#fbbf24" font-size="11" font-weight="700">Select S[1:0]</text>'
    );
  };

  D.demux_1to4 = function (c) {
    return (
      '<polygon points="136,64 224,42 224,154 136,132" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="64" y1="98" x2="136" y2="98" stroke="#fbbf24" stroke-width="3.2"/>' +
      '<line x1="224" y1="58" x2="296" y2="58" stroke="#38bdf8" stroke-width="2.3"/>' +
      '<line x1="224" y1="84" x2="296" y2="84" stroke="#4ade80" stroke-width="2.8"/>' +
      '<line x1="224" y1="110" x2="296" y2="110" stroke="#38bdf8" stroke-width="2.3"/>' +
      '<line x1="224" y1="136" x2="296" y2="136" stroke="#38bdf8" stroke-width="2.3"/>' +
      '<text x="180" y="102" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">DEMUX</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Phân 1 luồng vào ra đúng 1 trong N cổng đích</text>'
    );
  };

  D.alu_block = function (c) {
    return (
      '<polygon points="122,42 238,68 238,128 122,154 122,110 152,98 122,86" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="66" y1="64" x2="122" y2="64" stroke="#38bdf8" stroke-width="3"/>' +
      '<line x1="66" y1="132" x2="122" y2="132" stroke="#38bdf8" stroke-width="3"/>' +
      '<line x1="238" y1="98" x2="306" y2="98" stroke="#4ade80" stroke-width="3.2"/>' +
      '<text x="52" y="68" fill="#38bdf8" font-size="12" font-weight="700">A</text>' +
      '<text x="52" y="136" fill="#38bdf8" font-size="12" font-weight="700">B</text>' +
      '<text x="192" y="103" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">ALU</text>' +
      '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Khối tính toán số học (+, −) &amp; Logic trong CPU</text>'
    );
  };

  D.display_7seg = function (c) {
    return (
      '<rect x="136" y="36" width="88" height="118" rx="10" fill="#090d16" stroke="#475569" stroke-width="2.2"/>' +
      '<rect x="158" y="48" width="44" height="7" rx="3" fill="#ef4444"/>' +
      '<rect x="150" y="56" width="7" height="36" rx="3" fill="#ef4444"/>' +
      '<rect x="203" y="56" width="7" height="36" rx="3" fill="#ef4444"/>' +
      '<rect x="158" y="92" width="44" height="7" rx="3" fill="#ef4444"/>' +
      '<rect x="150" y="100" width="7" height="36" rx="3" fill="#ef4444"/>' +
      '<rect x="203" y="100" width="7" height="36" rx="3" fill="#ef4444"/>' +
      '<rect x="158" y="136" width="44" height="7" rx="3" fill="#ef4444"/>' +
      '<circle cx="215" cy="141" r="3.5" fill="#fbbf24"/>' +
      '<text x="84" y="100" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">BCD [1000]</text>' +
      '<text x="282" y="100" text-anchor="middle" fill="#f87171" font-size="11">7 thanh a..g</text>'
    );
  };

  D.kmap_truth = function (c) {
    var grid = "";
    for (var i = 0; i <= 4; i++) {
      grid += '<line x1="116" y1="' + (44 + i * 24) + '" x2="244" y2="' + (44 + i * 24) + '" stroke="#475569" stroke-width="1.5"/>';
      grid += '<line x1="' + (116 + i * 32) + '" y1="44" x2="' + (116 + i * 32) + '" y2="140" stroke="#475569" stroke-width="1.5"/>';
    }
    return (
      grid +
      '<rect x="150" y="69" width="60" height="46" rx="10" fill="#4ade80" fill-opacity="0.2" stroke="#4ade80" stroke-width="2.4"/>' +
      '<text x="164" y="86" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">1</text>' +
      '<text x="196" y="86" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">1</text>' +
      '<text x="164" y="110" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">1</text>' +
      '<text x="196" y="110" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">1</text>' +
      '<text x="180" y="166" text-anchor="middle" fill="#94a3b8" font-size="11">Khoanh nhóm các ô số 1 liền kề trên Bìa Karnaugh</text>'
    );
  };

  // ==================== MẠCH TUẦN TỰ, THANH GHI & FPGA ====================
  D.d_flipflop = function (c) {
    return (
      '<rect x="122" y="42" width="116" height="108" rx="8" fill="#0f172a" stroke="' + c + '" stroke-width="2.8"/>' +
      '<line x1="64" y1="70" x2="122" y2="70" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="64" y1="122" x2="122" y2="122" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<polygon points="122,114 136,122 122,130" fill="none" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<line x1="238" y1="70" x2="298" y2="70" stroke="#4ade80" stroke-width="2.5"/>' +
      '<text x="136" y="75" fill="#38bdf8" font-size="13" font-weight="700">D</text>' +
      '<text x="142" y="126" fill="#fbbf24" font-size="11" font-weight="700">CLK</text>' +
      '<text x="216" y="75" fill="#4ade80" font-size="13" font-weight="700">Q</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">D Flip-Flop chốt 1 bit tại đúng sườn xung CLK (▷)</text>'
    );
  };

  D.shift_register = function (c) {
    var boxes = "";
    var bits = ["1", "0", "1", "1"];
    for (var i = 0; i < 4; i++) {
      var x = 56 + i * 66;
      boxes += '<rect x="' + x + '" y="68" width="48" height="54" rx="6" fill="#0f172a" stroke="' + c + '" stroke-width="2.3"/>';
      boxes += '<text x="' + (x + 24) + '" y="100" text-anchor="middle" fill="#fbbf24" font-size="15" font-weight="800">' + bits[i] + '</text>';
      if (i < 3) {
        boxes += '<line x1="' + (x + 48) + '" y1="95" x2="' + (x + 66) + '" y2="95" stroke="#4ade80" stroke-width="2.6"/>';
      }
    }
    return (
      boxes +
      '<line x1="32" y1="95" x2="56" y2="95" stroke="#38bdf8" stroke-width="2.6"/>' +
      '<line x1="302" y1="95" x2="328" y2="95" stroke="#4ade80" stroke-width="2.6"/>' +
      '<text x="180" y="160" text-anchor="middle" fill="#94a3b8" font-size="11">Thanh ghi dịch đẩy từng bit sang ô kế tiếp mỗi nhịp Clock</text>'
    );
  };

  D.fsm_state = function (c) {
    return (
      '<circle cx="88" cy="96" r="28" fill="#0f172a" stroke="#38bdf8" stroke-width="2.6"/>' +
      '<text x="88" y="100" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">IDLE</text>' +
      '<circle cx="184" cy="64" r="28" fill="#0f172a" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<text x="184" y="68" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">RUN</text>' +
      '<circle cx="276" cy="106" r="28" fill="#0f172a" stroke="#4ade80" stroke-width="2.6"/>' +
      '<text x="276" y="110" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">DONE</text>' +
      '<path d="M112 80 Q136 56 156 60" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<path d="M212 72 Q242 78 256 86" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>' +
      '<path d="M250 124 Q176 156 108 118" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-dasharray="4 3"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Máy trạng thái hữu hạn (FSM) chuyển trạng thái theo sự kiện</text>'
    );
  };

  D.fifo_queue = function (c) {
    var cells = "";
    for (var i = 0; i < 6; i++) {
      var x = 96 + i * 28;
      var filled = i >= 1 && i <= 4;
      cells += '<rect x="' + x + '" y="74" width="24" height="46" rx="4" fill="' + (filled ? c : "#0f172a") + '" fill-opacity="' + (filled ? "0.35" : "1") + '" stroke="' + c + '" stroke-width="2"/>';
    }
    return (
      '<text x="58" y="102" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">WR →</text>' +
      cells +
      '<text x="302" y="102" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="700">→ RD</text>' +
      '<text x="180" y="158" text-anchor="middle" fill="#94a3b8" font-size="11">Bộ đệm hàng đợi Vào trước - Ra trước (FIFO Buffer)</text>'
    );
  };

  D.ring_buffer = function (c) {
    return (
      '<circle cx="180" cy="96" r="50" fill="none" stroke="#334155" stroke-width="18"/>' +
      '<path d="M180 46 A50 50 0 0 1 230 96" fill="none" stroke="' + c + '" stroke-width="18"/>' +
      '<circle cx="180" cy="96" r="50" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<text x="180" y="38" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Tail (Read)</text>' +
      '<text x="268" y="100" fill="#fbbf24" font-size="10" font-weight="700">Head (Write)</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Bộ đệm vòng tròn (Circular Ring Buffer)</text>'
    );
  };

  D.fpga_fabric = function (c) {
    var blocks = "";
    for (var r = 0; r < 3; r++) {
      for (var col = 0; col < 4; col++) {
        var x = 104 + col * 42;
        var y = 48 + r * 34;
        var colr = col === 2 ? "#38bdf8" : c;
        var lbl = col === 2 ? "RAM" : "CLB";
        blocks += '<rect x="' + x + '" y="' + y + '" width="30" height="22" rx="3" fill="#0f172a" stroke="' + colr + '" stroke-width="1.8"/>';
        blocks += '<text x="' + (x + 15) + '" y="' + (y + 14) + '" text-anchor="middle" fill="' + colr + '" font-size="8" font-weight="700">' + lbl + '</text>';
      }
    }
    return (
      '<rect x="88" y="36" width="184" height="114" rx="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.2"/>' +
      blocks +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Ma trận khối logic CLB/LUT &amp; Block RAM khả trình trên FPGA</text>'
    );
  };

  // ==================== VI ĐIỀU KHIỂN, XUNG & CHUẨN BUS ====================
  D.mcu_arch = function (c) {
    return (
      '<rect x="58" y="42" width="244" height="110" rx="12" fill="#0f172a" stroke="' + c + '" stroke-width="2.6"/>' +
      '<rect x="76" y="58" width="68" height="36" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="110" y="80" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">CPU Core</text>' +
      '<rect x="156" y="58" width="62" height="36" rx="5" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>' +
      '<text x="187" y="80" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Flash/RAM</text>' +
      '<rect x="228" y="58" width="58" height="78" rx="5" fill="#1e293b" stroke="#4ade80" stroke-width="2"/>' +
      '<text x="257" y="96" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">GPIO</text>' +
      '<text x="257" y="112" text-anchor="middle" fill="#cbd5e1" font-size="9">ADC/PWM</text>' +
      '<rect x="76" y="104" width="142" height="32" rx="5" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/>' +
      '<text x="147" y="124" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="700">UART • SPI • I2C • Timer</text>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Kiến trúc Vi điều khiển tích hợp tất cả trên 1 chip</text>'
    );
  };

  D.pwm_duty = function (c) {
    return (
      '<text x="40" y="64" fill="#38bdf8" font-size="10" font-weight="700">25%</text>' +
      '<path d="M74 68 V46 H98 V68 H170 V46 H194 V68 H266 V46 H290 V68 H320" fill="none" stroke="#38bdf8" stroke-width="2.3"/>' +
      '<text x="40" y="106" fill="#fbbf24" font-size="10" font-weight="700">50%</text>' +
      '<path d="M74 110 V88 H122 V110 H170 V88 H218 V110 H266 V88 H314 V110" fill="none" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<text x="40" y="148" fill="#4ade80" font-size="10" font-weight="700">80%</text>' +
      '<path d="M74 152 V130 H150 V152 H170 V130 H246 V152 H266 V130 H320" fill="none" stroke="#4ade80" stroke-width="2.6"/>' +
      '<text x="195" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Băm xung PWM điều chỉnh độ rộng xung (Duty Cycle %)</text>'
    );
  };

  D.setup_hold = function (c) {
    return (
      '<rect x="144" y="48" width="38" height="96" fill="#fbbf24" fill-opacity="0.18"/>' +
      '<rect x="182" y="48" width="32" height="96" fill="#f87171" fill-opacity="0.18"/>' +
      '<path d="M56 128 H182 V68 H306" fill="none" stroke="#fbbf24" stroke-width="3"/>' +
      '<path d="M56 76 H128 L138 96 H244 L254 76 H306" fill="none" stroke="' + c + '" stroke-width="2.6"/>' +
      '<line x1="182" y1="44" x2="182" y2="148" stroke="#f8fafc" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<text x="163" y="62" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Tsu</text>' +
      '<text x="198" y="62" text-anchor="middle" fill="#f87171" font-size="10" font-weight="700">Th</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Dữ liệu phải giữ nguyên ổn định trong cửa sổ [Setup | Hold]</text>'
    );
  };

  D.uart_frame = function (c) {
    return (
      '<path d="M38 66 H84 V122 H112 V66 H140 V122 H168 V66 H224 V122 H252 V66 H322" fill="none" stroke="' + c + '" stroke-width="3"/>' +
      '<text x="60" y="58" text-anchor="middle" fill="#94a3b8" font-size="10">Idle</text>' +
      '<text x="98" y="138" text-anchor="middle" fill="#f87171" font-size="10" font-weight="700">Start</text>' +
      '<text x="182" y="98" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">8 Data Bits (LSB→MSB)</text>' +
      '<text x="288" y="58" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Stop</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Khung truyền bất đồng bộ UART (TX↔RX, không dây Clock)</text>'
    );
  };

  D.spi_bus = function (c) {
    return (
      '<rect x="46" y="52" width="84" height="96" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<text x="88" y="104" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Master</text>' +
      '<rect x="230" y="52" width="84" height="96" rx="8" fill="#0f172a" stroke="#4ade80" stroke-width="2.5"/>' +
      '<text x="272" y="104" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Slave</text>' +
      '<line x1="130" y1="68" x2="230" y2="68" stroke="#fbbf24" stroke-width="2.2"/><text x="180" y="63" text-anchor="middle" fill="#fbbf24" font-size="9">SCLK →</text>' +
      '<line x1="130" y1="90" x2="230" y2="90" stroke="' + c + '" stroke-width="2.2"/><text x="180" y="85" text-anchor="middle" fill="' + c + '" font-size="9">MOSI →</text>' +
      '<line x1="130" y1="112" x2="230" y2="112" stroke="#4ade80" stroke-width="2.2"/><text x="180" y="107" text-anchor="middle" fill="#4ade80" font-size="9">← MISO</text>' +
      '<line x1="130" y1="134" x2="230" y2="134" stroke="#f87171" stroke-width="2.2"/><text x="180" y="129" text-anchor="middle" fill="#f87171" font-size="9">CS̅ →</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Giao tiếp nối tiếp đồng bộ 4 dây tốc độ cao SPI</text>'
    );
  };

  D.i2c_bus = function (c) {
    return (
      '<line x1="46" y1="68" x2="314" y2="68" stroke="#fbbf24" stroke-width="2.6"/>' +
      '<line x1="46" y1="90" x2="314" y2="90" stroke="' + c + '" stroke-width="2.6"/>' +
      '<text x="304" y="62" text-anchor="end" fill="#fbbf24" font-size="10" font-weight="700">SCL</text>' +
      '<text x="304" y="84" text-anchor="end" fill="' + c + '" font-size="10" font-weight="700">SDA</text>' +
      '<rect x="54" y="116" width="68" height="34" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="88" y="137" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">MCU</text>' +
      '<rect x="148" y="116" width="68" height="34" rx="6" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>' +
      '<text x="182" y="137" text-anchor="middle" fill="#4ade80" font-size="10">0x48</text>' +
      '<rect x="242" y="116" width="68" height="34" rx="6" fill="#0f172a" stroke="#a78bfa" stroke-width="2"/>' +
      '<text x="276" y="137" text-anchor="middle" fill="#a78bfa" font-size="10">0x76</text>' +
      '<line x1="88" y1="68" x2="88" y2="116" stroke="#94a3b8" stroke-width="1.8"/>' +
      '<line x1="182" y1="68" x2="182" y2="116" stroke="#94a3b8" stroke-width="1.8"/>' +
      '<line x1="276" y1="68" x2="276" y2="116" stroke="#94a3b8" stroke-width="1.8"/>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Bus 2 dây chung I2C định danh nhiều cảm biến bằng địa chỉ 7-bit</text>'
    );
  };

  D.can_rs485 = function (c) {
    return (
      '<path d="M68 82 Q86 114 104 82 T140 82 T176 82 T212 82 T248 82 T284 82" fill="none" stroke="#fbbf24" stroke-width="2.8"/>' +
      '<path d="M68 114 Q86 82 104 114 T140 114 T176 114 T212 114 T248 114 T284 114" fill="none" stroke="' + c + '" stroke-width="2.8"/>' +
      '<rect x="54" y="84" width="14" height="28" rx="2" fill="#0f172a" stroke="#f87171" stroke-width="2"/>' +
      '<rect x="284" y="84" width="14" height="28" rx="2" fill="#0f172a" stroke="#f87171" stroke-width="2"/>' +
      '<text x="61" y="76" text-anchor="middle" fill="#f87171" font-size="9" font-weight="700">120Ω</text>' +
      '<text x="291" y="76" text-anchor="middle" fill="#f87171" font-size="9" font-weight="700">120Ω</text>' +
      '<text x="180" y="164" text-anchor="middle" fill="#94a3b8" font-size="11">Cặp dây xoắn đôi vi sai CAN / RS-485 khóa trở đầu cuối 120Ω</text>'
    );
  };

  // ==================== TÍN HIỆU, DSP & BIẾN ĐỔI ====================
  D.four_waveforms = function (c) {
    return (
      '<path d="M48 68 Q64 42 80 68 T112 68 T144 68" fill="none" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<text x="96" y="92" text-anchor="middle" fill="#38bdf8" font-size="10">Sin</text>' +
      '<path d="M204 78 V52 H234 V78 H264 V52 H294 V78" fill="none" stroke="#4ade80" stroke-width="2.5"/>' +
      '<text x="250" y="92" text-anchor="middle" fill="#4ade80" font-size="10">Vuông</text>' +
      '<polyline points="48,142 72,114 96,142 120,114 144,142" fill="none" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<text x="96" y="162" text-anchor="middle" fill="#fbbf24" font-size="10">Tam giác</text>' +
      '<polyline points="204,142 238,114 238,142 272,114 272,142 306,114" fill="none" stroke="#f472b6" stroke-width="2.5"/>' +
      '<text x="254" y="162" text-anchor="middle" fill="#f472b6" font-size="10">Răng cưa</text>'
    );
  };

  D.three_phase_ac = function (c) {
    return (
      '<line x1="44" y1="100" x2="318" y2="100" stroke="#475569" stroke-width="1.4"/>' +
      '<path d="M48 100 C72 42, 108 42, 132 100 C156 158, 192 158, 216 100 C240 42, 276 42, 300 100" fill="none" stroke="#ef4444" stroke-width="2.6"/>' +
      '<path d="M76 100 C100 42, 136 42, 160 100 C184 158, 220 158, 244 100 C268 42, 294 58, 312 88" fill="none" stroke="#eab308" stroke-width="2.6"/>' +
      '<path d="M104 100 C128 42, 164 42, 188 100 C212 158, 248 158, 272 100" fill="none" stroke="#38bdf8" stroke-width="2.6"/>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Điện xoay chiều 3 pha (Pha A - B - C lệch đều 120°)</text>'
    );
  };

  D.adc_quantize = function (c) {
    var stems = "";
    var pts = [[58,112],[88,68],[118,54],[148,80],[178,122],[208,140],[238,118],[268,72],[298,58]];
    for (var i = 0; i < pts.length; i++) {
      stems += '<line x1="' + pts[i][0] + '" y1="148" x2="' + pts[i][0] + '" y2="' + pts[i][1] + '" stroke="#38bdf8" stroke-width="2"/>';
      stems += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="4.2" fill="#fbbf24"/>';
    }
    return (
      '<line x1="44" y1="148" x2="316" y2="148" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M52 120 C86 38, 126 42, 162 110 C196 158, 232 142, 268 72 C284 46, 300 52, 312 72" fill="none" stroke="' + c + '" stroke-width="2" stroke-dasharray="4 3"/>' +
      stems +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Lấy mẫu rời rạc (fs ≥ 2·fmax) &amp; Số hóa ADC</text>'
    );
  };

  D.nyquist_aliasing = function (c) {
    return (
      '<path d="M46 98 Q58 46 70 98 T94 98 T118 98 T142 98 T166 98 T190 98 T214 98 T238 98 T262 98 T286 98 T310 98" fill="none" stroke="#64748b" stroke-width="1.8"/>' +
      '<path d="M52 64 Q130 156 208 64 Q268 38 310 124" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 3"/>' +
      '<circle cx="52" cy="64" r="5" fill="#fbbf24"/><circle cx="132" cy="118" r="5" fill="#fbbf24"/>' +
      '<circle cx="208" cy="64" r="5" fill="#fbbf24"/><circle cx="292" cy="114" r="5" fill="#fbbf24"/>' +
      '<text x="180" y="168" text-anchor="middle" fill="#f87171" font-size="11">Lấy mẫu quá thưa (fs &lt; 2·fmax) sinh sóng giả Aliasing</text>'
    );
  };

  // ==================== ĐIỀU CHẾ & MÃ HÓA KÊNH ====================
  D.mod_am = function (c) {
    return (
      '<path d="M46 54 C96 28, 146 80, 196 54 C246 28, 286 76, 316 54" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/>' +
      '<path d="M46 146 C96 172, 146 120, 196 146 C246 172, 286 124, 316 146" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="4 3"/>' +
      '<path d="M48 100 L58 58 L68 142 L78 52 L88 148 L98 62 L108 138 L118 74 L128 126 L138 82 L148 118 L158 76 L168 124 L178 64 L188 136 L198 54 L208 146 L218 50 L228 150 L238 60 L248 140 L258 74 L268 126 L278 80 L288 120 L298 68 L308 132 L316 100" fill="none" stroke="' + c + '" stroke-width="2.1"/>' +
      '<text x="180" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">Điều chế biên độ AM: Độ cao sóng mang đổi theo tin tức</text>'
    );
  };

  D.mod_fm = function (c) {
    return (
      '<path d="M44 98 C50 48, 56 48, 62 98 C68 148, 74 148, 80 98 C86 48, 92 48, 98 98 C104 148, 110 148, 116 98 C134 48, 154 48, 172 98 C190 148, 210 148, 228 98 C234 48, 240 48, 246 98 C252 148, 258 148, 264 98 C270 48, 276 48, 282 98 C288 148, 294 148, 300 98" fill="none" stroke="' + c + '" stroke-width="2.8"/>' +
      '<text x="82" y="46" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">Tần cao (1)</text>' +
      '<text x="172" y="46" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Tần thấp (0)</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Điều chế tần số FM / FSK: Biên độ cố định, nén-giãn tần số</text>'
    );
  };

  D.psk_constellation = function (c) {
    return (
      '<circle cx="180" cy="96" r="52" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<line x1="112" y1="96" x2="248" y2="96" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="180" y1="32" x2="180" y2="160" stroke="#64748b" stroke-width="2"/>' +
      '<circle cx="217" cy="59" r="6" fill="#4ade80"/><text x="236" y="56" fill="#4ade80" font-size="10" font-weight="700">00</text>' +
      '<circle cx="143" cy="59" r="6" fill="#fbbf24"/><text x="118" y="56" fill="#fbbf24" font-size="10" font-weight="700">01</text>' +
      '<circle cx="143" cy="133" r="6" fill="#38bdf8"/><text x="118" y="142" fill="#38bdf8" font-size="10" font-weight="700">11</text>' +
      '<circle cx="217" cy="133" r="6" fill="#f472b6"/><text x="236" y="142" fill="#f472b6" font-size="10" font-weight="700">10</text>' +
      '<text x="180" y="172" text-anchor="middle" fill="#94a3b8" font-size="11">Chòm sao QPSK: 4 góc pha trên vòng tròn (2 bit/ký hiệu)</text>'
    );
  };

  D.eye_diagram = function (c) {
    return (
      '<rect x="64" y="44" width="232" height="104" rx="8" fill="#042f2e" stroke="#475569" stroke-width="2"/>' +
      '<path d="M72 62 C116 62, 136 132, 180 132 C224 132, 244 62, 288 62" fill="none" stroke="#4ade80" stroke-width="2.4"/>' +
      '<path d="M72 132 C116 132, 136 62, 180 62 C224 62, 244 132, 288 132" fill="none" stroke="#4ade80" stroke-width="2.4"/>' +
      '<path d="M72 62 H288 M72 132 H288" stroke="#4ade80" stroke-width="2"/>' +
      '<line x1="180" y1="68" x2="180" y2="126" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>' +
      '<text x="180" y="101" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Mắt mở rộng</text>' +
      '<text x="180" y="168" text-anchor="middle" fill="#94a3b8" font-size="11">Biểu đồ mắt (Eye Diagram) đánh giá độ sạch tín hiệu số</text>'
    );
  };

  D.packet_frame = function (c) {
    return (
      '<rect x="44" y="72" width="76" height="48" rx="6" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2.2"/>' +
      '<text x="82" y="100" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Header</text>' +
      '<rect x="124" y="72" width="128" height="48" rx="6" fill="#064e3b" stroke="#4ade80" stroke-width="2.2"/>' +
      '<text x="188" y="100" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">Payload (Dữ liệu)</text>' +
      '<rect x="256" y="72" width="60" height="48" rx="6" fill="#451a03" stroke="#fbbf24" stroke-width="2.2"/>' +
      '<text x="286" y="100" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">CRC</text>' +
      '<text x="180" y="158" text-anchor="middle" fill="#94a3b8" font-size="11">Cấu trúc Gói tin / Khung tin chuẩn trên mạng truyền thông</text>'
    );
  };

  D.viterbi_trellis = function (c) {
    var dots = "";
    for (var col = 0; col < 4; col++) {
      for (var row = 0; row < 3; row++) {
        dots += '<circle cx="' + (76 + col * 68) + '" cy="' + (58 + row * 38) + '" r="5" fill="#cbd5e1"/>';
      }
    }
    return (
      '<polyline points="76,58 144,96 212,58 280,134" fill="none" stroke="#4ade80" stroke-width="3.4"/>' +
      '<polyline points="76,58 144,58 212,96 280,58" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<polyline points="76,96 144,134 212,96 280,96" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      dots +
      '<text x="180" y="168" text-anchor="middle" fill="#4ade80" font-size="11">Giải mã Viterbi dò đường tối ưu trên giản đồ lưới Trellis</text>'
    );
  };

  D.bit_byte_msb = function (c) {
    var cells = "";
    var vals = ["1", "0", "1", "0", "0", "1", "0", "1"];
    for (var i = 0; i < 8; i++) {
      var x = 52 + i * 32;
      var col = i === 0 ? "#fbbf24" : (i === 7 ? "#4ade80" : c);
      cells += '<rect x="' + x + '" y="76" width="28" height="38" rx="4" fill="#0f172a" stroke="' + col + '" stroke-width="2"/>';
      cells += '<text x="' + (x + 14) + '" y="100" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">' + vals[i] + '</text>';
    }
    return (
      cells +
      '<text x="66" y="64" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">MSB (b7)</text>' +
      '<text x="290" y="64" text-anchor="middle" fill="#4ade80" font-size="10" font-weight="700">LSB (b0)</text>' +
      '<text x="180" y="154" text-anchor="middle" fill="#94a3b8" font-size="11">1 Byte = 8 Bit = 2 Nibble (0xA5 = 1010_0101)</text>'
    );
  };
})(window.TELELEX_DRAWINGS);
